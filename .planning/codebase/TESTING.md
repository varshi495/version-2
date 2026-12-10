---
last_mapped_commit: 4d8cfbe6fe511a157235c554a901b44c2776f266
last_mapped_at: 2026-12-10
---
# Testing Patterns

**Analysis Date:** 2026-12-10

## Test Framework

**Runner:**
- Not detected — no automated test runner (`pytest`, `unittest`, `tox`, `nose`) is installed in `requirements.txt` or configured in the repository.
- Validation and evaluation run interactively inside `train_plant_diesease.ipynb` using Keras `model.evaluate`, `model.predict`, and `sklearn.metrics.classification_report`.

**Assertion Library:**
- Not detected — no automated assertions exist; metrics are inspected visually via printed stdout and Matplotlib plots in `train_plant_diesease.ipynb`.

**Run Commands:**
```bash
# Activate virtual environment (Windows PowerShell)
.\.venv\Scripts\Activate.ps1

# Interactive training & evaluation (execute all cells in VS Code or Jupyter)
jupyter notebook train_plant_diesease.ipynb
```

## Test File Organization

**Location:**
- No software test suite directory (`tests/` or `test_*.py`) exists.
- The root `test/` directory (`test/test/`) is an image dataset split containing 33 `.JPG` leaf images (e.g., `AppleCedarRust1.JPG` through `TomatoYellowCurlVirus6.JPG`), not automated code tests.

**Naming:**
- Not detected for automated tests.
- Evaluation artifacts are stored in the repository root:
  - `classification_report.json` (243 lines, indented JSON)
  - `classification report.json` (exact byte-for-byte duplicate of `classification_report.json`)
  - `training history` (1-line JSON dictionary of epoch metrics)

**Structure:**
```text
d:\version 2\
├── train_plant_diesease.ipynb    # Contains model training, validation, and report generation
├── classification_report.json    # Scikit-learn per-class metrics on valid/ (17,572 images)
├── classification report.json    # Duplicate copy of classification_report.json
├── training history              # Serialized Keras History.history JSON (10 epochs)
├── train/                        # 38 class subdirectories (70,295 training images)
├── valid/                        # 38 class subdirectories (17,572 validation images)
└── test/test/                    # 33 flat .JPG images (unused by notebook)
```

## Test Structure

**Suite Organization:**
Model validation in `train_plant_diesease.ipynb` follows a 4-stage inline notebook workflow:
1. **In-training validation** (`model.fit` with `validation_data=validation_set`, 10 epochs):
   ```python
   training_history = model.fit(
       x=training_set,
       validation_data=validation_set,
       epochs=10
   )
   ```
2. **Scalar loss/accuracy evaluation** (`model.evaluate` on `training_set` and `validation_set`):
   ```python
   train_loss,train_acc = model.evaluate(training_set)
   print(train_loss,train_acc)

   valid_loss,valid_acc = model.evaluate(validation_set)
   print(valid_loss,valid_acc)
   ```
3. **Training curve visualization** (Matplotlib accuracy curve over epochs `1..10`):
   ```python
   epochs = [i for i in range(1,11)]
   plt.plot(epochs,training_history.history['accuracy'],label='Training accuracy')
   plt.plot(epochs,training_history.history['val_accuracy'],label='validation accuracy',color='red')
   plt.xlabel("no of epochs")
   plt.ylabel("Accuracy Result")
   plt.legend()
   plt.grid()
   plt.show()
   ```
4. **Deterministic per-class classification metrics** (`shuffle=False` dataset reload + `sklearn.metrics.classification_report`):
   ```python
   test_set = tf.keras.utils.image_dataset_from_directory(
       'valid',
       labels="inferred",
       label_mode="categorical",
       class_names=None,
       color_mode="rgb",
       batch_size=32,
       image_size=(128, 128),
       shuffle=False,
       interpolation='bilinear'
   )
   y_pred = model.predict(test_set)
   predicted_catrgories = tf.argmax(y_pred,axis=1)
   true_catrgories = tf.concat([ y for x,y in test_set], axis=0)
   y_true = tf.argmax(true_catrgories,axis=1)
   ```

**Patterns:**
- Always set `shuffle=False` when creating an evaluation dataset for `model.predict()` so predicted tensor indices align with concatenated ground-truth labels (`[y for x, y in test_set]`).
- Class label names are extracted directly from directory inference via `validation_set.class_names` (38 classes).

## Mocking

**Framework:** Not used.

**Patterns:**
- Not applicable — evaluation runs directly against full on-disk image datasets (`train/` and `valid/`) using GPU acceleration (NVIDIA GeForce RTX 3050 Laptop GPU per `README.md`).

**What to Mock:**
- When adding future unit tests for preprocessing or Streamlit inference, mock filesystem/image loading and `tf.keras.models.load_model` so tests run fast in CI without requiring the 87,867-image dataset or 94 MB `trained_model.h5`.

**What NOT to Mock:**
- Do not mock tensor shape transformations or `argmax` label mapping in integration smoke tests against a small synthetic RGB tensor `(1, 128, 128, 3)`.

## Fixtures and Factories

**Test Data:**
- Ground-truth splits reside on disk (gitignored via `.gitignore`):
  - `train/`: 70,295 RGB images across 38 class folders (`2,197` batches of size `32`).
  - `valid/`: 17,572 RGB images across 38 class folders (`550` batches of size `32`).
  - `test/test/`: 33 unlabelled `.JPG` images (filename-encoded labels such as `AppleCedarRust1.JPG`, `PotatoEarlyBlight1.JPG`, `TomatoYellowCurlVirus1.JPG`).
  - `dataset2/`: Separate untracked dataset folder (`rice_leaf_disease_classification_india/`, `train`, `valid`, `test`) not referenced by `train_plant_diesease.ipynb`.

**Location:**
- Dataset folders live at the repository root (`train/`, `valid/`, `test/test/`) and are excluded from version control in `.gitignore`.

## Coverage

**Requirements:** None enforced.

**View Coverage:**
- Not applicable (no code coverage tooling such as `coverage.py` or `pytest-cov` is configured).
- **Model Evaluation Coverage (Observed Results):**
  - `train_plant_diesease.ipynb` (Epoch 10 / `model.evaluate`):
    - Training set: `loss = 0.04553509131073952`, `accuracy = 0.9851198792457581` (`98.51%`)
    - Validation set: `loss = 0.14387597143650055`, `accuracy = 0.9573184847831726` (`95.73%`)
  - `training history` (peak validation epoch):
    - Epoch 9 achieved peak `val_accuracy = 0.9710903763771057` (`val_loss = 0.10044679045677185`) before Epoch 10 regressed to `0.9573184847831726` (`val_loss = 0.1438758373260498`).
  - `classification_report.json` (17,572 `valid/` images across 38 classes):
    - Overall `accuracy`: `0.96`; `macro avg` and `weighted avg` precision/recall/f1-score: `0.96`.
    - Weakest classes by F1-score: `Potato___Late_blight` (`0.88`, precision `0.80`), `Tomato___Late_blight` (`0.89`, recall `0.83`), `Tomato___Target_Spot` (`0.90`, precision `0.85`), `Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot` (`0.91`, recall `0.88`), `Tomato___Early_blight` (`0.91`), `Tomato___Septoria_leaf_spot` (`0.91`), `Apple___healthy` (`0.92`, recall `0.87`).
    - Note: `README.md` reports `Training Accuracy: ~96.7%` and `Validation Accuracy: ~96.0%`, which differs slightly from the final Epoch 10 `model.evaluate` numbers in `train_plant_diesease.ipynb` (`98.51%` / `95.73%`).

## Test Types

**Unit Tests:**
- Not used.

**Integration Tests:**
- Not used (no automated script loads `trained_model.h5` to verify end-to-end inference, class-index mapping, or `classification_report.json` generation).

**E2E Tests:**
- Not used (no `test/` holdout inference pipeline or Streamlit app tests exist, despite `streamlit==1.22.0` appearing in `requirements.txt`).

## Common Patterns & Evaluation Gaps

**Async Testing:**
- Not applicable (synchronous TensorFlow/Keras notebook execution).

**Error Testing:**
- Not implemented.

**Observed Evaluation & Testing Gaps:**
- **Holdout `test/` split is untested:** In `train_plant_diesease.ipynb` (lines 718–728), `test_set` loads `'valid'` rather than `'test'`, so the 33 images in `test/test/` are never evaluated and `classification_report.json` reflects validation-set performance only.
- **No model checkpointing / best-epoch retention:** Without `tf.keras.callbacks.ModelCheckpoint` or `EarlyStopping`, `model.save("trained_model.h5")` saves Epoch 10 (`val_accuracy: 0.9573`) instead of the best Epoch 9 weights (`val_accuracy: 0.9711`).
- **No confusion matrix:** Despite importing `seaborn as sns`, no confusion matrix is computed or plotted to diagnose class confusions (e.g., `Potato___Late_blight` precision `0.80` vs `Potato___healthy` precision `0.88`).
- **No random seed pinning:** Neither `tf.random.set_seed(...)` nor `seed=` in `image_dataset_from_directory` is set, making training runs non-deterministic.
- **Last cell unexecuted in saved notebook:** The cell writing `classification_report.json` (`train_plant_diesease.ipynb`, lines 928–951) has `execution_count: null`, leaving the saved notebook out of sync with the generated JSON file on disk.
- **No `trained_model.h5` reload verification:** Saved weights are not reloaded via `tf.keras.models.load_model("trained_model.h5")` and verified for input `(128, 128, 3)` / output `(38,)` shape compatibility.

---

*Testing analysis: 2026-12-10*
