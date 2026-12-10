<!-- GSD:project-start source:PROJECT.md -->

## Project

**Plant Disease Recognition CNN (21-Class)**

A deep learning image classification project in `train_plant_diesease.ipynb` built with TensorFlow 2.10.1 / Keras on Windows GPU (NVIDIA RTX 3050). It remakes the custom 5-block Convolutional Neural Network to classify RGB leaf images into 21 crop disease and healthy classes across Corn, Potato, Rice, and Tomato datasets.

**Core Value:** Accurately classify leaf images across all 21 classes in `train/` and `valid/` using the modified CNN in `train_plant_diesease.ipynb`, with user-controlled training and reproducible evaluation outputs.

### Constraints

- **Execution Control**: Never start `model.fit()` automatically — user runs training manually in the notebook
- **Runtime**: Windows native GPU requires Python 3.10.21 + TensorFlow 2.10.1 + CUDA 11.8 / cuDNN 8.9 DLLs in `.venv`
- **Scope**: Modifications stay within `train_plant_diesease.ipynb` (no extra app/module scaffolding)

<!-- GSD:project-end -->

<!-- GSD:stack-start source:codebase/STACK.md -->

## Technology Stack

## Languages

- Python 3.10.21 - Deep learning model definition, data preprocessing, training, evaluation, and visualization in `train_plant_diesease.ipynb` (pinned to `.venv` kernel metadata `3.10.21`)
- Jupyter Notebook (`.ipynb`, nbformat 4.5) - Interactive execution and output storage in `train_plant_diesease.ipynb`
- JSON - Serialized evaluation metrics in `classification_report.json` (and duplicate `classification report.json`) and epoch metrics in `training history`
- Markdown - Project and dataset documentation in `README.md` and `dataset2/rice_leaf_disease_classification_india/README.md`

## Runtime

- Python 3.10.21 virtual environment located at `.venv/` (`Scripts/python.exe` on Windows)
- Jupyter / IPython kernel via `ipykernel` 7.3.0 (`ipython` 8.39.0, `jupyter_client` 8.10.0, `jupyter_core` 5.9.1)
- GPU Acceleration (installed in `.venv/` and documented in `README.md`): CUDA 11.8 (`nvidia-cuda-runtime-cu11==11.8.89`, `nvidia-cuda-nvrtc-cu11==11.8.89`, `nvidia-cublas-cu11==11.11.3.6`, `nvidia-cudnn-cu11==8.9.5.29`) targeting NVIDIA GeForce RTX 3050 Laptop GPU
- `pip` 26.3 (`requirements.txt` used for dependency declaration)
- Lockfile: Missing (no `requirements.lock`, `poetry.lock`, or `uv.lock`; exact versions are pinned for 8 packages in `requirements.txt`)

## Frameworks

- TensorFlow 2.10.1 (`tensorflow==2.10.1`) - Deep learning runtime, `tf.keras.utils.image_dataset_from_directory` data pipeline, `tf.keras.optimizers.Adam`, and tensor operations in `train_plant_diesease.ipynb`
- Keras 2.10.0 (bundled via `tensorflow.keras`) - Custom `Sequential` CNN model (`Conv2D`, `MaxPool2D`, `Dropout`, `Flatten`, `Dense`, `Input`) and HDF5 model serialization (`trained_model.h5`)
- Streamlit 1.22.0 (`streamlit==1.22.0`) - Declared in `requirements.txt` for web UI inference (no Streamlit `.py` application file exists in the repository yet)
- Not detected (no `pytest`, `unittest`, or test suite configuration present; model validation uses `model.evaluate()` and `sklearn.metrics.classification_report` in `train_plant_diesease.ipynb`)
- `ipykernel` (7.3.0 installed, unpinned in `requirements.txt`) - Notebook execution kernel
- `h5py` 3.16.0 (transitive in `.venv/`) - Reads and writes `trained_model.h5` (94,230,832 bytes)
- `pyarrow` 25.0.1 (transitive in `.venv/`) - Columnar Parquet support compatible with `dataset2/rice_leaf_disease_classification_india/data/train-00000-of-00001.parquet`

## Key Dependencies

- `tensorflow==2.10.1` - Core CNN training and inference engine in `train_plant_diesease.ipynb` (last TensorFlow 2.x release with native Windows GPU support)
- `scikit-learn==1.2.2` - Computes per-class precision, recall, F1-score, and support via `classification_report` in `train_plant_diesease.ipynb`
- `numpy==1.23.5` - Array operations backing TensorFlow 2.10 and scikit-learn
- `pandas==1.5.3` - Imported in `train_plant_diesease.ipynb` for tabular data handling
- `matplotlib==3.7.5` - Plots training vs. validation accuracy curves in `train_plant_diesease.ipynb`
- `seaborn==0.12.2` - Imported in `train_plant_diesease.ipynb` for statistical visualization
- `streamlit==1.22.0` - Declared in `requirements.txt` (intended frontend serving framework, currently unused in code)
- `librosa==0.9.2` - Declared in `requirements.txt` (audio processing library, currently unused in `train_plant_diesease.ipynb`)
- `pillow==12.3.0` - Image decoding backend used by TensorFlow/Keras image loaders (installed in `.venv/`)
- `protobuf==3.19.6` - TensorFlow 2.10 graph serialization dependency (installed in `.venv/`)
- `tensorboard==2.10.1` - Bundled with TensorFlow 2.10.1 in `.venv/` (not configured in `train_plant_diesease.ipynb`)
- `scipy==1.15.3` - Scientific computing backend for `scikit-learn` and `librosa` (installed in `.venv/`)
- `GitPython==3.2.1` - Installed in `.venv/` via `streamlit` dependencies

## Configuration

- Virtual environment configuration in `.venv/` (excluded from Git via `.gitignore`)
- No `.env` or `.env.*` files exist in the repository; no environment variables are read in `train_plant_diesease.ipynb`
- Git ignore rules in `.gitignore` exclude dataset directories (`Plant_Disease_Dataset/`, `.Plant_Disease_Dataset/`, `train/`, `valid/`, `test/`, `temp/`, `__MACOSX/`), virtual environments (`.venv/`, `venv/`), and Keras/HDF5 model weights (`train_model.h5`, `trained_model.h5`, `*.h5`, `*.keras`)
- Git LFS rules in `dataset2/.gitattributes` and `dataset2/rice_leaf_disease_classification_india/.gitattributes` track binary dataset and model extensions (`*.parquet`, `*.h5`, `*.jpg`, `*.png`, etc.)
- `requirements.txt` - 9 Python package entries (8 pinned with `==`, `ipykernel` unpinned)
- `train_plant_diesease.ipynb` - Defines input image shape `(128, 128, 3)`, batch size `32`, `Adam(learning_rate=0.0001)`, `categorical_crossentropy` loss, `10` training epochs, and model architecture (`7,842,762` trainable parameters)

## Platform Requirements

- OS: Windows (current workspace on PowerShell with `.venv\Scripts\Activate.ps1`; Linux/macOS supported per `README.md`)
- Python: 3.10 (`3.10.21` active in `.venv/`)
- Hardware: NVIDIA CUDA-capable GPU (documented as NVIDIA GeForce RTX 3050 Laptop GPU with CUDA 11.8 & cuDNN 8.9 in `README.md`) for ~170s/epoch training on 70,295 images
- Disk Space: Sufficient local storage for ~87,000+ images in `train/` and `valid/`, `dataset2/`, and ~94 MB `trained_model.h5`
- Local notebook execution (`train_plant_diesease.ipynb`) saving `trained_model.h5` to the repository root
- No production server, containerization (`Dockerfile`), or cloud deployment configuration is present; `streamlit==1.22.0` is provisioned in `requirements.txt` for local web serving

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

## Naming Patterns

- Use `snake_case` for new notebooks, serialized reports, and model weights: `train_plant_diesease.ipynb`, `classification_report.json`, `trained_model.h5`.
- Avoid spaces, missing extensions, and spelling typos present in legacy artifacts:
- Use standard uppercase names for repository documentation and config: `README.md`, `requirements.txt`, `.gitignore`.
- No custom Python functions or classes are defined; all logic executes as top-level notebook cells in `train_plant_diesease.ipynb`.
- Use `snake_case` when introducing helper functions (matching Keras/Python conventions).
- Use `snake_case` for dataset handles, model instances, metrics, and predictions in `train_plant_diesease.ipynb`:
- Fix spelling in future edits where legacy typos exist (`predicted_catrgories`, `true_catrgories` in `train_plant_diesease.ipynb`).
- No explicit Python type annotations (`typing` module) or custom `class` definitions are used anywhere in the repository.
- Tensor/dataset shapes rely on Keras `BatchDataset` and `tf.Tensor` runtime inference (e.g., `(None, 128, 128, 3)` image tensors and `(None, 38)` one-hot label tensors).

## Code Style

- No automated formatter (`black`, `ruff`, `autopep8`, `prettier`) is configured; no `.prettierrc*`, `pyproject.toml`, or `setup.cfg` files exist.
- Formatting in `train_plant_diesease.ipynb` is manual and mixes styles:
- Standardize new Python/notebook code on PEP 8 (4-space indentation, spaces after commas and around `=`, consistent double quotes).
- Not detected (no `.eslintrc*`, `ruff.toml`, `.flake8`, `pylintrc`, or pre-commit hooks exist).

## Import Organization

- Consolidate all imports into the top cell of `train_plant_diesease.ipynb` and remove unused imports (`pandas` and `seaborn` are imported in Cell 1 but never referenced; `streamlit==1.22.0` and `librosa==0.9.2` are listed in `requirements.txt` but unused).
- Not applicable (no module packages or `src/` tree; relative workspace directory paths `'train'` and `'valid'` are passed directly to `tf.keras.utils.image_dataset_from_directory`).

## Error Handling

- No `try`/`except` error handling, path assertions, or input validation exist in `train_plant_diesease.ipynb`.
- File I/O uses bare context managers without explicit encoding or parent-directory checks:
- Dataset loading assumes `train/` and `valid/` subdirectories exist relative to the notebook working directory (`d:\version 2`) and contain matching 38 class folders.
- Add explicit `pathlib.Path` existence checks and `encoding="utf-8"` when adding inference scripts, Streamlit UI code, or reusable modules.

## Logging

- Keras `model.fit()`, `model.evaluate()`, and `model.predict()` emit default `stdout` step/epoch progress streams captured in notebook cell outputs.
- Manual inspection relies on bare notebook expression outputs (`training_set`, `training_history.history`, `predicted_catrgories`, `true_catrgories`, `y_true`) and `print()` calls:
- No Python `logging` module or experiment tracker (TensorBoard, MLflow, Weights & Biases) is configured.

## Comments

- Inline `#` comments are minimal and mark section intent only (`# model evaluation onn training set`, `#record history`, `# Generate report dictionary`, `# Save to JSON`).
- Notebook structure relies primarily on Markdown heading cells (`##`, `###`, `####`) to separate pipeline phases:
- Not applicable (no functions, classes, or Python modules with docstrings exist).

## Function Design

- Pipeline stages are decomposed into short, single-purpose notebook cells (1–10 lines per cell) rather than functions.
- Convolutional blocks follow a repeated 3-layer cell pattern (`Conv2D(..., padding="same", activation="relu")`, `Conv2D(..., activation="relu")`, `MaxPool2D(pool_size=2, strides=2)`) across 5 filter stages (`32`, `64`, `128`, `256`, `512`).
- Hyperparameters are hardcoded literals inline in `train_plant_diesease.ipynb` (`image_size=(128, 128)`, `batch_size=32`, `learning_rate=0.0001`, `epochs=10`, `Dropout(0.25)`, `Dropout(0.4)`, `Dense(units=1500)`, `Dense(units=38)`).
- Extract repeated conv-block layers and hyperparameters into constants or helper functions when refactoring into `.py` modules.
- Notebook cells assign results to top-level global variables (`training_set`, `model`, `training_history`, `y_pred`, `y_true`) or display expression outputs directly.

## Module Design

- Not applicable (no Python package modules; `.ipynb` notebook is the sole executable artifact).
- Output artifacts written to repository root:
- Not applicable.

## Notebook Hygiene & Dependency Conventions

- `train_plant_diesease.ipynb` uses nbformat `4.5`, `.venv` Python `3.10.21` kernelspec (`python3`), and stores full cell outputs (including embedded base64 PNG plots and Keras logs).
- Cell execution counts run from `64` to `99`, with the final cell (`classification_report.json` export) left at `execution_count: null`; Keras auto-generated layer names (`sequential_3`, `conv2d_28`..`conv2d_37`, `dense_6`, `dense_7`) reflect multiple in-session model rebuilds.
- Always execute **Restart Kernel & Run All Cells** before committing notebook changes so execution counts start at `1` and all cells—including report generation—have verified outputs.
- Pin runtime packages with `==` (`tensorflow==2.10.1`, `numpy==1.23.5`, `pandas==1.5.3`, `matplotlib==3.7.5`, `seaborn==0.12.2`, `scikit-learn==1.2.2`, `streamlit==1.22.0`, `librosa==0.9.2`) alongside unpinned `ipykernel`.

<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

## System Overview

```text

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

- All pipeline stages—data ingestion, CNN construction, compilation, 10-epoch GPU training, evaluation, plotting, and artifact serialization—live sequentially in `train_plant_diesease.ipynb` (50 cells total).
- Directory-driven labeling: `tf.keras.utils.image_dataset_from_directory` infers the 38 class indices alphabetically from subdirectory names under `train/` and `valid/`.
- Custom VGG-inspired 5-stage convolutional feature extractor paired with a high-capacity `Dense(1500)` + `Dropout` classification head (`7,842,762` trainable parameters, 0 non-trainable).
- No modular Python source package (`src/`) or Streamlit application script exists yet, despite `streamlit==1.22.0` declared in `requirements.txt`.

## Layers

- Purpose: Streams batches of `(128, 128, 3)` `float32` RGB tensors and one-hot `(38,)` categorical labels from disk.
- Location: `train_plant_diesease.ipynb` (Cells 4, 6, 41) reading `train/` and `valid/`.
- Contains: `tf.keras.utils.image_dataset_from_directory` calls (`batch_size=32`, `image_size=(128, 128)`, `label_mode="categorical"`, `color_mode="rgb"`, `interpolation='bilinear'`).
- Depends on: Local filesystem class directories (`train/<class_name>/`, `valid/<class_name>/`).
- Used by: `model.fit`, `model.evaluate`, and `model.predict` in `train_plant_diesease.ipynb`.
- Purpose: Extracts hierarchical spatial features from `128x128` RGB leaf images and outputs 38-class softmax probabilities.
- Location: `train_plant_diesease.ipynb` (Cells 9–25).
- Contains: `tf.keras.models.Sequential` (`sequential_3`) composed of:
- Depends on: `tensorflow.keras.layers` and `tensorflow.keras.models`.
- Used by: Training and evaluation cells (Cells 24–49) and persisted to `trained_model.h5`.
- Purpose: Computes epoch accuracy curves, loss/accuracy metrics, and per-class precision/recall/F1 scores.
- Location: `train_plant_diesease.ipynb` (Cells 29–32, 35–49).
- Contains: `model.evaluate`, `matplotlib.pyplot` accuracy curve plotting, `model.predict` + `tf.argmax`, and `sklearn.metrics.classification_report`.
- Depends on: Trained `model`, `validation_set` / unshuffled `test_set` (loaded from `valid/`), `scikit-learn==1.2.2`, `matplotlib==3.7.5`.
- Used by: Produces `training history` and `classification_report.json`.

## Data Flow

### Primary Training & Evaluation Path

### Secondary Dataset Staging Flow (`dataset2/`)

- All runtime state (`training_set`, `validation_set`, `model`, `training_history`, `y_pred`) resides in Jupyter kernel memory during sequential notebook execution.
- Persistent state across sessions is stored on disk via `trained_model.h5`, `training history`, and `classification_report.json`.

## Key Abstractions

- Purpose: Encapsulates alternating `same`/`valid` `Conv2D` pairs and `MaxPool2D` downsampling blocks followed by dense classification layers.
- Examples: `train_plant_diesease.ipynb` (Cells 10–22).
- Pattern: Explicit imperative `model.add(...)` stacking without custom subclassed `tf.keras.Model` or reusable builder functions.
- Purpose: Streams batched `(128, 128, 3)` tensors lazily from class-named folders without loading 87,867 images into RAM.
- Examples: `train_plant_diesease.ipynb` (Cells 4, 6, 41).
- Pattern: Built-in `tf.keras.utils.image_dataset_from_directory` with `label_mode="categorical"`.

## Entry Points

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

### Monolithic Notebook Without Reusable Inference/App Modules

### Inconsistent & Duplicate Artifact Naming

## Error Handling

- No `try/except` blocks, path existence assertions, or schema validation exist in `train_plant_diesease.ipynb`.
- Missing dataset folders (`train/`, `valid/`) or corrupted images fail directly inside `tf.keras.utils.image_dataset_from_directory` or `model.fit`.

## Cross-Cutting Concerns

<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.agents/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-fast` for a trivial task inline, with no subagents and no PLAN.md
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
