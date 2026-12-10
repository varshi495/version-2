---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# Codebase Structure

**Analysis Date:** 2026-12-10

## Directory Layout

```text
version 2/
├── .git/                           # Git repository metadata (ignored)
├── .planning/                      # GSD planning and codebase analysis docs
│   └── codebase/                   # Architecture and structure documentation
├── .venv/                          # Python 3.10.21 virtual environment (gitignored)
├── __MACOSX/                       # macOS zip metadata artifact (gitignored)
│   └── Plant_Disease_Dataset/      # Resource fork stubs for test/, train/, valid/
├── dataset2/                       # Untracked 21-class dataset + Rice dataset submodule
│   ├── .gitattributes              # Git LFS rules for media/parquet/model binaries
│   ├── rice_leaf_disease_classification_india/  # Nested Hugging Face git repo (5,932 images)
│   │   ├── .git/                   # Nested git metadata
│   │   ├── .gitattributes          # Git LFS config
│   │   ├── README.md               # Dataset card & class counts (4 rice classes)
│   │   └── data/                   # Parquet archive (`train-00000-of-00001.parquet`)
│   ├── test/                       # Empty test directory (0 files)
│   ├── train/                      # 21 crop/disease class folders (Corn, Potato, Rice, Tomato)
│   └── valid/                      # 21 crop/disease class folders (matching `dataset2/train/`)
├── train/                          # Primary training dataset: 38 class folders (70,295 images) + `.DS_Store`
├── valid/                          # Primary validation dataset: 38 class folders (17,572 images) + `.DS_Store`
├── test/                           # Unseen test images directory (gitignored)
│   └── test/                       # 33 flat `.JPG` leaf images (no class subdirectories)
├── .gitignore                      # Ignores datasets, venvs, `__MACOSX/`, and `*.h5` / `*.keras`
├── README.md                       # Project overview, dataset guide, results, setup instructions
├── classification report.json      # Duplicate per-class metrics JSON (identical to `classification_report.json`)
├── classification_report.json      # Canonical scikit-learn classification report (38 classes, 17,572 support)
├── requirements.txt                # Pinned Python dependencies (TF 2.10.1, Streamlit 1.22.0, etc.)
├── train_plant_diesease.ipynb      # Main Jupyter notebook for data loading, CNN training & evaluation
├── trained_model.h5                # Saved 38-class Keras Sequential CNN weights (94.2 MB, gitignored)
└── training history                # JSON-formatted 10-epoch training/validation loss & accuracy log
```

## Directory Purposes

**Root (`d:\version 2/`):**
- Purpose: Hosts the primary Jupyter notebook, dependency manifest, documentation, and generated training/evaluation artifacts alongside local dataset directories.
- Contains: `.ipynb`, `.json`, `.txt`, `.md`, `.h5`, extensionless JSON log (`training history`), and dataset root folders.
- Key files: `train_plant_diesease.ipynb`, `requirements.txt`, `classification_report.json`, `trained_model.h5`, `training history`, `README.md`, `.gitignore`.

**`train/` and `valid/`:**
- Purpose: Primary 38-class supervised image classification splits from the Kaggle *New Plant Diseases Dataset* (`70,295` train images, `17,572` validation images).
- Contains: 38 subdirectories named `<Crop>___<Condition>` (spanning 14 crop species: Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Pepper bell, Potato, Raspberry, Soybean, Squash, Strawberry, Tomato) plus a `.DS_Store` file in each split root.
- Key files: Subdirectory names act as ground-truth class labels inferred by `tf.keras.utils.image_dataset_from_directory`.

**`test/` (`test/test/`):**
- Purpose: Holds unseen sample images for qualitative/real-world inference testing.
- Contains: Nested `test/test/` folder with 33 flat `.JPG` files (e.g., `AppleCedarRust1.JPG`, `AppleScab1.JPG`, `CornCommonRust1.JPG`). No class subdirectories.

**`dataset2/`:**
- Purpose: Untracked staging workspace for an expanded/subset 21-class dataset incorporating Indian rice leaf diseases alongside Corn, Potato, and Tomato classes.
- Contains:
  - `dataset2/train/` & `dataset2/valid/`: 21 class subdirectories each (`Corn_(maize)___*` [4], `Potato___*` [3], `Rice___Bacterialblight`, `Rice___Blast`, `Rice___Brownspot`, `Rice___Tungro` [4], `Tomato___*` [10]).
  - `dataset2/test/`: Empty placeholder directory.
  - `dataset2/rice_leaf_disease_classification_india/`: Nested git clone of the Hugging Face rice leaf dataset (`data/train-00000-of-00001.parquet`, `README.md`, `.gitattributes`).

**`.planning/codebase/`:**
- Purpose: Stores GSD codebase mapping documents consumed by planning and execution workflows.
- Contains: `ARCHITECTURE.md`, `STRUCTURE.md` (and sibling focus docs when mapped).

## Key File Locations

**Entry Points:**
- `train_plant_diesease.ipynb`: Main training, validation, model serialization, and evaluation notebook (run sequentially via `.venv` Python `3.10.21` kernel).

**Configuration:**
- `requirements.txt`: Python package pins (`tensorflow==2.10.1`, `numpy==1.23.5`, `pandas==1.5.3`, `matplotlib==3.7.5`, `seaborn==0.12.2`, `scikit-learn==1.2.2`, `streamlit==1.22.0`, `librosa==0.9.2`, `ipykernel`).
- `.gitignore`: Excludes `Plant_Disease_Dataset/`, `.Plant_Disease_Dataset/`, `.venv/`, `venv/`, `temp/`, `test/`, `train/`, `valid/`, `__MACOSX/`, `train_model.h5`, `trained_model.h5`, `*.h5`, `*.keras`.
- `dataset2/.gitattributes`: Git LFS tracking patterns for dataset archives, parquet files, weights, and images.

**Core Logic & Artifacts:**
- `train_plant_diesease.ipynb`: CNN architecture definition (`Sequential`, 5 conv blocks + `Dense(1500)` + `Dense(38)`), `Adam(1e-4)` compilation, 10-epoch training loop, and `classification_report` generation.
- `trained_model.h5`: Persisted Keras model artifact generated by Cell 34 (`model.save("trained_model.h5")`).
- `training history`: JSON metrics history dumped by Cell 36 (`json.dump(training_history.history, f)`).
- `classification_report.json`: Per-class precision, recall, F1, and support JSON generated by `sklearn.metrics.classification_report(..., output_dict=True)`.

**Documentation:**
- `README.md`: Project motivation, 38-class dataset breakdown, GPU/framework specs, and setup instructions.
- `dataset2/rice_leaf_disease_classification_india/README.md`: Rice dataset provenance, 4-class counts (`5,932` total), and BibTeX citation.

**Testing:**
- Automated test suite: Not detected (no `tests/` directory, `pytest` config, or `test_*.py` files).
- Manual evaluation: `train_plant_diesease.ipynb` Cells 29–32 (`model.evaluate`) and Cells 41–49 (`classification_report` on `valid/`).

## Naming Conventions

**Dataset Class Directories:**
- Triple-underscore separator between crop and condition: `<Crop_Name>___<Disease_or_healthy>` (e.g., `Apple___Apple_scab`, `Tomato___healthy`, `Rice___Bacterialblight`).

**Files (Target / Prescriptive Convention):**
- Use lowercase `snake_case` with explicit extensions for scripts, notebooks, reports, and serialized artifacts (e.g., `classification_report.json`, `requirements.txt`, `trained_model.h5`).
- Avoid spaces or missing extensions in new artifacts (existing exceptions: `classification report.json` and `training history`, plus notebook typo `train_plant_diesease.ipynb`).

**Directories:**
- Use lowercase split names (`train/`, `valid/`, `test/`) when preparing datasets for `tf.keras.utils.image_dataset_from_directory`.

## Where to Add New Code

**New Inference / Streamlit Web App:**
- Primary code: Create `app.py` (or `src/app.py`) at project root or under a new `src/` package (matching `streamlit==1.22.0` already in `requirements.txt`), loading `trained_model.h5` and class labels derived from `classification_report.json` or a dedicated `class_names.json`.

**New Training Pipelines (e.g., for `dataset2/` 21-class / Rice model):**
- Primary code: Place modular training scripts under `src/training/` (or a clearly named notebook `notebooks/train_dataset2.ipynb`) rather than overwriting `train_plant_diesease.ipynb` or `trained_model.h5`.
- Model outputs: Save new weights as `models/<model_name>.h5` (covered by `*.h5` in `.gitignore`).

**Reusable Preprocessing & Model Builders:**
- Shared helpers: Create `src/model.py` and `src/data.py` to separate CNN construction and `image_dataset_from_directory` configuration from notebooks and UI entry points.

**Tests:**
- Unit & smoke tests: Add a `tests/` directory (`tests/test_model.py`, `tests/test_inference.py`) using `pytest` to verify input/output shapes `(None, 128, 128, 3) -> (None, 38)` and preprocessing consistency.

## Special Directories

**`.venv/`:**
- Purpose: Local Python `3.10.21` virtual environment containing TensorFlow `2.10.1` and project packages.
- Generated: Yes (via `python -m venv .venv`).
- Committed: No (excluded in `.gitignore`).

**`__MACOSX/`:**
- Purpose: macOS archive resource-fork metadata extracted alongside the Kaggle dataset.
- Generated: Yes (archive extraction artifact).
- Committed: No (excluded in `.gitignore`).

**`dataset2/rice_leaf_disease_classification_india/.git/`:**
- Purpose: Embedded git metadata from cloning the Hugging Face dataset repository inside `dataset2/`.
- Generated: Yes (nested `git clone`).
- Committed: No (entire `dataset2/` is currently untracked; should be gitignored if datasets stay local).

---

*Structure analysis: 2026-12-10*
