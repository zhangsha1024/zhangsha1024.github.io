---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
published: false
redirect_from:
  - /resume
---

{% include base_path %}

## Research Profile

I am a postdoctoral researcher in embodied AI, 3D scene intelligence, multimodal foundation models, and AI for Science. My work develops perception, reasoning, planning, and evaluation methods for intelligent agents operating in complex scientific and physical environments, with an emphasis on transparent-object perception, long-horizon manipulation, and multi-agent coordination.

## Research Topics

- Scientific embodied intelligence and AI for laboratory environments.
- Transparent-object perception, 3D occupancy estimation, and robotic grasping.
- 3D multimodal grounding, affordance reasoning, and motion planning.
- Unsupervised 3D representation learning and universal pre-training for point clouds.
- Multimodal perception for autonomous driving.

## Academic Experience

- **Aug 2025 - Present**: Postdoctoral Researcher, [MMLab, The Chinese University of Hong Kong](https://mmlab.ie.cuhk.edu.hk/). Advisor: Prof. Wanli Ouyang.
- **Apr 2025 - Dec 2025**: Visiting Researcher, Shanghai Artificial Intelligence Laboratory. Collaborator: Dr. Dongzhan Zhou.
- **Aug 2023 - Dec 2024**: Intern Researcher, Shanghai AI Laboratory and University of Science and Technology of China. Advisors: Prof. Wanli Ouyang and Prof. Yanyong Zhang.
- **Aug 2022 - Aug 2023**: Intern Researcher, Shanghai AI Laboratory and University of Science and Technology of China. Advisors: Prof. Wanli Ouyang and Prof. Yanyong Zhang.

## Education

- **2020 - 2025**: Ph.D., Computer Science and Technology, University of Science and Technology of China. Advisor: Prof. Yanyong Zhang.
- **2016 - 2020**: B.Eng., Computer Science and Technology, University of Science and Technology of China.

## Publications

{% include publication-author-note.html %}

{% assign ordered_publications = site.publications | sort: "order" %}
<ul class="publication-list">{% for post in ordered_publications %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>

## Honors and Academic Service

- **2026**: Organizer, [Workshop on Scientific Multimodal Agents](https://waica2026.worldaic.com.cn/authors/workshop-multimodal-agents-science.html), World Artificial Intelligence Conference (WAIC).
- **2024**: Global Digital Technology Scholarship, University of Science and Technology of China.
- Conference reviewer: CVPR, ECCV, ACM Multimedia (ACM MM), IROS, and ICRA.
- Journal reviewer: IEEE Robotics and Automation Letters (RA-L), Neurocomputing, IEEE Transactions on Intelligent Transportation Systems (T-ITS), and IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI).
