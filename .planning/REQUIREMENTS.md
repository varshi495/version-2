# Requirements: Plant Disease Recognition CNN (21-Class)

**Defined:** 2026-12-10
**Core Value:** Accurately classify leaf images across all 21 classes in `train/` and `valid/` using the modified CNN in `train_plant_diesease.ipynb`, with user-controlled training and reproducible evaluation outputs.

## v1 Requirements

Requirements for the 21-class notebook remake and evaluation readiness.

### CNN Architecture & Data Alignment

- [ ] **MODEL-01**: Notebook loads 21 classes from `train/` (`36,108` images) and `valid/` (`9,027` images) at `(128, 128, 3)` RGB resolution
- [ ] **MODEL-02**: Sequential CNN normalizes inputs via `Rescaling(1.0 / 255)`, applies `BatchNormalization()` across 5 conv blocks, and outputs 21 probabilities via `Dense(units=21, activation='softmax')`
- [ ] **MODEL-03**: Model compiles cleanly with `Adam(learning_rate=0.0001)` and `categorical_crossentropy` on GPU without starting training automatically

### Post-Training Evaluation & Exports

- [ ] **EVAL-01**: Notebook evaluates training and validation accuracy/loss and plots dynamic epoch curves (`range(1, len(history) + 1)`)
- [ ] **EVAL-02**: Notebook exports 21-class `classification_report.json`, confusion matrix, `training history`, and `trained_model.h5`

## v2 Requirements

Deferred to future milestone if needed.

### Serving & Refactoring

- **APP-01**: Streamlit web interface (`streamlit==1.22.0`) for interactive 21-class leaf disease prediction

## Out of Scope

| Feature | Reason |
|---------|--------|
| Automated agent-started training (`model.fit`) | User explicitly requested to start training manually |
| Extra `.py` modules or Streamlit scripts | User specified notebook-only training and evaluation |
| Additional datasets beyond the 21 classes | Current scope is fixed to the 21 classes in `train/` and `valid/` |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| MODEL-01 | Phase 1 | Pending |
| MODEL-02 | Phase 1 | Pending |
| MODEL-03 | Phase 1 | Pending |
| EVAL-01 | Phase 2 | Pending |
| EVAL-02 | Phase 2 | Pending |

**Coverage:**
- v1 requirements: 5 total
- Mapped to phases: 5
- Unmapped: 0 ✓

---
*Requirements defined: 2026-12-10*
*Last updated: 2026-12-10 after initialization*
