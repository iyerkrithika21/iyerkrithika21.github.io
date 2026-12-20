---
layout: archive
title: Research
permalink: /research/
author_profile: true
---

How much can we learn about a child's developing brain from a portable MRI scan? At Children's National Hospital, I study how image quality affects what we can measure and how those measurements change as children grow.

[Jump to interactive figures](#anatomical-variation)

## Accessible pediatric neuroimaging

Portable ultra-low-field MRI can bring imaging closer to families who have limited access to conventional scanners. As part of the UNITY collaboration, I co-authored [research on enhancing pediatric MRI](https://echo.ismrm.org/program/ISMRM2026/at-a-glance/session/317) with Austin Tapp and colleagues. I’m particularly interested in whether enhanced images preserve the boundaries we use to measure brain structures.

[ISMRM 2026 oral presentation]({{ '/talks/2026-05-11-ismrm-neonatal-mri' | relative_url }}) · [Pediatric AI symposium]({{ '/talks/2026-05-28-vt-cnh-pediatric-ai' | relative_url }})

## Computational neurodevelopment

I study how infant brain volumes change across repeated scans. My collaborators and I are investigating whether combining these measurements with demographic information can help identify children at risk of later cognitive difficulties. A central question is how to distinguish developmental change from variation in the scans themselves.

[REI Week presentation]({{ '/talks/2026-04-21-cnmc-emerging-leaders-mixer' | relative_url }}) · [Infant brain growth collaboration](https://innovationdistrict.childrensnational.org/portable-mri-tools-track-infant-brain-growth-worldwide/) · [ISMRM 2026 poster abstract](https://echo.ismrm.org/abstracts/view/36e6fe2d-ff5c-44a4-9e1e-a619a4c887c8)

## Learning anatomical shape representations

To compare anatomy across people, we first need to identify matching locations. I developed methods that learn these correspondences from surface meshes and from medical images, including scans with only a few slices. My work also examines where the model is most uncertain about a match.

<figure class="study-figure">
  <img src="{{ '/images/research/mesh-correspondence.jpg' | relative_url }}" width="1092" height="246" alt="Three left atrial surfaces with colored points and lines connecting corresponding locations.">
  <figcaption>Mesh2SSM++ identifies the same region near a pulmonary vein in three different left atria. The connecting lines mark one example. <a href="{{ '/publication/2025-arxiv-mesh2ssmpp' | relative_url }}">Mesh2SSM++, Fig. 1</a></figcaption>
</figure>

[Mesh2SSM]({{ '/publication/2023-miccai-mesh2ssm' | relative_url }}) · [SCorP]({{ '/publication/2024-miua-scorp' | relative_url }}) · [SPI-CorrNet]({{ '/publication/2024-mlmi-3dcorrespondence' | relative_url }}) · [CranioRate]({{ '/publication/2026-cpcj-craniorate' | relative_url }})

## Statistical analysis of anatomical deformations

When we align two scans, the transformation between them describes how the anatomy differs. With LEDA, we learned a compact representation of those transformations. In MORPH-LER, we used patterns across a population to guide image registration and build an anatomical atlas.

[LEDA]({{ '/publication/2024-ipmi-leda' | relative_url }}) · [MORPH-LER]({{ '/publication/2025-midl-morphler' | relative_url }})

## Medical image synthesis and reconstruction

My collaborators and I study how to estimate skull anatomy from pediatric MRI. Our model generates a CT-like image and identifies cranial sutures, the seams between skull bones. In the BraTS challenge, we also studied how to reconstruct missing regions in brain MRI and segment tumors.

[MRI-to-CT synthesis]({{ '/publication/2025-arxiv-mri-to-ct' | relative_url }}) · [MRI inpainting]({{ '/publication/2025-arxiv-mri-inpainting' | relative_url }}) · [Tumor segmentation]({{ '/publication/2025-arxiv-brain-tumor-segmentation' | relative_url }})

<h2 id="anatomical-variation">Exploring anatomical variation</h2>

These examples from my [doctoral research]({{ '/publication/2025-dissertation' | relative_url }}) illustrate the three representations I discussed in my [ShapeMI keynote]({{ '/talks/2026-09-27-shapemi-keynote' | relative_url }}).

<div class="anatomy-grid">
  <section>
    <h3>Surfaces</h3>
    <p>How do two neighboring structures change shape together?</p>
    <figure class="study-figure" data-sequence="ventricles">
      <img loading="lazy" src="{{ '/images/research/ventricles.jpg' | relative_url }}" width="512" height="325" alt="Two ventricular surfaces, with colored points tracing both structures and their shared boundary.">
      <figcaption>The two ventricles share a wall. Modeling them together keeps the interface intact as the shape changes.</figcaption>
    </figure>
    <a href="{{ '/publication/2023-fbb-sharedboundaries' | relative_url }}">Shared boundaries</a>
  </section>
  <section>
    <h3>Images</h3>
    <p>Where does the model have the most difficulty predicting shape?</p>
    <figure class="study-figure" data-sequence="uncertainty">
      <img loading="lazy" src="{{ '/images/research/uncertainty.jpg' | relative_url }}" width="1106" height="672" alt="Plots and surface maps of prediction error and uncertainty for the left atrium and liver, comparing full volumes with three slices.">
      <figcaption>Compare surface error (P2S) with estimated uncertainty (Ale) using a full scan or three perpendicular slices.</figcaption>
    </figure>
    <a href="{{ '/publication/2024-mlmi-3dcorrespondence' | relative_url }}">SPI-CorrNet</a>
  </section>
  <section>
    <h3>Deformations</h3>
    <p>What distinguishes an anatomical atlas from an average image?</p>
    <figure class="study-figure" data-sequence="atlas">
      <img loading="lazy" src="{{ '/images/research/atlas.jpg' | relative_url }}" width="708" height="462" alt="Brain MR images comparing two starting images, the MORPH-LER atlases and a pixel-wise average.">
      <figcaption>Compare the outlines of the ventricles. Averaging pixel intensities without anatomical alignment blurs the boundaries.</figcaption>
    </figure>
    <a href="{{ '/publication/2025-midl-morphler' | relative_url }}">MORPH-LER</a>
  </section>
</div>

<h3 id="leda">How does a learned model represent variation?</h3>

With [LEDA]({{ '/publication/2024-ipmi-leda' | relative_url }}), we studied how patterns of brain anatomy relate to age and normalized whole-brain volume. Read each row from left to right to see how the model varies one pattern at a time.

{% include leda-comparison.html %}

[Research software]({{ '/cv/#research-software' | relative_url }}) · [Dissertation and defense slides]({{ '/publication/2025-dissertation' | relative_url }})

<script src="{{ '/assets/js/anatomy.js' | relative_url }}" defer></script>
