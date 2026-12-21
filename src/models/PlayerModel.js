import * as THREE from 'three';

const ROLE_PALETTES = {
  PRESSER: {
    jersey: 0xef4444,
    jerseyHex: '#ef4444',
    accent: 0xfca5a5,
    accentHex: '#ffffff',
    shorts: 0x1e1b2e,
    socks: 0xdc2626,
    scale: 1.0,
    shoulderScale: 1.0,
  },
  MARKER: {
    jersey: 0xf97316,
    jerseyHex: '#f97316',
    accent: 0xfed7aa,
    accentHex: '#0f172a',
    shorts: 0x18181b,
    socks: 0xea580c,
    scale: 0.99,
    shoulderScale: 0.98,
  },
  BLOCKER: {
    jersey: 0xa855f7,
    jerseyHex: '#a855f7',
    accent: 0xe9d5ff,
    accentHex: '#ffffff',
    shorts: 0x0f172a,
    socks: 0x9333ea,
    scale: 1.07,
    shoulderScale: 1.15,
  },
  GK: {
    jersey: 0xfacc15,
    jerseyHex: '#facc15',
    accent: 0x111827,
    accentHex: '#0f172a',
    shorts: 0x0f172a,
    socks: 0xeab308,
    scale: 1.05,
    shoulderScale: 1.08,
  },
};

const SKIN_TONES = [0xf1c29b, 0xe0a980, 0xc6865c, 0x8d5524];

/**
 * PlayerModel — Articulated, role-colored 3D defender / goalkeeper rig.
 *
 * Local forward axis is +Z (facing the attacking striker coming from +Z),
 * matching standard Three.js orientation (`root.rotation.y = state.facing ?? 0`).
 */
export class PlayerModel {
  constructor(scene, role = 'PRESSER', number = 4) {
    this.scene = scene;
    this.role = typeof role === 'string' && ROLE_PALETTES[role.toUpperCase()]
      ? role.toUpperCase()
      : 'PRESSER';
    this.number = number;

    const palette = ROLE_PALETTES[this.role];
    this.root = new THREE.Group();
    this.root.name = `Defender_${this.role}_${number}`;

    this.bodyPivot = new THREE.Group();
    this.bodyPivot.scale.setScalar(palette.scale);
    this.root.add(this.bodyPivot);

    const skinColor = SKIN_TONES[Math.abs(Math.floor(number)) % SKIN_TONES.length];
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
    const hairMat = new THREE.MeshStandardMaterial({
      color: number % 2 === 0 ? 0x0f172a : 0x3f1d0b,
      roughness: 0.85,
    });
    const jerseyMat = new THREE.MeshStandardMaterial({
      color: palette.jersey,
      roughness: 0.52,
      metalness: 0.08,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: palette.accent,
      roughness: 0.45,
    });
    const shortsMat = new THREE.MeshStandardMaterial({
      color: palette.shorts,
      roughness: 0.72,
    });
    const sockMat = new THREE.MeshStandardMaterial({
      color: palette.socks,
      roughness: 0.7,
    });
    const cleatMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4,
      metalness: 0.2,
    });

    this._jerseyMat = jerseyMat;
    this._textures = [];

    // 1. Torso with shoulder trim + crisp front & back jersey numbers
    const torsoW = 0.56 * palette.shoulderScale;
    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(torsoW, 0.74, 0.36),
      jerseyMat
    );
    torso.position.y = 1.18;
    torso.castShadow = true;
    this.bodyPivot.add(torso);

    const shoulderBand = new THREE.Mesh(
      new THREE.BoxGeometry(torsoW + 0.03, 0.1, 0.38),
      accentMat
    );
    shoulderBand.position.y = 1.48;
    this.bodyPivot.add(shoulderBand);

    // Front (+Z) & back (-Z) jersey number plates
    const numTex = createJerseyNumberTexture(number, palette.jerseyHex, palette.accentHex);
    numTex.colorSpace = THREE.SRGBColorSpace;
    this._textures.push(numTex);
    const numMat = new THREE.MeshBasicMaterial({ map: numTex });

    const frontNum = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.42), numMat);
    frontNum.position.set(0, 1.16, 0.186);
    this.bodyPivot.add(frontNum);

    const backNum = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.42), numMat);
    backNum.rotation.y = Math.PI;
    backNum.position.set(0, 1.16, -0.186);
    this.bodyPivot.add(backNum);

    // Shorts
    const shorts = new THREE.Mesh(
      new THREE.BoxGeometry(0.52 * palette.shoulderScale * 0.96, 0.31, 0.35),
      shortsMat
    );
    shorts.position.y = 0.72;
    shorts.castShadow = true;
    this.bodyPivot.add(shorts);

    // 2. Head group (front faces +Z)
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.78, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), skinMat);
    head.castShadow = true;
    this.headGroup.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.244, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hair.position.set(0, 0.03, -0.02);
    this.headGroup.add(hair);

    // Expressive eyes facing +Z (clearly reads oncoming defenders)
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const eyeGeo = new THREE.SphereGeometry(0.038, 8, 8);
    const pupilGeo = new THREE.SphereGeometry(0.022, 8, 8);
    for (const ex of [-0.078, 0.078]) {
      const sclera = new THREE.Mesh(eyeGeo, eyeWhiteMat);
      sclera.position.set(ex, 0.02, 0.195);
      this.headGroup.add(sclera);

      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(ex, 0.018, 0.222);
      this.headGroup.add(pupil);
    }
    this.bodyPivot.add(this.headGroup);

    // 3. Articulated arms (white gloves for GK!)
    const handMat =
      this.role === 'GK'
        ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })
        : skinMat;
    const armOffsetX = torsoW / 2 + 0.095;
    this._armOffsetX = armOffsetX;
    this.leftArmPivot = createArmPivot(-armOffsetX, jerseyMat, handMat, this.role === 'GK');
    this.rightArmPivot = createArmPivot(armOffsetX, jerseyMat, handMat, this.role === 'GK');
    this.bodyPivot.add(this.leftArmPivot, this.rightArmPivot);

    // 4. Articulated legs with boots pointing +Z
    this.leftLegPivot = createLegPivot(-0.14, skinMat, sockMat, cleatMat, accentMat);
    this.rightLegPivot = createLegPivot(0.14, skinMat, sockMat, cleatMat, accentMat);
    this.bodyPivot.add(this.leftLegPivot, this.rightLegPivot);

    // 5. Ground contact shadow disc
    this._shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 18),
      new THREE.MeshBasicMaterial({
        color: 0x040912,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      })
    );
    this._shadow.rotation.x = -Math.PI / 2;
    this._shadow.position.y = 0.024;
    this.root.add(this._shadow);

    // 6. Foot telegraph warning ring (pulsing when state.warning === true)
    const warnColor = this.role === 'BLOCKER' ? 0xc084fc : 0xfef08a;
    this._baseWarnColor = warnColor;
    this.warningRing = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.86, 28),
      new THREE.MeshBasicMaterial({
        color: warnColor,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.warningRing.rotation.x = -Math.PI / 2;
    this.warningRing.position.y = 0.042;
    this.warningRing.visible = false;
    this.root.add(this.warningRing);

    this._warningPulseRing = new THREE.Mesh(
      new THREE.RingGeometry(0.84, 0.96, 28),
      new THREE.MeshBasicMaterial({
        color: palette.jersey,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this._warningPulseRing.rotation.x = -Math.PI / 2;
    this._warningPulseRing.position.y = 0.038;
    this._warningPulseRing.visible = false;
    this.root.add(this._warningPulseRing);

    // 7. Spinning dizzy halo for ankle-break stun state
    this.dizzyHalo = new THREE.Group();
    this.dizzyHalo.position.set(0, 2.26, 0);
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.022, 8, 22),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.82,
      })
    );
    haloRing.rotation.x = Math.PI / 2;
    this.dizzyHalo.add(haloRing);

    const starMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    const starGeo = new THREE.OctahedronGeometry(0.085, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const star = new THREE.Mesh(starGeo, starMat);
      star.position.set(Math.cos(a) * 0.34, 0.04, Math.sin(a) * 0.34);
      this.dizzyHalo.add(star);
    }
    this.dizzyHalo.visible = false;
    this.root.add(this.dizzyHalo);

    this._runCycle = Math.random() * Math.PI * 2;
    this._lastTime = 0;

    scene.add(this.root);
  }

  /**
   * Synchronize defender / GK pose and FX from simulation state.
   */
  sync(state = {}, timeSec = 0) {
    const px = state.pos?.x ?? state.x ?? 0;
    const pz = state.pos?.z ?? state.z ?? 0;
    const jumping = Boolean(state.jumping);
    const sliding = Boolean(state.sliding);
    const rawY = state.pos?.y ?? state.y;
    const py = jumping && Number.isFinite(rawY) ? rawY : 0;
    this.root.position.set(px, py, pz);

    // Local front is +Z (facing attacking striker coming from +Z)
    if (Number.isFinite(state.facing)) {
      this.root.rotation.y = state.facing;
    } else {
      this.root.rotation.y = 0;
    }

    const dt = this._lastTime > 0 ? Math.min(0.08, Math.max(0, timeSec - this._lastTime)) : 0.016;
    this._lastTime = timeSec;

    const vx = state.vel?.x ?? state.vx ?? 0;
    const vz = state.vel?.z ?? state.vz ?? 0;
    const speed = state.speed ?? Math.hypot(vx, vz);
    const runRatio = THREE.MathUtils.clamp(speed / 6.5, 0, 1.2);

    if (Number.isFinite(state.runCycle)) {
      this._runCycle = state.runCycle;
    } else {
      this._runCycle += dt * (2.5 + runRatio * 9.5);
    }

    const stunTimer = state.stunTimer ?? 0;
    const beaten = Boolean(state.beaten);
    const warning = Boolean(state.warning);
    const angleClosing = Boolean(state.angleClosing);
    const effectiveRole =
      typeof state.role === 'string' && state.role.length > 0
        ? state.role.toUpperCase()
        : this.role;
    const diveProgress = THREE.MathUtils.clamp(state.diveProgress ?? 0, 0, 1);
    const diveDir = state.diveDir ? Math.sign(state.diveDir) : 1;
    const isDiving = this.role === 'GK' && diveProgress > 0.01;

    // Reset base pivot positions, rotations, turf-pinned FX offsets, and ring colors
    this.bodyPivot.position.set(0, 0, 0);
    this.bodyPivot.rotation.set(0, 0, 0);
    this.headGroup.rotation.set(0, 0, 0);
    this.leftArmPivot.position.set(-this._armOffsetX, 1.44, 0);
    this.rightArmPivot.position.set(this._armOffsetX, 1.44, 0);
    this.leftArmPivot.rotation.set(0, 0, 0);
    this.rightArmPivot.rotation.set(0, 0, 0);
    this.leftLegPivot.position.set(-0.14, 0.62, 0);
    this.rightLegPivot.position.set(0.14, 0.62, 0);
    this.leftLegPivot.rotation.set(0, 0, 0);
    this.rightLegPivot.rotation.set(0, 0, 0);
    this._shadow.position.y = 0.024 - py;
    this.warningRing.position.y = 0.042 - py;
    this._warningPulseRing.position.y = 0.038 - py;
    this.warningRing.material.color.setHex(this._baseWarnColor);
    this._warningPulseRing.material.color.setHex(ROLE_PALETTES[this.role].jersey);

    // Default emissive reset
    if (sliding && stunTimer <= 0 && !beaten) {
      this._jerseyMat.emissive.setHex(0xef4444);
      this._jerseyMat.emissiveIntensity = 0.3 + 0.22 * Math.sin(timeSec * 24);
    } else {
      this._jerseyMat.emissive.setHex(warning ? ROLE_PALETTES[this.role].jersey : 0x000000);
      this._jerseyMat.emissiveIntensity = warning ? 0.25 + 0.2 * Math.sin(timeSec * 16) : 0;
    }

    if (isDiving) {
      // Full dramatic lateral flying GK dive
      const arc = Math.sin(diveProgress * Math.PI);
      this.bodyPivot.position.y = 0.28 + arc * 0.62;
      this.bodyPivot.rotation.z = -diveDir * (1.28 * Math.min(1, diveProgress * 1.35));
      this.bodyPivot.rotation.x = 0.14;
      // Both arms stretched straight overhead along the dive vector
      this.leftArmPivot.rotation.x = -2.85;
      this.rightArmPivot.rotation.x = -2.85;
      this.leftArmPivot.rotation.z = 0.14;
      this.rightArmPivot.rotation.z = -0.14;
      // Slight scissor trail on legs
      this.leftLegPivot.rotation.x = 0.22;
      this.rightLegPivot.rotation.x = -0.12;
      this._shadow.scale.set(1.85, 0.72, 1);
      this._shadow.material.opacity = Math.max(0.14, 0.36 - arc * 0.16);
      this.dizzyHalo.visible = false;
    } else if (stunTimer > 0) {
      // Ankle-break tilted stumble + spinning dizzy halo
      const wobble = Math.sin(timeSec * 13.5);
      const staggerDir = Number.isFinite(state.stunDir) && state.stunDir !== 0 ? Math.sign(state.stunDir) : 1;
      this.bodyPivot.position.y = -0.16 + Math.abs(wobble) * 0.04;
      this.bodyPivot.rotation.z = staggerDir * 0.34 + wobble * 0.14;
      this.bodyPivot.rotation.x = -0.24;
      this.headGroup.rotation.z = -wobble * 0.22;
      this.leftArmPivot.rotation.z = -0.95 - wobble * 0.25;
      this.rightArmPivot.rotation.z = 0.95 - wobble * 0.25;
      this.leftArmPivot.rotation.x = -0.4;
      this.rightArmPivot.rotation.x = 0.35;
      this.leftLegPivot.rotation.x = 0.32;
      this.rightLegPivot.rotation.x = -0.36;
      this.leftLegPivot.rotation.z = -0.18;
      this.rightLegPivot.rotation.z = 0.22;

      this.dizzyHalo.visible = true;
      this.dizzyHalo.rotation.y = timeSec * 6.5;
      this.dizzyHalo.position.set(staggerDir * 0.24, 2.08 + wobble * 0.04, -0.18);
      this._shadow.scale.setScalar(1.0);
      this._shadow.material.opacity = 0.34;
    } else if (beaten) {
      // Defeated slump after striker cooks the defender
      this.bodyPivot.position.y = -0.26;
      this.bodyPivot.rotation.x = 0.42;
      this.headGroup.rotation.x = 0.38;
      this.leftArmPivot.rotation.x = -0.58;
      this.rightArmPivot.rotation.x = -0.58;
      this.leftArmPivot.rotation.z = -0.18;
      this.rightArmPivot.rotation.z = 0.18;
      this.leftLegPivot.rotation.x = -0.28;
      this.rightLegPivot.rotation.x = -0.28;
      this.dizzyHalo.visible = false;
      this._shadow.scale.setScalar(0.95);
      this._shadow.material.opacity = 0.26;
    } else if (sliding) {
      // Aggressive feet-first slide tackle toward +Z local front (pitch back, right leg leads)
      this.bodyPivot.position.set(0, 0.24, 0.42);
      this.bodyPivot.rotation.x = -1.12;
      this.headGroup.rotation.x = 0.65;
      // Right lead leg extends straight forward along +Z (total rx = -1.12 - 0.18 = -1.30 rad)
      this.rightLegPivot.rotation.set(-0.18, 0, 0.06);
      // Left trailing leg tucked underneath/to the side above the turf
      this.leftLegPivot.rotation.set(0.42, 0, -0.78);
      // Arms flared wide out for balance
      this.leftArmPivot.rotation.set(0.45, 0, -1.18);
      this.rightArmPivot.rotation.set(0.35, 0, 1.18);
      this.dizzyHalo.visible = false;
      this._shadow.scale.set(1.25, 1.95, 1);
      this._shadow.material.opacity = 0.42;
    } else if (jumping) {
      // Classic free-kick wall jump: arms tucked tightly across front torso, legs straight/snug
      this.bodyPivot.position.y = -0.05;
      this.bodyPivot.rotation.x = 0.04;
      this.headGroup.rotation.x = 0.14;
      this.leftArmPivot.position.set(-this._armOffsetX + 0.04, 1.42, 0.08);
      this.rightArmPivot.position.set(this._armOffsetX - 0.04, 1.42, 0.05);
      this.leftArmPivot.rotation.set(-0.72, 0, 0.66);
      this.rightArmPivot.rotation.set(-0.66, 0, -0.66);
      this.leftLegPivot.position.set(-0.12, 0.62, 0);
      this.rightLegPivot.position.set(0.12, 0.62, 0);
      this.leftLegPivot.rotation.set(-0.16, 0, 0.03);
      this.rightLegPivot.rotation.set(-0.16, 0, -0.03);
      this.dizzyHalo.visible = false;
      const airScale = Math.max(0.5, 1.0 - py * 0.35);
      this._shadow.scale.setScalar(airScale);
      this._shadow.material.opacity = Math.max(0.14, 0.38 - py * 0.18);
    } else if (effectiveRole === 'GK' && angleClosing) {
      // GK starfish angle-closing 1v1 stance: low CG, wide arms (±1.08 rad), wide legs
      this.bodyPivot.position.y = -0.10;
      this.bodyPivot.rotation.x = 0.16;
      this.headGroup.rotation.x = -0.14;
      this.leftArmPivot.rotation.z = -1.08;
      this.rightArmPivot.rotation.z = 1.08;
      this.leftArmPivot.rotation.x = -0.28 + Math.sin(timeSec * 6.0) * 0.08;
      this.rightArmPivot.rotation.x = -0.28 - Math.sin(timeSec * 6.0) * 0.08;
      const shuffle = Math.sin(this._runCycle) * 0.22 * runRatio;
      this.leftLegPivot.position.set(-0.18, 0.62, 0);
      this.rightLegPivot.position.set(0.18, 0.62, 0);
      this.leftLegPivot.rotation.x = shuffle;
      this.rightLegPivot.rotation.x = -shuffle;
      this.leftLegPivot.rotation.z = -0.34;
      this.rightLegPivot.rotation.z = 0.34;
      this.dizzyHalo.visible = false;
      this._shadow.scale.set(1.48, 0.96, 1);
      this._shadow.material.opacity = 0.44;
    } else if (this.role === 'BLOCKER') {
      // Wide blocking wall stance with arms spread outward
      const bounce = Math.sin(this._runCycle * 1.1) * 0.045;
      this.bodyPivot.position.y = -0.06 + Math.abs(bounce);
      this.bodyPivot.rotation.x = 0.14;
      this.leftArmPivot.rotation.z = -1.12;
      this.rightArmPivot.rotation.z = 1.12;
      this.leftArmPivot.rotation.x = -0.26 + Math.sin(timeSec * 5) * 0.1;
      this.rightArmPivot.rotation.x = -0.26 - Math.sin(timeSec * 5) * 0.1;
      const sway = Math.sin(this._runCycle) * 0.32 * Math.max(0.25, runRatio);
      this.leftLegPivot.rotation.x = sway;
      this.rightLegPivot.rotation.x = -sway;
      this.leftLegPivot.rotation.z = -0.18;
      this.rightLegPivot.rotation.z = 0.18;
      this.dizzyHalo.visible = false;
      this._shadow.scale.set(1.18, 0.96, 1);
      this._shadow.material.opacity = 0.4;
    } else if (this.role === 'GK') {
      // Athletic keeper ready crouch bouncing on toes
      const hop = Math.abs(Math.sin(timeSec * 5.2)) * 0.06;
      this.bodyPivot.position.y = -0.08 + hop;
      this.bodyPivot.rotation.x = 0.18;
      this.leftArmPivot.rotation.z = -0.68;
      this.rightArmPivot.rotation.z = 0.68;
      this.leftArmPivot.rotation.x = -0.82;
      this.rightArmPivot.rotation.x = -0.82;
      const shuffle = Math.sin(this._runCycle) * 0.25 * runRatio;
      this.leftLegPivot.rotation.x = shuffle;
      this.rightLegPivot.rotation.x = -shuffle;
      this.leftLegPivot.rotation.z = -0.16;
      this.rightLegPivot.rotation.z = 0.16;
      this.dizzyHalo.visible = false;
      this._shadow.scale.setScalar(1.08);
      this._shadow.material.opacity = 0.38;
    } else {
      // PRESSER / MARKER active athletic running stride
      const swing = Math.sin(this._runCycle) * 0.78 * Math.max(0.18, runRatio);
      this.bodyPivot.position.y = Math.abs(Math.sin(this._runCycle)) * 0.08 * runRatio;
      this.bodyPivot.rotation.x = 0.16 * runRatio + (warning ? 0.16 : 0);
      this.leftArmPivot.rotation.x = -swing * 0.85;
      this.rightArmPivot.rotation.x = swing * 0.85;
      this.leftArmPivot.rotation.z = warning ? -0.35 : -0.1;
      this.rightArmPivot.rotation.z = warning ? 0.35 : 0.1;
      this.leftLegPivot.rotation.x = swing;
      this.rightLegPivot.rotation.x = -swing;
      this.dizzyHalo.visible = false;
      this._shadow.scale.setScalar(1.0);
      this._shadow.material.opacity = 0.38;
    }

    // Pulsing foot telegraph warning ring when attacking tackle window or slide tackle is active
    const showWarn = (warning || sliding) && stunTimer <= 0 && !beaten;
    this.warningRing.visible = showWarn;
    this._warningPulseRing.visible = showWarn;
    if (showWarn) {
      if (sliding) {
        this.warningRing.material.color.setHex(0xff2442);
        this._warningPulseRing.material.color.setHex(0xef4444);
        const p = 0.5 + 0.5 * Math.sin(timeSec * 26);
        this.warningRing.scale.setScalar(1.0 + p * 0.3);
        this.warningRing.material.opacity = 0.72 + p * 0.28;

        const wave = (timeSec * 4.2) % 1;
        this._warningPulseRing.scale.setScalar(0.9 + wave * 1.1);
        this._warningPulseRing.material.opacity = (1 - wave) * 0.85;
      } else {
        const p = 0.5 + 0.5 * Math.sin(timeSec * 18);
        this.warningRing.scale.setScalar(0.95 + p * 0.18);
        this.warningRing.material.opacity = 0.55 + p * 0.4;

        const wave = (timeSec * 2.6) % 1;
        this._warningPulseRing.scale.setScalar(0.85 + wave * 0.85);
        this._warningPulseRing.material.opacity = (1 - wave) * 0.65;
      }
    }
  }

  dispose() {
    this.root.parent?.remove(this.root);
    const geometries = new Set();
    const materials = new Set();
    this.root.traverse((obj) => {
      if (obj.geometry) geometries.add(obj.geometry);
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => materials.add(m));
        else materials.add(obj.material);
      }
    });
    for (const geo of geometries) geo.dispose();
    for (const mat of materials) mat.dispose();
    for (const tex of this._textures) tex.dispose();
    this._textures.length = 0;
  }
}

function createArmPivot(xOffset, sleeveMat, handMat, isGloved) {
  const pivot = new THREE.Group();
  pivot.position.set(xOffset, 1.44, 0);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.28, 0.17), sleeveMat);
  upper.position.y = -0.14;
  upper.castShadow = true;
  pivot.add(upper);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.3, 0.145), handMat);
  lower.position.y = -0.41;
  lower.castShadow = true;
  pivot.add(lower);

  if (isGloved) {
    const glove = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.19, 0.19), handMat);
    glove.position.set(0, -0.58, 0.02);
    pivot.add(glove);
  }

  return pivot;
}

function createLegPivot(xOffset, skinMat, sockMat, cleatMat, accentMat) {
  const pivot = new THREE.Group();
  pivot.position.set(xOffset, 0.62, 0);

  const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.26, 0.19), skinMat);
  thigh.position.y = -0.13;
  thigh.castShadow = true;
  pivot.add(thigh);

  const sock = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.28, 0.175), sockMat);
  sock.position.y = -0.39;
  sock.castShadow = true;
  pivot.add(sock);

  const sockStripe = new THREE.Mesh(new THREE.BoxGeometry(0.184, 0.05, 0.184), accentMat);
  sockStripe.position.y = -0.29;
  pivot.add(sockStripe);

  // Cleat points forward along +Z
  const cleat = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.32), cleatMat);
  cleat.position.set(0, -0.56, 0.06);
  cleat.castShadow = true;
  pivot.add(cleat);

  return pivot;
}

function createJerseyNumberTexture(number, bgHex, fgHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle vertical kit stripe for vivid readability
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(50, 0, 28, 128);

  ctx.fillStyle = fgHex;
  ctx.font = '900 78px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), 64, 68);

  return new THREE.CanvasTexture(canvas);
}
