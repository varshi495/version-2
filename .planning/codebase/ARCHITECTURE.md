---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
<!-- refreshed: 2026-12-10 -->
# Architecture

**Analysis Date:** 2026-12-10

## System Overview

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                   Notebook Orchestration & Training Driver                  │
│                        `train_plant_diesease.ipynb`                         │
└──────────┬──────────────────────────────┬────────────────────────┬──────────┘
           │                              │                        │
           ▼                              ▼                        ▼
┌─────────────────────┐      ┌────────────────────────┐   ┌───────────────────┐
│  Image Data Loader  │      │   Sequential CNN Model │   │  Evaluation Layer │
│ `tf.keras.utils.    │─────▶│  5x (2xConv2D+MaxPool) │──▶│ `sklearn.metrics` │
│  image_dataset_from │      │  + Flatten + Dense(38) │   │ classification_   │
│  _directory`        │      │                        │   │ report            │
└──────────┬──────────┘      └────────────┬───────────┘   └─────────┬─────────┘
           │                              │                         │
           ▼                              ▼                         ▼
┌─────────────────────┐      ┌────────────────────────┐   ┌───────────────────┐
│  Directory Datasets │      │   Serialized Weights   │   │  Metrics & Logs   │
│ `train/` (70,295)   │      │   `trained_model.h5`   │   │ `training history`│
│ `valid/` (17,572)   │      │   (94.2 MB HDF5)       │   │ `classification_  │
│ `test/test/` (33)   │      │                        │   │  report.json`     │
└─────────────────────┘      └────────────────────────┘   └───────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Training & Evaluation Notebook | Loads datasets, builds 5-block VGG-style CNN, runs 10-epoch training, evaluates validation set, saves weights and reports | `train_plant_diesease.ipynb` |
| Training & Validation Corpora | Directory-per-class RGB leaf images (38 classes) consumed via Keras `image_dataset_from_directory` | `train/`, `valid/` |
| Unseen Test Corpus | Flat directory of 33 `.JPG` test images (not yet wired into an inference pipeline) | `test/test/` |
| Secondary Multi-Crop Dataset | Staged 21-class subset (Corn, Potato, Tomato + 4 Rice classes) sourced with Hugging Face Parquet rice data; not integrated into training | `dataset2/` |
| Serialized Model Artifact | Saved TensorFlow/Keras HDF5 model weights and graph (`7,842,762` params) | `trained_model.h5` |
| Training History Log | JSON-serialized Keras `History.history` dict (`loss`, `accuracy`, `val_loss`, `val_accuracy` for 10 epochs) | `training history` |
| Per-Class Evaluation Reports | JSON classification metrics (`precision`, `recall`, `f1-score`, `support`) across 38 classes (`17,572` validation samples) | `classification_report.json`, `classification report.json` |
| Dependency & Repo Config | Pinned Python dependencies (`tensorflow==2.10.1`, `streamlit==1.22.0`, etc.) and git ignore rules | `requirements.txt`, `.gitignore` |

## Pattern Overview

**Overall:** Monolithic Jupyter Notebook Deep Learning Pipeline (TensorFlow / Keras Sequential CNN)

**Key Characteristics:**
- All pipeline stages—data ingestion, CNN construction, compilation, 10-epoch GPU training, evaluation, plotting, and artifact serialization—live sequentially in `train_plant_diesease.ipynb` (50 cells total).
- Directory-driven labeling: `tf.keras.utils.image_dataset_from_directory` infers the 38 class indices alphabetically from subdirectory names under `train/` and `valid/`.
- Custom VGG-inspired 5-stage convolutional feature extractor paired with a high-capacity `Dense(1500)` + `Dropout` classification head (`7,842,762` trainable parameters, 0 non-trainable).
- No modular Python source package (`src/`) or Streamlit application script exists yet, despite `streamlit==1.22.0` declared in `requirements.txt`.

## Layers

**Data Ingestion & Preprocessing Layer:**
- Purpose: Streams batches of `(128, 128, 3)` `float32` RGB tensors and one-hot `(38,)` categorical labels from disk.
- Location: `train_plant_diesease.ipynb` (Cells 4, 6, 41) reading `train/` and `valid/`.
- Contains: `tf.keras.utils.image_dataset_from_directory` calls (`batch_size=32`, `image_size=(128, 128)`, `label_mode="categorical"`, `color_mode="rgb"`, `interpolation='bilinear'`).
- Depends on: Local filesystem class directories (`train/<class_name>/`, `valid/<class_name>/`).
- Used by: `model.fit`, `model.evaluate`, and `model.predict` in `train_plant_diesease.ipynb`.

**CNN Model Layer:**
- Purpose: Extracts hierarchical spatial features from `128x128` RGB leaf images and outputs 38-class softmax probabilities.
- Location: `train_plant_diesease.ipynb` (Cells 9–25).
- Contains: `tf.keras.models.Sequential` (`sequential_3`) composed of:
  - Input: `Input(shape=(128, 128, 3))`
  - Block 1 (`32` filters): `Conv2D(32, 3, padding="same", activation="relu")` -> `Conv2D(32, 3, activation="relu")` -> `MaxPool2D(2, 2)` → `(63, 63, 32)`
  - Block 2 (`64` filters): `Conv2D(64, 3, padding="same", activation="relu")` -> `Conv2D(64, 3, activation="relu")` -> `MaxPool2D(2, 2)` → `(30, 30, 64)`
  - Block 3 (`128` filters): `Conv2D(128, 3, padding="same", activation="relu")` -> `Conv2D(128, 3, activation="relu")` -> `MaxPool2D(2, 2)` → `(14, 14, 128)`
  - Block 4 (`256` filters): `Conv2D(256, 3, padding="same", activation="relu")` -> `Conv2D(256, 3, activation="relu")` -> `MaxPool2D(2, 2)` → `(6, 6, 256)`
  - Block 5 (`512` filters): `Conv2D(512, 3, padding="same", activation="relu")` -> `Conv2D(512, 3, activation="relu")` -> `MaxPool2D(2, 2)` → `(2, 2, 512)`
  - Classifier Head: `Dropout(0.25)` -> `Flatten()` `(2048,)` -> `Dense(1500, activation='relu')` -> `Dropout(0.4)` -> `Dense(38, activation='softmax')`.
- Depends on: `tensorflow.keras.layers` and `tensorflow.keras.models`.
- Used by: Training and evaluation cells (Cells 24–49) and persisted to `trained_model.h5`.

**Evaluation & Reporting Layer:**
- Purpose: Computes epoch accuracy curves, loss/accuracy metrics, and per-class precision/recall/F1 scores.
- Location: `train_plant_diesease.ipynb` (Cells 29–32, 35–49).
- Contains: `model.evaluate`, `matplotlib.pyplot` accuracy curve plotting, `model.predict` + `tf.argmax`, and `sklearn.metrics.classification_report`.
- Depends on: Trained `model`, `validation_set` / unshuffled `test_set` (loaded from `valid/`), `scikit-learn==1.2.2`, `matplotlib==3.7.5`.
- Used by: Produces `training history` and `classification_report.json`.

## Data Flow

### Primary Training & Evaluation Path

1. Load training dataset (`train/`, 70,295 images, 38 classes) and validation dataset (`valid/`, 17,572 images, 38 classes) as `BatchDataset` streams of shape `((None, 128, 128, 3), (None, 38))` (`train_plant_diesease.ipynb` Cells 4–7).
2. Construct `Sequential` CNN (`7,842,762` params) and compile with `Adam(learning_rate=0.0001)` and `categorical_crossentropy` (`train_plant_diesease.ipynb` Cells 10–25).
3. Fit model for `10` epochs (`2,197` steps/epoch): training accuracy reaches `0.9820` (`loss=0.0557`) and validation accuracy reaches `0.9573` (`val_loss=0.1439`, peak `val_accuracy=0.9711` at epoch 9) (`train_plant_diesease.ipynb` Cell 27).
4. Evaluate model on `training_set` (`acc=0.9851`) and `validation_set` (`acc=0.9573`), then persist HDF5 artifact to `trained_model.h5` and JSON metrics to `training history` (`train_plant_diesease.ipynb` Cells 29–36).
5. Reload `valid/` with `shuffle=False` as `test_set` (`550` batches), run `model.predict(test_set)` yielding `(17572, 38)` probability matrix, apply `tf.argmax`, and generate `classification_report` (`0.96` macro/weighted F1) saved to `classification_report.json` (`train_plant_diesease.ipynb` Cells 41–49).

### Secondary Dataset Staging Flow (`dataset2/`)

1. Hugging Face dataset `dataset2/rice_leaf_disease_classification_india/` stores 5,932 rice leaf images in `data/train-00000-of-00001.parquet` across 4 classes (`Bacterialblight`, `Blast`, `Brownspot`, `Tungro`).
2. Extracted/merged directory splits in `dataset2/train/` and `dataset2/valid/` combine 17 existing Corn/Potato/Tomato classes with the 4 `Rice___*` classes (`21` total classes).
3. `dataset2/` is currently unreferenced by `train_plant_diesease.ipynb` and awaits a dedicated training/re-head pipeline.

**State Management:**
- All runtime state (`training_set`, `validation_set`, `model`, `training_history`, `y_pred`) resides in Jupyter kernel memory during sequential notebook execution.
- Persistent state across sessions is stored on disk via `trained_model.h5`, `training history`, and `classification_report.json`.

## Key Abstractions

**Keras `Sequential` Layer Stack:**
- Purpose: Encapsulates alternating `same`/`valid` `Conv2D` pairs and `MaxPool2D` downsampling blocks followed by dense classification layers.
- Examples: `train_plant_diesease.ipynb` (Cells 10–22).
- Pattern: Explicit imperative `model.add(...)` stacking without custom subclassed `tf.keras.Model` or reusable builder functions.

**`tf.data.Dataset` Directory Pipeline (`BatchDataset`):**
- Purpose: Streams batched `(128, 128, 3)` tensors lazily from class-named folders without loading 87,867 images into RAM.
- Examples: `train_plant_diesease.ipynb` (Cells 4, 6, 41).
- Pattern: Built-in `tf.keras.utils.image_dataset_from_directory` with `label_mode="categorical"`.

## Entry Points

**Notebook Training & Evaluation Driver:**
- Location: `train_plant_diesease.ipynb`
- Triggers: Interactive execution in Jupyter Notebook / VS Code using the `.venv` Python `3.10.21` kernel (`ipykernel`).
- Responsibilities: End-to-end data loading, model construction, training, evaluation, plotting, and artifact export.

## Architectural Constraints

- **Threading / Compute:** Single-process Python/Jupyter execution offloading tensor operations to GPU via CUDA 11.8 / cuDNN 8.9 (NVIDIA GeForce RTX 3050 Laptop GPU per `README.md`), with `tf.data` batch streaming.
- **Global state:** Notebook cells mutate shared module-level variables (`model`, `training_set`, `validation_set`, `test_set`, `training_history`); out-of-order execution (note cell `execution_count` starts at `64`) creates stateful coupling (e.g., `sequential_3` naming from prior builds in the same kernel).
- **Fixed Output Head:** `Dense(units=38, activation='softmax')` hardcodes the 38-class Kaggle dataset taxonomy and cannot directly classify `dataset2/` (21 classes including 4 Rice classes) without replacing the output layer or retraining.
- **Unnormalized Pixel Scale:** Images enter the first `Conv2D` layer unscaled in `[0.0, 255.0]` `float32`; any inference script loading `trained_model.h5` must NOT divide pixel values by `255.0`, or predictions will break.

## Anti-Patterns

### Evaluating Validation Split as the Test Set

**What happens:** Cell 41 of `train_plant_diesease.ipynb` loads `'valid'` as `test_set = tf.keras.utils.image_dataset_from_directory('valid', ..., shuffle=False)` and computes `classification_report.json` against the validation set while `test/test/` (`33` images) remains unused.
**Why it's wrong:** Reusing validation data as the final test set leaks model selection bias into reported metrics and leaves inference on flat directory images (`test/test/`) untested.
**Do this instead:** Keep `valid/` strictly for validation/early stopping and build a separate inference script or notebook section that evaluates `test/test/` (or a held-out labeled test split).

### Monolithic Notebook Without Reusable Inference/App Modules

**What happens:** `requirements.txt` declares `streamlit==1.22.0` (and unused `librosa==0.9.2`, `seaborn==0.12.2`), yet zero `.py` modules exist; all model definition and evaluation code lives inside `train_plant_diesease.ipynb` where Cell 49 (`classification_report.json` export) is left unexecuted (`execution_count=None`).
**Why it's wrong:** Model inference, dataset configuration, and UI serving cannot be imported, unit-tested, or deployed cleanly from an `.ipynb` file.
**Do this instead:** Extract dataset config, preprocessing/inference helpers, and model builder functions into a `src/` Python package and keep notebooks/Streamlit apps as thin callers.

### Inconsistent & Duplicate Artifact Naming

**What happens:** The repo contains both `classification_report.json` and `classification report.json` (byte-identical duplicates), `training history` (no `.json` extension), misspelled `train_plant_diesease.ipynb`, and `.gitignore` listing `train_model.h5` alongside `trained_model.h5`.
**Why it's wrong:** Spaces and missing extensions complicate programmatic loading and CI tooling, while duplicate JSON files risk drifting out of sync.
**Do this instead:** Standardize on snake_case with explicit extensions (`classification_report.json`, `training_history.json`, `train_plant_disease.ipynb`, `trained_model.h5`) and remove duplicate artifacts.

## Error Handling

**Strategy:** Default Python/TensorFlow exception propagation inside notebook cells.

**Patterns:**
- No `try/except` blocks, path existence assertions, or schema validation exist in `train_plant_diesease.ipynb`.
- Missing dataset folders (`train/`, `valid/`) or corrupted images fail directly inside `tf.keras.utils.image_dataset_from_directory` or `model.fit`.

## Cross-Cutting Concerns

**Logging:** Interactive `stdout` streams from TensorFlow/Keras (`model.summary()`, epoch progress bars, `print()` statements) captured in notebook cell outputs, plus raw JSON dump to `training history`.
**Validation:** Implicit directory/image validation by Keras `image_dataset_from_directory`; no automated test suite or input shape/range assertions.
**Authentication:** None (local offline ML training workspace).

---

*Architecture analysis: 2026-12-10*
