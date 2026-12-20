import * as THREE from 'three';

const DEFAULT_PITCH = {
  halfWidth: 13,
  startZ: 34,
  goalZ: -34,
  halfGoalWidth: 3.85,
  goalHeight: 2.95,
  goalDepth: 2.6,
  postRadius: 0.14,
  ballRadius: 0.34,
};

const STADIUM_WIDTH = 32;
const STADIUM_MIN_Z = -44;
const STADIUM_MAX_Z = 44;
const STADIUM_LENGTH = STADIUM_MAX_Z - STADIUM_MIN_Z; // 88m

/**
 * PitchBuilder — Longitudinal night/twilight stadium optimized for vertical 9:16
 * 1st-person gameplay, running from Z = +44 to Z = -44 (width 32m).
 *
 * Returns { stadiumGroup, setOpenAngles, setZoneMode, setSpecialWave, update }.
 */
export function buildStadium(scene, pitch = DEFAULT_PITCH) {
  const cfg = { ...DEFAULT_PITCH, ...pitch };
  const stadiumGroup = new THREE.Group();
  stadiumGroup.name = 'StrikerStadium';

  // 1. Twilight gradient sky dome for cohesive night-match atmosphere
  stadiumGroup.add(buildSkyDome());

  // 2. Vast dark outer ground skirt so no void is ever visible during TITLE orbit
  const skirtGeo = new THREE.PlaneGeometry(160, 180);
  const skirtMat = new THREE.MeshStandardMaterial({
    color: 0x0b1623,
    roughness: 0.96,
    metalness: 0.0,
  });
  const skirt = new THREE.Mesh(skirtGeo, skirtMat);
  skirt.rotation.x = -Math.PI / 2;
  skirt.position.y = -0.04;
  skirt.receiveShadow = true;
  stadiumGroup.add(skirt);

  // 3. High-contrast striped grass field with white lines & 30m / 20m / 12m markers
  const pitchTex = createLongitudinalPitchTexture(1024, 2048, cfg);
  pitchTex.anisotropy = 8;
  pitchTex.colorSpace = THREE.SRGBColorSpace;

  const pitchGeo = new THREE.PlaneGeometry(STADIUM_WIDTH, STADIUM_LENGTH);
  const pitchMat = new THREE.MeshStandardMaterial({
    map: pitchTex,
    roughness: 0.86,
    metalness: 0.02,
  });
  const pitchMesh = new THREE.Mesh(pitchGeo, pitchMat);
  pitchMesh.rotation.x = -Math.PI / 2;
  pitchMesh.position.y = 0;
  pitchMesh.receiveShadow = true;
  stadiumGroup.add(pitchMesh);

  // 4. Corner flags at attacking goal line for crisp perspective scale
  const flags = [];
  for (const xSign of [-1, 1]) {
    const { group: flag, cloth } = buildCornerFlag(
      xSign * cfg.halfWidth,
      cfg.goalZ
    );
    stadiumGroup.add(flag);
    flags.push({ cloth, phase: xSign > 0 ? 1.4 : 0 });
  }

  // 5. 3D Goal at Z = goalZ with translucent net, glow strips & top-corner target rings
  const goalBundle = buildGoalAssembly(cfg);
  stadiumGroup.add(goalBundle.group);

  // 6. Side & end perimeter LED boards with scrolling emissive banner
  const boardBundle = buildPerimeterLEDBoards(cfg);
  stadiumGroup.add(boardBundle.group);

  // 7. Grandstands behind goal (Z < -39) + flanking side stands
  const standsBundle = buildGrandstands(cfg);
  stadiumGroup.add(standsBundle.group);

  // 8. Corner/flank floodlight towers with soft atmospheric light-beams
  const towerPositions = [
    [-17.2, -39.5],
    [17.2, -39.5],
    [-17.2, 16],
    [17.2, 16],
  ];
  const beamMaterials = [];
  for (const [tx, tz] of towerPositions) {
    const { tower, beamMat } = buildFloodlightTower(tx, tz, cfg.goalZ);
    stadiumGroup.add(tower);
    beamMaterials.push(beamMat);
  }

  // 9. Mode-reactive accent lights (kept lean for mobile performance)
  const goalLightLeft = new THREE.PointLight(0x22d3ee, 1.4, 26, 1.5);
  goalLightLeft.position.set(-cfg.halfGoalWidth - 2, 5.2, cfg.goalZ + 2.5);
  const goalLightRight = new THREE.PointLight(0x10b981, 1.4, 26, 1.5);
  goalLightRight.position.set(cfg.halfGoalWidth + 2, 5.2, cfg.goalZ + 2.5);
  const rimLight = new THREE.PointLight(0xfbbf24, 0.0, 48, 1.2);
  rimLight.position.set(0, 12, cfg.goalZ + 12);
  stadiumGroup.add(goalLightLeft, goalLightRight, rimLight);

  scene.add(stadiumGroup);

  // Reactive visual state
  let zoneActive = false;
  let specialWave = null;
  const openTargets = { left: 0, center: 0, right: 0 };
  const openCurrent = { left: 0, center: 0, right: 0 };
  let zoneBlend = 0;
  let goldenBlend = 0;

  const colEmerald = new THREE.Color(0x10b981);
  const colCyan = new THREE.Color(0x22d3ee);
  const colGold = new THREE.Color(0xfacc15);
  const colAmber = new THREE.Color(0xf59e0b);
  const colLaneOpen = new THREE.Color(0x34d399);
  const colLaneZone = new THREE.Color(0xfde047);
  const colDimRing = new THREE.Color(0x38bdf8);
  const scratchColorA = new THREE.Color();
  const scratchColorB = new THREE.Color();

  function setOpenAngles(openAngles = {}) {
    for (const key of ['left', 'center', 'right']) {
      const v = openAngles[key];
      if (typeof v === 'boolean') openTargets[key] = v ? 1 : 0;
      else if (Number.isFinite(v)) openTargets[key] = THREE.MathUtils.clamp(v, 0, 1);
      else openTargets[key] = 0;
    }
  }

  function setZoneMode(active) {
    zoneActive = Boolean(active);
  }

  function setSpecialWave(kind) {
    specialWave = typeof kind === 'string' ? kind.toUpperCase() : null;
  }

  function update(dt = 0.016, timeSec = 0) {
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.08);
    const lerpRate = 1 - Math.exp(-safeDt * 6.5);

    zoneBlend = THREE.MathUtils.lerp(zoneBlend, zoneActive ? 1 : 0, lerpRate);
    goldenBlend = THREE.MathUtils.lerp(
      goldenBlend,
      specialWave === 'GOLDEN' ? 1 : 0,
      lerpRate
    );

    // Smooth open-angle lane glow strips
    const openAlpha = 1 - Math.exp(-safeDt * 8.5);
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 5.2);
    const fastPulse = 0.5 + 0.5 * Math.sin(timeSec * 9.0);

    for (const key of ['left', 'center', 'right']) {
      openCurrent[key] = THREE.MathUtils.lerp(openCurrent[key], openTargets[key], openAlpha);
      const val = openCurrent[key];
      const strip = goalBundle.openStrips[key];
      const bar = goalBundle.openCrossbars[key];
      const sheet = goalBundle.openSheets[key];

      scratchColorA.copy(colLaneOpen).lerp(colLaneZone, Math.max(zoneBlend, goldenBlend * 0.8));
      strip.material.color.copy(scratchColorA);
      strip.material.opacity = val * (0.58 + pulse * 0.24);
      bar.material.color.copy(scratchColorA);
      bar.material.opacity = val * (0.55 + pulse * 0.26);
      sheet.material.color.copy(scratchColorA);
      sheet.material.opacity = val * (0.1 + pulse * 0.06);
    }

    // Top-corner target rings: dim normally, electric gold/cyan pulsing in Zone mode
    const ringPower = Math.max(zoneBlend, goldenBlend * 0.72);
    for (let i = 0; i < goalBundle.targetRings.length; i++) {
      const entry = goalBundle.targetRings[i];
      const ringColor = i === 0 ? scratchColorA : scratchColorB;
      if (zoneBlend > 0.1) {
        ringColor.copy(colCyan).lerp(colGold, 0.5 + 0.5 * Math.sin(timeSec * 7 + i * Math.PI));
      } else if (goldenBlend > 0.1) {
        ringColor.copy(colDimRing).lerp(colGold, goldenBlend);
      } else {
        ringColor.copy(colDimRing);
      }
      entry.outer.material.color.copy(ringColor);
      entry.outer.material.emissive.copy(ringColor);
      entry.outer.material.emissiveIntensity =
        0.35 + ringPower * (1.55 + fastPulse * 0.9);
      entry.outer.material.opacity = 0.36 + ringPower * 0.58;

      entry.inner.material.color.copy(ringColor);
      entry.inner.material.opacity = 0.14 + ringPower * (0.34 + fastPulse * 0.16);
      const scale = 1 + ringPower * (0.04 + fastPulse * 0.08);
      entry.group.scale.setScalar(scale);
    }

    // Goal post subtle rim glow in Golden wave / Zone
    const postGlow = Math.max(goldenBlend * 0.55, zoneBlend * 0.32);
    goalBundle.postMat.emissive.copy(goldenBlend > zoneBlend ? colAmber : colCyan);
    goalBundle.postMat.emissiveIntensity = postGlow * (0.65 + pulse * 0.35);

    // Scroll perimeter LED boards & blend accent hue
    boardBundle.scrollTex.offset.x = (timeSec * (zoneActive ? 0.18 : 0.085)) % 1;
    scratchColorA.copy(colCyan).lerp(colGold, Math.max(zoneBlend, goldenBlend));
    scratchColorB.copy(colEmerald).lerp(zoneBlend > goldenBlend ? colCyan : colAmber, Math.max(zoneBlend, goldenBlend));
    boardBundle.boardMat.emissive.copy(scratchColorA);
    boardBundle.boardMat.emissiveIntensity =
      0.55 + zoneBlend * 0.45 + goldenBlend * 0.5;
    standsBundle.fasciaMat.color.copy(scratchColorB);
    standsBundle.fasciaMat.emissive.copy(scratchColorB);
    standsBundle.fasciaMat.emissiveIntensity =
      0.85 + zoneBlend * 0.6 + goldenBlend * 0.7;

    // Shift accent lights & subtle volumetric floodlight beams
    goalLightLeft.color.copy(colCyan).lerp(colGold, Math.max(zoneBlend * 0.75, goldenBlend));
    goalLightRight.color.copy(colEmerald).lerp(zoneBlend > goldenBlend ? colCyan : colAmber, Math.max(zoneBlend, goldenBlend));
    goalLightLeft.intensity = 1.35 + zoneBlend * 1.1 + goldenBlend * 1.0;
    goalLightRight.intensity = 1.35 + zoneBlend * 1.1 + goldenBlend * 1.0;
    rimLight.intensity = goldenBlend * 2.8 + zoneBlend * 1.35;
    rimLight.color.copy(colAmber).lerp(colGold, 0.5 + 0.5 * pulse);

    const beamTint = scratchColorA.setHex(0xe0f2fe).lerp(colGold, goldenBlend * 0.45);
    for (const bm of beamMaterials) {
      bm.color.copy(beamTint);
      bm.opacity = 0.055 + zoneBlend * 0.02 + goldenBlend * 0.028;
    }

    // Gentle wind ripple on corner flags
    for (const f of flags) {
      f.cloth.rotation.y = Math.sin(timeSec * 4.2 + f.phase) * 0.28 + 0.15;
    }
  }

  // Initialize default visual state
  update(0, 0);

  return { stadiumGroup, setOpenAngles, setZoneMode, setSpecialWave, update };
}

function buildSkyDome() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#040914');
  grad.addColorStop(0.32, '#09152c');
  grad.addColorStop(0.56, '#132a4f');
  grad.addColorStop(0.72, '#1e3a5f');
  grad.addColorStop(1.0, '#0b1623');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(125, 24, 16),
    new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.BackSide,
      fog: false,
      depthWrite: false,
    })
  );
  sky.name = 'TwilightSkyDome';
  return sky;
}

function createLongitudinalPitchTexture(w, h, cfg) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Linear map between world (x, z) and canvas (px, py)
  // World -Z (goalZ = -34) sits at top of canvas (py near 0)
  const xToPx = (x) => ((x + STADIUM_WIDTH / 2) / STADIUM_WIDTH) * w;
  const zToPy = (z) => ((z - STADIUM_MIN_Z) / STADIUM_LENGTH) * h;

  // Alternating vibrant night-lit grass stripes (18 crosswise strips)
  const stripes = 18;
  const stripeH = h / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1b7f46' : '#156c3b';
    ctx.fillRect(0, i * stripeH, w, stripeH + 1);
  }

  // Subtle vertical mowing lane contrast down central attacking corridor
  const corrGrad = ctx.createLinearGradient(xToPx(-cfg.halfGoalWidth - 2), 0, xToPx(cfg.halfGoalWidth + 2), 0);
  corrGrad.addColorStop(0, 'rgba(255,255,255,0)');
  corrGrad.addColorStop(0.5, 'rgba(134,239,172,0.08)');
  corrGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = corrGrad;
  ctx.fillRect(0, 0, w, h);

  // Outer perimeter track grass slightly darker
  ctx.fillStyle = 'rgba(5, 22, 16, 0.36)';
  ctx.fillRect(0, 0, xToPx(-cfg.halfWidth), h);
  ctx.fillRect(xToPx(cfg.halfWidth), 0, w - xToPx(cfg.halfWidth), h);
  ctx.fillRect(0, 0, w, zToPy(cfg.goalZ));
  ctx.fillRect(0, zToPy(cfg.startZ + 6), w, h - zToPy(cfg.startZ + 6));

  // Fine organic grass grain
  ctx.fillStyle = 'rgba(255,255,255,0.028)';
  for (let i = 0; i < 6500; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    ctx.fillRect(gx, gy, 2, 3);
  }

  // Crisp white pitch markings
  ctx.strokeStyle = 'rgba(248, 252, 250, 0.92)';
  ctx.lineWidth = 7;

  const leftLine = xToPx(-cfg.halfWidth);
  const rightLine = xToPx(cfg.halfWidth);
  const goalLine = zToPy(cfg.goalZ);
  const backLine = zToPy(cfg.startZ + 6);

  // Touchlines & goal lines
  ctx.strokeRect(leftLine, goalLine, rightLine - leftLine, backLine - goalLine);

  // Penalty box (16.5m deep, 21m wide)
  const penHalfW = Math.min(cfg.halfWidth - 2.2, 10.2);
  const penDepth = 16.5;
  ctx.strokeRect(
    xToPx(-penHalfW),
    goalLine,
    xToPx(penHalfW) - xToPx(-penHalfW),
    zToPy(cfg.goalZ + penDepth) - goalLine
  );

  // 6-yard goal box
  const sixHalfW = cfg.halfGoalWidth + 2.1;
  const sixDepth = 5.5;
  ctx.strokeRect(
    xToPx(-sixHalfW),
    goalLine,
    xToPx(sixHalfW) - xToPx(-sixHalfW),
    zToPy(cfg.goalZ + sixDepth) - goalLine
  );

  // Penalty spot & penalty arc
  const penSpotY = zToPy(cfg.goalZ + 11);
  ctx.fillStyle = 'rgba(248, 252, 250, 0.95)';
  ctx.beginPath();
  ctx.arc(xToPx(0), penSpotY, 9, 0, Math.PI * 2);
  ctx.fill();

  const arcR = zToPy(cfg.goalZ + 19.6) - zToPy(cfg.goalZ + 11);
  ctx.beginPath();
  ctx.arc(xToPx(0), penSpotY, arcR, 0.56, Math.PI - 0.56);
  ctx.stroke();

  // Midfield line & center circle near Z = +6
  const midY = zToPy(6);
  ctx.beginPath();
  ctx.moveTo(leftLine, midY);
  ctx.lineTo(rightLine, midY);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(xToPx(0), midY, 128, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle corner arcs
  const cR = 26;
  ctx.beginPath();
  ctx.arc(leftLine, goalLine, cR, 0, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(rightLine, goalLine, cR, Math.PI / 2, Math.PI);
  ctx.stroke();

  // Start kick-off marker at startZ
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.beginPath();
  ctx.arc(xToPx(0), zToPy(cfg.startZ), 12, 0, Math.PI * 2);
  ctx.fill();

  // Subtle turf distance markers at 30m, 20m, 12m (painted cleanly onto turf)
  const markers = [
    { dist: 30, z: cfg.goalZ + 30, tint: 'rgba(226, 232, 240, 0.34)', label: '30M' },
    { dist: 20, z: cfg.goalZ + 20, tint: 'rgba(125, 211, 252, 0.42)', label: '20M' },
    { dist: 12, z: cfg.goalZ + 12, tint: 'rgba(253, 224, 71, 0.44)', label: '12M' },
  ];

  for (const m of markers) {
    const py = zToPy(m.z);
    ctx.save();
    ctx.strokeStyle = m.tint;
    ctx.lineWidth = m.dist === 12 ? 6 : 5;
    ctx.setLineDash([22, 18]);
    ctx.beginPath();
    ctx.moveTo(leftLine + 16, py);
    ctx.lineTo(rightLine - 16, py);
    ctx.stroke();
    ctx.restore();

    // Subtle distance labels on both flanks (readable from striker eye level)
    ctx.save();
    ctx.fillStyle = m.tint;
    ctx.font = '800 38px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(m.label, xToPx(-9.2), py - 10);
    ctx.fillText(m.label, xToPx(9.2), py - 10);
    ctx.restore();
  }

  return new THREE.CanvasTexture(canvas);
}

function buildCornerFlag(x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.04, 1.55, 8),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.4 })
  );
  pole.position.y = 0.775;
  group.add(pole);

  const clothGeo = new THREE.PlaneGeometry(0.46, 0.3);
  clothGeo.translate(0.23, 0, 0);
  const cloth = new THREE.Mesh(
    clothGeo,
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      side: THREE.DoubleSide,
    })
  );
  cloth.position.y = 1.38;
  group.add(cloth);

  return { group, cloth };
}

function buildGoalAssembly(cfg) {
  const group = new THREE.Group();
  group.name = 'TargetGoal';
  const r = cfg.postRadius;
  const hw = cfg.halfGoalWidth;
  const h = cfg.goalHeight;
  const depth = cfg.goalDepth;
  const gz = cfg.goalZ;

  const postMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.22,
    metalness: 0.48,
    emissive: 0x22d3ee,
    emissiveIntensity: 0,
  });

  // Main goalposts & crossbar
  const postGeo = new THREE.CylinderGeometry(r, r, h, 16);
  for (const xSign of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(xSign * hw, h / 2, gz);
    post.castShadow = true;
    group.add(post);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(r * 1.04, 12, 10), postMat);
    elbow.position.set(xSign * hw, h, gz);
    group.add(elbow);
  }

  const barGeo = new THREE.CylinderGeometry(r, r, hw * 2, 16);
  const crossbar = new THREE.Mesh(barGeo, postMat);
  crossbar.rotation.z = Math.PI / 2;
  crossbar.position.set(0, h, gz);
  crossbar.castShadow = true;
  group.add(crossbar);

  // Rear frame supports
  const supportMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.35,
    metalness: 0.6,
  });
  const backZ = gz - depth;
  for (const xSign of [-1, 1]) {
    const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, h, 10), supportMat);
    bp.position.set(xSign * hw, h / 2, backZ);
    group.add(bp);

    const topArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, depth, 10),
      supportMat
    );
    topArm.rotation.x = Math.PI / 2;
    topArm.position.set(xSign * hw, h, gz - depth / 2);
    group.add(topArm);

    const bottomArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, depth, 8),
      supportMat
    );
    bottomArm.rotation.x = Math.PI / 2;
    bottomArm.position.set(xSign * hw, 0.055, gz - depth / 2);
    group.add(bottomArm);
  }

  const backBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, hw * 2, 10),
    supportMat
  );
  backBar.rotation.z = Math.PI / 2;
  backBar.position.set(0, 0.055, backZ);
  group.add(backBar);

  // Translucent woven grid net
  const netTex = createNetTexture();
  netTex.wrapS = THREE.RepeatWrapping;
  netTex.wrapT = THREE.RepeatWrapping;
  netTex.repeat.set(9, 4);

  const netMat = new THREE.MeshStandardMaterial({
    map: netTex,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    roughness: 0.9,
    depthWrite: false,
  });

  const backNet = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, h), netMat);
  backNet.position.set(0, h / 2, backZ);
  group.add(backNet);

  const topNet = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, depth), netMat);
  topNet.rotation.x = Math.PI / 2;
  topNet.position.set(0, h, gz - depth / 2);
  group.add(topNet);

  const sideNetGeo = new THREE.PlaneGeometry(depth, h);
  for (const xSign of [-1, 1]) {
    const sideNet = new THREE.Mesh(sideNetGeo, netMat);
    sideNet.rotation.y = Math.PI / 2;
    sideNet.position.set(xSign * hw, h / 2, gz - depth / 2);
    group.add(sideNet);
  }

  // Subtle goal-frame lane glow strips controlled by setOpenAngles({ left, center, right })
  const laneSpan = (hw * 2 - r * 2) / 3;
  const openStrips = {};
  const openCrossbars = {};
  const openSheets = {};
  const lanes = [
    { key: 'left', cx: -laneSpan },
    { key: 'center', cx: 0 },
    { key: 'right', cx: laneSpan },
  ];

  for (const { key, cx } of lanes) {
    // Glowing turf threshold strip along goal line
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(laneSpan - 0.16, 0.24),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(cx, 0.032, gz + 0.16);
    group.add(strip);
    openStrips[key] = strip;

    // Slim goal-frame glow bar beneath the crossbar segment
    const barGlow = new THREE.Mesh(
      new THREE.BoxGeometry(laneSpan - 0.14, 0.085, 0.12),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    barGlow.position.set(cx, h - r - 0.06, gz + 0.06);
    group.add(barGlow);
    openCrossbars[key] = barGlow;

    // Very soft vertical open-lane shimmer curtain
    const sheet = new THREE.Mesh(
      new THREE.PlaneGeometry(laneSpan - 0.2, h - r * 1.4),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    sheet.position.set(cx, (h - r) / 2, gz - 0.06);
    group.add(sheet);
    openSheets[key] = sheet;
  }

  // Top-Corner Target Rings suspended inside upper-left & upper-right corners
  const targetRings = [];
  for (const xSign of [-1, 1]) {
    const ringGroup = new THREE.Group();
    ringGroup.position.set(xSign * (hw - 0.78), h - 0.72, gz + 0.05);

    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.052, 12, 28),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.36,
        roughness: 0.2,
      })
    );
    ringGroup.add(outer);

    const inner = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.26, 20),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ringGroup.add(inner);

    group.add(ringGroup);
    targetRings.push({ group: ringGroup, outer, inner });
  }

  return { group, postMat, openStrips, openCrossbars, openSheets, targetRings };
}

function createNetTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.88)';
  ctx.lineWidth = 4;

  const step = 32;
  for (let i = 0; i <= 128; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  return new THREE.CanvasTexture(canvas);
}

function buildPerimeterLEDBoards(cfg) {
  const group = new THREE.Group();
  group.name = 'LEDBoards';

  const scrollTex = createLEDTexture();
  scrollTex.wrapS = THREE.RepeatWrapping;
  scrollTex.wrapT = THREE.ClampToEdgeWrapping;
  scrollTex.repeat.set(8, 1);
  scrollTex.colorSpace = THREE.SRGBColorSpace;

  const boardMat = new THREE.MeshStandardMaterial({
    map: scrollTex,
    emissive: 0x22d3ee,
    emissiveMap: scrollTex,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    metalness: 0.25,
  });

  const boardH = 0.88;
  const boardT = 0.28;
  const sideGeo = new THREE.BoxGeometry(boardT, boardH, STADIUM_LENGTH);

  for (const xSign of [-1, 1]) {
    const board = new THREE.Mesh(sideGeo, boardMat);
    board.position.set(xSign * (cfg.halfWidth + 1.45), boardH / 2, 0);
    board.receiveShadow = true;
    group.add(board);
  }

  // End LED segments behind goal line (leaving clean frame gap behind goal)
  const endSegLen = cfg.halfWidth + 1.45 - (cfg.halfGoalWidth + 0.85);
  const endGeo = new THREE.BoxGeometry(endSegLen, boardH, boardT);
  for (const xSign of [-1, 1]) {
    const seg = new THREE.Mesh(endGeo, boardMat);
    seg.position.set(
      xSign * (cfg.halfGoalWidth + 0.85 + endSegLen / 2),
      boardH / 2,
      cfg.goalZ - 3.0
    );
    group.add(seg);
  }

  return { group, scrollTex, boardMat };
}

function createLEDTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#071324';
  ctx.fillRect(0, 0, 512, 96);

  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(0, 86, 512, 10);

  ctx.fillStyle = '#e0f2fe';
  ctx.font = '800 34px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('STRIKER POV  •  BEND IT', 256, 50);

  return new THREE.CanvasTexture(canvas);
}

function buildGrandstands(cfg) {
  const group = new THREE.Group();
  group.name = 'Grandstands';

  const crowdTex = createCrowdTexture();
  crowdTex.wrapS = THREE.RepeatWrapping;
  crowdTex.wrapT = THREE.RepeatWrapping;
  crowdTex.repeat.set(4, 1);
  crowdTex.colorSpace = THREE.SRGBColorSpace;

  const crowdMat = new THREE.MeshStandardMaterial({
    map: crowdTex,
    roughness: 0.9,
    metalness: 0.05,
  });

  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.88,
  });

  // Main rear grandstand behind goal (Z < -39)
  const standWidth = STADIUM_WIDTH + 10;
  for (let tier = 0; tier < 4; tier++) {
    const h = 1.45 * (tier + 1);
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(standWidth, h, 1.9),
      tier === 0 ? concreteMat : crowdMat
    );
    step.position.set(0, h / 2, -40.2 - tier * 1.9);
    step.receiveShadow = true;
    group.add(step);
  }

  // Dramatic rear canopy roof & glowing fascia ribbon
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(standWidth + 3, 0.5, 9.6),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.35 })
  );
  roof.position.set(0, 9.4, -43.2);
  roof.rotation.x = 0.09;
  group.add(roof);

  const fasciaMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.9,
    roughness: 0.25,
  });
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(standWidth + 3.1, 0.28, 0.35),
    fasciaMat
  );
  fascia.position.set(0, 8.95, -38.4);
  group.add(fascia);

  // Side lower grandstands flanking the longitudinal arena
  const sideStandLen = STADIUM_LENGTH - 6;
  for (const xSign of [-1, 1]) {
    for (let tier = 0; tier < 3; tier++) {
      const h = 1.3 * (tier + 1);
      const bank = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, h, sideStandLen),
        tier === 0 ? concreteMat : crowdMat
      );
      bank.position.set(xSign * (cfg.halfWidth + 3.1 + tier * 1.75), h / 2, 0);
      group.add(bank);
    }

    const sideFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.22, sideStandLen),
      fasciaMat
    );
    sideFascia.position.set(xSign * (cfg.halfWidth + 2.3), 1.48, 0);
    group.add(sideFascia);
  }

  return { group, fasciaMat };
}

function createCrowdTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 128);

  const colors = ['#1d4ed8', '#e11d48', '#f8fafc', '#0ea5e9', '#f59e0b', '#334155', '#475569'];
  for (let row = 0; row < 12; row++) {
    const y = row * 10.5 + 4;
    for (let col = 0; col < 64; col++) {
      const x = col * 8 + ((row % 2) * 3);
      if (Math.random() > 0.12) {
        ctx.fillStyle = colors[(row * 7 + col * 13 + Math.floor(Math.random() * 5)) % colors.length];
        ctx.fillRect(x, y, 5.5, 6.5);
      }
    }
  }
  return new THREE.CanvasTexture(canvas);
}

function buildFloodlightTower(x, z, targetZ) {
  const tower = new THREE.Group();
  tower.position.set(x, 0, z);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.42,
    metalness: 0.72,
  });

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 18.5, 10), steelMat);
  pole.position.y = 9.25;
  tower.add(pole);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 1.5, 0.45),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xe0f2fe,
      emissiveIntensity: 1.7,
      roughness: 0.2,
    })
  );
  head.position.y = 18.5;
  head.lookAt(0, 1, targetZ * 0.45);
  tower.add(head);

  // Very subtle atmospheric light cone beam aimed onto the pitch
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.055,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const coneGeo = new THREE.ConeGeometry(8.2, 26, 14, 1, true);
  coneGeo.translate(0, -13, 0);
  const beam = new THREE.Mesh(coneGeo, beamMat);
  beam.position.y = 18.3;
  // Aim downward toward central attacking zone
  const dx = 0 - x;
  const dz = targetZ * 0.35 - z;
  const dy = -18.3;
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  tower.add(beam);

  return { tower, beamMat };
}
