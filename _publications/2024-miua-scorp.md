---
title: "SCorP: Statistics-informed dense correspondence prediction directly from unsegmented medical images"
collection: publications
permalink: /publication/2024-miua-scorp
excerpt: "SCorP learns from surfaces during training and predicts corresponding points directly from an unsegmented scan."
date: 2024-06-12
venue: 'MIUA'
paperurl: 'https://arxiv.org/abs/2404.17967'
citation: 'K. Iyer, J. Adams, S.Y. Elhabian (2024). "SCorP: Statistics-informed dense correspondence prediction directly from unsegmented medical images." <i>MIUA</i> 142-157.'
distinction: Best Paper Award
resources:
  - label: Code
    url: https://github.com/MedVIC-Lab/SCorP_MIUA2024
  - label: Video
    url: https://youtu.be/rC-lLwBazq0
  - label: Talk
    url: /talks/2024-07-24-miua-scorp
figure: /images/research/scorp.jpg
figure_alt: "Image slices and surface error maps for left atrial and liver predictions."
figure_caption: "SCorP and two comparison methods on left atrial and liver images. Colors show signed distance from the reference surface (Iyer, Adams and Elhabian, Fig. 6)."
---

We evaluated SCorP on the left atrium and liver. During training, paired images and surfaces teach the model which shape variations to expect. At inference, the model needs only the image.

**Oral presentation at MIUA 2024** · July 24, Manchester, United Kingdom. Best Paper in Medical Images and Computational Models.
