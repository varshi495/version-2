# Roadmap: Plant Disease Recognition CNN (21-Class)

## Overview

Remake the custom CNN in `train_plant_diesease.ipynb` to classify leaf images across the 21 classes in `train/` and `valid/` (Corn, Potato, Rice, and Tomato), verify GPU build and compilation readiness without triggering training, and ensure post-training evaluation and metric exports support all 21 classes.

## Phases

- [ ] **Phase 1: 21-Class CNN Architecture & Readiness** - Update data inspection and CNN layers in `train_plant_diesease.ipynb` to output 21 classes and verify compilation on GPU without starting training
- [ ] **Phase 2: 21-Class Evaluation & Artifact Readiness** - Ensure post-training evaluation, dynamic epoch plotting, confusion matrix, and JSON/H5 exports work cleanly for 21 classes

## Phase Details

### Phase 1: 21-Class CNN Architecture & Readiness
**Goal**: Remake the CNN model in `train_plant_diesease.ipynb` to normalize input images and output 21 classes matching `train/` and `valid/`, verified ready for user-initiated training.
**Depends on**: Nothing (first phase)
**Requirements**: [MODEL-01, MODEL-02, MODEL-03]
**Success Criteria** (what must be TRUE):
  1. `train/` (`36,108` images) and `valid/` (`9,027` images) load 21 inferred classes in `train_plant_diesease.ipynb`
  2. Sequential CNN includes `Rescaling(1.0 / 255)`, `BatchNormalization()`, and `Dense(units=21, activation='softmax')`
  3. Model compiles on RTX 3050 GPU with `output_shape == (None, 21)` without automatically calling `model.fit()`
**Plans**: 1 plan

Plans:
- [ ] 01-01-PLAN.md — Audit and verify 21-class dataset alignment, Rescaling + BatchNormalization CNN architecture, and GPU compilation readiness in `train_plant_diesease.ipynb` without running `model.fit()`

### Phase 2: 21-Class Evaluation & Artifact Readiness
**Goal**: Ensure post-training evaluation, visualization, confusion matrix, and saved artifacts cleanly support the 21-class outputs once the user finishes training.
**Depends on**: Phase 1
**Requirements**: [EVAL-01, EVAL-02]
**Success Criteria** (what must be TRUE):
  1. Accuracy curve cell adapts dynamically to the executed epoch count without shape errors
  2. `classification_report.json`, confusion matrix, `training history`, and `trained_model.h5` support all 21 classes cleanly
**Plans**: TBD

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. 21-Class CNN Architecture & Readiness | 0/1 | Planned | - |
| 2. 21-Class Evaluation & Artifact Readiness | 0/TBD | Not started | - |
