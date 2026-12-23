---
layout: page
title: Cardiac MRI Coronary Localization
description: Deep learning to automatically localize coronary arteries in cardiac MRI — research at Johns Hopkins Medicine.
img: /assets/img/projects/cardiac.jpg
importance: 1
category: Computer Vision & Perception
featured: true
github: https://github.com/jhu-cardiac-mri/cardiac-mri-coronary-localization
private: true # repo is private — show a "Private repo" badge, not a clickable Code link
tldr: "Deep learning to automatically localize coronary arteries in cardiac MRI — removing the slow, operator-dependent manual planning that coronary MR imaging needs today. Ongoing research at Johns Hopkins Medicine."
---

**Ongoing research at Johns Hopkins Medicine**, with [Dr. Mike Schär](https://profiles.hopkinsmedicine.org/provider/mike-schar/2777094), while I pursue my MSE in Robotics at JHU.

{% include figure.liquid loading="eager" path="assets/img/projects/cardiac.jpg" alt="3D heart with its coronary arteries highlighted and a point marked where each MRI slice crosses them" class="img-fluid rounded z-depth-1" %}
<div class="caption">The idea: find where each coronary artery crosses every MRI slice. 3D illustration, not patient data. Heart model: <a href="https://sketchfab.com/3d-models/realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089">Realistic Human Heart</a> by neshallads (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), arteries and slices added.</div>

## Problem

Coronary MR imaging requires careful, largely **manual localization and planning** of the coronary arteries before each scan — a slow, expertise-dependent step that introduces operator-to-operator variability and limits throughput.

## What I'm building

- **Deep-learning localization** of the coronary arteries directly from cardiac MRI, toward automated, reproducible scan planning.
- A pipeline for curating and preprocessing cardiac MR studies into model-ready data.
- Evaluation against expert annotations to quantify localization accuracy and robustness across patients.

## Role

**Student Researcher**, Johns Hopkins Medicine — model development, data pipelines, and evaluation, advised by Dr. Mike Schär.

## Stack

PyTorch · MONAI · medical image segmentation/localization · cardiac MRI
