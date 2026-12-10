# Kisan Lens

A browser-based multilingual crop disease screening UI for corn, potato, paddy, and tomato, connected to the 22-class Keras CNN model (`../models/trained_model.keras`).

## Run locally

### Option 1: Python server (recommended — serves UI + CNN API in one process)

From `d:\version 2`:

```powershell
.\.venv\Scripts\python.exe ui\server.py
```

### Option 2: Node.js server (auto-starts the Python CNN worker on port 8001)

From `d:\version 2\ui`:

```powershell
node server.js
```

Then open `http://localhost:8000` on this computer (or the same-Wi-Fi network address printed in the terminal). Press `Ctrl+C` to stop the server.

> Device location in the nearby-store finder requires HTTPS or `localhost`; it will not work from a plain HTTP LAN IP address.

## Features

- Upload a JPG, PNG, or WebP leaf photo (up to 10 MB) and click **Analyze leaf photo** to run local 22-class CNN inference (`POST /api/predict`) via `trained_model.keras` (`128×128` RGB bilinear resize, `[0, 255]` pixel scale).
- Displays top-1 prediction, confidence score, top-3 candidate matches, and translated guidance (symptoms, prevention, management) in **English**, **Kannada**, and **Hindi** across all 22 classes (4 Corn, 3 Potato, 5 Paddy including Tungro & Healthy, and 10 Tomato classes).
- Shows generic CIB&RC pesticide active-ingredient/formulation names only where an exact crop-and-target match is recorded in the built-in table; unmatched conditions explicitly state that no exact match was verified.
- Allows optional manual browsing of any condition guide via the reference dropdown and stores detection history locally in the browser (`localStorage`).
- Includes the separate **Government Scheme Navigator** (`schemes.html`) for exploring national agriculture schemes using client-side profile pointers.

## Clinical / Agronomic Disclaimer

CNN predictions are automated visual screening outputs, not a substitute for local agricultural diagnosis. Confirm symptoms with a local KVK or agriculture officer and verify current product registration and labels before applying any treatment.
