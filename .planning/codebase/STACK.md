---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# Technology Stack

**Analysis Date:** 2026-12-10

## Languages

**Primary:**
- Python 3.10.21 - Deep learning model definition, data preprocessing, training, evaluation, and visualization in `train_plant_diesease.ipynb` (pinned to `.venv` kernel metadata `3.10.21`)

**Secondary:**
- Jupyter Notebook (`.ipynb`, nbformat 4.5) - Interactive execution and output storage in `train_plant_diesease.ipynb`
- JSON - Serialized evaluation metrics in `classification_report.json` (and duplicate `classification report.json`) and epoch metrics in `training history`
- Markdown - Project and dataset documentation in `README.md` and `dataset2/rice_leaf_disease_classification_india/README.md`

## Runtime

**Environment:**
- Python 3.10.21 virtual environment located at `.venv/` (`Scripts/python.exe` on Windows)
- Jupyter / IPython kernel via `ipykernel` 7.3.0 (`ipython` 8.39.0, `jupyter_client` 8.10.0, `jupyter_core` 5.9.1)
- GPU Acceleration (installed in `.venv/` and documented in `README.md`): CUDA 11.8 (`nvidia-cuda-runtime-cu11==11.8.89`, `nvidia-cuda-nvrtc-cu11==11.8.89`, `nvidia-cublas-cu11==11.11.3.6`, `nvidia-cudnn-cu11==8.9.5.29`) targeting NVIDIA GeForce RTX 3050 Laptop GPU

**Package Manager:**
- `pip` 26.3 (`requirements.txt` used for dependency declaration)
- Lockfile: Missing (no `requirements.lock`, `poetry.lock`, or `uv.lock`; exact versions are pinned for 8 packages in `requirements.txt`)

## Frameworks

**Core:**
- TensorFlow 2.10.1 (`tensorflow==2.10.1`) - Deep learning runtime, `tf.keras.utils.image_dataset_from_directory` data pipeline, `tf.keras.optimizers.Adam`, and tensor operations in `train_plant_diesease.ipynb`
- Keras 2.10.0 (bundled via `tensorflow.keras`) - Custom `Sequential` CNN model (`Conv2D`, `MaxPool2D`, `Dropout`, `Flatten`, `Dense`, `Input`) and HDF5 model serialization (`trained_model.h5`)
- Streamlit 1.22.0 (`streamlit==1.22.0`) - Declared in `requirements.txt` for web UI inference (no Streamlit `.py` application file exists in the repository yet)

**Testing:**
- Not detected (no `pytest`, `unittest`, or test suite configuration present; model validation uses `model.evaluate()` and `sklearn.metrics.classification_report` in `train_plant_diesease.ipynb`)

**Build/Dev:**
- `ipykernel` (7.3.0 installed, unpinned in `requirements.txt`) - Notebook execution kernel
- `h5py` 3.16.0 (transitive in `.venv/`) - Reads and writes `trained_model.h5` (94,230,832 bytes)
- `pyarrow` 25.0.1 (transitive in `.venv/`) - Columnar Parquet support compatible with `dataset2/rice_leaf_disease_classification_india/data/train-00000-of-00001.parquet`

## Key Dependencies

**Critical:**
- `tensorflow==2.10.1` - Core CNN training and inference engine in `train_plant_diesease.ipynb` (last TensorFlow 2.x release with native Windows GPU support)
- `scikit-learn==1.2.2` - Computes per-class precision, recall, F1-score, and support via `classification_report` in `train_plant_diesease.ipynb`
- `numpy==1.23.5` - Array operations backing TensorFlow 2.10 and scikit-learn
- `pandas==1.5.3` - Imported in `train_plant_diesease.ipynb` for tabular data handling
- `matplotlib==3.7.5` - Plots training vs. validation accuracy curves in `train_plant_diesease.ipynb`
- `seaborn==0.12.2` - Imported in `train_plant_diesease.ipynb` for statistical visualization
- `streamlit==1.22.0` - Declared in `requirements.txt` (intended frontend serving framework, currently unused in code)
- `librosa==0.9.2` - Declared in `requirements.txt` (audio processing library, currently unused in `train_plant_diesease.ipynb`)

**Infrastructure:**
- `pillow==12.3.0` - Image decoding backend used by TensorFlow/Keras image loaders (installed in `.venv/`)
- `protobuf==3.19.6` - TensorFlow 2.10 graph serialization dependency (installed in `.venv/`)
- `tensorboard==2.10.1` - Bundled with TensorFlow 2.10.1 in `.venv/` (not configured in `train_plant_diesease.ipynb`)
- `scipy==1.15.3` - Scientific computing backend for `scikit-learn` and `librosa` (installed in `.venv/`)
- `GitPython==3.2.1` - Installed in `.venv/` via `streamlit` dependencies

## Configuration

**Environment:**
- Virtual environment configuration in `.venv/` (excluded from Git via `.gitignore`)
- No `.env` or `.env.*` files exist in the repository; no environment variables are read in `train_plant_diesease.ipynb`
- Git ignore rules in `.gitignore` exclude dataset directories (`Plant_Disease_Dataset/`, `.Plant_Disease_Dataset/`, `train/`, `valid/`, `test/`, `temp/`, `__MACOSX/`), virtual environments (`.venv/`, `venv/`), and Keras/HDF5 model weights (`train_model.h5`, `trained_model.h5`, `*.h5`, `*.keras`)
- Git LFS rules in `dataset2/.gitattributes` and `dataset2/rice_leaf_disease_classification_india/.gitattributes` track binary dataset and model extensions (`*.parquet`, `*.h5`, `*.jpg`, `*.png`, etc.)

**Build:**
- `requirements.txt` - 9 Python package entries (8 pinned with `==`, `ipykernel` unpinned)
- `train_plant_diesease.ipynb` - Defines input image shape `(128, 128, 3)`, batch size `32`, `Adam(learning_rate=0.0001)`, `categorical_crossentropy` loss, `10` training epochs, and model architecture (`7,842,762` trainable parameters)

## Platform Requirements

**Development:**
- OS: Windows (current workspace on PowerShell with `.venv\Scripts\Activate.ps1`; Linux/macOS supported per `README.md`)
- Python: 3.10 (`3.10.21` active in `.venv/`)
- Hardware: NVIDIA CUDA-capable GPU (documented as NVIDIA GeForce RTX 3050 Laptop GPU with CUDA 11.8 & cuDNN 8.9 in `README.md`) for ~170s/epoch training on 70,295 images
- Disk Space: Sufficient local storage for ~87,000+ images in `train/` and `valid/`, `dataset2/`, and ~94 MB `trained_model.h5`

**Production:**
- Local notebook execution (`train_plant_diesease.ipynb`) saving `trained_model.h5` to the repository root
- No production server, containerization (`Dockerfile`), or cloud deployment configuration is present; `streamlit==1.22.0` is provisioned in `requirements.txt` for local web serving

---

*Stack analysis: 2026-12-10*
