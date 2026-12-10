# 🌿 Plant Disease Recognition & Kisan Lens

A 22-class plant leaf disease classification system built with **TensorFlow/Keras** and integrated into **Kisan Lens**, a multilingual web UI (**English**, **ಕನ್ನಡ**, **हिन्दी**) for **Corn**, **Potato**, **Rice (Paddy)**, and **Tomato**.

---

## ✨ Key Features

- **22-Class CNN Classifier (`trained_model.keras`):** Classifies 4 crops across healthy and diseased leaf classes with **95.94% validation accuracy** (macro F1: **0.96**) across 9,826 validation images.
- **Kisan Lens Web App (`ui/`):**
  - Upload a `JPG`, `PNG`, or `WebP` leaf photo (up to 10 MB) for local CNN inference (`POST /api/predict`).
  - Displays top prediction, confidence score, top-3 candidate matches, and automatic crop detection.
  - Full **English**, **Kannada**, and **Hindi** descriptions, symptoms, prevention, and management guidance for all 22 classes.
  - Shows generic CIB&RC active-ingredient/formulation names where an exact crop-and-target match is recorded (never inventing unverified matches or doses), plus links to official DPPQS/CIB&RC portals.
  - Stores detection history locally in the browser (`localStorage`) and includes a geolocation-based nearby agri-input store finder.
  - Includes the **Government Scheme Navigator** (`ui/schemes.html`) for exploring national farmer support schemes (`PM-KISAN`, `PMFBY`, `KCC`, `Soil Health Card`, `PMKSY`) and `myScheme.gov.in`.
- **Dual Server Support:** Run directly via Python (`ui/server.py`) or Node.js (`ui/server.js`, which auto-starts and proxies to the Python CNN worker).

---

## 📊 Dataset (`data/`)

The dataset contains **49,130** labeled leaf images split **80% train / 20% valid** across **22 classes**, plus **29** sample test images in `data/test/`:

| Crop | Classes | Train | Valid | Total |
|---|---:|---:|---:|---:|
| **Corn (maize)** | 4 | 7,316 | 1,829 | 9,145 |
| **Potato** | 3 | 5,702 | 1,426 | 7,128 |
| **Rice (Paddy)** | 5 | 7,941 | 1,986 | 9,927 |
| **Tomato** | 10 | 18,345 | 4,585 | 22,930 |
| **Total** | **22** | **39,304** | **9,826** | **49,130** |

### Supported 22 Classes
- **Corn (maize):** `Cercospora_leaf_spot Gray_leaf_spot`, `Common_rust_`, `Northern_Leaf_Blight`, `healthy`
- **Potato:** `Early_blight`, `Late_blight`, `healthy`
- **Rice:** `Bacterialblight`, `Blast`, `Brownspot`, `Tungro`, `healthy` *(healthy Rice images sourced from `Project-AgML/rice_disease_classification_bangladesh` augmented split)*
- **Tomato:** `Bacterial_spot`, `Early_blight`, `Late_blight`, `Leaf_Mold`, `Septoria_leaf_spot`, `Spider_mites Two-spotted_spider_mite`, `Target_Spot`, `Tomato_Yellow_Leaf_Curl_Virus`, `Tomato_mosaic_virus`, `healthy`

---

## 🧠 Model Architecture & Results

- **Framework:** TensorFlow `2.10.1` / Keras `Sequential`
- **Input:** `(128, 128, 3)` RGB (`[0, 255]` pixel values, scaled internally via `Rescaling(1.0 / 255)`)
- **Backbone:** 5 convolutional blocks (`32 → 64 → 128 → 256 → 512` filters), each using `Conv2D(same, relu)` → `BatchNormalization` → `Conv2D(valid, relu)` → `MaxPool2D(2×2)`
- **Classifier Head:** `Dropout(0.25)` → `Flatten()` → `Dense(1500, relu)` → `Dropout(0.4)` → `Dense(22, softmax)`
- **Parameters:** `7,822,714` total (`7,820,730` trainable, `1,984` non-trainable)
- **Training Setup:** `Adam(learning_rate=0.0001)`, `categorical_crossentropy`, `10` epochs, batch size `32`

### Performance (10 Epochs)
- **Epoch 10 Training:** `loss = 0.0625`, `accuracy = 97.93%` (`model.evaluate` on training split: `loss = 0.0283`, `accuracy = 98.98%`)
- **Validation (`9,826` images):** `val_loss = 0.1453`, `val_accuracy = 95.94%`, macro & weighted F1 = `0.96`
- **Training history:** Saved in [`models/training_history.json`](models/training_history.json)

---

## 📁 Project Structure

```text
d:\version 2
├── data/
│   ├── train/                        # 39,304 training images (22 classes)
│   ├── valid/                        # 9,826 validation images (22 classes)
│   └── test/                         # 29 sample test images
├── models/
│   ├── trained_model.keras           # Trained 22-class Keras model
│   ├── trained_model.h5              # HDF5 weights export
│   └── training_history.json         # Epoch loss & accuracy log
├── notebooks/
│   ├── train_plant_diesease.ipynb    # Model building, training & evaluation
│   └── test_plant_disease.ipynb      # Single-image OpenCV/Keras test notebook
├── ui/
│   ├── server.py                     # Python static + /api/predict inference server
│   ├── server.js                     # Node.js server with Python CNN worker proxy
│   ├── index.html                    # Kisan Lens leaf screening page
│   ├── schemes.html                  # Government Scheme Navigator page
│   ├── app.js                        # 22-class multilingual UI & inference client
│   ├── schemes.js                    # Scheme navigator logic & translations
│   ├── styles.css                    # Shared responsive styling
│   └── README.md                     # UI-specific notes
├── .gitignore
├── requirements.txt
└── README.md
```

---

## 🚀 Getting Started

### 1. Environment Setup (Python 3.10)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

> **Note on OpenCV (`cv2`):** [`notebooks/test_plant_disease.ipynb`](notebooks/test_plant_disease.ipynb) uses `cv2` alongside `tensorflow==2.10.1` and `numpy==1.23.5`. If installing OpenCV manually, pin `numpy==1.23.5` (e.g., `pip install "opencv-python==4.11.0.86" "numpy==1.23.5"`) so `numpy` is not upgraded to `2.x`.

### 2. Start the Web App (Kisan Lens)

**Option A — Python server (recommended, single process):**

```powershell
.\.venv\Scripts\python.exe ui\server.py
```

**Option B — Node.js server (auto-starts the Python CNN worker on port `8001`):**

```powershell
cd ui
node server.js
```

Open **`http://localhost:8000`** in your browser (`Ctrl+C` to stop).

### 3. Run Training or Test Notebooks

Open [`notebooks/train_plant_diesease.ipynb`](notebooks/train_plant_diesease.ipynb) or [`notebooks/test_plant_disease.ipynb`](notebooks/test_plant_disease.ipynb) in VS Code or Jupyter using the `.venv` kernel. Both notebooks auto-resolve `data/` and `models/` relative to the repository root.

### 4. Rebuild and Run the External 22-Class Test Set

The external test set contains two attributed images per class from PlantVillage and
public rice disease datasets:

```powershell
.\.venv\Scripts\python.exe scripts\build_external_test_dataset.py
.\.venv\Scripts\python.exe ui\server.py
```

In a second terminal:

```powershell
.\.venv\Scripts\python.exe scripts\test_external_dataset.py
```

Results are written to `data/test_external/test_report.json` and
`data/test_external/test_report.csv`. The dataset manifest records each source URL,
license, and source identifier.

---

## ⚠️ Disclaimer

Model predictions are automated visual screening guidance and are not a substitute for professional agronomic diagnosis. Confirm symptoms with a local KVK or agriculture officer and verify registered product labels before applying any treatment.
