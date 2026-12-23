---
layout: page
title: Real2Sim2Real for Autonomous Robots
description: Rebuild the real site in simulation, prove the robot there, then bring it back to real hardware, from compact AMRs to multi-ton forklifts.
img: /assets/img/projects/sim2real.jpg
importance: 0
category: Robot Learning
featured: true
tldr: "Build the world from robot video, test the robot's own code in a digital twin, then drive it for real. Work at Guild Robotics, across two very different vehicles."
---

At **Guild Robotics** I work on **Real2Sim2Real**: turning a real site into a simulation, testing the robot there, and carrying what works back to the real machine. The robots range from a compact AMR to a multi-ton autonomous forklift, so mistakes are much cheaper to find in simulation.

{% include figure.liquid loading="eager" path="assets/img/projects/sim2real.jpg" alt="A warehouse shown half as a wireframe simulation and half as the real scene, with a forklift and a small mobile robot" class="img-fluid rounded z-depth-1" %}
<div class="caption">One warehouse, half simulated and half real. 3D illustration, not a Guild site or robot.</div>

## Try it

{% include sim2real_demo.liquid %}

<div class="caption">Click the floor to set a goal. Blue is the plan, green is what the robot actually drove. The slider adds steering lag, steering bias, and wheel slip.</div>

The planner here is Hybrid A\*, which only considers paths the vehicle can physically steer. At zero, the robot follows its plan closely. Turn the slider up and the same plan drifts, because the real vehicle no longer behaves like the one the planner assumed. That difference is the Sim2Real gap.

This is a small standalone demo made for this page. It is not Guild's software or data.

## The approach

1. **Real → Sim.** Reconstruct the real site as metric 3D Gaussian Splats from the robot's own video.
2. **Digital twin.** Model the vehicle in MuJoCo and run the robot's own code against it, software-in-the-loop.
3. **Plan and stress-test.** Run thousands of routes in simulation before the robot moves.
4. **Sim → Real.** Run on the robot with visual-inertial-wheel odometry on NVIDIA Jetson Orin.
5. **Learn.** Now in development: camera-based manipulation policies with Diffusion Policy and ACT.

## Results

| What | Result | Measured on |
| --- | --- | --- |
| Digital twin axle loads vs. spec | within ~1% | MuJoCo |
| Routes solved by the Hybrid A\* planner | 88% → 99% | 2,268 simulated routes |
| Reconstructed map vs. tape measure | within 1% | real site |
| Pose drift while parked | 98% lower | 9.6 km of recorded drives, replayed |

## Stack

MuJoCo · Isaac Sim · Hybrid A\* · 3D Gaussian Splatting · OKVIS2-X · NVIDIA Jetson Orin · Diffusion Policy · ACT

<script async src="{{ '/assets/js/sim2real-demo.js' | relative_url | bust_file_cache }}"></script>
