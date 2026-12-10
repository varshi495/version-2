---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# Codebase Concerns

**Analysis Date:** 2026-12-10

## Tech Debt

**Monolithic Notebook-Only Workflow & Dirty Execution State:**
- Issue: All data loading, model definition, training, evaluation, and artifact export live inside a single 50-cell Jupyter notebook (`train_plant_diesease.ipynb`) with no modular `.py` source files, CLI, or inference entry point. Cell execution counts run from `64` to `99` and `model.summary()` prints `sequential_3` / `conv2d_28`..`conv2d_37` / `dense_6`..`dense_7`, showing repeated out-of-order runs in one kernel session; Cell 49 remains unexecuted (`execution_count: null`).
- Files: `train_plant_diesease.ipynb`
- Impact: Code cannot be imported, linted, unit-tested, or run non-interactively; saved outputs reflect stale/dirty kernel state, and embedded base64 PNG plots (`36,880` chars in Cell 38) bloat git diffs.
- Fix approach: Extract dataset loading, model architecture, training, and evaluation into modular `src/` Python scripts, strip notebook outputs before committing, and convert the notebook to a thin orchestration/visualization layer.

**Filename & Identifier Typos:**
- Issue: The primary notebook is misspelled as `train_plant_diesease.ipynb` ("diesease") and referenced verbatim in `README.md` (lines 77, 122). Inside the notebook, variables and headings contain typos (`predicted_catrgories` in Cells 43–44, 48–49; `true_catrgories` in Cells 45–46; `visuailzation` in Cell 37; `mertrics` in Cell 39), and the upstream dataset retains `Orange___Haunglongbing_(Citrus_greening)` in `classification_report.json` (line 92).
- Files: `train_plant_diesease.ipynb`, `README.md`, `classification_report.json`
- Impact: Breaks developer expectations, propagates typos into docs and downstream scripts, and risks label-lookup mismatches if human-corrected spellings (`Huanglongbing` in `README.md` line 34) are compared against folder/JSON keys.
- Fix approach: Rename `train_plant_diesease.ipynb` to `train_plant_disease.ipynb` via `git mv`, update `README.md`, fix variable names inside the notebook, and maintain an explicit class-name display mapping separate from raw directory labels.

**Duplicate & Extensionless Tracked Result Files:**
- Issue: `classification_report.json` and `classification report.json` are tracked byte-for-byte duplicates (both SHA-256 `1B1BB70E4A07B30144F86F7C45F99303258077A4203D498B938D7BC8060A4858`, 243 lines). Cell 36 also writes `training history` with a space and no `.json` extension.
- Files: `classification_report.json`, `classification report.json`, `training history`, `train_plant_diesease.ipynb`
- Impact: Confuses which report file is authoritative (Cell 49 only updates `classification_report.json`), and extensionless space-containing filenames break naive shell globs and MIME/editor associations.
- Fix approach: Delete `classification report.json` from git, rename `training history` to `training_history.json` (and update Cell 36), and store generated metrics in an ignored or clearly versioned `artifacts/` or `reports/` directory.

**Unused & Unsynced Dependencies:**
- Issue: `requirements.txt` pins `streamlit==1.22.0` (no Streamlit app exists) and `librosa==0.9.2` (an audio processing library unused anywhere in the project), leaves `ipykernel` unpinned, and omits the `nvidia-*-cu11` runtime packages actually installed in `.venv`.
- Files: `requirements.txt`
- Impact: Fresh installs pull heavy unused audio/UI dependencies while silently missing GPU runtime packages required for `tensorflow==2.10.1`.
- Fix approach: Remove `librosa` (and `streamlit` until an app exists), pin `ipykernel` or move dev tools to `requirements-dev.txt`, and document or separate CPU vs. GPU environment specs.

**`.gitignore` Coverage Gaps & Workspace Clutter:**
- Issue: `.gitignore` does not ignore `dataset2/`, `*.parquet`, `__pycache__/`, `.ipynb_checkpoints/`, or `.DS_Store`. While `dataset2/train/` and `dataset2/valid/` are incidentally matched by unanchored `train/` and `valid/` rules, `dataset2/.gitattributes` and `dataset2/rice_leaf_disease_classification_india/` (containing a `207.8 MB` Parquet file and a nested `.git/` directory) show as untracked in `git status`. An extraneous macOS extraction folder `__MACOSX/` also sits in the workspace root.
- Files: `.gitignore`, `dataset2/`, `__MACOSX/`
- Impact: Running `git add .` risks committing a `207.8 MB` binary Parquet file and nested git repository metadata into version control.
- Fix approach: Add `dataset2/`, `*.parquet`, `.ipynb_checkpoints/`, `__pycache__/`, and `.DS_Store` to `.gitignore`, and delete `__MACOSX/` locally.

## Known Bugs

**Validation Set Misused as Test Set in Evaluation:**
- Symptoms: Cells 41–49 compute final predictions, `classification_report`, and `classification_report.json` against `'valid'` (`17,572` images) while naming the variable `test_set`.
- Files: `train_plant_diesease.ipynb` (Cells 41–49), `classification_report.json`, `README.md` (lines 67–70)
- Trigger: Running Cells 41–49 as written.
- Workaround: None in code; `test/` is never evaluated, so reported precision/recall/F1 metrics reflect validation-set performance (the same split monitored during training) rather than an unseen hold-out test set.

**Broken `test/` Directory Structure for `image_dataset_from_directory`:**
- Symptoms: `test/` contains a double-nested `test/test/` folder holding 33 flat JPEG files named by prefix (`AppleCedarRust1.JPG`, `PotatoEarlyBlight1.JPG`, etc.) with zero class subdirectories, and `dataset2/test/` is completely empty (0 files).
- Files: `test/test/`, `dataset2/test/`
- Trigger: Passing `'test'` to `tf.keras.utils.image_dataset_from_directory(..., labels='inferred')` fails to infer the 38 class labels (PowerShell directory count returned `1` directory `'test'` under `test/`).
- Workaround: Write a custom filename-to-class-index parser for `test/test/` or reorganize `test/` into standard 38-class subdirectories.

**`README.md` Metric & Repository Structure Discrepancies:**
- Symptoms: `README.md` (lines 66–67) reports "Training Accuracy: ~96.7%" and "Validation Accuracy: ~96.0%", whereas `training history` and Cells 27–32 show epoch-10 training accuracy `0.9820` (`model.evaluate` `0.9851`), epoch-10 validation accuracy `0.9573`, and peak validation accuracy `0.9711` at epoch 9 (`classification_report.json` rounds `0.9573` to `0.96`). `README.md` lines 74–82 also omit tracked files `classification report.json` and `training history`.
- Files: `README.md`, `training history`, `classification_report.json`, `train_plant_diesease.ipynb`
- Trigger: Reading `README.md` alongside actual training outputs.
- Workaround: Reconcile `README.md` metrics directly with `training history` and `classification_report.json`, or regenerate metrics from a deterministic training run.

## Security Considerations

**Nested Git Repository & Large Binary Staging Risk:**
- Risk: `dataset2/rice_leaf_disease_classification_india/.git/` is a nested HuggingFace dataset Git repository inside an unignored subtree containing `dataset2/rice_leaf_disease_classification_india/data/train-00000-of-00001.parquet` (`207,795,551` bytes) and Git LFS `.gitattributes` rules. Accidental staging can corrupt git tracking or push massive binaries to GitHub.
- Files: `dataset2/rice_leaf_disease_classification_india/`, `dataset2/.gitattributes`, `.gitignore`
- Current mitigation: None in `.gitignore`; only manual avoidance of `git add .`.
- Recommendations: Immediately add `dataset2/` and `*.parquet` to `.gitignore` and keep external datasets outside the repository root or under explicit LFS/DVC management.

**Legacy HDF5 Model Serialization (`trained_model.h5`):**
- Risk: The trained artifact (`trained_model.h5`, `94.2 MB`) uses legacy Keras HDF5 format without integrity hashes or signature checks prior to `tf.keras.models.load_model()`.
- Files: `trained_model.h5`, `train_plant_diesease.ipynb` (Cell 34)
- Current mitigation: `trained_model.h5` is gitignored locally.
- Recommendations: Migrate to Keras v3 `.keras` or TensorFlow `SavedModel` format when upgrading frameworks, and verify SHA-256 checksums before loading externally fetched weights.

**Missing Inference Input Validation:**
- Risk: No inference or upload handler exists yet; future Streamlit/API code built directly against the model without MIME/size/dimension/channel checks would be vulnerable to malformed images, RGBA/grayscale channel mismatches, or memory exhaustion.
- Files: `requirements.txt` (`streamlit==1.22.0`), `train_plant_diesease.ipynb`
- Current mitigation: Not applicable (no serving code exists).
- Recommendations: Enforce strict file-type validation, max file-size caps, explicit RGB conversion, and `(128, 128, 3)` resizing before model inference.

## Performance Bottlenecks

**Parameter-Heavy `Flatten` → `Dense(1500)` Classifier Head:**
- Problem: `flatten_3` (`2,048` units) feeds `Dense(1500)` (`3,073,500` parameters), accounting for `39.2%` of the model's `7,842,762` total parameters and bloating `trained_model.h5` to `94.2 MB`.
- Files: `train_plant_diesease.ipynb` (Cells 18–20, Cell 25)
- Cause: Using `Flatten()` instead of `GlobalAveragePooling2D()` after the final `MaxPool2D` block (`(2, 2, 512)`).
- Improvement path: Replace `Flatten()` + `Dense(1500)` with `GlobalAveragePooling2D()` + a smaller `Dense` head (or a pretrained backbone like `MobileNetV2`/`EfficientNetB0`) to cut parameter count and model size substantially.

**Unoptimized `tf.data` Pipeline (`image_dataset_from_directory`):**
- Problem: Training takes ~166–175s per epoch (`76 ms/step` across `2,197` batches) over `70,295` training images.
- Files: `train_plant_diesease.ipynb` (Cells 4, 6, 27)
- Cause: `training_set` and `validation_set` omit `.prefetch(tf.data.AUTOTUNE)` (and optional `.cache()`), causing synchronous disk reads and image decoding between batches.
- Improvement path: Chain `.prefetch(tf.data.AUTOTUNE)` on both datasets (and `.cache()` if RAM permits or convert datasets to sharded TFRecords).

**Fixed 10-Epoch Training Without Best-Weight Checkpointing:**
- Problem: Epoch 10 degrades relative to epoch 9 (`val_loss` rises from `0.1004` to `0.1439`; `val_accuracy` drops from `0.9711` to `0.9573`), yet `model.save("trained_model.h5")` saves the overfitted final epoch.
- Files: `train_plant_diesease.ipynb` (Cells 27, 34), `training history`, `trained_model.h5`
- Cause: `model.fit(..., epochs=10)` runs without `ModelCheckpoint(save_best_only=True)`, `EarlyStopping`, or `ReduceLROnPlateau`.
- Improvement path: Add `ModelCheckpoint` monitoring `val_loss` and `EarlyStopping` with `restore_best_weights=True`.

## Fragile Areas

**Windows CUDA 11.8 / cuDNN 8.9 DLL Setup in `.venv`:**
- Files: `requirements.txt`, `README.md` (line 49), `.venv/Scripts/*.dll`, `.venv/Lib/site-packages/tensorflow/python/*.dll`
- Why fragile: `tensorflow==2.10.1` GPU acceleration currently relies on `nvidia-*-cu11` wheels (`nvidia-cublas-cu11`, `nvidia-cuda-runtime-cu11`, `nvidia-cudnn-cu11`, etc.) installed in `.venv` PLUS 20+ CUDA/cuDNN DLLs (`cudart64_110.dll`, `cudnn64_8.dll`, `cublas64_11.dll`, etc.) manually copied into both `.venv/Scripts/` and `.venv/Lib/site-packages/tensorflow/python/`. None of this is captured in `requirements.txt` or `README.md`.
- Safe modification: Do not recreate or upgrade `.venv` without backing up GPU DLL placement or documenting exact `PATH` / wheel copy steps; test `tf.config.list_physical_devices('GPU')` after any environment change.
- Test coverage: None.

**Implicit `[0, 255]` Pixel Scale Coupling (No `Rescaling` Layer):**
- Files: `train_plant_diesease.ipynb` (Cells 4, 6, 12–22, 41)
- Why fragile: `image_dataset_from_directory` yields raw `float32` pixels in `[0, 255]`, and the CNN has no `tf.keras.layers.Rescaling(1./255)` layer. Any inference code that divides image arrays by `255.0` will feed `[0, 1]` inputs into weights trained on `[0, 255]`, silently destroying accuracy.
- Safe modification: Either bake `Rescaling(1./255)` into the model on next retrain or centralize preprocessing in a shared helper that explicitly preserves `[0, 255]` `float32` inputs for the current `trained_model.h5`.
- Test coverage: None.

**Dataset Split & Format Mismatches Across Root vs. `dataset2/`:**
- Files: `train/`, `valid/`, `test/test/`, `dataset2/train/`, `dataset2/valid/`, `dataset2/test/`, `dataset2/rice_leaf_disease_classification_india/data/train-00000-of-00001.parquet`, `train_plant_diesease.ipynb` (Cell 22)
- Why fragile: Root `train/` and `valid/` contain `38` classes matching `Dense(units=38)`, whereas `dataset2/train/` and `dataset2/valid/` contain only `21` classes (`17` PlantVillage subset classes + `4` new classes: `Rice___Bacterialblight`, `Rice___Blast`, `Rice___Brownspot`, `Rice___Tungro`) and an empty `dataset2/test/`. Meanwhile, `dataset2/rice_leaf_disease_classification_india/` is a `5,932`-image HuggingFace Parquet dataset with short labels (`Bacterialblight`, `Blast`, `Brownspot`, `Tungro`) and only a `train` split. Pointing the notebook at `dataset2/` without updating `Dense(units=...)` and class mappings will crash at training or corrupt class indices.
- Safe modification: Parameterize dataset root path, `num_classes`, and explicit `class_names` manifest before switching datasets.
- Test coverage: None.

**Non-Deterministic Training & Zero Augmentation:**
- Files: `train_plant_diesease.ipynb` (Cells 4, 6, 27)
- Why fragile: No global random seeds (`tf.random.set_seed`, `np.random.seed`, `seed=` on dataset loaders) or data augmentation layers (`RandomFlip`, `RandomRotation`, `RandomZoom`) are configured, making runs non-reproducible and brittle on real-world rotated/uncentered leaf photos.
- Safe modification: Pin dataset/framework seeds and introduce training-only augmentation layers inside the model or `tf.data` pipeline.
- Test coverage: None.

## Scaling Limits

**Loose-File Filesystem Overhead (`87,867+` JPEGs):**
- Current capacity: `70,295` training + `17,572` validation JPEGs in root `train/` and `valid/`, plus `dataset2/` image folders and a `207.8 MB` Parquet file.
- Limit: Directory traversal, Windows NTFS metadata lookups, and per-epoch file open/close overhead slow down startup and epoch shuffling as crops/classes are added.
- Scaling path: Pack images into sharded TFRecords or WebDataset/Parquet streams with `tf.data` parallel interleaving.

**Low Input Resolution (`128x128`) & Closed-Set Softmax:**
- Current capacity: `128x128` RGB input across `38` mutually exclusive classes.
- Limit: Fine lesion symptoms blur at `128x128`, already causing weaker per-class metrics on visually similar blights/spots in `classification_report.json` (`Tomato___Late_blight` recall `0.83`, `Tomato___Target_Spot` precision `0.85`, `Potato___Late_blight` precision `0.80`, `Apple___healthy` recall `0.87`). Closed-set `softmax` also assigns high confidence to out-of-distribution non-leaf images or new diseases (e.g., `Rice___*` in `dataset2/`).
- Scaling path: Increase input resolution (e.g., `224x224`) with transfer learning, add confidence thresholding / unknown-class handling, and expand class taxonomy via a versioned label manifest.

## Dependencies at Risk

**`tensorflow==2.10.1`:**
- Risk: End-of-life release (last version supporting native Windows GPU; TF `2.11+` dropped native Windows CUDA support) with unpatched upstream vulnerabilities and strict `protobuf==3.19.6` / Python `3.10` caps.
- Impact: Blocks upgrading Python (`3.11+`), `numpy`, and `pandas`, and forces brittle manual CUDA `11.8` / cuDNN `8.9` DLL management on Windows.
- Migration plan: Containerize training on Linux (Docker/WSL2) using modern TensorFlow (`2.16+` / Keras 3) or PyTorch with CUDA `12.x`.

**`numpy==1.23.5`, `pandas==1.5.3`, `scikit-learn==1.2.2`:**
- Risk: Legacy pinned versions tied to `tensorflow==2.10.1` and Python `3.10`.
- Impact: Security/compatibility drift against modern tooling and wheels.
- Migration plan: Upgrade alongside the TensorFlow/Linux environment migration.

**`streamlit==1.22.0` & `librosa==0.9.2`:**
- Risk: Outdated (`streamlit==1.22.0` from 2023) and unused (`librosa==0.9.2` audio stack).
- Impact: Unnecessary install surface and transitive dependency conflicts (`numba`, `scipy`, `protobuf`).
- Migration plan: Remove `librosa` immediately; upgrade `streamlit` only when an inference UI is implemented.

## Missing Critical Features

**Standalone Inference Pipeline & Persisted Class Manifest:**
- Problem: There is no Python inference script, API, or Streamlit UI, and `class_names` is never exported as an ordered label array (`trained_model.h5` only outputs 38-element probability vectors).
- Blocks: End-user leaf diagnosis, reproducible batch prediction on `test/test/`, and deployment.

**True Hold-Out Test Evaluation & Confusion Matrix:**
- Problem: `test/test/` is unused, `dataset2/test/` is empty, and no confusion matrix is computed or saved.
- Blocks: Verifying real-world generalization outside the Kaggle `valid/` split.

**Automated Training Callbacks & Hyperparameter Config:**
- Problem: No `ModelCheckpoint`, `EarlyStopping`, `ReduceLROnPlateau`, or centralized config (`config.yaml`/`argparse`).
- Blocks: Safe unattended retraining on `dataset2/` or expanded crop datasets.

## Test Coverage Gaps

**Entire Repository Untested:**
- What's not tested: Dataset directory/class-count validation, model build and output shape `(None, 38)`, preprocessing `[0, 255]` range invariants, `trained_model.h5` load-and-predict smoke tests, `classification_report.json` schema integrity, and `dataset2/` Parquet/21-class ingestion.
- Files: `train_plant_diesease.ipynb` (no `tests/` directory or CI workflow exists)
- Risk: Silent regressions in class-index ordering, pixel normalization, or GPU environment setup go undetected until manual notebook runs fail or misclassify.
- Priority: High

---

*Concerns audit: 2026-12-10*
