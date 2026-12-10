# Plant Disease Recognition CNN (21-Class)

## What This Is

A deep learning image classification project in `train_plant_diesease.ipynb` built with TensorFlow 2.10.1 / Keras on Windows GPU (NVIDIA RTX 3050). It remakes the custom 5-block Convolutional Neural Network to classify RGB leaf images into 21 crop disease and healthy classes across Corn, Potato, Rice, and Tomato datasets.

## Core Value

Accurately classify leaf images across all 21 classes in `train/` and `valid/` using the modified CNN in `train_plant_diesease.ipynb`, with user-controlled training and reproducible evaluation outputs.

## Requirements

### Validated

- ✓ Python 3.10.21 `.venv` configured with TensorFlow 2.10.1 and CUDA 11.8 / cuDNN 8.9 GPU acceleration — existing
- ✓ 21-class directory dataset prepared in `train/` (36,108 images) and `valid/` (9,027 images) — existing
- ✓ CNN architecture modified in `train_plant_diesease.ipynb` with `Rescaling(1.0 / 255)`, `BatchNormalization`, and `Dense(units=21, activation='softmax')` output layer — existing

### Active

- [ ] Verify 21-class CNN model readiness, class label alignment, and post-training evaluation cells in `train_plant_diesease.ipynb` without auto-running training
- [ ] Support post-training evaluation (`model.evaluate`, dynamic epoch plotting, `classification_report.json`, confusion matrix, and `trained_model.h5` export) for 21 classes

### Out of Scope

- Automated agent-started training (`model.fit`) — user initiates training manually
- Streamlit web app or standalone `.py` inference server — user chose notebook-only training & evaluation
- Extra datasets beyond the 21 classes in `train/` and `valid/` — scope fixed to current 21 classes

## Context

- Codebase mapped in `.planning/codebase/` (2026-12-10).
- Originally trained on the 38-class Kaggle New Plant Diseases dataset; dataset was refocused to 17 Corn/Potato/Tomato classes combined with 4 extracted Hugging Face Indian Rice Leaf Disease classes (`Rice___Bacterialblight`, `Rice___Blast`, `Rice___Brownspot`, `Rice___Tungro`).
- Dataset directories (`train/`, `valid/`, `test/`, `Plant_Disease_Dataset/`) and `.h5`/`.keras` weights are gitignored to allow clean GitHub syncing.

## Constraints

- **Execution Control**: Never start `model.fit()` automatically — user runs training manually in the notebook
- **Runtime**: Windows native GPU requires Python 3.10.21 + TensorFlow 2.10.1 + CUDA 11.8 / cuDNN 8.9 DLLs in `.venv`
- **Scope**: Modifications stay within `train_plant_diesease.ipynb` (no extra app/module scaffolding)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Add `Rescaling(1.0 / 255)` + `BatchNormalization()` inside CNN | Normalizes pixel scale across mixed PlantVillage + Rice datasets and stabilizes convergence | — Pending |
| Set final output layer to `Dense(units=21, activation='softmax')` | Matches the 21 classes in `train/` and `valid/` | ✓ Good |
| Keep workflow notebook-only (no Streamlit app) | Matches user preference to focus solely on modifying and training the model | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-10 after initialization*
