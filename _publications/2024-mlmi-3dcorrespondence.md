---
title: "Probabilistic 3D Correspondence Prediction from Sparse Unsegmented Images"
collection: publications
permalink: /publication/2024-mlmi-3dcorrespondence
excerpt: "SPI-CorrNet predicts 3D anatomical correspondences and estimates uncertainty from sparse image slices."
date: 2024-10-12
venue: 'MLMI MICCAI'
paperurl: 'https://arxiv.org/abs/2407.01931'
citation: 'K. Iyer, S.Y. Elhabian (2024). "Probabilistic 3D Correspondence Prediction from Sparse Unsegmented Images." <i>MLMI at MICCAI</i> 117-127.'
resources:
  - label: Code
    url: https://github.com/MedVIC-Lab/SPI-CorrNet-MLMI2024
  - label: Compare inputs
    url: /research/#anatomical-variation
figure: /images/research/uncertainty.jpg
figure_alt: "Plots comparing distance errors and predicted uncertainty using full volumes and orthogonal slices."
figure_caption: "The surface maps compare point-to-surface error (P2S) with estimated uncertainty (Ale) for the left atrium and liver. Adapted from my defense slides, slide 39."
---

We compared full scans, three perpendicular slices, and individual slices of the left atrium and liver. The full-volume model achieved the lowest distance errors. The three-slice model ranked second on both datasets and trained 1.5 times as fast in our experiments.

[Experimental results]({{ "/files/research/iyer-dissertation.pdf" | relative_url }}#page=106) · Chapter 7, pp. 96–97
