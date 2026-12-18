---
permalink: /
title: "Home"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am a postdoctoral researcher at [MMLab, The Chinese University of Hong Kong](https://mmlab.ie.cuhk.edu.hk/), working with Prof. [Wanli Ouyang](https://wlouyang.github.io/). My research focuses on embodied AI, 3D scene intelligence, multimodal foundation models, and AI for Science.
I completed my Ph.D. at the University of Science and Technology of China under Prof. [Yanyong Zhang](https://scholar.google.com/citations?user=qfbPQ1YAAAAJ&hl=en), with additional mentorship from [Jiajun Deng](https://djiajunustc.github.io/) during my doctoral studies. I also spent time working with [Tong He](https://tonghe90.github.io/) and Prof. [Wanli Ouyang](https://wlouyang.github.io/) at Shanghai AI Laboratory.

I develop perception, reasoning, planning, and evaluation methods for intelligent agents operating in complex scientific and physical environments, with an emphasis on transparent-object perception, long-horizon manipulation, and multi-agent coordination. 

## News

- **Dec 2026**: One paper has been accepted to **ICLR 2027**.
- **Dec 2026**: One paper has been accepted by **IEEE Robotics and Automation Letters (RA-L)**.
- **Dec 2026**: [ThinkAfford](https://arxiv.org/pdf/2608.10981), our work on affordance-centric reasoning for fine-grained 3D grounding in cluttered scenes, has been accepted to **AAAI 2027**.
- **Oct 2026**: [TrajWAM](https://kevingeng3.github.io/TrajWAM/), our trajectory-guided world action model for efficient dynamic robotic manipulation, is released on arXiv. [[Paper](https://arxiv.org/abs/2610.25763)] [[Code](https://github.com/KevinGeng3/TrajWAM)]
- **Aug 2026**: [LabDex](https://zhipeng-tang.github.io/LabDex/) is officially released as an open benchmark for scientific dexterous manipulation. [[Paper](https://arxiv.org/pdf/2608.18618)] [<a href="https://huggingface.co/datasets/serandt/LabDex" title="All-time downloads on Hugging Face" data-labdex-downloads>Dataset · 35K+ downloads</a>]
- **2026**: Trans2Occ, LabUtopia, LabBuilder, and several scientific embodied AI projects appeared across arXiv, NeurIPS, and ICML venues.
- **2025**: Joined The Chinese University of Hong Kong as a postdoctoral researcher.
- **2024**: Presented Agent3D-Zero at ECCV and published HVDistill in IJCV.

## Featured Project

<div class="featured-project">
  <a class="featured-project__image" href="https://zhipeng-tang.github.io/LabDex/" aria-label="LabDex project website">
    <img src="{{ '/images/labdex-overview.jpg' | relative_url }}" alt="LabDex overview showing real-world and simulation platforms, the task hierarchy, laboratory assets, teleoperation devices, and dataset scale" width="2539" height="1592" loading="lazy">
  </a>
  <div class="featured-project__description">
    <p class="featured-project__title"><a href="https://zhipeng-tang.github.io/LabDex/">LabDex: A Hierarchical Benchmark for Dexterous Manipulation in Laboratories</a></p>
    <p>Real-world and simulated laboratory manipulation, from atomic skills to long-horizon workflows.</p>
    <p><a href="https://arxiv.org/pdf/2608.18618">Paper</a> &middot; <a href="https://huggingface.co/datasets/serandt/LabDex" title="All-time downloads on Hugging Face" data-labdex-downloads>Dataset · 35K+ downloads</a></p>
  </div>
</div>

## Research Topics

- **Scientific embodied intelligence**: simulation, evaluation, perception, manipulation, and recovery for long-horizon laboratory procedures.
- **Transparent-object perception and manipulation**: 3D occupancy estimation, grasping, and collision-aware interaction for challenging lab objects.
- **3D multimodal reasoning and planning**: connecting vision-language models with spatial grounding, affordance reasoning, and robot motion planning.
- **3D representation learning**: unsupervised hybrid-view distillation and universal pre-training for point clouds, scene understanding, and autonomous driving.

## Publications

{% include publication-author-note.html %}

{% assign ordered_publications = site.publications | sort: "order" %}
<ul class="publication-list">{% for post in ordered_publications %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>

## Service and leadership

- Organizer, [Workshop on Scientific Multimodal Agents](https://waica2026.worldaic.com.cn/authors/workshop-multimodal-agents-science.html), World Artificial Intelligence Conference (WAIC) 2026.
- Conference reviewer for CVPR, ECCV, ACM Multimedia (ACM MM), IROS, and ICRA.
- Journal reviewer for IEEE Robotics and Automation Letters (RA-L), Neurocomputing, IEEE Transactions on Intelligent Transportation Systems (T-ITS), and IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI).

<script defer src="{{ '/assets/js/labdex-downloads.js' | relative_url }}"></script>
