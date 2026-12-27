import argparse
import base64
import binascii
import io
import json
import mimetypes
import os
import socket
import threading
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

import cv2
import numpy as np
from PIL import Image, ImageOps, UnidentifiedImageError
import tensorflow as tf

from leaf_preprocess import trim_leaf_background

UI_ROOT = Path(__file__).resolve().parent
DEFAULT_MODEL_PATH = UI_ROOT.parent / "models" / "trained_model.keras"
MAX_IMAGE_BYTES = 10 * 1024 * 1024
MAX_JSON_BYTES = 16 * 1024 * 1024
INPUT_SIZE = (128, 128)

CLASS_METADATA = [
    {"className": "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot", "crop": "corn", "condition": "gray_leaf_spot"},
    {"className": "Corn_(maize)___Common_rust_", "crop": "corn", "condition": "common_rust"},
    {"className": "Corn_(maize)___Northern_Leaf_Blight", "crop": "corn", "condition": "northern_leaf_blight"},
    {"className": "Corn_(maize)___healthy", "crop": "corn", "condition": "healthy"},
    {"className": "Potato___Early_blight", "crop": "potato", "condition": "early_blight"},
    {"className": "Potato___Late_blight", "crop": "potato", "condition": "late_blight"},
    {"className": "Potato___healthy", "crop": "potato", "condition": "healthy"},
    {"className": "Rice___Bacterialblight", "crop": "paddy", "condition": "bacterial_leaf_blight"},
    {"className": "Rice___Blast", "crop": "paddy", "condition": "rice_blast"},
    {"className": "Rice___Brownspot", "crop": "paddy", "condition": "brown_spot"},
    {"className": "Rice___Tungro", "crop": "paddy", "condition": "tungro"},
    {"className": "Rice___healthy", "crop": "paddy", "condition": "healthy"},
    {"className": "Tomato___Bacterial_spot", "crop": "tomato", "condition": "bacterial_spot"},
    {"className": "Tomato___Early_blight", "crop": "tomato", "condition": "early_blight"},
    {"className": "Tomato___Late_blight", "crop": "tomato", "condition": "late_blight"},
    {"className": "Tomato___Leaf_Mold", "crop": "tomato", "condition": "leaf_mold"},
    {"className": "Tomato___Septoria_leaf_spot", "crop": "tomato", "condition": "septoria_leaf_spot"},
    {"className": "Tomato___Spider_mites Two-spotted_spider_mite", "crop": "tomato", "condition": "spider_mites"},
    {"className": "Tomato___Target_Spot", "crop": "tomato", "condition": "target_spot"},
    {"className": "Tomato___Tomato_Yellow_Leaf_Curl_Virus", "crop": "tomato", "condition": "yellow_leaf_curl_virus"},
    {"className": "Tomato___Tomato_mosaic_virus", "crop": "tomato", "condition": "tomato_mosaic_virus"},
    {"className": "Tomato___healthy", "crop": "tomato", "condition": "healthy"},
]

CONTENT_TYPES = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".onnx": "application/octet-stream",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
}


class LeafClassifier:
    """Loads the Keras CNN model once and serves thread-safe 22-class predictions."""

    def __init__(self, model_path: Path):
        self.model_path = Path(model_path)
        if not self.model_path.is_file():
            raise FileNotFoundError(f"Model file not found: {self.model_path}")

        gpus = tf.config.list_physical_devices("GPU")
        for gpu in gpus:
            try:
                tf.config.experimental.set_memory_growth(gpu, True)
            except RuntimeError:
                pass

        self._lock = threading.Lock()
        self.model = tf.keras.models.load_model(str(self.model_path), compile=False)
        input_dims = self.model.input_shape[1:3]
        self.input_size = (
            (int(input_dims[0]), int(input_dims[1]))
            if input_dims[0] and input_dims[1]
            else INPUT_SIZE
        )
        output_classes = int(self.model.output_shape[-1])
        if output_classes != len(CLASS_METADATA):
            raise ValueError(
                f"Model outputs {output_classes} classes, expected {len(CLASS_METADATA)}"
            )

        @tf.function(
            input_signature=[
                tf.TensorSpec(
                    shape=(1, self.input_size[0], self.input_size[1], 3),
                    dtype=tf.float32,
                )
            ],
            reduce_retracing=True,
        )
        def _infer(batch):
            return self.model(batch, training=False)

        self._infer = _infer

        # Warm up compiled TensorFlow graph once so first browser request is fast.
        dummy = np.zeros((1, self.input_size[0], self.input_size[1], 3), dtype=np.float32)
        self._infer(dummy)

    def predict_bytes(self, image_bytes: bytes, selected_crop: str | None = None) -> dict:
        """Preprocesses raw image bytes identically to training and returns ranked predictions."""
        with Image.open(io.BytesIO(image_bytes)) as img:
            img = ImageOps.exif_transpose(img).convert("RGB")
            arr = np.asarray(img, dtype=np.uint8)

        trimmed = trim_leaf_background(arr)
        resized = cv2.resize(
            trimmed,
            (self.input_size[1], self.input_size[0]),
            interpolation=cv2.INTER_LINEAR,
        ).astype(np.float32, copy=False)
        batch = np.expand_dims(resized, axis=0)

        with self._lock:
            probs = self._infer(batch).numpy()[0]

        ranked = []
        for idx, prob in enumerate(probs):
            meta = CLASS_METADATA[idx]
            ranked.append({
                "index": idx,
                "className": meta["className"],
                "crop": meta["crop"],
                "condition": meta["condition"],
                "confidence": float(prob),
            })
        ranked.sort(key=lambda item: item["confidence"], reverse=True)

        crop_ranked = (
            [item for item in ranked if item["crop"] == selected_crop][:3]
            if selected_crop in {"corn", "potato", "paddy", "tomato"}
            else []
        )

        return {
            "predicted": ranked[0],
            "topPredictions": ranked[:3],
            "cropPredictions": crop_ranked,
            "selectedCrop": selected_crop,
        }


def decode_image_payload(raw_body: bytes) -> tuple[bytes, str | None]:
    """Parses JSON {image, selectedCrop} payload and returns raw image bytes + crop hint."""
    try:
        payload = json.loads(raw_body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ValueError("Invalid JSON request body.") from exc

    if not isinstance(payload, dict) or not isinstance(payload.get("image"), str):
        raise ValueError("Missing 'image' base64 payload.")

    image_data = payload["image"].strip()
    if image_data.startswith("data:"):
        header, _, encoded = image_data.partition(",")
        if ";base64" not in header or not encoded:
            raise ValueError("Unsupported data URL encoding.")
    else:
        encoded = image_data

    try:
        image_bytes = base64.b64decode(encoded, validate=True)
    except (binascii.Error, ValueError) as exc:
        raise ValueError("Invalid base64 image data.") from exc

    if not image_bytes:
        raise ValueError("Uploaded image is empty.")
    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise ValueError("Image exceeds 10 MB limit.")

    selected_crop = payload.get("selectedCrop")
    if selected_crop is not None and not isinstance(selected_crop, str):
        selected_crop = None
    return image_bytes, selected_crop


def make_handler(classifier: LeafClassifier, api_only: bool = False):
    class KisanLensHandler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, format: str, *args) -> None:
            print(f"[{self.address_string()}] {format % args}")

        def send_json(self, status: int, body: dict) -> None:
            data = json.dumps(body).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)

        def do_HEAD(self) -> None:
            self._serve_static(head_only=True)

        def do_GET(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path == "/api/health":
                self.send_json(
                    HTTPStatus.OK,
                    {
                        "status": "ok",
                        "modelLoaded": True,
                        "modelFile": classifier.model_path.name,
                        "numClasses": len(CLASS_METADATA),
                        "inputSize": list(classifier.input_size),
                    },
                )
                return

            if api_only:
                self.send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})
                return

            self._serve_static(head_only=False)

        def do_POST(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path != "/api/predict":
                self.send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found."})
                return

            try:
                content_length = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                self.send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid Content-Length header."})
                return

            if content_length <= 0 or content_length > MAX_JSON_BYTES:
                self.send_json(
                    HTTPStatus.REQUEST_ENTITY_TOO_LARGE
                    if content_length > MAX_JSON_BYTES
                    else HTTPStatus.BAD_REQUEST,
                    {"error": "Request body size is invalid or exceeds 16 MB."},
                )
                return

            raw_body = self.rfile.read(content_length)
            try:
                image_bytes, selected_crop = decode_image_payload(raw_body)
                result = classifier.predict_bytes(image_bytes, selected_crop)
            except (ValueError, UnidentifiedImageError, OSError) as exc:
                self.send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
                return
            except Exception as exc:
                self.send_json(
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    {"error": f"Model inference failed: {exc}"},
                )
                return

            self.send_json(HTTPStatus.OK, result)

        _static_cache: dict[Path, tuple[int, str, bytes]] = {}
        _static_lock = threading.Lock()

        def _serve_static(self, head_only: bool) -> None:
            parsed = urlparse(self.path)
            raw_path = unquote(parsed.path)
            rel_path = "index.html" if raw_path == "/" else raw_path.lstrip("/")
            file_path = (UI_ROOT / rel_path).resolve()

            try:
                file_path.relative_to(UI_ROOT)
            except ValueError:
                self.send_error(HTTPStatus.FORBIDDEN, "Forbidden")
                return

            try:
                stat_res = file_path.stat()
            except OSError:
                self.send_error(HTTPStatus.NOT_FOUND, "Not found")
                return

            if not file_path.is_file():
                self.send_error(HTTPStatus.NOT_FOUND, "Not found")
                return

            mtime_ns = stat_res.st_mtime_ns
            with self._static_lock:
                cached = self._static_cache.get(file_path)
                if cached and cached[0] == mtime_ns:
                    _, content_type, data = cached
                else:
                    content_type = CONTENT_TYPES.get(
                        file_path.suffix.lower(),
                        mimetypes.guess_type(str(file_path))[0] or "application/octet-stream",
                    )
                    data = file_path.read_bytes()
                    self._static_cache[file_path] = (mtime_ns, content_type, data)

            cache_control = (
                "public, max-age=31536000, immutable"
                if rel_path.startswith("model/")
                else "no-store"
            )
            self.send_response(HTTPStatus.OK)
            self.send_header("Cache-Control", cache_control)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            if not head_only:
                self.wfile.write(data)

    return KisanLensHandler


def get_lan_ips() -> list[str]:
    ips = set()
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            addr = info[4][0]
            if not addr.startswith("127."):
                ips.add(addr)
    except OSError:
        pass
    return sorted(ips)


def main() -> None:
    parser = argparse.ArgumentParser(description="Kisan Lens CNN inference & UI server")
    parser.add_argument("--host", default="0.0.0.0", help="Bind host (default: 0.0.0.0)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    parser.add_argument(
        "--model",
        type=Path,
        default=Path(os.environ.get("MODEL_PATH", str(DEFAULT_MODEL_PATH))),
        help="Path to trained_model.keras",
    )
    parser.add_argument(
        "--api-only",
        action="store_true",
        help="Serve only /api/health and /api/predict (for Node proxy mode)",
    )
    args = parser.parse_args()

    print(f"Loading model from {args.model}...")
    classifier = LeafClassifier(args.model)
    print(f"Model ready ({len(CLASS_METADATA)} classes).")

    server = ThreadingHTTPServer((args.host, args.port), make_handler(classifier, api_only=args.api_only))
    if args.api_only:
        print(f"CNN API listening on http://{args.host}:{args.port}")
    else:
        print(f"Kisan Lens: http://localhost:{args.port}")
        for ip in get_lan_ips():
            print(f"Same Wi-Fi network: http://{ip}:{args.port}")
        print("Press Ctrl+C to stop the server.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
