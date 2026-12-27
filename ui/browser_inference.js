(() => {
  "use strict";

  const ORT_WASM_CDN = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/";
  const MODEL_URL = "model/leaf_model.onnx";
  const INPUT_SIZE = 224;

  const CLASS_METADATA = [
    { className: "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot", crop: "corn", condition: "gray_leaf_spot" },
    { className: "Corn_(maize)___Common_rust_", crop: "corn", condition: "common_rust" },
    { className: "Corn_(maize)___Northern_Leaf_Blight", crop: "corn", condition: "northern_leaf_blight" },
    { className: "Corn_(maize)___healthy", crop: "corn", condition: "healthy" },
    { className: "Potato___Early_blight", crop: "potato", condition: "early_blight" },
    { className: "Potato___Late_blight", crop: "potato", condition: "late_blight" },
    { className: "Potato___healthy", crop: "potato", condition: "healthy" },
    { className: "Rice___Bacterialblight", crop: "paddy", condition: "bacterial_leaf_blight" },
    { className: "Rice___Blast", crop: "paddy", condition: "rice_blast" },
    { className: "Rice___Brownspot", crop: "paddy", condition: "brown_spot" },
    { className: "Rice___Tungro", crop: "paddy", condition: "tungro" },
    { className: "Rice___healthy", crop: "paddy", condition: "healthy" },
    { className: "Tomato___Bacterial_spot", crop: "tomato", condition: "bacterial_spot" },
    { className: "Tomato___Early_blight", crop: "tomato", condition: "early_blight" },
    { className: "Tomato___Late_blight", crop: "tomato", condition: "late_blight" },
    { className: "Tomato___Leaf_Mold", crop: "tomato", condition: "leaf_mold" },
    { className: "Tomato___Septoria_leaf_spot", crop: "tomato", condition: "septoria_leaf_spot" },
    { className: "Tomato___Spider_mites Two-spotted_spider_mite", crop: "tomato", condition: "spider_mites" },
    { className: "Tomato___Target_Spot", crop: "tomato", condition: "target_spot" },
    { className: "Tomato___Tomato_Yellow_Leaf_Curl_Virus", crop: "tomato", condition: "yellow_leaf_curl_virus" },
    { className: "Tomato___Tomato_mosaic_virus", crop: "tomato", condition: "tomato_mosaic_virus" },
    { className: "Tomato___healthy", crop: "tomato", condition: "healthy" }
  ];

  // Precomputed sRGB -> linear LUT and CIE Lab f(t) LUT
  const SRGB_LINEAR = new Float32Array(256);
  for (let i = 0; i < 256; i += 1) {
    const c = i / 255;
    SRGB_LINEAR[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }

  const LAB_LUT_SIZE = 4096;
  const LAB_LUT_MAX = 1.1;
  const LAB_LUT_SCALE = (LAB_LUT_SIZE - 1) / LAB_LUT_MAX;
  const LAB_F_LUT = new Float32Array(LAB_LUT_SIZE);
  for (let i = 0; i < LAB_LUT_SIZE; i += 1) {
    const t = i / LAB_LUT_SCALE;
    LAB_F_LUT[i] = t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  }

  function labF(t) {
    if (t <= 0) return 16 / 116;
    const idx = (t * LAB_LUT_SCALE) | 0;
    return idx < LAB_LUT_SIZE ? LAB_F_LUT[idx] : Math.cbrt(t);
  }

  // Reusable scratch buffers for morphology, BFS, canvas, and tensor output
  let scratchCapacity = 0;
  let fgBuf = null;
  let morphTmpBuf = null;
  let morphOutBuf = null;
  let visitedBuf = null;
  let queueBuf = null;

  let smallCanvas = null;
  let smallCtx = null;
  let modelCanvas = null;
  let modelCtx = null;
  const sharedTensorData = new Float32Array(INPUT_SIZE * INPUT_SIZE * 3);

  function ensureScratchBuffers(pixelCount) {
    if (pixelCount <= scratchCapacity) return;
    scratchCapacity = pixelCount;
    fgBuf = new Uint8Array(pixelCount);
    morphTmpBuf = new Uint8Array(pixelCount);
    morphOutBuf = new Uint8Array(pixelCount);
    visitedBuf = new Uint8Array(pixelCount);
    queueBuf = new Int32Array(pixelCount);
  }

  // O(w * h) separable 1D sliding-window morphological erode / dilate
  function morphBox(src, dst, tmp, w, h, size, isDilate) {
    const r = size >> 1;
    const winSize = 2 * r + 1;

    // Horizontal pass: src -> tmp
    for (let y = 0; y < h; y += 1) {
      const row = y * w;
      let sum = 0;
      for (let x = 0; x <= r && x < w; x += 1) {
        sum += src[row + x];
      }
      for (let x = 0; x < w; x += 1) {
        if (isDilate) {
          tmp[row + x] = sum > 0 ? 1 : 0;
        } else {
          const valid = x >= r && x + r < w;
          tmp[row + x] = valid && sum === winSize ? 1 : 0;
        }
        const leave = x - r;
        const enter = x + r + 1;
        if (leave >= 0) sum -= src[row + leave];
        if (enter < w) sum += src[row + enter];
      }
    }

    // Vertical pass: tmp -> dst
    for (let x = 0; x < w; x += 1) {
      let sum = 0;
      for (let y = 0; y <= r && y < h; y += 1) {
        sum += tmp[y * w + x];
      }
      for (let y = 0; y < h; y += 1) {
        if (isDilate) {
          dst[y * w + x] = sum > 0 ? 1 : 0;
        } else {
          const valid = y >= r && y + r < h;
          dst[y * w + x] = valid && sum === winSize ? 1 : 0;
        }
        const leave = y - r;
        const enter = y + r + 1;
        if (leave >= 0) sum -= tmp[leave * w + x];
        if (enter < h) sum += tmp[enter * w + x];
      }
    }
  }

  function findLeafCropBox(rgba, sw, sh) {
    const nPixels = sw * sh;
    ensureScratchBuffers(nPixels);
    const fg = fgBuf;

    for (let i = 0, p = 0; i < nPixels; i += 1, p += 4) {
      const r = rgba[p];
      const g = rgba[p + 1];
      const b = rgba[p + 2];

      const max = r > g ? (r > b ? r : b) : g > b ? g : b;
      if (max <= 20) {
        fg[i] = 0;
        continue;
      }
      const min = r < g ? (r < b ? r : b) : g < b ? g : b;
      const s = ((max - min) * 255) / max;
      if (s <= 22) {
        fg[i] = 0;
        continue;
      }

      const lr = SRGB_LINEAR[r];
      const lg = SRGB_LINEAR[g];
      const lb = SRGB_LINEAR[b];
      const x = (0.412453 * lr + 0.357580 * lg + 0.180423 * lb) / 0.95047;
      const y = 0.212671 * lr + 0.715160 * lg + 0.072169 * lb;
      const z = (0.019334 * lr + 0.119193 * lg + 0.950227 * lb) / 1.08883;
      const fx = labF(x);
      const fy = labF(y);
      const fz = labF(z);
      const aCh = Math.max(0, Math.min(255, (500 * (fx - fy) + 128.5) | 0));
      const bCh = Math.max(0, Math.min(255, (200 * (fy - fz) + 128.5) | 0));

      const green = aCh < 123;
      const lesion = bCh > 138 && aCh < 136 && s > 42 && max > 25;
      fg[i] = green || lesion ? 1 : 0;
    }

    // Morphological open (5x5) then close (15x15): fg -> out -> fg -> out -> fg
    morphBox(fg, morphOutBuf, morphTmpBuf, sw, sh, 5, false);
    morphBox(morphOutBuf, fg, morphTmpBuf, sw, sh, 5, true);
    morphBox(fg, morphOutBuf, morphTmpBuf, sw, sh, 15, true);
    morphBox(morphOutBuf, fg, morphTmpBuf, sw, sh, 15, false);

    // 8-connected components on closed mask (in fg)
    const visited = visitedBuf;
    visited.fill(0, 0, nPixels);
    const queue = queueBuf;
    const components = [];

    for (let idx = 0; idx < nPixels; idx += 1) {
      if (fg[idx] === 0 || visited[idx]) continue;
      let head = 0;
      let tail = 0;
      queue[tail++] = idx;
      visited[idx] = 1;

      let minX = sw;
      let minY = sh;
      let maxX = 0;
      let maxY = 0;
      let area = 0;

      while (head < tail) {
        const cur = queue[head++];
        const cx = cur % sw;
        const cy = (cur - cx) / sw;
        area += 1;
        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;

        for (let dy = -1; dy <= 1; dy += 1) {
          const ny = cy + dy;
          if (ny < 0 || ny >= sh) continue;
          const rowOff = ny * sw;
          for (let dx = -1; dx <= 1; dx += 1) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            if (nx < 0 || nx >= sw) continue;
            const nIdx = rowOff + nx;
            if (fg[nIdx] === 1 && !visited[nIdx]) {
              visited[nIdx] = 1;
              queue[tail++] = nIdx;
            }
          }
        }
      }

      components.push({ minX, minY, maxX: maxX + 1, maxY: maxY + 1, area });
    }

    if (components.length === 0) return null;
    const minArea = 0.03 * nPixels;
    let kept = components.filter((c) => c.area >= minArea);
    if (kept.length === 0) {
      kept = [components.reduce((best, cur) => (cur.area > best.area ? cur : best), components[0])];
    }

    let x1 = sw;
    let y1 = sh;
    let x2 = 0;
    let y2 = 0;
    for (const c of kept) {
      if (c.minX < x1) x1 = c.minX;
      if (c.minY < y1) y1 = c.minY;
      if (c.maxX > x2) x2 = c.maxX;
      if (c.maxY > y2) y2 = c.maxY;
    }

    const boxAreaRatio = ((x2 - x1) * (y2 - y1)) / nPixels;
    if (boxAreaRatio < 0.12 || boxAreaRatio > 0.92) return null;
    return { x1, y1, x2, y2 };
  }

  async function decodeImageFromFile(file) {
    if (typeof createImageBitmap === "function") {
      try {
        return await createImageBitmap(file, { imageOrientation: "from-image" });
      } catch {
        // Fall through to HTMLImageElement fallback
      }
    }
    const url = URL.createObjectURL(file);
    try {
      return await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Could not decode the selected image."));
        img.src = url;
      });
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function preprocessToFloat32Tensor(drawable) {
    const w = drawable.width;
    const h = drawable.height;
    let sx = 0;
    let sy = 0;
    let cw = w;
    let ch = h;

    if (w >= 32 && h >= 32) {
      const scale = Math.min(1.0, 320.0 / Math.max(w, h));
      const sw = Math.max(16, Math.round(w * scale));
      const sh = Math.max(16, Math.round(h * scale));

      if (!smallCanvas) {
        smallCanvas = document.createElement("canvas");
        smallCtx = smallCanvas.getContext("2d", { willReadFrequently: true });
      }
      if (smallCanvas.width !== sw) smallCanvas.width = sw;
      if (smallCanvas.height !== sh) smallCanvas.height = sh;
      smallCtx.drawImage(drawable, 0, 0, sw, sh);
      const rgba = smallCtx.getImageData(0, 0, sw, sh).data;

      const box = findLeafCropBox(rgba, sw, sh);
      if (box) {
        const padX = Math.floor((box.x2 - box.x1) * 0.08);
        const padY = Math.floor((box.y2 - box.y1) * 0.08);
        const ox1 = Math.max(0, Math.floor((box.x1 - padX) / scale));
        const oy1 = Math.max(0, Math.floor((box.y1 - padY) / scale));
        const ox2 = Math.min(w, Math.floor((box.x2 + padX) / scale));
        const oy2 = Math.min(h, Math.floor((box.y2 + padY) / scale));
        if (ox2 - ox1 >= 32 && oy2 - oy1 >= 32) {
          sx = ox1;
          sy = oy1;
          cw = ox2 - ox1;
          ch = oy2 - oy1;
        }
      }
    }

    if (!modelCanvas) {
      modelCanvas = document.createElement("canvas");
      modelCanvas.width = INPUT_SIZE;
      modelCanvas.height = INPUT_SIZE;
      modelCtx = modelCanvas.getContext("2d", { willReadFrequently: true });
      modelCtx.imageSmoothingEnabled = true;
      modelCtx.imageSmoothingQuality = "high";
    }
    modelCtx.drawImage(drawable, sx, sy, cw, ch, 0, 0, INPUT_SIZE, INPUT_SIZE);

    const pixels = modelCtx.getImageData(0, 0, INPUT_SIZE, INPUT_SIZE).data;
    for (let i = 0, j = 0; i < pixels.length; i += 4, j += 3) {
      sharedTensorData[j] = pixels[i];
      sharedTensorData[j + 1] = pixels[i + 1];
      sharedTensorData[j + 2] = pixels[i + 2];
    }
    return sharedTensorData;
  }

  let sessionPromise = null;
  let inferenceQueue = Promise.resolve();

  async function ensureSession() {
    if (sessionPromise) return sessionPromise;
    sessionPromise = (async () => {
      if (typeof window.ort === "undefined") {
        throw new Error("ONNX Runtime Web failed to load.");
      }
      window.ort.env.wasm.wasmPaths = ORT_WASM_CDN;
      window.ort.env.wasm.numThreads = 1;
      const session = await window.ort.InferenceSession.create(MODEL_URL, {
        executionProviders: ["wasm"]
      });
      // Warm up graph with one zero tensor
      const inputName = session.inputNames[0];
      const warmupTensor = new window.ort.Tensor(
        "float32",
        new Float32Array(INPUT_SIZE * INPUT_SIZE * 3),
        [1, INPUT_SIZE, INPUT_SIZE, 3]
      );
      await session.run({ [inputName]: warmupTensor });
      return session;
    })().catch((err) => {
      sessionPromise = null;
      throw err;
    });
    return sessionPromise;
  }

  async function predictFile(file, selectedCrop = null) {
    const task = inferenceQueue.then(async () => {
      const [session, drawable] = await Promise.all([
        ensureSession(),
        decodeImageFromFile(file)
      ]);

      let tensorData;
      try {
        tensorData = preprocessToFloat32Tensor(drawable);
      } finally {
        if (drawable && typeof drawable.close === "function") {
          drawable.close();
        }
      }

      const inputName = session.inputNames[0];
      const outputName = session.outputNames[0];
      const inputTensor = new window.ort.Tensor(
        "float32",
        tensorData,
        [1, INPUT_SIZE, INPUT_SIZE, 3]
      );
      const outputs = await session.run({ [inputName]: inputTensor });
      const probs = outputs[outputName].data;

      const ranked = CLASS_METADATA.map((meta, idx) => ({
        index: idx,
        className: meta.className,
        crop: meta.crop,
        condition: meta.condition,
        confidence: Number(probs[idx] || 0)
      })).sort((a, b) => b.confidence - a.confidence);

      const cropRanked = ["corn", "potato", "paddy", "tomato"].includes(selectedCrop)
        ? ranked.filter((item) => item.crop === selectedCrop).slice(0, 3)
        : [];

      return {
        predicted: ranked[0],
        topPredictions: ranked.slice(0, 3),
        cropPredictions: cropRanked,
        selectedCrop
      };
    });

    inferenceQueue = task.catch(() => {});
    return task;
  }

  window.KisanBrowserModel = {
    warmup: ensureSession,
    predictFile
  };
})();
