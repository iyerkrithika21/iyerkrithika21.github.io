---
title: "Unsupervised Machine Learning Frameworks for Statistical Shape Modeling from Surfaces and Images"
collection: publications
permalink: /publication/2025-dissertation
date: 2025-05-01
venue: Ph.D. dissertation, University of Utah
excerpt: "How can we compare anatomy across people when we have surface meshes, partial scans, or the transformations that align images?"
paperurl: /files/research/iyer-dissertation.pdf
paper_label: Dissertation (PDF, 24 MB)
resources:
  - label: Defense slides (PDF, 11 MB)
    url: /files/research/iyer-defense.pdf
  - label: Interactive figures
    url: /research/#anatomical-variation
  - label: Software
    url: /cv/#research-software
citation: 'Krithika Ganesh Sundaram Iyer (2025). <i>Unsupervised Machine Learning Frameworks for Statistical Shape Modeling from Surfaces and Images</i>. Ph.D. dissertation, University of Utah.'
---
**Krithika Ganesh Sundaram Iyer**  
Ph.D. in Computing · Kahlert School of Computing, University of Utah · May 2025  
Advisor · Dr. Shireen Elhabian

My dissertation examines how to measure anatomical variation across a population. I developed unsupervised methods to identify corresponding locations on different organs, estimated how reliable those matches were, and studied how the transformations used to align images can reveal patterns of anatomical variation.

## Surfaces · Chapters 2–5

The heart illustrates a problem with modeling each structure independently. Its ventricles share a wall, and a model of either ventricle alone can miss changes in that interface. I developed methods to model the boundary jointly and to learn correspondences directly from surface meshes.

[Biventricular anatomy]({{ '/publication/2022-stacom-biventricular' | relative_url }}) · [Shared boundaries]({{ '/publication/2023-fbb-sharedboundaries' | relative_url }}) · [Mesh2SSM]({{ '/publication/2023-miccai-mesh2ssm' | relative_url }}) · [Mesh2SSM++]({{ '/publication/2025-arxiv-mesh2ssmpp' | relative_url }})

## Images · Chapters 6–7

SCorP uses information learned from surfaces to predict anatomical correspondences in unsegmented images. SPI-CorrNet extends this approach to sparse scans and estimates uncertainty at each predicted point.

[SCorP]({{ '/publication/2024-miua-scorp' | relative_url }}) · [SPI-CorrNet]({{ '/publication/2024-mlmi-3dcorrespondence' | relative_url }})

## Deformations · Chapters 8–9

A transformation that aligns two brain scans also describes where their structures differ. LEDA makes it possible to analyze these transformations across a population. MORPH-LER uses that information to guide registration and estimate a population atlas.

[LEDA]({{ '/publication/2024-ipmi-leda' | relative_url }}) · [MORPH-LER]({{ '/publication/2025-midl-morphler' | relative_url }})
