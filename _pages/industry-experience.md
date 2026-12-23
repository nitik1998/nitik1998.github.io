---
layout: page
title: work experience
permalink: /industry-experience/
description: Real2Sim2Real robotics at Guild, ~3 years of full-time AI across healthcare, fintech, and autonomous driving, plus research roles during my studies.
nav: true
nav_order: 4
---

<div class="xp-intro">
  <p class="xp-lead"><strong>Roboticist and applied-AI engineer taking systems from simulation and research into the real world</strong>, across robotics, medical imaging, and fintech.</p>
  <p>I've worked across the full arc of bringing AI into the real world: the <strong>founding engineer</strong> who turns an open-ended brief into a deployed product, the <strong>research scientist</strong> who pushes models past the prior state of the art, and the <strong>technical lead</strong> who aligns engineering, clients, and compliance around delivery. My work spans robots where a simulated result has to hold up on real hardware, medical imaging where errors carry clinical weight, regulated fintech where systems must be trustworthy at scale, and autonomous driving where perception has to fail gracefully.</p>
  <p>What ties it together is a consistent operating mode: <strong>turning ambiguous, high-stakes problems into reliable systems</strong>, at the intersection of research rigor and engineering pragmatism — and a research foundation built through my studies at IIT Kanpur and now Johns Hopkins.</p>
  <p class="xp-seeking">Currently seeking <strong>Robotics and Applied Research</strong> roles and <strong>high-impact roles at early-stage startups</strong>.</p>
</div>

<h2 class="xp-section">$ ls ~/robotics</h2>

<div class="xp-timeline">

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/guild.svg' | relative_url }}" alt="Guild Robotics" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Applied Robotics Researcher</span> · <span class="xp-org">Guild Robotics</span><span class="xp-date">Aug 2026 – Present</span></div>
      <p class="xp-pitch">Real2Sim2Real autonomy and robot learning across form factors, from compact AMRs to multi-ton autonomous forklifts.</p>
      <ul>
        <li><strong>Sim2Real:</strong> Built a MuJoCo digital twin that runs the robot's own code software-in-the-loop, calibrated to within <strong>~1%</strong> of spec axle loads, to validate autonomy in simulation before deploying it on hardware.</li>
        <li><strong>Motion Planning:</strong> Raised route success from <strong>88% to 99%</strong> over 2,268 simulated routes with a Hybrid A* planner.</li>
        <li><strong>Real2Sim:</strong> Reconstructed real sites as 3D Gaussian Splats from robot video, within <strong>1%</strong> of tape measurements.</li>
        <li><strong>State Estimation:</strong> Deployed visual-inertial-wheel odometry (OKVIS2-X) on NVIDIA Jetson Orin across form factors.</li>
        <li>Cut stationary pose drift by <strong>98%</strong> on 9.6 km of recorded drives with a bundle-adjustment estimator.</li>
        <li>Benchmarked cuVSLAM, Photo-SLAM, and MapAnything against Isaac Sim ground truth and real robot data.</li>
        <li><strong>Robot Learning:</strong> Developing vision-based manipulation policies (Diffusion Policy, ACT) for Sim2Real transfer.</li>
      </ul>
    </div>
  </div>

</div>

<h2 class="xp-section">$ ls ~/full-time</h2>

<div class="xp-timeline">

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/swiffylabs.png' | relative_url }}" alt="Swiffylabs" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Lead AI Engineer</span> · <a class="xp-org" href="https://www.swiffylabs.com/" target="_blank" rel="noopener">Swiffylabs.ai</a><span class="xp-date">Jun 2024 – Jun 2025</span></div>
      <p class="xp-pitch">Led AI end-to-end at a venture-backed core-banking fintech.</p>
      <ul>
        <li>Took AI from a blank page to a shipping product — an AI-native banking stack with LLM agents and fraud detection that replaced legacy systems.</li>
        <li>Worked with clients and compliance to launch something new in a heavily regulated industry.</li>
        <li>Owned <strong>AI product management</strong> alongside the build — turning client banking workflows into a product roadmap and shipping against it.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/osfin.png' | relative_url }}" alt="Osfin.ai" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Founding AI Engineer</span> · <a class="xp-org" href="https://www.osfin.ai/" target="_blank" rel="noopener">Osfin.ai</a><span class="xp-date">Apr 2023 – Jun 2024</span></div>
      <p class="xp-pitch">Founding engineer at a Sequoia-backed FinOps startup automating financial operations.</p>
      <ul>
        <li>Launched <strong>financial-reconciliation</strong> products for high-stakes banking clients, built on LLM + OCR document-intelligence pipelines.</li>
        <li>Turned messy real-world documents and emails into structured, reliable data at scale.</li>
        <li>Worked at the <strong>intersection of product and engineering</strong> — owning product direction and the AI roadmap from idea to first customers.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/qure.png' | relative_url }}" alt="Qure.ai" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">AI Scientist, R&amp;D</span> · <a class="xp-org" href="https://www.qure.ai/" target="_blank" rel="noopener">Qure.ai</a><span class="xp-date">Sept 2022 – Mar 2023</span></div>
      <p class="xp-pitch">Medical 3D computer vision for early lung-cancer detection (qCT-Chest).</p>
      <ul>
        <li>Developed 3D detection and segmentation models for lung CT scans, improving on the prior state of the art.</li>
        <li>Built the training and data infrastructure that kept experiments fast and reproducible.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/moovita.png' | relative_url }}" alt="MooVita" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">AI Research Consultant</span> · <a class="xp-org" href="https://www.moovita.com/" target="_blank" rel="noopener">MooVita</a><span class="xp-date">Sept 2022 – Feb 2023</span></div>
      <p class="xp-pitch">Perception research for autonomous driving — fallback systems for when the main model fails.</p>
      <ul>
        <li>Built lightweight optical-flow fallbacks to keep the vehicle aware when deep models break down.</li>
        <li>Added explainability to the perception stack so failures could be understood, not just observed.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/itc.png' | relative_url }}" alt="ITC Limited" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Management Trainee &rarr; Manufacturing Manager</span> · <a class="xp-org" href="https://www.itcportal.com/" target="_blank" rel="noopener">ITC Limited</a><span class="xp-date">Jul 2022 – Sept 2022</span></div>
      <p class="xp-pitch">Selected for ITC's flagship management-leadership programme — 1 of 14 from the top IITs in a cohort of ~100.</p>
      <ul>
        <li>Rotated across supply-chain functions, then ran the floor as Manufacturing Manager at a biscuits factory.</li>
        <li>Left to follow a stronger pull toward robotics and early-stage startups.</li>
      </ul>
    </div>
  </div>

</div>

<h2 class="xp-section">$ ls ~/part-time</h2>

<div class="xp-timeline">

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/jhu.png' | relative_url }}" alt="Johns Hopkins Medicine" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Student Researcher</span> · <a class="xp-org" href="https://www.hopkinsmedicine.org/radiology" target="_blank" rel="noopener">Johns Hopkins Medicine</a><span class="xp-date">2025 – Present</span></div>
      <p class="xp-pitch">Deep learning for cardiac MRI at Johns Hopkins Medicine.</p>
      <ul>
        <li>Building models to automatically localize the coronary arteries, cutting the slow manual step of planning a scan.</li>
        <li>Working with Dr. Mike Schär, alongside my MSE in Robotics at JHU.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/iitk.png' | relative_url }}" alt="IIT Kanpur" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Student Researcher &amp; Team Lead</span> · <a class="xp-org" href="https://www.iitk.ac.in/" target="_blank" rel="noopener">IIT Kanpur</a><span class="xp-date">2018 – 2022</span></div>
      <p class="xp-pitch">Robotics research and team leadership in autonomous vehicles.</p>
      <ul>
        <li>Researched perception, SLAM, and motion planning for outdoor autonomous vehicles under <strong>Dr. Mangal Kothari</strong>.</li>
        <li>Led a large student team to a top finish at the world's premier autonomous-vehicle competition.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/unilever.png' | relative_url }}" alt="Hindustan Unilever" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Leadership Intern (ULIP)</span> · <a class="xp-org" href="https://www.unilever.com/" target="_blank" rel="noopener">Hindustan Unilever</a><span class="xp-date">Apr 2020 – Jun 2020</span></div>
      <p class="xp-pitch">Selective leadership internship across operations.</p>
      <ul>
        <li>Studied warehouse operations and pitched an automation strategy to senior leadership.</li>
      </ul>
    </div>
  </div>

  <div class="xp-node">
    <div class="xp-marker"><img src="{{ '/assets/img/logos/iiith.png' | relative_url }}" alt="IIIT Hyderabad" /></div>
    <div class="xp-content">
      <div class="xp-head"><span class="xp-role">Visiting Research Intern</span> · <a class="xp-org" href="https://robotics.iiit.ac.in/" target="_blank" rel="noopener">IIIT Hyderabad (RRC)</a><span class="xp-date">May 2019 – Jul 2019</span></div>
      <p class="xp-pitch">Research internship on autonomous UAV navigation.</p>
      <ul>
        <li>Worked under <strong>Prof. K. Madhava Krishna</strong> — fusing camera, IMU, and GPS for localization and building 3D maps for real-time path planning.</li>
      </ul>
    </div>
  </div>

</div>
