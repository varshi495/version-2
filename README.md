# 🌿 Kisan Lens — Crop Health & Farmer Support

**Kisan Lens** is a multilingual (**English**, **ಕನ್ನಡ**, **हिन्दी**) 22-class plant leaf disease screening web application and farmer support toolkit for **Corn (Maize)**, **Potato**, **Rice (Paddy)**, and **Tomato**.

It runs **100% locally in the browser** via **ONNX Runtime Web (WebAssembly)** for zero-backend static hosting (such as Vercel), and also includes a **local Python/Keras + Node.js server** option for desktop/LAN deployments.

---

## ✨ Key Features

- **22-Class Leaf Disease Screening (`97.76%` Validation Accuracy):**
  - Screens **Corn (4)**, **Potato (3)**, **Rice/Paddy (5)**, and **Tomato (10)** leaf photos (`JPG`, `PNG`, `WebP`, up to `10 MB`).
  - Automatic **CIE Lab + HSV morphological leaf-region cropping** isolates the leaf and preserves yellow/brown necrotic lesions while rejecting neutral backgrounds.
  - Displays top-1 prediction, confidence score, top-3 candidate matches, and optional crop-locked filtering.
- **Dual Inference Architecture (Browser WASM + Local Keras):**
  - **Browser Mode (`ui/browser_inference.js` + `ui/model/leaf_model.onnx`):** Runs `224×224` RGB inference directly in WebAssembly via `onnxruntime-web@1.20.1`—no leaf photos ever leave the user's device.
  - **Local Server Mode (`ui/server.py` / `ui/server.js`):** Serves the UI and exposes `GET /api/health` and `POST /api/predict` backed by a compiled `@tf.function` Keras forward pass.
- **Multilingual Agronomic Guidance (`EN` / `ಕನ್ನಡ` / `हिन्दी`):**
  - Full condition-specific **symptoms, prevention, and management** guidance across all 22 classes.
  - Displays generic **CIB&RC** active-ingredient/formulation names only where an exact crop-and-target match is verified (never inventing unverified doses or brands), with direct links to official DPPQS/CIB&RC portals.
- **On-Device History & Nearby Store Finder:**
  - Saves screening history locally in `localStorage` (up to 20 entries).
  - Finds nearby agri-input and pesticide stores via browser geolocation + Google Maps.
- **Government Scheme Navigator (`ui/schemes.html`):**
  - Privacy-first, client-side guide to **PM-KISAN**, **PMFBY**, **Kisan Credit Card (KCC)**, **Soil Health Card**, **PMKSY**, and **myScheme.gov.in**—never collecting Aadhaar, bank details, or personal documents.

---

## 🎯 Supported 22 Classes & Validation Metrics

Evaluated across **10,318** validation samples in [`models/classification_report.json`](models/classification_report.json):
- **Overall Accuracy:** `97.76%`
- **Macro Average F1-Score:** `0.9767`
- **Weighted Average F1-Score:** `0.9776`

| Crop | Classes | Class Identifiers |
|---|---:|---|
| **Corn (Maize)** | 4 | `Cercospora_leaf_spot Gray_leaf_spot`, `Common_rust_`, `Northern_Leaf_Blight`, `healthy` |
| **Potato** | 3 | `Early_blight`, `Late_blight`, `healthy` |
| **Rice (Paddy)** | 5 | `Bacterialblight`, `Blast`, `Brownspot`, `Tungro`, `healthy` |
| **Tomato** | 10 | `Bacterial_spot`, `Early_blight`, `Late_blight`, `Leaf_Mold`, `Septoria_leaf_spot`, `Spider_mites Two-spotted_spider_mite`, `Target_Spot`, `Tomato_Yellow_Leaf_Curl_Virus`, `Tomato_mosaic_virus`, `healthy` |

---

## 📁 Project Structure

```text
version-2/
├── models/
│   └── classification_report.json    # Per-class precision, recall, F1 & support (22 classes)
├── notebooks/
│   ├── train_plant_diesease.ipynb    # Model training & evaluation notebook
│   └── test_plant_disease.ipynb      # Single-image inference testing notebook
├── ui/
│   ├── index.html                    # Kisan Lens leaf screening page
│   ├── schemes.html                  # Government Scheme Navigator page
│   ├── styles.css                    # Shared responsive stylesheet
│   ├── app.js                        # Multilingual UI, 22-class guides, CIB&RC table & history
│   ├── browser_inference.js          # In-browser ONNX Runtime Web inference + Lab/HSV cropper
│   ├── schemes.js                    # Client-side scheme navigator logic & translations
│   ├── server.py                     # Python static + /api/predict Keras inference server
│   ├── server.js                     # Node.js static server + keep-alive Python worker proxy
│   ├── leaf_preprocess.py            # OpenCV CIE Lab/HSV leaf background trimmer
│   ├── README.md                     # UI-specific notes
│   └── model/
│       └── leaf_model.onnx           # 22-class ONNX model for WebAssembly browser inference
├── vercel.json                       # Vercel static deployment config (outputDirectory: "ui")
├── .vercelignore                     # Excludes notebooks, backend scripts & git files from Vercel
├── requirements.txt                  # Python ML & local server dependencies
└── README.md
```

---

## 🚀 Getting Started

### Option 1 — Static / Browser-Only Mode (Zero Python Required)

Ideal for Vercel deployment or lightweight local testing using the bundled `ui/model/leaf_model.onnx` WebAssembly model:

```bash
python3 -m http.server 8000 --directory ui
```

Open **`http://localhost:8000`** in your browser. The app automatically detects that `/api/health` is absent and warms up the in-browser ONNX Runtime Web session.

### Option 2 — Local Python Server (Keras Backend)

1. **Create and activate a virtual environment (Python 3.10+):**

   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   # Linux / macOS:
   source .venv/bin/activate

   pip install -r requirements.txt
   ```

2. **Place your trained Keras model** at `models/trained_model.keras` (git-ignored due to size; or pass `--model /path/to/model.keras`).

3. **Start the server:**

   ```bash
   python ui/server.py
   ```

   Open **`http://localhost:8000`** in your browser (`Ctrl+C` to stop).

### Option 3 — Node.js Proxy Server

Starts the static UI on port `8000` and auto-spawns `ui/server.py --api-only` on port `8001` with HTTP keep-alive proxying:

```bash
cd ui
node server.js
```

> **Note on Geolocation:** Browser geolocation for the nearby agri-input store finder requires **HTTPS** or **`localhost`** (plain HTTP LAN IP addresses are blocked by browser security policies).

---

## ☁️ Deploying to Vercel

This repository is preconfigured for zero-build static deployment on Vercel via [`vercel.json`](vercel.json) and [`.vercelignore`](.vercelignore):

- **Output Directory:** `ui/`
- **Model Caching:** `/model/(.*)` is served with `Cache-Control: public, max-age=31536000, immutable` so `leaf_model.onnx` is cached after the first visit.
- **Inference:** Automatically runs client-side in WebAssembly with no serverless function timeouts or cold starts.

---

## ⚠️ Agronomic & Clinical Disclaimer

Model predictions are **automated visual screening guidance only** and are **not a substitute for professional agronomic diagnosis**. Always confirm symptoms with a local **Krishi Vigyan Kendra (KVK)** or agriculture officer and verify registered product labels and local restrictions before applying any treatment.
