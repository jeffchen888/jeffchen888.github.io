---
title: LIVEPOINT
featured: 1
summary: >-
  Fully decentralized multi-robot navigation that remains safe and
  deadlock-free in cluttered environments using control barrier functions
  constructed directly from point clouds.
media:
  kind: video
  src: /media/livepoint/doorway.mp4
  poster: /media/livepoint/doorway-poster.webp
  width: 512
  height: 512
  ratio: 16/10
  ratioCompact: 1/1
  alt: >-
    Simulation: two robots pass one after the other through a narrow gap in a
    wall of obstacles without colliding.
  caption:
    label: Doorway · simulation
    text: Two robots must share one narrow gap without colliding or deadlocking.
page:
  description: >-
    LIVEPOINT: fully decentralized, safe, and deadlock-free multi-robot
    navigation in cluttered environments, using control barrier functions
    built directly from point clouds.
  affiliation: University of Virginia
  links:
    - { label: Original project site, url: "https://livepoint-uva.github.io/" }
  experiments:
    - kind: video
      src: /media/livepoint/doorway.mp4
      poster: /media/livepoint/doorway-poster.webp
      width: 512
      height: 512
      ratio: 1/1
      alt: >-
        Simulation: two robots pass one after the other through a narrow gap
        in a wall of obstacles without colliding.
      caption:
        label: Doorway
        text: Two robots must share one narrow gap without colliding or deadlocking.
    - kind: video
      src: /media/livepoint/intersection.mp4
      poster: /media/livepoint/intersection-poster.webp
      width: 512
      height: 512
      ratio: 1/1
      alt: >-
        Simulation: two robots on perpendicular paths cross at an intersection
        between obstacles; one adjusts its speed so both pass safely.
      caption:
        label: Intersection
        text: Two robots on crossing paths adjust their speeds so both get through safely.
  results:
    - value: "0"
      label: collisions or deadlocks in simulated doorway and intersection scenarios
    - value: "100%"
      label: success rate in settings where MPC, ORCA, and MPNet baselines fail
    - value: "35%"
      label: smoother than the baselines in the doorway environment
  figures:
    - kind: image
      src: ../../assets/livepoint/velocity-profile.png
      ratio: 1471/571
      alt: >-
        Velocity profiles of both robots over time in the doorway and
        intersection scenarios, showing speed adjustments around the
        bottleneck.
      caption:
        label: Velocity profiles
        text: >-
          Velocity profiles of both robots using the LIVEPOINT framework, shown
          before and after navigating through a doorway and an intersection,
          highlighting the velocity adjustments made to ensure safe and
          deadlock-free passage.
    - kind: image
      src: ../../assets/livepoint/liveness.png
      ratio: 1457/519
      alt: >-
        Liveness values over time with the liveness threshold and CBF boundary
        overlaid.
      caption:
        label: Liveness
        text: >-
          Liveness values computed at each time step, with liveness threshold
          and CBF boundary overlaid. Velocity perturbation is performed when
          liveness value falls below the liveness threshold.
  ogImage: /og/livepoint.png
---

Many multi-robot safety methods assume that each robot knows the exact state of
the agents and obstacles around it. Real robots instead perceive the world
through sensors such as LiDAR and depth cameras. LIVEPOINT constructs control
barrier functions directly from those point clouds, allowing each robot to
navigate safely using only its local observations and without a central
coordinator. When robots converge on the same narrow passage, a symmetric
interaction metric modulates their speeds to prevent deadlock.
