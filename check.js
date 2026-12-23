
(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const bg = new Image(); bg.src = 'assets/gym.png';
  const gooseImg = new Image(); gooseImg.src = 'assets/goose.png';
  // Bench-press girl's original static art plus the independently animated moving layer.
  // Frame 0 is rendered from the untouched original sprite to preserve the reference pose exactly.
  const benchpressTraineeImg = new Image();
  benchpressTraineeImg.src = 'assets/benchpress_trainee_static.png';
  // Aryadne Level 1 — complete user-corrected pose sprites (full 1672 x 941 canvas).
  // The animation now swaps whole sprites instead of transforming separate arm layers.
  const aryadneLevel1PoseImgs = [
    'assets/aryadne_l1_top.png',
    'assets/aryadne_l1_lowering.png',
    'assets/aryadne_l1_bottom.png',
    'assets/aryadne_l1_rising.png'
  ].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });
  // Aryadne Level 2 — four full-canvas sprites; only her physique is upgraded.
  const aryadneLevel2PoseImgs = [
    'assets/aryadne_l2_top.png',
    'assets/aryadne_l2_lowering.png',
    'assets/aryadne_l2_bottom.png',
    'assets/aryadne_l2_rising.png'
  ].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });
  // Aryadne Level 3 — four complete full-canvas sprites; equipment/rack positions
  // are kept on the same 1672 x 941 canvas and drawn in the existing station rectangle.
  const aryadneLevel3PoseImgs = [
    'assets/aryadne_l3_top.png',
    'assets/aryadne_l3_lowering.png',
    'assets/aryadne_l3_bottom.png',
    'assets/aryadne_l3_rising.png'
  ].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });
  // Aryadne Level 4 — approved medium-definition set with the same full-canvas
  // size and placement bounds as Levels 1–3.
  const aryadneLevel4PoseImgs = [
    'assets/aryadne_l4_top.png',
    'assets/aryadne_l4_lowering.png',
    'assets/aryadne_l4_bottom.png',
    'assets/aryadne_l4_rising.png'
  ].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });
  // Aryadne Level 5 — final-form four-frame set, transparent 1672 x 941 sprites.
  const aryadneLevel5PoseImgs = [
    'assets/aryadne_l5_top.png',
    'assets/aryadne_l5_lowering.png',
    'assets/aryadne_l5_bottom.png',
    'assets/aryadne_l5_rising.png'
  ].map(src => {
    const img = new Image();
    img.src = src;
    return img;
  });

  // Silver-haired runner — visual-only four-frame loop on the existing right treadmill.
  // Each transparent sprite is a full-scene 1672 x 941 layer, extracted from the approved
  // reversed GIF and aligned to the original gym background. Playback order is kept as supplied.
  const silverRunnerPoseImgs = [
    'assets/silver_runner_01.png',
    'assets/silver_runner_02.png',
    'assets/silver_runner_03.png',
    'assets/silver_runner_04.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });
  const silverRunner = { sortY: 455, frameDuration: 180, frameIndex: 0, frameClock: 0 };
  const benchpressStaticLayerImg = new Image();
  benchpressStaticLayerImg.src = 'assets/benchpress_static_layer.png';
  // Torso-fixed neck/shoulder bridge, extracted from the original artwork in the user-marked area.
  const benchpressRightShoulderNeckBridgeImg = new Image();
  benchpressRightShoulderNeckBridgeImg.src = 'assets/benchpress_right_shoulder_neck_bridge.png';

  // User-separated components: all remain on the original 1672 x 941 canvas.
  const benchpressLeftUpperImg = new Image();
  benchpressLeftUpperImg.src = 'assets/benchpress_left_upper_arm.png';
  const benchpressLeftForeImg = new Image();
  benchpressLeftForeImg.src = 'assets/benchpress_left_forearm.png';
  const benchpressRightUpperImg = new Image();
  benchpressRightUpperImg.src = 'assets/benchpress_right_upper_arm.png';
  const benchpressRightForeImg = new Image();
  benchpressRightForeImg.src = 'assets/benchpress_right_forearm.png';
  const benchpressBarHandsImg = new Image();
  benchpressBarHandsImg.src = 'assets/benchpress_bar_and_hands.png';

  // Frame 0 is the original, untouched sprite. Frames 1–3 use articulated arm layers.
  // The bar travel preserves the previously approved movement: 0, 8, 20, 12 pixels.
  // Aryadne's four-frame cycle has its own clock and independent stamina-scaled lift phase.
  const aryadneAnimation = { progress: 1, frameIndex: 0, holdTimer: 0.65, resumeState: 'holding' };

  const benchpressLimbRig = {
    left: {
      shoulder: { x: 1116, y: 668 },
      elbow: { x: 1110, y: 646 },
      wrist: { x: 1112, y: 615 },
      upperLength: 22.80350850198,
      foreLength: 31.06444913402,
      elbowSide: 'left'
    },
    right: {
      shoulder: { x: 1150, y: 710 },
      elbow: { x: 1194.5, y: 684 },
      wrist: { x: 1203.3, y: 654.5 },
      upperLength: 51.539791,
      foreLength: 30.78457405910,
      elbowSide: 'right'
    }
  };
  const machinePoseImgsL1 = [
    'assets/machine_left_occupied.png',
    'assets/machine_left_lift_2.png',
    'assets/machine_left_lift_3.png',
    'assets/machine_left_lift_4.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });

  const machinePoseImgsL2 = [
    'assets/gambit_level2_rest.png',
    'assets/gambit_level2_lift_early.png',
    'assets/gambit_level2_lift_mid.png',
    'assets/gambit_level2_lift_full.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });

  const level3StaticBaseImg = new Image();
  level3StaticBaseImg.src = 'assets/gambit_level3_static_base.png';

  const machinePoseImgsL3 = [
    'assets/gambit_level3_moving_rest.png',
    'assets/gambit_level3_moving_early.png',
    'assets/gambit_level3_moving_mid.png',
    'assets/gambit_level3_moving_full.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });

  const level4StaticBaseImg = new Image();
  level4StaticBaseImg.src = 'assets/gambit_level4_static_base.png';

  const machinePoseImgsL4 = [
    'assets/gambit_level4_moving_rest.png',
    'assets/gambit_level4_moving_early.png',
    'assets/gambit_level4_moving_mid.png',
    'assets/gambit_level4_moving_full.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });

  const level5StaticBaseImg = new Image();
  level5StaticBaseImg.src = 'assets/gambit_level5_static_base.png';

  const machinePoseImgsL5 = [
    'assets/gambit_level5_moving_rest.png',
    'assets/gambit_level5_moving_early.png',
    'assets/gambit_level5_moving_mid.png',
    'assets/gambit_level5_moving_full.png'
  ].map(src => { const img = new Image(); img.src = src; return img; });

  // Level 2 uses a tighter source crop. Level 3 art fills its full square source canvas.
  const level2SourceRect = { x: 55, y: 0, width: 495, height: 590 };
  const level3MachinePlacement = { x: 280, y: 270, width: 321, height: 321 };

  // Replacement machine + trainee artwork, fitted to the original left-machine area.
  // Both are a single static world object for depth sorting.
  const leftMachine = { x: 320, y: 270, width: 260, height: 321, sortY: 555 };

  // Right-side bench press + trainee are supplied as a full-scene aligned transparent sprite.
  // Keep the original 1672 x 941 canvas: its internal placement is already aligned to gym.png.
  // Depth anchor is the slightly farther back on the bench-press footprint, so the goose stays in front longer.
  // Goose.y is its foot position, so comparing the two gives natural front/behind layering.
  const rightBenchpress = { x: 0, y: 0, width: 1672, height: 941, sortY: 800 };

  // Four aligned poses are selected by lift progress. Stamina starts full.
  const athlete = {
    stamina: 100,
    progress: 0,          // Current repetition: drives the four lifting poses.
    level: 1,
    maxLevel: 5,          // Gambit is capped at the same five visual levels as Aryadne.
    levelProgress: 0,     // Long-term training progress toward the next character level.
    progressCheat: false, // Test toggle: multiplies only level progress by 20,
    enabled: true,
    state: 'lifting',
    holdTimer: 0,
    frameIndex: 0,
    feedbackText: '',
    feedbackUntil: 0,
    feedbackAtTrainer: false,
    levelFlashStart: 0,
    levelFlashUntil: 0,
    levelUpTextUntil: 0
  };
  // The goose must honk near the trainer's floor position to encourage her.
  // Distance is measured from the goose's foot anchor, not its large sprite.
  const trainerInteraction = { x: 450, y: 535, radius: 185, staminaPerHonk: 25 };
  let athleteHudTimer = 0;

  // Aryadne's training state is fully separate from Gambit's: stamina, level,
  // long-term progress, animation cycle, pause state, and test speed are independent.
  const aryadne = {
    stamina: 100,
    level: 1,
    maxLevel: 5,
    levelProgress: 0,
    progressCheat: false,
    enabled: true,
    state: 'holding',
    feedbackText: '',
    feedbackUntil: 0,
    levelUpTextUntil: 0
  };
  // Accessible standing spot beside Aryadne's feet/front-left side of the bench.
  const aryadneInteraction = { x: 900, y: 820, radius: 190, staminaPerHonk: 25 };
  let aryadneHudTimer = 0;

  // Arya is the treadmill trainer. Her stamina, level progression, pause state
  // and honk response are independent from Gambit and Aryadne.
  const arya = {
    stamina: 100,
    level: 1,
    maxLevel: 5,
    levelProgress: 0,
    progressCheat: false,
    enabled: true,
    state: 'running',
    resumeState: 'running',
    feedbackText: '',
    feedbackUntil: 0,
    levelUpTextUntil: 0
  };
  // Floor position beside the right treadmill; goose proximity is measured from its feet.
  const aryaInteraction = { x: 1390, y: 610, radius: 205, staminaPerHonk: 25 };
  let aryaHudTimer = 0;

  let honkPrompt = { text: '', until: 0 };

  const keys = new Set();
  const goose = { x: 900, y: 540, speed: 300, radius: 8, facing: 1, moving: false, honkUntil: 0, bob: 0, vx: 0, vy: 0, sprintCharge: 0 };
  let last = 0;
  let honkTextUntil = 0;
  let audioCtx = null;
  let showCollision = false;

  // Equipment footprints in background-image coordinates (1672 x 941).
  // These describe the parts of the floor occupied by equipment, not its visible upper silhouette.
  const collisionZones = [
    { name: "Area 1", points: [
      [1064.565, 853.391],
      [1269.527, 740.351],
      [1141.581, 672.030],
      [980.095, 797.492],
      [1060.838, 854.633],
    ]},
    { name: "Area 2", points: [
      [1670.758, 470.793],
      [1590.015, 473.278],
      [1519.210, 442.223],
      [1351.513, 525.450],
      [1006.181, 339.120],
      [946.556, 336.636],
      [853.391, 392.535],
      [530.419, 239.744],
      [360.238, 336.636],
      [360.238, 368.933],
      [315.519, 399.988],
      [270.799, 396.262],
      [3.727, 526.692],
      [0.000, 7.453],
      [1665.789, 4.969],
      [1664.547, 465.825],
    ]},
    { name: "Area 3", points: [
      [2.484, 663.334],
      [549.052, 937.860],
      [4.969, 935.376],
      [0.000, 665.819],
    ]},
    { name: "Area 4", points: [
      [592.529, 706.811],
      [686.936, 770.163],
      [874.508, 670.788],
      [781.343, 602.467],
      [591.287, 706.811],
    ]},
    { name: "Blocked area 1", points: [
      [401.763, 582.626],
      [458.252, 585.681],
      [457.782, 587.493],
      [588.642, 549.263],
      [588.841, 549.273],
      [588.099, 405.987],
      [462.142, 397.188],
      [326.282, 457.476],
      [328.056, 562.156],
      [325.338, 568.877],
      [335.779, 570.025],
      [401.786, 582.713],
    ]},
    { name: "Right bench press – blocked area", points: [
      [953.79, 809.97],
      [1036.14, 857.76],
      [1092.18, 835.7],
      [1150.5, 775.67],
      [1223.69, 828.35],
      [1314.04, 753.61],
      [1298.03, 722.98],
      [1258, 681.32],
      [1125.34, 631.09],
      [999.54, 714.4],
      [943.5, 756.06],
    ]}
  ];

  // The wall/floor seam is also impassable. This is a thin barrier line,
  // independent of the filled equipment polygons. Coordinates use gym-image pixels.

  function honk() {
    const now = performance.now();
    goose.honkUntil = now + 520;
    honkTextUntil = now + 850;
    honkPrompt.text = '';
    honkPrompt.until = 0;

    const targets = [
      { name: 'Gambit', character: athlete, interaction: trainerInteraction, updateHud: updateAthleteHud },
      { name: 'Aryadne', character: aryadne, interaction: aryadneInteraction, updateHud: updateAryadneHud },
      { name: 'Arya', character: arya, interaction: aryaInteraction, updateHud: updateAryaHud }
    ].map(target => ({
      ...target,
      distance: Math.hypot(
        goose.x - target.interaction.x,
        goose.y - target.interaction.y
      )
    })).filter(target => target.distance <= target.interaction.radius)
      .sort((a, b) => a.distance - b.distance);

    const target = targets[0];
    if (target) {
      const character = target.character;
      const before = character.stamina;
      character.stamina = Math.min(100, character.stamina + target.interaction.staminaPerHonk);
      const restored = Math.round(character.stamina - before);
      character.feedbackText = restored > 0 ? `+${restored} STAMINA` : 'STAMINA FULL';
      character.feedbackUntil = now + 1050;

      // A nearby honk restarts only the trainer who received it.
      if (character.enabled && character.state === 'exhausted' && character.stamina > 0) {
        if (character === aryadne) {
          // Restart Aryadne from the bottom position, just like Gambit resumes lifting from rest.
          aryadneAnimation.progress = 0;
          aryadneAnimation.frameIndex = 2;
          aryadneAnimation.holdTimer = 0.65;
          aryadneAnimation.resumeState = 'bottomHold';
          aryadne.state = 'bottomHold';
        } else if (character === arya) {
          character.state = 'running';
          character.resumeState = 'running';
        } else {
          character.state = 'lifting';
        }
      }
      target.updateHud();
    } else {
      honkPrompt.text = 'GET CLOSER TO A TRAINER';
      honkPrompt.until = now + 1050;
    }

    // A short playful two-tone honk synthesized locally; no audio files required.
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.exponentialRampToValueAtTime(210, t + 0.18);
      osc.frequency.setValueAtTime(310, t + 0.2);
      osc.frequency.exponentialRampToValueAtTime(170, t + 0.42);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.5);
    } catch (_) {}
  }

  function pointInPolygon(x, y, points) {
    let inside = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [xi, yi] = points[i];
      const [xj, yj] = points[j];
      const crosses = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / ((yj - yi) || 0.00001) + xi);
      if (crosses) inside = !inside;
    }
    return inside;
  }

  function distanceToSegment(px, py, ax, ay, bx, by) {
    const vx = bx - ax, vy = by - ay;
    const lengthSq = vx * vx + vy * vy;
    const t = lengthSq ? Math.max(0, Math.min(1, ((px-ax)*vx + (py-ay)*vy) / lengthSq)) : 0;
    const dx = px - (ax + t * vx), dy = py - (ay + t * vy);
    return Math.hypot(dx, dy);
  }

  // Treat the goose's feet as a small circle. This prevents its large sprite
  // from getting stuck when its head or wings visually overlap an object.
  function circleHitsPolygon(x, y, radius, points) {
    if (pointInPolygon(x, y, points)) return true;
    for (let i = 0; i < points.length; i++) {
      const a = points[i], b = points[(i + 1) % points.length];
      if (distanceToSegment(x, y, a[0], a[1], b[0], b[1]) < radius) return true;
    }
    return false;
  }

  function canMoveTo(x, y) {
    if (x < 14 || x > 1658 || y < 14 || y > 927) return false;
    return !collisionZones.some(zone => circleHitsPolygon(x, y, goose.radius, zone.points));
  }

  function drawCollisionDebug() {
    if (!showCollision) return;
    ctx.save();
    // Clean reference-style overlay: filled red areas with a clear red border.
    // No vertex dots, labels, or old guide lines.
    collisionZones.forEach(zone => {
      ctx.beginPath();
      zone.points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 35, 55, 0.30)';
      ctx.strokeStyle = 'rgba(255, 25, 45, 0.98)';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawMachineLeft(time) {
    const isLevel5 = athlete.level >= 5;
    const isLevel4 = athlete.level === 4;
    const isLevel3 = athlete.level === 3;
    const isLevel2 = athlete.level === 2;
    const poseSet = isLevel5 ? machinePoseImgsL5
      : (isLevel4 ? machinePoseImgsL4
      : (isLevel3 ? machinePoseImgsL3
      : (isLevel2 ? machinePoseImgsL2 : machinePoseImgsL1)));
    const pose = poseSet[athlete.frameIndex] || poseSet[0];
    if (!pose || !pose.complete || !pose.naturalWidth) return;
    if (isLevel3 && (!level3StaticBaseImg.complete || !level3StaticBaseImg.naturalWidth)) return;
    if (isLevel4 && (!level4StaticBaseImg.complete || !level4StaticBaseImg.naturalWidth)) return;
    if (isLevel5 && (!level5StaticBaseImg.complete || !level5StaticBaseImg.naturalWidth)) return;

    const drawCurrentPose = () => {
      if (isLevel5) {
        ctx.drawImage(
          level5StaticBaseImg,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
        ctx.drawImage(
          pose,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
      } else if (isLevel4) {
        ctx.drawImage(
          level4StaticBaseImg,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
        ctx.drawImage(
          pose,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
      } else if (isLevel3) {
        ctx.drawImage(
          level3StaticBaseImg,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
        ctx.drawImage(
          pose,
          level3MachinePlacement.x,
          level3MachinePlacement.y,
          level3MachinePlacement.width,
          level3MachinePlacement.height
        );
      } else if (isLevel2) {
        ctx.drawImage(
          pose,
          level2SourceRect.x, level2SourceRect.y,
          level2SourceRect.width, level2SourceRect.height,
          leftMachine.x, leftMachine.y,
          leftMachine.width, leftMachine.height
        );
      } else {
        ctx.drawImage(pose, leftMachine.x, leftMachine.y, leftMachine.width, leftMachine.height);
      }
    };

    drawCurrentPose();

    // Three-pulse white flash whenever Gambit unlocks a new visual level.
    if (athlete.levelFlashUntil > time) {
      const elapsed = time - athlete.levelFlashStart;
      const duration = athlete.levelFlashUntil - athlete.levelFlashStart;
      const pulse = Math.max(0, Math.sin((elapsed / duration) * Math.PI * 6));
      const strength = pulse * 0.88;
      if (strength > 0.015) {
        ctx.save();
        ctx.globalAlpha = strength;
        ctx.filter = 'brightness(0) invert(1)';
        drawCurrentPose();
        ctx.restore();
      }
    }
  }
  function updateAthlete(dt) {
    const liftCostPerFullRep = 16;
    const liftBaseSpeed = 1.55;
    const loweringSpeed = 1.60;

    if (!athlete.enabled) {
      // Pausing lowers the weights safely, but does not restore stamina.
      if (athlete.progress > 0) {
        athlete.state = 'lowering';
        const drop = Math.min(athlete.progress, loweringSpeed * dt);
        athlete.progress -= drop;
        if (athlete.progress <= 0.001) {
          athlete.progress = 0;
          athlete.state = 'paused';
        }
      } else {
        athlete.progress = 0;
        athlete.state = 'paused';
      }
    } else {
      switch (athlete.state) {
        case 'paused':
          athlete.state = athlete.stamina > 0 ? 'lifting' : 'exhausted';
          break;

        case 'lifting': {
          if (athlete.stamina <= 0.05) {
            athlete.stamina = 0;
            athlete.state = athlete.progress > 0 ? 'lowering' : 'exhausted';
            break;
          }

          const staminaFactor = athlete.stamina / 100;
          const rise = Math.min(1 - athlete.progress, liftBaseSpeed * staminaFactor * dt);
          athlete.progress += rise;
          athlete.stamina = Math.max(0, athlete.stamina - rise * liftCostPerFullRep);

          if (athlete.progress >= 0.999) {
            athlete.progress = 1;
            athlete.state = 'holding';
            athlete.holdTimer = 0.20;
          } else if (athlete.stamina <= 0.05) {
            athlete.stamina = 0;
            athlete.state = 'lowering';
          }
          break;
        }

        case 'holding':
          athlete.holdTimer -= dt;
          if (athlete.holdTimer <= 0) athlete.state = 'lowering';
          break;

        case 'lowering': {
          const drop = Math.min(athlete.progress, loweringSpeed * dt);
          athlete.progress -= drop;
          if (athlete.progress <= 0.001) {
            athlete.progress = 0;
            athlete.state = athlete.stamina > 0.05 ? 'lifting' : 'exhausted';
            if (athlete.state === 'exhausted') athlete.stamina = 0;
          }
          break;
        }

        case 'exhausted':
          // She remains in the resting pose until a nearby honk restores stamina.
          athlete.progress = 0;
          athlete.stamina = 0;
          break;
      }
    }

    // Long-term training progress is separate from the current lifting repetition.
    // Gain is stamina-dependent and only applies while training is enabled.
    if (athlete.enabled && athlete.level < athlete.maxLevel && athlete.stamina >= 25 && athlete.state !== 'exhausted') {
      const levelProgressRate = athlete.stamina >= 50 ? 2 : 1; // percentage points per second
      const progressMultiplier = athlete.progressCheat ? 20 : 1;
      athlete.levelProgress += levelProgressRate * progressMultiplier * dt;
      while (athlete.levelProgress >= 100 && athlete.level < athlete.maxLevel) {
        athlete.levelProgress -= 100;
        athlete.level += 1;

        if (athlete.level === 2 || athlete.level === 3 || athlete.level === 4 || athlete.level === 5) {
          const now = performance.now();
          athlete.levelFlashStart = now;
          athlete.levelFlashUntil = now + 900;
          athlete.levelUpTextUntil = now + 1800;
          athlete.feedbackText = '';
        }
      }
    }

    athlete.progress = Math.max(0, Math.min(1, athlete.progress));
    athlete.stamina = Math.max(0, Math.min(100, athlete.stamina));
    athlete.levelProgress = athlete.level >= athlete.maxLevel
      ? 100
      : Math.max(0, Math.min(99.999, athlete.levelProgress));
    athlete.frameIndex = Math.max(0, Math.min(3, Math.round(athlete.progress * 3)));

    athleteHudTimer += dt;
    if (athleteHudTimer >= 0.08) {
      athleteHudTimer = 0;
      updateAthleteHud();
    }
  }

  function updateAthleteHud() {
    const staminaValue = document.getElementById('staminaValue');
    const progressValue = document.getElementById('progressValue');
    const progressCaption = document.getElementById('progressCaption');
    const staminaFill = document.getElementById('staminaFill');
    const progressFill = document.getElementById('progressFill');
    const stateLabel = document.getElementById('liftState');

    if (staminaValue) staminaValue.textContent = Math.round(athlete.stamina) + '%';
    if (progressValue) progressValue.textContent = athlete.level >= athlete.maxLevel ? 'MAX' : Math.floor(athlete.levelProgress) + '%';
    if (progressCaption) progressCaption.textContent = athlete.level >= athlete.maxLevel
      ? `MAX LEVEL · LVL ${athlete.level}`
      : `NEXT LEVEL · LVL ${athlete.level} → ${athlete.level + 1}`;
    if (staminaFill) staminaFill.style.width = athlete.stamina + '%';
    if (progressFill) progressFill.style.width = (athlete.level >= athlete.maxLevel ? 100 : athlete.levelProgress) + '%';

    if (stateLabel) {
      if (athlete.levelUpTextUntil > performance.now()) stateLabel.textContent = `LEVEL UP! · LEVEL ${athlete.level}`;
      else if (!athlete.enabled) stateLabel.textContent = athlete.progress > 0 ? 'FINISHING REP · PAUSED' : 'PAUSED';
      else if (athlete.state === 'exhausted') stateLabel.textContent = 'WAITING FOR A HONK';
      else if (athlete.state === 'holding') stateLabel.textContent = 'HOLDING';
      else if (athlete.state === 'lowering') stateLabel.textContent = 'LOWERING';
      else if (athlete.stamina > 70) stateLabel.textContent = 'LIFTING · FAST';
      else if (athlete.stamina > 40) stateLabel.textContent = 'LIFTING · STEADY';
      else stateLabel.textContent = 'LIFTING · SLOW';
    }
  }

  function updateAryadne(dt) {
    // Aryadne uses longer, balanced pose holds and a bounded stamina-dependent lift speed.
    // Her four whole-sprite frames represent: top, lowering, bottom, rising.
    const liftBaseSpeed = 2.10;
    const loweringSpeed = 2.00;
    const topHoldDuration = 0.65;
    const bottomHoldDuration = 0.65;

    if (!aryadne.enabled) {
      // Freeze the current pose and timer; resume the same phase when training restarts.
      if (aryadne.state !== 'paused') aryadneAnimation.resumeState = aryadne.state;
      aryadne.state = 'paused';
    } else {
      if (aryadne.state === 'paused') {
        aryadne.state = aryadneAnimation.resumeState || (aryadneAnimation.progress >= 1 ? 'holding' : 'lifting');
      }

      switch (aryadne.state) {
        case 'holding':
          aryadneAnimation.holdTimer -= dt;
          if (aryadneAnimation.holdTimer <= 0) {
            aryadneAnimation.holdTimer = 0;
            aryadne.state = 'lowering';
          }
          break;

        case 'lowering': {
          const drop = Math.min(aryadneAnimation.progress, loweringSpeed * dt);
          aryadneAnimation.progress -= drop;
          if (aryadneAnimation.progress <= 0.001) {
            aryadneAnimation.progress = 0;
            if (aryadne.stamina > 0.05) {
              aryadne.state = 'bottomHold';
              aryadneAnimation.holdTimer = bottomHoldDuration;
            } else {
              aryadne.stamina = 0;
              aryadne.state = 'exhausted';
            }
          }
          break;
        }

        case 'bottomHold':
          aryadneAnimation.holdTimer -= dt;
          if (aryadneAnimation.holdTimer <= 0) {
            aryadneAnimation.holdTimer = 0;
            if (aryadne.stamina > 0.05) {
              aryadne.state = 'lifting';
            } else {
              aryadne.stamina = 0;
              aryadne.state = 'exhausted';
            }
          }
          break;

        case 'lifting': {
          if (aryadne.stamina <= 0.05) {
            aryadne.stamina = 0;
            aryadne.state = aryadneAnimation.progress > 0.001 ? 'lowering' : 'exhausted';
            break;
          }

          // Keep the lift slower at low stamina, but cap the slowdown so the
          // rising pose cannot dominate the cycle. Stamina still drains continuously.
          const staminaRatio = aryadne.stamina / 100;
          const staminaFactor = 0.65 + 0.35 * staminaRatio;
          const rise = Math.min(1 - aryadneAnimation.progress, liftBaseSpeed * staminaFactor * dt);
          aryadneAnimation.progress += rise;
          aryadne.stamina = Math.max(0, aryadne.stamina - rise * 16);

          if (aryadneAnimation.progress >= 0.999) {
            aryadneAnimation.progress = 1;
            aryadne.state = 'holding';
            aryadneAnimation.holdTimer = topHoldDuration;
          } else if (aryadne.stamina <= 0.05) {
            aryadne.stamina = 0;
            aryadne.state = 'lowering';
          }
          break;
        }

        case 'exhausted':
          aryadneAnimation.progress = 0;
          aryadneAnimation.holdTimer = 0;
          aryadne.stamina = 0;
          break;
      }
    }

    // Keep the four visual poses tied to actual movement phases. Each transitional
    // frame lasts for the duration of its movement, not an arbitrary cycle slice.
    if (aryadne.state !== 'paused') {
      const frameByState = {
        holding: 0,   // Top / lockout
        lowering: 1,  // Lowering
        bottomHold: 2,// Bottom position
        lifting: 3,   // Rising
        exhausted: 2
      };
      if (frameByState[aryadne.state] !== undefined) {
        aryadneAnimation.frameIndex = frameByState[aryadne.state];
      }
    }

    // Long-term training progress is independent of the current repetition.
    if (aryadne.enabled && aryadne.level < aryadne.maxLevel && aryadne.stamina >= 25 && aryadne.state !== 'exhausted') {
      const rate = aryadne.stamina >= 50 ? 2 : 1;
      const multiplier = aryadne.progressCheat ? 20 : 1;
      aryadne.levelProgress += rate * multiplier * dt;
      if (aryadne.levelProgress >= 100) {
        const unlockedLevel = Math.min(aryadne.maxLevel, aryadne.level + 1);
        aryadne.level = unlockedLevel;
        aryadne.levelProgress = unlockedLevel >= aryadne.maxLevel ? 100 : 0;
        aryadne.levelUpTextUntil = performance.now() + 1800;
        aryadne.feedbackText = `LEVEL ${unlockedLevel} UNLOCKED!`;
        aryadne.feedbackUntil = performance.now() + 1800;
      }
    }

    aryadne.stamina = Math.max(0, Math.min(100, aryadne.stamina));
    aryadneAnimation.progress = Math.max(0, Math.min(1, aryadneAnimation.progress));
    if (aryadne.level >= aryadne.maxLevel) aryadne.levelProgress = 100;

    aryadneHudTimer += dt;
    if (aryadneHudTimer >= 0.08) {
      aryadneHudTimer = 0;
      updateAryadneHud();
    }
  }

  function updateAryadneHud() {
    const staminaValue = document.getElementById('aryadneStaminaValue');
    const progressValue = document.getElementById('aryadneProgressValue');
    const progressCaption = document.getElementById('aryadneProgressCaption');
    const staminaFill = document.getElementById('aryadneStaminaFill');
    const progressFill = document.getElementById('aryadneProgressFill');
    const stateLabel = document.getElementById('aryadneLiftState');

    if (staminaValue) staminaValue.textContent = Math.round(aryadne.stamina) + '%';
    if (progressValue) progressValue.textContent = aryadne.level >= aryadne.maxLevel ? 'MAX' : Math.floor(aryadne.levelProgress) + '%';
    if (progressCaption) progressCaption.textContent = aryadne.level >= aryadne.maxLevel
      ? `MAX LEVEL · LVL ${aryadne.level}`
      : `NEXT LEVEL · LVL ${aryadne.level} → ${aryadne.level + 1}`;
    if (staminaFill) staminaFill.style.width = aryadne.stamina + '%';
    if (progressFill) progressFill.style.width = aryadne.levelProgress + '%';

    if (stateLabel) {
      if (aryadne.levelUpTextUntil > performance.now()) stateLabel.textContent = `LEVEL UP! · LEVEL ${aryadne.level}`;
      else if (!aryadne.enabled) stateLabel.textContent = 'PAUSED';
      else if (aryadne.state === 'exhausted') stateLabel.textContent = 'WAITING FOR A HONK';
      else if (aryadne.state === 'holding') stateLabel.textContent = 'TOP HOLD';
      else if (aryadne.state === 'lowering') stateLabel.textContent = 'LOWERING';
      else if (aryadne.state === 'bottomHold') stateLabel.textContent = 'BOTTOM HOLD';
      else if (aryadne.state === 'lifting' && aryadne.stamina > 70) stateLabel.textContent = 'LIFTING · FAST';
      else if (aryadne.state === 'lifting' && aryadne.stamina > 35) stateLabel.textContent = 'LIFTING · STEADY';
      else if (aryadne.state === 'lifting') stateLabel.textContent = 'LIFTING · SLOW';
      else stateLabel.textContent = 'PAUSED';
    }
  }

  function updateArya(dt) {
    // Treadmill running uses the same stamina economy and level progression as
    // the other trainers. A full stamina bar lasts about 14 seconds of running.
    const staminaDrainPerSecond = 7;

    if (!arya.enabled) {
      if (arya.state !== 'paused') arya.resumeState = arya.state;
      arya.state = 'paused';
    } else {
      if (arya.state === 'paused') arya.state = arya.resumeState || 'running';

      if (arya.state === 'running') {
        arya.stamina = Math.max(0, arya.stamina - staminaDrainPerSecond * dt);
        if (arya.stamina <= 0.05) {
          arya.stamina = 0;
          arya.state = 'exhausted';
        } else {
          // The run cycle slows naturally as stamina falls, then stops at exhaustion.
          const staminaRatio = arya.stamina / 100;
          const speedFactor = 0.65 + 0.35 * staminaRatio;
          silverRunner.frameClock += dt * speedFactor * 1000;
          while (silverRunner.frameClock >= silverRunner.frameDuration) {
            silverRunner.frameClock -= silverRunner.frameDuration;
            silverRunner.frameIndex = (silverRunner.frameIndex + 1) % silverRunnerPoseImgs.length;
          }
        }
      }
    }

    if (arya.enabled && arya.level < arya.maxLevel && arya.stamina >= 25 && arya.state !== 'exhausted') {
      const rate = arya.stamina >= 50 ? 2 : 1;
      arya.levelProgress += rate * (arya.progressCheat ? 20 : 1) * dt;
      while (arya.levelProgress >= 100 && arya.level < arya.maxLevel) {
        arya.levelProgress -= 100;
        arya.level += 1;
        arya.levelUpTextUntil = performance.now() + 1800;
        arya.feedbackText = `LEVEL ${arya.level} UNLOCKED!`;
        arya.feedbackUntil = performance.now() + 1800;
      }
    }

    arya.stamina = Math.max(0, Math.min(100, arya.stamina));
    if (arya.level >= arya.maxLevel) arya.levelProgress = 100;
    aryaHudTimer += dt;
    if (aryaHudTimer >= 0.08) {
      aryaHudTimer = 0;
      updateAryaHud();
    }
  }

  function updateAryaHud() {
    const staminaValue = document.getElementById('aryaStaminaValue');
    const progressValue = document.getElementById('aryaProgressValue');
    const progressCaption = document.getElementById('aryaProgressCaption');
    const staminaFill = document.getElementById('aryaStaminaFill');
    const progressFill = document.getElementById('aryaProgressFill');
    const stateLabel = document.getElementById('aryaRunState');

    if (staminaValue) staminaValue.textContent = Math.round(arya.stamina) + '%';
    if (progressValue) progressValue.textContent = arya.level >= arya.maxLevel ? 'MAX' : Math.floor(arya.levelProgress) + '%';
    if (progressCaption) progressCaption.textContent = arya.level >= arya.maxLevel
      ? `MAX LEVEL · LVL ${arya.level}`
      : `NEXT LEVEL · LVL ${arya.level} → ${arya.level + 1}`;
    if (staminaFill) staminaFill.style.width = arya.stamina + '%';
    if (progressFill) progressFill.style.width = (arya.level >= arya.maxLevel ? 100 : arya.levelProgress) + '%';

    if (stateLabel) {
      let state = 'PAUSED';
      if (arya.levelUpTextUntil > performance.now()) state = `LEVEL UP! · LVL ${arya.level}`;
      else if (!arya.enabled) state = 'PAUSED';
      else if (arya.state === 'exhausted') state = 'WAITING FOR A HONK';
      else if (arya.stamina > 70) state = 'RUNNING · FAST';
      else if (arya.stamina > 35) state = 'RUNNING · STEADY';
      else state = 'RUNNING · SLOW';
      stateLabel.textContent = `${state} · LVL ${arya.level}`;
    }
  }

  function benchpressAngle(a, b) {
    return Math.atan2(b.y - a.y, b.x - a.x);
  }

  function benchpressAngleDelta(fromAngle, toAngle) {
    let delta = toAngle - fromAngle;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    return delta;
  }

  function solveBenchpressElbow(shoulder, wrist, upperLength, foreLength, elbowSide) {
    const dx = wrist.x - shoulder.x;
    const dy = wrist.y - shoulder.y;
    const rawDistance = Math.hypot(dx, dy);
    const distance = Math.max(
      Math.abs(upperLength - foreLength) + 0.0001,
      Math.min(upperLength + foreLength - 0.0001, rawDistance)
    );
    const along = (upperLength * upperLength - foreLength * foreLength + distance * distance) / (2 * distance);
    const height = Math.sqrt(Math.max(0, upperLength * upperLength - along * along));
    const ux = dx / rawDistance;
    const uy = dy / rawDistance;
    const px = shoulder.x + along * ux;
    const py = shoulder.y + along * uy;
    const optionA = { x: px - height * uy, y: py + height * ux };
    const optionB = { x: px + height * uy, y: py - height * ux };
    if (elbowSide === 'left') return optionA.x < optionB.x ? optionA : optionB;
    return optionA.x > optionB.x ? optionA : optionB;
  }

  function drawBenchpressLayerAtJoint(image, pivotFrom, pivotTo, angle) {
    ctx.save();
    ctx.translate(pivotTo.x, pivotTo.y);
    ctx.rotate(angle);
    ctx.translate(-pivotFrom.x, -pivotFrom.y);
    ctx.drawImage(image, 0, 0, 1672, 941);
    ctx.restore();
  }


  function drawSilverRunner(time) {
    // The full-scene transparent layer preserves the treadmill's perspective.
    // Arya's independent stamina state controls the run-cycle clock.
    const frameIndex = silverRunner.frameIndex;
    const pose = silverRunnerPoseImgs[frameIndex];
    if (!pose || !pose.complete || !pose.naturalWidth) return;
    ctx.drawImage(pose, 0, 0, canvas.width, canvas.height);
  }

  function drawRightBenchpress() {
    // Aryadne uses her own four-frame sprite set and her own level, never Gambit's.
    const poseSet = aryadne.level >= 5
      ? aryadneLevel5PoseImgs
      : (aryadne.level >= 4
          ? aryadneLevel4PoseImgs
          : (aryadne.level >= 3
              ? aryadneLevel3PoseImgs
              : (aryadne.level >= 2 ? aryadneLevel2PoseImgs : aryadneLevel1PoseImgs)));
    const frameIndex = Math.max(
      0,
      Math.min(poseSet.length - 1, aryadneAnimation.frameIndex || 0)
    );
    const pose = poseSet[frameIndex];

    if (pose && pose.complete && pose.naturalWidth > 0) {
      ctx.drawImage(
        pose,
        rightBenchpress.x,
        rightBenchpress.y,
        rightBenchpress.width,
        rightBenchpress.height
      );
    } else {
      // Loading fallback: keep the current Level-1 pose available while a level set loads.
      const fallback = aryadneLevel1PoseImgs[0] || benchpressTraineeImg;
      if (fallback && fallback.complete && fallback.naturalWidth > 0) {
        ctx.drawImage(
          fallback,
          rightBenchpress.x,
          rightBenchpress.y,
          rightBenchpress.width,
          rightBenchpress.height
        );
      }
    }
  }

  function drawGoose(time) {
    const h = 220;
    const w = gooseImg.naturalWidth && gooseImg.naturalHeight
      ? h * gooseImg.naturalWidth / gooseImg.naturalHeight : 175;
    const bob = goose.moving ? Math.sin(time/65)*5 : Math.sin(time/360)*2;
    goose.bob = bob;

    // Ground shadow belongs to the goose's world layer.
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#17121b';
    ctx.beginPath();
    ctx.ellipse(goose.x, goose.y+3, 54, 15, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    if (gooseImg.complete && gooseImg.naturalWidth) {
      ctx.save();
      ctx.translate(goose.x, goose.y + bob);
      if (goose.facing < 0) ctx.scale(-1,1);
      ctx.drawImage(gooseImg, -w/2, -h, w, h);
      ctx.restore();
    }
  }

  function drawHonkOverlay(time) {
    const isHonk = time < goose.honkUntil;
    if (isHonk) {
      ctx.save();
      ctx.font = '900 48px system-ui';
      ctx.textAlign = 'center';
      ctx.lineWidth = 8; ctx.strokeStyle = '#55233f';
      ctx.strokeText('HONK!', goose.x+28, goose.y-230);
      ctx.fillStyle = '#ffe45c';
      ctx.fillText('HONK!', goose.x+28, goose.y-230);
      ctx.font = 'bold 34px system-ui';
      ctx.fillText(')))', goose.x+105, goose.y-265);
      ctx.restore();
    }
    if (time < honkTextUntil && !isHonk) {
      ctx.save();
      ctx.globalAlpha = Math.max(0,(honkTextUntil-time)/330);
      ctx.font='bold 34px system-ui';
      ctx.textAlign='center';
      ctx.fillStyle='#ffdc63';
      ctx.fillText('HONK!',goose.x+25,goose.y-225);
      ctx.restore();
    }
  }

  function drawAthleteFeedback(time) {
    if (!athlete.feedbackText || time >= athlete.feedbackUntil) return;
    ctx.save();
    ctx.font = '800 25px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#301e2b';
    ctx.strokeText(
      athlete.feedbackText,
      athlete.feedbackAtTrainer ? trainerInteraction.x : goose.x,
      athlete.feedbackAtTrainer ? leftMachine.y - 20 : goose.y - 250
    );
    ctx.fillStyle = athlete.feedbackAtTrainer ? '#8ff0b2' : '#ffe78a';
    ctx.fillText(
      athlete.feedbackText,
      athlete.feedbackAtTrainer ? trainerInteraction.x : goose.x,
      athlete.feedbackAtTrainer ? leftMachine.y - 20 : goose.y - 250
    );
    ctx.restore();
  }

  function drawAryadneFeedback(time) {
    if (!aryadne.feedbackText || time >= aryadne.feedbackUntil) return;
    ctx.save();
    ctx.font = '800 25px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#301e2b';
    ctx.strokeText(aryadne.feedbackText, 1170, 438);
    ctx.fillStyle = '#8ff0b2';
    ctx.fillText(aryadne.feedbackText, 1170, 438);
    ctx.restore();
  }

  function drawAryadneLevelUpLabel(time) {
    if (aryadne.levelUpTextUntil <= time) return;
    const alpha = Math.min(1, (aryadne.levelUpTextUntil - time) / 350);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 30px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#40223a';
    ctx.strokeText('LEVEL UP!', 1170, 438);
    ctx.fillStyle = '#ffe78a';
    ctx.fillText('LEVEL UP!', 1170, 438);
    ctx.restore();
  }

  function drawAryaFeedback(time) {
    if (!arya.feedbackText || time >= arya.feedbackUntil) return;
    ctx.save();
    ctx.font = '800 25px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#202b38';
    ctx.strokeText(arya.feedbackText, 1375, 115);
    ctx.fillStyle = '#bfe7ff';
    ctx.fillText(arya.feedbackText, 1375, 115);
    ctx.restore();
  }

  function drawAryaLevelUpLabel(time) {
    if (arya.levelUpTextUntil <= time) return;
    const alpha = Math.min(1, (arya.levelUpTextUntil - time) / 350);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 30px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#243345';
    ctx.strokeText('LEVEL UP!', 1375, 115);
    ctx.fillStyle = '#ffe78a';
    ctx.fillText('LEVEL UP!', 1375, 115);
    ctx.restore();
  }

  function drawHonkPrompt(time) {
    if (!honkPrompt.text || time >= honkPrompt.until) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (honkPrompt.until - time) / 300);
    ctx.font = '800 24px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#301e2b';
    ctx.strokeText(honkPrompt.text, goose.x, goose.y - 245);
    ctx.fillStyle = '#ffe78a';
    ctx.fillText(honkPrompt.text, goose.x, goose.y - 245);
    ctx.restore();
  }

  function drawLevelUpLabel(time) {
    if (athlete.levelUpTextUntil <= time) return;
    const remaining = athlete.levelUpTextUntil - time;
    const alpha = Math.min(1, remaining / 350);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 30px system-ui';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#40223a';
    ctx.strokeText('LEVEL UP!', leftMachine.x + leftMachine.width * 0.55, leftMachine.y - 20);
    ctx.fillStyle = '#ffe78a';
    ctx.fillText('LEVEL UP!', leftMachine.x + leftMachine.width * 0.55, leftMachine.y - 20);
    ctx.restore();
  }

  function draw(time) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (bg.complete) ctx.drawImage(bg,0,0,canvas.width,canvas.height);

    // Background -> depth-sorted world objects. Smaller Y is farther away.
    // The transparent machine sprite can now cover the goose when the goose is behind it.
    const renderQueue = [
      { depth: silverRunner.sortY, draw: () => drawSilverRunner(time) },
      { depth: leftMachine.sortY, draw: () => drawMachineLeft(time) },
      { depth: rightBenchpress.sortY, draw: () => drawRightBenchpress() },
      { depth: goose.y, draw: () => drawGoose(time) }
    ];
    renderQueue.sort((a,b) => a.depth - b.depth);
    renderQueue.forEach(item => item.draw());

    // Debug collision lines remain over the complete scene.
    drawCollisionDebug();
    // Honk text is a screen-space effect and always stays visible.
    drawHonkOverlay(time);
    drawAthleteFeedback(time);
    drawAryadneFeedback(time);
    drawAryaFeedback(time);
    drawHonkPrompt(time);
    drawLevelUpLabel(time);
    drawAryadneLevelUpLabel(time);
    drawAryaLevelUpLabel(time);
  }

  function loop(t) {
    const dt = Math.min((t-last)/1000 || 0, 0.04); last=t;
    let dx=0,dy=0;
    if (keys.has('a')||keys.has('arrowleft')) dx--;
    if (keys.has('d')||keys.has('arrowright')) dx++;
    if (keys.has('w')||keys.has('arrowup')) dy--;
    if (keys.has('s')||keys.has('arrowdown')) dy++;
    // Hold Shift to build up to +50% running speed over one full second.
    // Once moving at top sprint speed, releasing movement carries the goose forward
    // briefly instead of stopping dead; ordinary walking remains responsive.
    const sprinting = keys.has('shift') && !!(dx || dy);
    goose.sprintCharge = sprinting
      ? Math.min(1, goose.sprintCharge + dt)
      : Math.max(0, goose.sprintCharge - dt * 2.5);

    const hasInput = !!(dx || dy);
    if (hasInput) {
      const len = Math.hypot(dx, dy);
      dx /= len; dy /= len;
      const targetSpeed = goose.speed * (1 + 0.5 * goose.sprintCharge);
      goose.vx = dx * targetSpeed;
      goose.vy = dy * targetSpeed;
      if (dx) goose.facing = dx > 0 ? 1 : -1;
    } else {
      // Full-speed sprint momentum has a noticeable, short glide; below top
      // sprint speed, deceleration is quicker so the controls stay precise.
      const glide = goose.sprintCharge >= 0.98 || Math.hypot(goose.vx, goose.vy) > goose.speed * 1.05;
      const drag = glide ? 4.2 : 18;
      const decay = Math.exp(-drag * dt);
      goose.vx *= decay;
      goose.vy *= decay;
      if (Math.hypot(goose.vx, goose.vy) < 5) goose.vx = goose.vy = 0;
    }

    goose.moving = Math.hypot(goose.vx, goose.vy) > 8;
    const moveX = goose.vx * dt;
    const moveY = goose.vy * dt;
    if (moveX || moveY) {
      // Small substeps prevent tunnelling through thin collision edges.
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(moveX), Math.abs(moveY)) / 6));
      const stepX = moveX / steps, stepY = moveY / steps;
      for (let i = 0; i < steps; i++) {
        // Resolve axes separately so the goose can slide along equipment edges.
        if (canMoveTo(goose.x + stepX, goose.y)) goose.x += stepX;
        else goose.vx = 0;
        if (canMoveTo(goose.x, goose.y + stepY)) goose.y += stepY;
        else goose.vy = 0;
      }
    }
    updateAthlete(dt);
    updateAryadne(dt);
    updateArya(dt);
    draw(t);
    requestAnimationFrame(loop);
  }

  function toggleCollisionDebug() {
    showCollision = !showCollision;
    document.getElementById('debugButton').textContent = showCollision ? 'COLLISION: ON' : 'COLLISION: OFF';
  }
  document.getElementById('debugButton').addEventListener('click', toggleCollisionDebug);
  document.getElementById('trainingToggle').addEventListener('click', () => {
    athlete.enabled = !athlete.enabled;
    document.getElementById('trainingToggle').textContent =
      athlete.enabled ? 'PAUSE TRAINING' : 'RESUME TRAINING';
    updateAthleteHud();
  });

  document.getElementById('levelCheatButton').addEventListener('click', () => {
    athlete.progressCheat = !athlete.progressCheat;
    const button = document.getElementById('levelCheatButton');
    button.textContent = athlete.progressCheat ? 'LEVEL SPEED: 20×' : 'LEVEL SPEED: 1×';
    button.setAttribute('aria-pressed', athlete.progressCheat ? 'true' : 'false');
    button.classList.toggle('cheat-active', athlete.progressCheat);
  });

  document.getElementById('aryadneTrainingToggle').addEventListener('click', () => {
    aryadne.enabled = !aryadne.enabled;
    document.getElementById('aryadneTrainingToggle').textContent =
      aryadne.enabled ? 'PAUSE TRAINING' : 'RESUME TRAINING';
    updateAryadneHud();
  });

  document.getElementById('aryadneLevelSpeedButton').addEventListener('click', () => {
    aryadne.progressCheat = !aryadne.progressCheat;
    const button = document.getElementById('aryadneLevelSpeedButton');
    button.textContent = aryadne.progressCheat ? 'LEVEL SPEED: 20×' : 'LEVEL SPEED: 1×';
    button.setAttribute('aria-pressed', aryadne.progressCheat ? 'true' : 'false');
    button.classList.toggle('cheat-active', aryadne.progressCheat);
  });

  document.getElementById('aryaTrainingToggle').addEventListener('click', () => {
    arya.enabled = !arya.enabled;
    document.getElementById('aryaTrainingToggle').textContent =
      arya.enabled ? 'PAUSE TRAINING' : 'RESUME TRAINING';
    updateAryaHud();
  });

  document.getElementById('aryaLevelSpeedButton').addEventListener('click', () => {
    arya.progressCheat = !arya.progressCheat;
    const button = document.getElementById('aryaLevelSpeedButton');
    button.textContent = arya.progressCheat ? 'LEVEL SPEED: 20×' : 'LEVEL SPEED: 1×';
    button.setAttribute('aria-pressed', arya.progressCheat ? 'true' : 'false');
    button.classList.toggle('cheat-active', arya.progressCheat);
  });

  window.addEventListener('keydown', e => {
    const k=e.key.toLowerCase();
    if (['arrowup','arrowdown','arrowleft','arrowright',' ','f1'].includes(k)) e.preventDefault();
    if (k === 'f1' && !e.repeat) toggleCollisionDebug();
    keys.add(k);
    if (k===' ' && !e.repeat) honk();
  });
  window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur', () => keys.clear());
  document.getElementById('honkButton').addEventListener('click', honk);
  updateAthleteHud();
  updateAryadneHud();
  updateAryaHud();

  bg.onload = () => requestAnimationFrame(loop);
  if (bg.complete) requestAnimationFrame(loop);
})();
