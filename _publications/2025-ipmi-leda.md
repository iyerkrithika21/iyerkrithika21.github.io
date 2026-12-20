---
title: "LEDA: Log-Euclidean Diffeomorphism Autoencoder for Efficient Statistical Analysis of Diffeomorphisms"
collection: publications
permalink: /publication/2024-ipmi-leda
excerpt: "LEDA learns a compact representation of the transformations that align brain images."
date: 2025-08-07
venue: 'IPMI, Part II'
paperurl: 'https://doi.org/10.1007/978-3-031-96625-5_22'
citation: 'K. Iyer, S. Elhabian, S. Joshi (2025). "LEDA: Log-Euclidean Diffeomorphism Autoencoder for Efficient Statistical Analysis of Diffeomorphisms." <i>IPMI 2025, Part II</i>, pp. 327–341.'
resources:
  - label: Preprint
    url: https://arxiv.org/abs/2412.16129
  - label: Code
    url: https://github.com/iyerkrithika21/MORPH_LER
  - label: Compare patterns
    url: /research/#leda
thumbnail: /images/research/leda-volume.jpg
---

In experiments with two-dimensional brain MRI slices, trained LEDA estimated the roots of a pair of deformation fields in 0.02 seconds. Our iterative PyTorch implementation took 2.3 seconds for one field. These timings refer to root estimation in that experiment.

[Methods and timing comparison]({{ "/files/research/iyer-dissertation.pdf" | relative_url }}#page=120) · Chapter 8, pp. 110–111

We also examined how the learned dimensions relate to age and normalized whole-brain volume.

{% include leda-comparison.html %}
