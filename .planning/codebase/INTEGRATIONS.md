---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# External Integrations

**Analysis Date:** 2026-12-10

## APIs & External Services

**Dataset Sources & Registries:**
- Kaggle Datasets - Primary 38-class plant leaf dataset (`New Plant Diseases Dataset`, `https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset`) documented in `README.md`
  - SDK/Client: None (manual archive download and extraction into `train/`, `valid/`, and `test/`)
  - Auth: None configured in repository
- HuggingFace Datasets - Rice leaf disease dataset repository (`https://huggingface.co/datasets/Project-AgML/rice_leaf_disease_classification_india`) cloned as a nested Git repository at `dataset2/rice_leaf_disease_classification_india/`
  - SDK/Client: Git + Git LFS (configured via `dataset2/rice_leaf_disease_classification_india/.gitattributes`)
  - Auth: Public dataset remote (`origin` in `dataset2/rice_leaf_disease_classification_india/.git/config`)
- AgML / Mendeley Data - Upstream indexing (`https://project-agml.github.io/`) and academic source (`doi: 10.17632/fwcj7stb8r.2`) referenced in `dataset2/rice_leaf_disease_classification_india/README.md`
  - SDK/Client: None (metadata reference only)
  - Auth: None

**Runtime External APIs:**
- None (all training and evaluation in `train_plant_diesease.ipynb` execute offline against local directories)
- Note: `google-auth`, `requests`, and `tensorflow-io-gcs-filesystem` exist in `.venv/` solely as transitive dependencies of `tensorflow==2.10.1` and `streamlit==1.22.0` and are not invoked by project code

## Data Storage

**Databases:**
- None (no SQL, NoSQL, or ORM layer; datasets are stored as directory-partitioned image files and a Parquet table)

**File Storage:**
- Local filesystem only:
  - `train/` - 38 class subdirectories (70,295 RGB leaf images per `README.md` and `train_plant_diesease.ipynb`)
  - `valid/` - 38 class subdirectories (17,572 RGB leaf images per `README.md`, `train_plant_diesease.ipynb`, and `classification_report.json`)
  - `test/` - 1 subdirectory (`test/test/` containing 33 test images)
  - `dataset2/` - Expanded local workspace containing `dataset2/train/` (21 class subdirectories across Corn, Potato, Rice, and Tomato), `dataset2/valid/` (21 class subdirectories), and `dataset2/test/` (empty)
  - `dataset2/rice_leaf_disease_classification_india/data/train-00000-of-00001.parquet` - HuggingFace Parquet dataset (5,932 examples across 4 classes: `Bacterialblight`, `Blast`, `Brownspot`, `Tungro`)
  - `trained_model.h5` - Local HDF5 serialized Keras model (94,230,832 bytes), gitignored via `.gitignore`
  - `training history` - JSON-serialized Keras `History.history` dictionary in repository root
  - `classification_report.json` and duplicate `classification report.json` - JSON-serialized scikit-learn per-class metrics in repository root

**Caching:**
- None (datasets are streamed directly from disk via `tf.keras.utils.image_dataset_from_directory` batches of 32 images with no `.cache()` or external store)

## Authentication & Identity

**Auth Provider:**
- None (no user accounts, login flows, tokens, or API authentication implemented)

## Monitoring & Observability

**Error Tracking:**
- None

**Logs:**
- Interactive notebook stdout logs from `model.fit()` and `model.evaluate()` embedded inside `train_plant_diesease.ipynb`
- Persistent metric snapshots written to `training history`, `classification_report.json`, and `classification report.json`
- Embedded `matplotlib` accuracy chart PNG inside `train_plant_diesease.ipynb`
- `tensorboard==2.10.1` is installed in `.venv/` with TensorFlow, but no `TensorBoard` callback or log directory is configured

## CI/CD & Deployment

**Hosting:**
- Local workstation execution only (`train_plant_diesease.ipynb`)
- `streamlit==1.22.0` is included in `requirements.txt` for future local or cloud app hosting, with no Streamlit entrypoint or deployment manifest present

**CI Pipeline:**
- None (no `.github/workflows/` or CI/CD configuration files detected)
- Source control remote: GitHub (`https://github.com/varshi495/version-2.git`), plus nested dataset remote on HuggingFace (`https://huggingface.co/datasets/Project-AgML/rice_leaf_disease_classification_india`) using Git LFS (`dataset2/.gitattributes`)

## Environment Configuration

**Required env vars:**
- None required (no environment variables are referenced in `train_plant_diesease.ipynb`)

**Secrets location:**
- Not applicable (no `.env`, `.env.*`, credential files, or key files exist in the repository)

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

---

*Integration audit: 2026-12-10*
