---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# Coding Conventions

**Analysis Date:** 2026-12-10

## Naming Patterns

**Files:**
- Use `snake_case` for new notebooks, serialized reports, and model weights: `train_plant_diesease.ipynb`, `classification_report.json`, `trained_model.h5`.
- Avoid spaces, missing extensions, and spelling typos present in legacy artifacts:
  - `train_plant_diesease.ipynb` (misspelled `diesease`)
  - `classification report.json` (duplicate of `classification_report.json` with a space)
  - `training history` (space-separated filename with no `.json` extension)
- Use standard uppercase names for repository documentation and config: `README.md`, `requirements.txt`, `.gitignore`.

**Functions:**
- No custom Python functions or classes are defined; all logic executes as top-level notebook cells in `train_plant_diesease.ipynb`.
- Use `snake_case` when introducing helper functions (matching Keras/Python conventions).

**Variables:**
- Use `snake_case` for dataset handles, model instances, metrics, and predictions in `train_plant_diesease.ipynb`:
  - Datasets: `training_set`, `validation_set`, `test_set`
  - Model and history: `model`, `training_history`, `epochs`
  - Evaluation outputs: `train_loss`, `train_acc`, `valid_loss`, `valid_acc`, `class_name`, `y_pred`, `y_true`, `predicted_catrgories`, `true_catrgories`, `report_dict`
- Fix spelling in future edits where legacy typos exist (`predicted_catrgories`, `true_catrgories` in `train_plant_diesease.ipynb`).

**Types:**
- No explicit Python type annotations (`typing` module) or custom `class` definitions are used anywhere in the repository.
- Tensor/dataset shapes rely on Keras `BatchDataset` and `tf.Tensor` runtime inference (e.g., `(None, 128, 128, 3)` image tensors and `(None, 38)` one-hot label tensors).

## Code Style

**Formatting:**
- No automated formatter (`black`, `ruff`, `autopep8`, `prettier`) is configured; no `.prettierrc*`, `pyproject.toml`, or `setup.cfg` files exist.
- Formatting in `train_plant_diesease.ipynb` is manual and mixes styles:
  - Mixed single and double string quotes (`'train'`, `"inferred"`, `'categorical_crossentropy'`, `"relu"`).
  - Unspaced binary operators and commas in older cells (`learning_rate =0.0001`, `Flatten,Dropout`, `units=1500,activation='relu'`, `train_loss,train_acc`, `range(1,11)`, `tf.argmax(y_pred,axis=1)`).
  - Trailing/leading blank lines inside sequential model-building cells.
  - Multi-line formatted calls with 4-space indentation in later cells:
    ```python
    report_dict = classification_report(
        y_true,
        predicted_catrgories,
        target_names=class_name,
        output_dict=True
    )
    ```
- Standardize new Python/notebook code on PEP 8 (4-space indentation, spaces after commas and around `=`, consistent double quotes).

**Linting:**
- Not detected (no `.eslintrc*`, `ruff.toml`, `.flake8`, `pylintrc`, or pre-commit hooks exist).

## Import Organization

**Order:**
1. Core deep learning and visualization imports appear in Cell 1 of `train_plant_diesease.ipynb`:
   ```python
   import tensorflow as tf
   import matplotlib.pyplot as plt
   import pandas as pd
   import seaborn as sns
   ```
2. Model-building, serialization, and metric imports are currently placed inline immediately before the cells that use them:
   - Cell 5: `from tensorflow.keras.layers import Dense, Conv2D, MaxPool2D, Input, Flatten,Dropout` and `from tensorflow.keras.models import Sequential`
   - Cell 22 & Cell 32: `import json` (imported twice in separate cells)
   - Cell 30 & Cell 32: `from sklearn.metrics import classification_report` (imported twice in separate cells)
- Consolidate all imports into the top cell of `train_plant_diesease.ipynb` and remove unused imports (`pandas` and `seaborn` are imported in Cell 1 but never referenced; `streamlit==1.22.0` and `librosa==0.9.2` are listed in `requirements.txt` but unused).

**Path Aliases:**
- Not applicable (no module packages or `src/` tree; relative workspace directory paths `'train'` and `'valid'` are passed directly to `tf.keras.utils.image_dataset_from_directory`).

## Error Handling

**Patterns:**
- No `try`/`except` error handling, path assertions, or input validation exist in `train_plant_diesease.ipynb`.
- File I/O uses bare context managers without explicit encoding or parent-directory checks:
  ```python
  with open('classification_report.json', 'w') as f:
      json.dump(report_dict, f, indent=4)
  ```
- Dataset loading assumes `train/` and `valid/` subdirectories exist relative to the notebook working directory (`d:\version 2`) and contain matching 38 class folders.
- Add explicit `pathlib.Path` existence checks and `encoding="utf-8"` when adding inference scripts, Streamlit UI code, or reusable modules.

## Logging

**Framework:** `console` (`stdout` via `print()` and Keras progress bars)

**Patterns:**
- Keras `model.fit()`, `model.evaluate()`, and `model.predict()` emit default `stdout` step/epoch progress streams captured in notebook cell outputs.
- Manual inspection relies on bare notebook expression outputs (`training_set`, `training_history.history`, `predicted_catrgories`, `true_catrgories`, `y_true`) and `print()` calls:
  ```python
  print(train_loss,train_acc)
  print(valid_loss,valid_acc)
  print(classification_report(y_true,predicted_catrgories,target_names=class_name))
  print("Saved classification_report.json successfully!")
  ```
- No Python `logging` module or experiment tracker (TensorBoard, MLflow, Weights & Biases) is configured.

## Comments

**When to Comment:**
- Inline `#` comments are minimal and mark section intent only (`# model evaluation onn training set`, `#record history`, `# Generate report dictionary`, `# Save to JSON`).
- Notebook structure relies primarily on Markdown heading cells (`##`, `###`, `####`) to separate pipeline phases:
  - `## Importing libraries`
  - `## data preprocessing` / `### Training image preprocessing` / `## validation image preprocessing`
  - `## Building model` / `### building Convolution layer` / `#### output layer`
  - `## compiling model`
  - `## model training`
  - `## Model Evaluation`
  - `## Saving Model`
  - `## Accuracy visuailzation`
  - `## mertrics for model evaluation`

**JSDoc/TSDoc:**
- Not applicable (no functions, classes, or Python modules with docstrings exist).

## Function Design

**Size:**
- Pipeline stages are decomposed into short, single-purpose notebook cells (1–10 lines per cell) rather than functions.
- Convolutional blocks follow a repeated 3-layer cell pattern (`Conv2D(..., padding="same", activation="relu")`, `Conv2D(..., activation="relu")`, `MaxPool2D(pool_size=2, strides=2)`) across 5 filter stages (`32`, `64`, `128`, `256`, `512`).

**Parameters:**
- Hyperparameters are hardcoded literals inline in `train_plant_diesease.ipynb` (`image_size=(128, 128)`, `batch_size=32`, `learning_rate=0.0001`, `epochs=10`, `Dropout(0.25)`, `Dropout(0.4)`, `Dense(units=1500)`, `Dense(units=38)`).
- Extract repeated conv-block layers and hyperparameters into constants or helper functions when refactoring into `.py` modules.

**Return Values:**
- Notebook cells assign results to top-level global variables (`training_set`, `model`, `training_history`, `y_pred`, `y_true`) or display expression outputs directly.

## Module Design

**Exports:**
- Not applicable (no Python package modules; `.ipynb` notebook is the sole executable artifact).
- Output artifacts written to repository root:
  - `trained_model.h5` (HDF5 Keras model, gitignored via `.gitignore`)
  - `training history` (JSON dict of 10-epoch `loss`, `accuracy`, `val_loss`, `val_accuracy`)
  - `classification_report.json` (formatted JSON with `indent=4`; duplicated by `classification report.json`)

**Barrel Files:**
- Not applicable.

## Notebook Hygiene & Dependency Conventions

**Notebook State:**
- `train_plant_diesease.ipynb` uses nbformat `4.5`, `.venv` Python `3.10.21` kernelspec (`python3`), and stores full cell outputs (including embedded base64 PNG plots and Keras logs).
- Cell execution counts run from `64` to `99`, with the final cell (`classification_report.json` export) left at `execution_count: null`; Keras auto-generated layer names (`sequential_3`, `conv2d_28`..`conv2d_37`, `dense_6`, `dense_7`) reflect multiple in-session model rebuilds.
- Always execute **Restart Kernel & Run All Cells** before committing notebook changes so execution counts start at `1` and all cells—including report generation—have verified outputs.

**Dependencies (`requirements.txt`):**
- Pin runtime packages with `==` (`tensorflow==2.10.1`, `numpy==1.23.5`, `pandas==1.5.3`, `matplotlib==3.7.5`, `seaborn==0.12.2`, `scikit-learn==1.2.2`, `streamlit==1.22.0`, `librosa==0.9.2`) alongside unpinned `ipykernel`.

---

*Convention analysis: 2026-12-10*
