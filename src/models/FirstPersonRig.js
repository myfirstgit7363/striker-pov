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

const DEG2RAD = Math.PI / 180;
const BASE_HEIGHT = 1.66;
const BASE_FOV = 68;
const BASE_PITCH = -11.2 * DEG2RAD;
const CAM_BACK_OFFSET = 0.82;
const CUT_MAX_ROLL = 8 * DEG2RAD;

/**
 * FirstPersonRig — Vertical 9:16 1st-person camera rig + articulated 3D cleats.
 *
 * Designed so the ball at feet, oncoming role-colored defenders, and the
 * distant goal mouth all sit comfortably inside a 390x844 mobile viewport.
 * Local forward axis of the rig and cleats is -Z (attacking goalZ = -34).
 */
export class FirstPersonRig {
  constructor(camera, scene, pitch = DEFAULT_PITCH) {
    this.camera = camera;
    this.scene = scene;
    this.pitch = { ...DEFAULT_PITCH, ...pitch };

    this.baseHeight = BASE_HEIGHT;
    this.baseFov = BASE_FOV;
    this.basePitch = BASE_PITCH;

    this.camera.rotation.order = 'YXZ';
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    // Striker-aligned lower-body rig for visible 1st-person cleats
    this.rigGroup = new THREE.Group();
    this.rigGroup.name = 'FirstPersonCleatsRig';

    const leftAssembly = createCleatAssembly('left');
    const rightAssembly = createCleatAssembly('right');
    this.leftFoot = leftAssembly.group;
    this.rightFoot = rightAssembly.group;
    this._leftAccentMats = leftAssembly.accentMats;
    this._rightAccentMats = rightAssembly.accentMats;

    this.leftFoot.position.set(-0.26, 0, -1.1);
    this.rightFoot.position.set(0.26, 0, -1.1);
    this.rigGroup.add(this.leftFoot, this.rightFoot);
    this.scene.add(this.rigGroup);

    // Subtle ground contact shadows beneath each boot
    this._leftShadow = createFootShadow();
    this._rightShadow = createFootShadow();
    this.rigGroup.add(this._leftShadow, this._rightShadow);

    // Internal dynamic animation state
    this._time = 0;
    this._runCycle = 0;
    this._shake = 0;
    this._fovPunch = 0;
    this._currentFov = this.baseFov;
    this._currentRoll = 0;
    this._currentYaw = 0;
    this._currentPitch = this.basePitch;
    this._currentCamPos = new THREE.Vector3(0, this.baseHeight, this.pitch.startZ + CAM_BACK_OFFSET);
    this._currentLook = new THREE.Vector3(0, 0.72, this.pitch.startZ - 14);
    this._desiredCamPos = new THREE.Vector3();
    this._desiredLook = new THREE.Vector3();
    this._euler = new THREE.Euler(0, 0, 0, 'YXZ');
    this._lookMatrix = new THREE.Matrix4();
    this._lookQuat = new THREE.Quaternion();
    this._up = new THREE.Vector3(0, 1, 0);

    // Skill / kick fallback timers (in case caller doesn't pass explicit timers)
    this._lastSkill = null;
    this._skillElapsed = 0;
    this._skillDir = 1;
    this._lastHasShot = false;
    this._kickElapsed = -1;
    this._kickSide = 1;
    this._lastMode = 'TITLE';
    this._zoneGlow = 0;
    this._hasSnapped = false;
  }

  /**
   * Add transient impact screen shake (0..1 range, clamped).
   */
  addShake(intensity = 0.25) {
    const val = Number.isFinite(intensity) ? Math.max(0, intensity) : 0.25;
    this._shake = Math.min(1.0, Math.max(this._shake, val) + val * 0.25);
  }

  /**
   * Trigger a snappy FOV surge (e.g. Perfect Dodge, Phantom Dribble, Strike).
   */
  triggerFovPunch(delta = 8) {
    const val = Number.isFinite(delta) ? delta : 8;
    this._fovPunch = Math.min(16, Math.max(-8, Math.max(this._fovPunch, val)));
  }

  /**
   * Reset internal timers/state on wave reset or restart.
   */
  reset() {
    this._shake = 0;
    this._fovPunch = 0;
    this._currentRoll = 0;
    this._currentYaw = 0;
    this._currentPitch = this.basePitch;
    this._lastSkill = null;
    this._skillElapsed = 0;
    this._lastHasShot = false;
    this._kickElapsed = -1;
    this._hasSnapped = false;
  }

  /**
   * Per-frame camera + 1st-person cleats update.
   *
   * @param {number} dt Delta time in seconds.
   * @param {object} strikerState Striker state object (pos/x/z, vel/vx/speed, skill, cutDir, hasShot, etc.).
   * @param {object} ballTransform Ball transform ({ pos, quat, vel, inFlight }).
   * @param {'TITLE'|'DRIBBLE'|'SHOT_CAM'} mode Active camera mode.
   * @param {boolean} zoneActive Whether Fever/Zone mode is active.
   */
  update(dt, strikerState = {}, ballTransform = null, mode = 'DRIBBLE', zoneActive = false) {
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.05);
    this._time += safeDt;

    // Extract striker state robustly
    const sx = strikerState.pos?.x ?? strikerState.x ?? 0;
    const sy = strikerState.pos?.y ?? strikerState.y ?? 0;
    const sz = strikerState.pos?.z ?? strikerState.z ?? this.pitch.startZ;
    const vx = strikerState.vel?.x ?? strikerState.vx ?? 0;
    const vz = strikerState.vel?.z ?? strikerState.vz ?? -7.5;
    const speed = strikerState.speed ?? Math.hypot(vx, vz);
    const runRatio = THREE.MathUtils.clamp(speed / 9.5, 0, 1.35);

    if (Number.isFinite(strikerState.runCycle)) {
      this._runCycle = strikerState.runCycle;
    } else if (mode === 'DRIBBLE') {
      this._runCycle += safeDt * Math.max(2.2, speed * 1.12);
    }

    const rawSkill = strikerState.activeSkill ?? strikerState.skill ?? strikerState.move ?? null;
    const skillName = typeof rawSkill === 'string' ? rawSkill.toUpperCase() : null;
    const skillChanged = skillName !== this._lastSkill;
    if (skillChanged) {
      this._lastSkill = skillName;
      this._skillElapsed = 0;
      if (skillName === 'CUT_LEFT' || skillName === 'LEFT') this._skillDir = -1;
      else if (skillName === 'CUT_RIGHT' || skillName === 'RIGHT') this._skillDir = 1;
      else if (Number.isFinite(strikerState.skillDir) && strikerState.skillDir !== 0) {
        this._skillDir = Math.sign(strikerState.skillDir);
      } else if (Math.abs(vx) > 0.4) {
        this._skillDir = Math.sign(vx);
      } else {
        this._skillDir = -this._skillDir;
      }
    } else if (skillName) {
      this._skillElapsed += safeDt;
    }

    const skillDir =
      Number.isFinite(strikerState.skillDir) && strikerState.skillDir !== 0
        ? Math.sign(strikerState.skillDir)
        : Number.isFinite(strikerState.cutDir) && strikerState.cutDir !== 0
          ? Math.sign(strikerState.cutDir)
          : this._skillDir;

    const hasExplicitSkillTimer =
      Number.isFinite(strikerState.skillTimer) && Number.isFinite(strikerState.skillDuration) && strikerState.skillDuration > 0;
    const isMarseille = skillName !== null && skillName.includes('MARSEILLE');
    const isPhantom = skillName !== null && skillName.includes('PHANTOM');
    const isCut =
      (skillName !== null && (skillName.includes('CUT') || skillName === 'FEINT')) ||
      (Number.isFinite(strikerState.cutTimer) && strikerState.cutTimer > 0);

    const defaultDur = isMarseille ? 0.56 : isPhantom ? 0.44 : 0.34;
    const skillProgress = hasExplicitSkillTimer
      ? THREE.MathUtils.clamp(1 - strikerState.skillTimer / strikerState.skillDuration, 0, 1)
      : THREE.MathUtils.clamp(this._skillElapsed / defaultDur, 0, 1);

    // Detect kick transition
    const hasShot = Boolean(strikerState.hasShot);
    if (hasShot && !this._lastHasShot) {
      this._kickElapsed = 0;
      const curveVal =
        ballTransform?.spin?.y ?? ballTransform?.angVel?.y ?? strikerState.lastCurve ?? 0;
      this._kickSide = curveVal < -0.5 ? -1 : 1;
    } else if (!hasShot && mode === 'DRIBBLE') {
      this._kickElapsed = -1;
    }
    this._lastHasShot = hasShot;

    if (this._kickElapsed >= 0) {
      this._kickElapsed += safeDt;
    }

    // Decay transient camera effects
    this._shake = Math.max(0, this._shake - safeDt * 2.9);
    this._fovPunch *= Math.exp(-safeDt * 7.5);
    if (Math.abs(this._fovPunch) < 0.05) this._fovPunch = 0;

    // Zone cleat emissive ramp
    const targetZone = zoneActive ? 1 : 0;
    this._zoneGlow = THREE.MathUtils.lerp(this._zoneGlow, targetZone, 1 - Math.exp(-safeDt * 6));
    const pulse = 0.5 + 0.5 * Math.sin(this._time * 10);
    const leftEmissive = this._zoneGlow > 0.02 ? 0x22d3ee : 0x38bdf8;
    const rightEmissive = this._zoneGlow > 0.02 ? 0xfacc15 : 0x38bdf8;
    for (const mat of this._leftAccentMats) {
      mat.emissive.setHex(leftEmissive);
      mat.emissiveIntensity = 0.25 + this._zoneGlow * (0.95 + pulse * 0.45);
    }
    for (const mat of this._rightAccentMats) {
      mat.emissive.setHex(rightEmissive);
      mat.emissiveIntensity = 0.25 + this._zoneGlow * (0.95 + pulse * 0.45);
    }

    // Mode switch snap guard
    if (mode !== this._lastMode) {
      if (mode === 'TITLE' || mode === 'DRIBBLE') {
        this._hasSnapped = false;
      }
      this._lastMode = mode;
    }

    // Shake offsets (quadratic falloff feels crisp and weighty)
    const shakeAmp = this._shake * this._shake;
    const shakeX = Math.sin(this._time * 67.3) * 0.16 * shakeAmp;
    const shakeY = Math.cos(this._time * 83.1) * 0.14 * shakeAmp;
    const shakeRoll = Math.sin(this._time * 54.7) * 0.045 * shakeAmp;

    if (mode === 'TITLE') {
      this._updateTitleCamera(safeDt, shakeX, shakeY, shakeRoll);
      this.rigGroup.visible = false;
    } else if (mode === 'DRIBBLE') {
      this._updateDribbleCamera(
        safeDt,
        sx,
        sy,
        sz,
        vx,
        runRatio,
        isMarseille,
        isPhantom,
        isCut,
        skillDir,
        skillProgress,
        strikerState,
        zoneActive,
        shakeX,
        shakeY,
        shakeRoll
      );
      this.rigGroup.visible = true;
      this._updateCleats(
        sx,
        sy,
        sz,
        ballTransform,
        runRatio,
        isMarseille,
        isPhantom,
        isCut,
        skillDir,
        skillProgress
      );
    } else {
      // 'SHOT_CAM' (and graceful fallback for celebration/result)
      this._updateShotCamera(safeDt, sx, sy, sz, ballTransform, zoneActive, shakeX, shakeY, shakeRoll);
      this.rigGroup.visible = this._kickElapsed >= 0 && this._kickElapsed < 0.7;
      if (this.rigGroup.visible) {
        this._updateCleats(sx, sy, sz, ballTransform, 0.25, false, false, false, 1, 0);
      }
    }

    // Smooth FOV update
    const zoneFovBoost = zoneActive && mode !== 'TITLE' ? 3.5 : 0;
    const targetFov =
      mode === 'TITLE'
        ? 58
        : mode === 'SHOT_CAM'
          ? 62 + this._fovPunch * 0.6 + zoneFovBoost * 0.5
          : this.baseFov + this._fovPunch + zoneFovBoost;
    this._currentFov = THREE.MathUtils.lerp(
      this._currentFov,
      targetFov,
      1 - Math.exp(-safeDt * 12)
    );
    if (Math.abs(this.camera.fov - this._currentFov) > 0.02) {
      this.camera.fov = this._currentFov;
      this.camera.updateProjectionMatrix();
    }
  }

  _updateTitleCamera(dt, shakeX, shakeY, shakeRoll) {
    const t = this._time;
    const orbit = Math.sin(t * 0.26) * 0.62;
    const camX = Math.sin(orbit) * 12.5;
    const camY = 2.4 + Math.sin(t * 0.42) * 0.48;
    const camZ = 6.5 + Math.cos(orbit) * 10.5;

    this._desiredCamPos.set(camX + shakeX, camY + shakeY, camZ);
    this._desiredLook.set(Math.sin(t * 0.26) * 1.4, 1.35, this.pitch.goalZ + 2.5);

    if (!this._hasSnapped) {
      this._currentCamPos.copy(this._desiredCamPos);
      this._currentLook.copy(this._desiredLook);
      this._hasSnapped = true;
    } else {
      const alpha = 1 - Math.exp(-dt * 4.5);
      this._currentCamPos.lerp(this._desiredCamPos, alpha);
      this._currentLook.lerp(this._desiredLook, alpha);
    }

    this.camera.position.copy(this._currentCamPos);
    this.camera.lookAt(this._currentLook);
    this.camera.rotation.z += shakeRoll;
  }

  _updateDribbleCamera(
    dt,
    sx,
    sy,
    sz,
    vx,
    runRatio,
    isMarseille,
    isPhantom,
    isCut,
    skillDir,
    skillProgress,
    strikerState,
    zoneActive,
    shakeX,
    shakeY,
    shakeRoll
  ) {
    // Subtle athletic running head bob
    const bobAmp = runRatio * (zoneActive ? 0.052 : 0.044);
    const bobY = Math.abs(Math.sin(this._runCycle)) * bobAmp;
    const bobX = Math.cos(this._runCycle) * bobAmp * 0.55;

    // Phantom quick lateral shuffle offset
    let phantomX = 0;
    let phantomRoll = 0;
    if (isPhantom) {
      const env = Math.sin(skillProgress * Math.PI);
      phantomX = Math.sin(skillProgress * Math.PI * 2) * 0.22 * skillDir * env;
      phantomRoll = -Math.sin(skillProgress * Math.PI * 2) * (5.5 * DEG2RAD) * skillDir * env;
    }

    // Marseille 360-degree roulette yaw spin
    let targetYaw = 0;
    if (isMarseille) {
      const eased = 0.5 - 0.5 * Math.cos(skillProgress * Math.PI);
      targetYaw = eased * Math.PI * 2 * skillDir;
    } else {
      // Very slight natural look-into-turn yaw during cuts
      targetYaw = THREE.MathUtils.clamp(-vx * 0.012, -0.09, 0.09);
    }

    // Cut bank roll (±8°)
    let targetRoll = 0;
    if (isCut) {
      const cutEnv = Math.sin(skillProgress * Math.PI);
      targetRoll = -skillDir * CUT_MAX_ROLL * Math.max(0.55, cutEnv);
    } else if (isMarseille) {
      targetRoll = -skillDir * (6.5 * DEG2RAD) * Math.sin(skillProgress * Math.PI);
    } else if (isPhantom) {
      targetRoll = phantomRoll;
    } else {
      // Mild velocity-based lean while steering laterally
      targetRoll = THREE.MathUtils.clamp(-vx * 0.014, -CUT_MAX_ROLL * 0.72, CUT_MAX_ROLL * 0.72);
    }

    // Subtle stride pitch breathing, staying around -10.5° so feet + ball + goal fit
    const stridePitch = Math.sin(this._runCycle * 2) * 0.008 * runRatio;
    const kickPitchBoost =
      this._kickElapsed >= 0 && this._kickElapsed < 0.25
        ? Math.sin((this._kickElapsed / 0.25) * Math.PI) * 0.055
        : 0;
    const targetPitch = this.basePitch + stridePitch + kickPitchBoost;

    // Stumble jitter if tackled/stunned
    const stunAmt = Number.isFinite(strikerState.stunTimer) && strikerState.stunTimer > 0 ? 1 : 0;
    const stunRoll = stunAmt ? Math.sin(this._time * 24) * 0.08 : 0;

    this._desiredCamPos.set(
      sx + bobX + phantomX + shakeX,
      sy + this.baseHeight + bobY + shakeY,
      sz + CAM_BACK_OFFSET
    );

    if (!this._hasSnapped || this._currentCamPos.distanceTo(this._desiredCamPos) > 5.0) {
      this._currentCamPos.copy(this._desiredCamPos);
      this._currentYaw = targetYaw;
      this._currentPitch = targetPitch;
      this._currentRoll = targetRoll;
      this._hasSnapped = true;
    } else {
      const posAlpha = 1 - Math.exp(-dt * 18);
      this._currentCamPos.lerp(this._desiredCamPos, posAlpha);
      const yawRate = isMarseille ? 26 : 12;
      this._currentYaw = lerpAngle(this._currentYaw, targetYaw, 1 - Math.exp(-dt * yawRate));
      this._currentPitch = THREE.MathUtils.lerp(this._currentPitch, targetPitch, 1 - Math.exp(-dt * 12));
      this._currentRoll = THREE.MathUtils.lerp(this._currentRoll, targetRoll, 1 - Math.exp(-dt * 14));
    }

    // Snap full spin straight through when actively running Marseille so easing is ultra-crisp
    const finalYaw = isMarseille ? targetYaw : this._currentYaw;

    this.camera.position.copy(this._currentCamPos);
    this._euler.set(this._currentPitch, finalYaw, this._currentRoll + stunRoll + shakeRoll, 'YXZ');
    this.camera.quaternion.setFromEuler(this._euler);
  }

  _updateShotCamera(dt, sx, sy, sz, ballTransform, zoneActive, shakeX, shakeY, shakeRoll) {
    const bx = ballTransform?.pos?.x ?? sx;
    const by = ballTransform?.pos?.y ?? 0.34;
    const bz = ballTransform?.pos?.z ?? sz - 4;
    const distToGoal = Math.max(0, bz - this.pitch.goalZ);
    const flightProgress = THREE.MathUtils.clamp(
      1 - distToGoal / Math.max(6, sz - this.pitch.goalZ),
      0,
      1
    );

    // Subtle lateral offset opposite the ball's curve side reveals the banana bend
    const curveSideOffset = THREE.MathUtils.clamp(-bx * 0.28, -2.2, 2.2);
    const desiredX = THREE.MathUtils.lerp(sx, bx * 0.44 + curveSideOffset * 0.35, 0.58 + flightProgress * 0.18);
    const desiredY = 2.15 + Math.min(1.45, Math.max(0, by * 0.32)) + flightProgress * 0.35;
    const trailBack = THREE.MathUtils.lerp(7.5, 10.5, flightProgress);
    const desiredZ = Math.max(
      this.pitch.goalZ + 12.2,
      Math.min(sz + 3.4, bz + trailBack)
    );

    this._desiredCamPos.set(desiredX + shakeX, Math.max(1.5, desiredY + shakeY), desiredZ);

    // Keep ball, diving GK, and goal frame cleanly framed together in 9:16
    const lookX = THREE.MathUtils.lerp(bx * 0.72, bx * 0.36, flightProgress);
    const lookY = THREE.MathUtils.clamp(
      THREE.MathUtils.lerp(Math.max(0.85, by * 0.75 + 0.5), 1.4, flightProgress),
      0.75,
      2.65
    );
    const lookZ = THREE.MathUtils.lerp(Math.min(bz - 5, this.pitch.goalZ + 6), this.pitch.goalZ, 0.65);
    this._desiredLook.set(lookX, lookY, lookZ);

    const alpha = 1 - Math.exp(-dt * 5.8);
    this._currentCamPos.lerp(this._desiredCamPos, alpha);
    this._currentLook.lerp(this._desiredLook, alpha);

    this.camera.position.copy(this._currentCamPos);
    this._lookMatrix.lookAt(this._currentCamPos, this._desiredLook, this._up);
    this._lookQuat.setFromRotationMatrix(this._lookMatrix);
    this.camera.quaternion.slerp(this._lookQuat, 1 - Math.exp(-dt * 12));

    // Gentle heroic roll in Zone shots
    const bankRoll = zoneActive ? THREE.MathUtils.clamp(-bx * 0.008, -0.04, 0.04) : 0;
    this._euler.setFromQuaternion(this.camera.quaternion, 'YXZ');
    this._euler.z += bankRoll + shakeRoll;
    this.camera.quaternion.setFromEuler(this._euler);
  }

  _updateCleats(
    sx,
    sy,
    sz,
    ballTransform,
    runRatio,
    isMarseille,
    isPhantom,
    isCut,
    skillDir,
    skillProgress
  ) {
    this.rigGroup.position.set(sx, sy, sz);
    // Spin feet smoothly along with Marseille roulette so boots stay under the camera
    this.rigGroup.rotation.y = isMarseille
      ? (0.5 - 0.5 * Math.cos(skillProgress * Math.PI)) * Math.PI * 2 * skillDir
      : 0;

    // Anchor cleat base just behind the ball so both boots frame the ball inside 9:16
    const ballRelZ = ballTransform?.pos ? ballTransform.pos.z - sz : -1.5;
    const baseZ = THREE.MathUtils.clamp(ballRelZ + 0.34, -1.48, -1.04);

    // Base running stride cycle
    const c = this._runCycle;
    const strideZ = Math.sin(c) * 0.24 * Math.min(1, runRatio);
    const liftL = Math.max(0, Math.cos(c)) * 0.14 * Math.min(1, runRatio);
    const liftR = Math.max(0, -Math.cos(c)) * 0.14 * Math.min(1, runRatio);

    let lx = -0.26;
    let ly = liftL;
    let lz = baseZ + strideZ;
    let lPitch = -Math.max(0, Math.cos(c)) * 0.22 * runRatio;
    let lYaw = 0.08;
    let lRoll = 0;

    let rx = 0.26;
    let ry = liftR;
    let rz = baseZ - strideZ;
    let rPitch = -Math.max(0, -Math.cos(c)) * 0.22 * runRatio;
    let rYaw = -0.08;
    let rRoll = 0;

    // Skill-specific footwork animations
    if (isCut) {
      const env = Math.sin(skillProgress * Math.PI);
      const whip = env * 0.26;
      if (skillDir < 0) {
        // Sharp cut left: right boot whips across inside-out
        rx -= whip * 0.9;
        ry += env * 0.11;
        rz -= env * 0.18;
        rYaw = 0.42 * env;
        rRoll = 0.28 * env;
        lx -= env * 0.14;
      } else {
        // Sharp cut right: left boot whips across
        lx += whip * 0.9;
        ly += env * 0.11;
        lz -= env * 0.18;
        lYaw = -0.42 * env;
        lRoll = -0.28 * env;
        rx += env * 0.14;
      }
    } else if (isMarseille) {
      // Cross-step sole-drag roulette around the ball
      const env = Math.sin(skillProgress * Math.PI);
      const sweep = Math.sin(skillProgress * Math.PI * 2);
      lx = -0.18 + sweep * 0.24 * skillDir;
      rx = 0.18 + sweep * 0.24 * skillDir;
      ly = Math.max(0, Math.sin(skillProgress * Math.PI * 2)) * 0.16;
      ry = Math.max(0, -Math.sin(skillProgress * Math.PI * 2)) * 0.16;
      lz = baseZ - env * 0.16;
      rz = baseZ + env * 0.1;
      lPitch = -0.32 * env;
      rPitch = -0.28 * env;
      lYaw = 0.35 * skillDir * env;
      rYaw = -0.35 * skillDir * env;
    } else if (isPhantom) {
      // Rapid double-tap La Croqueta lateral shuffle
      const env = Math.sin(skillProgress * Math.PI);
      const tap1 = Math.max(0, Math.sin(skillProgress * Math.PI * 2));
      const tap2 = Math.max(0, -Math.sin(skillProgress * Math.PI * 2));
      lx = -0.22 + tap1 * 0.24 * skillDir;
      rx = 0.22 - tap2 * 0.24 * skillDir;
      ly = tap1 * 0.14;
      ry = tap2 * 0.14;
      lz = baseZ - (tap1 * 0.2 + 0.06 * env);
      rz = baseZ - (tap2 * 0.2 + 0.06 * env);
      lYaw = -0.38 * tap1 * skillDir;
      rYaw = 0.38 * tap2 * skillDir;
      lRoll = -0.22 * tap1 * skillDir;
      rRoll = 0.22 * tap2 * skillDir;
    }

    // Powerful follow-through swing when shot triggers
    if (this._kickElapsed >= 0 && this._kickElapsed < 0.65) {
      const k = this._kickElapsed / 0.65;
      const swing = Math.sin(Math.min(1, k * 1.65) * Math.PI);
      const windUp = k < 0.2 ? -Math.sin((k / 0.2) * Math.PI) * 0.38 : 0;
      const follow = k >= 0.15 ? Math.sin(Math.min(1, (k - 0.15) / 0.5) * Math.PI * 0.72) : 0;

      if (this._kickSide >= 0) {
        // Right-footed strike & whip across body
        rx = 0.22 - follow * 0.24;
        ry = 0.04 + swing * 0.34 + follow * 0.18;
        rz = baseZ + windUp - follow * 0.78;
        rPitch = 0.52 * follow - 0.38 * Math.max(0, -windUp);
        rYaw = 0.38 * follow;
        rRoll = 0.22 * follow;
        // Plant foot grounds firmly
        lx = -0.34;
        ly = 0;
        lz = baseZ + 0.05;
        lPitch = 0.04;
      } else {
        // Left-footed strike
        lx = -0.22 + follow * 0.24;
        ly = 0.04 + swing * 0.34 + follow * 0.18;
        lz = baseZ + windUp - follow * 0.78;
        lPitch = 0.52 * follow - 0.38 * Math.max(0, -windUp);
        lYaw = -0.38 * follow;
        lRoll = -0.22 * follow;
        rx = 0.34;
        ry = 0;
        rz = baseZ + 0.05;
        rPitch = 0.04;
      }
    }

    this.leftFoot.position.set(lx, ly, lz);
    this.leftFoot.rotation.set(lPitch, lYaw, lRoll, 'YXZ');

    this.rightFoot.position.set(rx, ry, rz);
    this.rightFoot.rotation.set(rPitch, rYaw, rRoll, 'YXZ');

    this._leftShadow.position.set(lx, 0.025, lz);
    this._leftShadow.scale.setScalar(Math.max(0.62, 1 - ly * 1.1));
    this._leftShadow.material.opacity = Math.max(0.12, 0.36 - ly * 0.65);

    this._rightShadow.position.set(rx, 0.025, rz);
    this._rightShadow.scale.setScalar(Math.max(0.62, 1 - ry * 1.1));
    this._rightShadow.material.opacity = Math.max(0.12, 0.36 - ry * 0.65);
  }

  dispose() {
    this.rigGroup.parent?.remove(this.rigGroup);
    this.rigGroup.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}

function lerpAngle(current, target, alpha) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function createCleatAssembly(side) {
  const group = new THREE.Group();
  group.name = side === 'left' ? 'LeftCleat' : 'RightCleat';

  const cobaltMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.3,
    metalness: 0.2,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.36,
    metalness: 0.06,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
    roughness: 0.25,
    metalness: 0.35,
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.55,
    metalness: 0.25,
  });
  const studMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.2,
    metalness: 0.85,
  });
  const sockMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.78,
  });

  // Dark soleplate (toe points -Z)
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.028, 0.35), soleMat);
  sole.position.set(0, 0.032, 0);
  sole.castShadow = true;
  group.add(sole);

  // 6 metallic studs beneath the soleplate
  const studGeo = new THREE.CylinderGeometry(0.011, 0.008, 0.024, 6);
  const studPositions = [
    [-0.046, 0.012, -0.125],
    [0.046, 0.012, -0.125],
    [-0.05, 0.012, -0.02],
    [0.05, 0.012, -0.02],
    [-0.042, 0.012, 0.115],
    [0.042, 0.012, 0.115],
  ];
  for (const [sx, sy, sz] of studPositions) {
    const stud = new THREE.Mesh(studGeo, studMat);
    stud.position.set(sx, sy, sz);
    group.add(stud);
  }

  // Sleek cobalt upper body
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.088, 0.28), cobaltMat);
  upper.position.set(0, 0.082, 0.025);
  upper.castShadow = true;
  group.add(upper);

  // Contoured white toe box tapering forward (-Z)
  const toeGeo = new THREE.SphereGeometry(0.072, 12, 10);
  toeGeo.scale(0.98, 0.62, 1.38);
  const toe = new THREE.Mesh(toeGeo, whiteMat);
  toe.position.set(0, 0.07, -0.115);
  toe.castShadow = true;
  group.add(toe);

  // Crisp cobalt toe-cap speed band
  const vampStripe = new THREE.Mesh(new THREE.BoxGeometry(0.148, 0.022, 0.17), whiteMat);
  vampStripe.position.set(0, 0.084, -0.01);
  vampStripe.rotation.x = 0.09;
  group.add(vampStripe);

  // Neon cyan/zone glowing side swoosh stripes
  const sideSign = side === 'left' ? -1 : 1;
  for (const s of [-1, 1]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.026, 0.21), accentMat);
    trim.position.set(s * 0.072, 0.095, 0.02);
    trim.rotation.x = -0.14;
    group.add(trim);
  }

  // White heel counter
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.146, 0.105, 0.075), whiteMat);
  heel.position.set(0, 0.092, 0.135);
  group.add(heel);

  // Glowing lacing tongue ridge
  const laces = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.018, 0.135), accentMat);
  laces.position.set(0, 0.128, -0.025);
  laces.rotation.x = 0.28;
  group.add(laces);

  // Knit ankle collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.052, 12), accentMat);
  collar.position.set(sideSign * -0.002, 0.132, 0.11);
  group.add(collar);

  // Slender athletic sock/shin angling smoothly backward out of bottom camera edge
  const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.38, 12), sockMat);
  shin.position.set(0, 0.295, 0.205);
  shin.rotation.x = 0.52;
  group.add(shin);

  const sockBand = new THREE.Mesh(new THREE.CylinderGeometry(0.071, 0.068, 0.048, 12), cobaltMat);
  sockBand.position.set(0, 0.34, 0.232);
  sockBand.rotation.x = 0.52;
  group.add(sockBand);

  return { group, accentMats: [accentMat] };
}

function createFootShadow() {
  const geo = new THREE.CircleGeometry(0.19, 16);
  geo.scale(0.85, 1.45, 1);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x050a14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(geo, mat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  return shadow;
}
