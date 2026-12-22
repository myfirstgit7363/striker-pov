export const DEFAULT_PITCH = {
  halfWidth: 13,
  startZ: 34,
  goalZ: -34,
  halfGoalWidth: 3.85,
  goalHeight: 2.95,
  ballRadius: 0.34,
};

const ROLE_META = {
  PRESSER: { color: '#ef4444' },
  MARKER: { color: '#f97316' },
  BLOCKER: { color: '#a855f7' },
  GK: { color: '#facc15' },
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function pointToSegmentDist(px, pz, ax, az, bx, bz) {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz;
  if (lenSq < 1e-8) return Math.hypot(px - ax, pz - az);
  const t = clamp(((px - ax) * abx + (pz - az) * abz) / lenSq, 0, 1);
  return Math.hypot(px - (ax + abx * t), pz - (az + abz * t));
}

export class DefenderLineAI {
  constructor(pitch = DEFAULT_PITCH) {
    this.pitch = { ...DEFAULT_PITCH, ...pitch };
    this.wave = 1;
    this.isSpecialWave = null;
    this.isShotLab = false;
    this.isFreeKick = false;
    this.labDefenderMode = null;
    this.labTime = 0;
    this.defenders = [];
    this.gk = null;
    this.spawnWave(1);
  }

  _makeDefender(id, role, number, x, z, wallOffsetX = null) {
    return {
      id,
      role,
      number,
      color: ROLE_META[role].color,
      x,
      y: 0,
      z,
      vx: 0,
      vz: 0,
      facing: 0,
      active: false,
      warning: false,
      beaten: false,
      stunTimer: 0,
      stunVelX: 0,
      runCycle: 0,
      wallOffsetX,
      sliding: false,
      slideUsed: false,
      slideTimer: 0,
      slideVx: 0,
      slideVz: 0,
      jumping: false,
      jumpTimer: 0,
      wallRole: null,
      phantomUsed: false,
    };
  }

  _snapshotDefender(d) {
    return {
      id: d.id,
      role: d.role,
      number: d.number,
      color: d.color,
      x: d.x,
      y: d.y ?? 0,
      z: d.z,
      vx: d.vx,
      vz: d.vz,
      facing: d.facing,
      active: d.active,
      warning: d.warning,
      beaten: d.beaten,
      stunTimer: d.stunTimer,
      stunVelX: d.stunVelX,
      runCycle: d.runCycle,
      sliding: Boolean(d.sliding),
      jumping: Boolean(d.jumping),
      wallRole: d.wallRole ?? null,
    };
  }

  spawnWave(waveNumber = 1) {
    this.wave = Math.max(1, Math.floor(waveNumber));
    this.isShotLab = false;
    this.isFreeKick = false;
    this.labDefenderMode = null;
    this.labTime = 0;

    if (this.wave % 3 === 0) {
      this.isSpecialWave = (this.wave / 3) % 2 === 1 ? 'GOLDEN' : 'WALL';
    } else {
      this.isSpecialWave = null;
    }

    if (this.isSpecialWave === 'WALL') {
      const wallXs = [-2.2, -0.75, 0.75, 2.2];
      const wallNums = [3, 4, 5, 6];
      this.defenders = wallXs.map((wx, i) =>
        this._makeDefender(`def-wall-${i + 1}`, 'BLOCKER', wallNums[i], wx, -13, wx)
      );
    } else if (this.wave === 1) {
      this.defenders = [
        this._makeDefender('def-1', 'PRESSER', 4, 0.4, 16),
        this._makeDefender('def-2', 'MARKER', 5, -1.6, 2),
        this._makeDefender('def-3', 'BLOCKER', 6, 0.8, -11),
      ];
    } else if (this.wave === 2) {
      this.defenders = [
        this._makeDefender('def-1', 'PRESSER', 4, 0.5, 18),
        this._makeDefender('def-2', 'MARKER', 5, -1.8, 6),
        this._makeDefender('def-3', 'PRESSER', 3, 2.0, -4),
        this._makeDefender('def-4', 'BLOCKER', 6, -0.6, -15),
      ];
    } else if (this.wave < 5) {
      this.defenders = [
        this._makeDefender('def-1', 'PRESSER', 4, -0.6, 20),
        this._makeDefender('def-2', 'MARKER', 5, 1.8, 11),
        this._makeDefender('def-3', 'PRESSER', 3, -2.0, 2),
        this._makeDefender('def-4', 'MARKER', 2, 1.2, -7),
        this._makeDefender('def-5', 'BLOCKER', 6, -0.5, -16),
      ];
    } else {
      this.defenders = [
        this._makeDefender('def-1', 'PRESSER', 4, -0.8, 20),
        this._makeDefender('def-2', 'MARKER', 5, 2.1, 13),
        this._makeDefender('def-3', 'PRESSER', 3, -2.2, 6),
        this._makeDefender('def-4', 'MARKER', 2, 1.6, -1),
        this._makeDefender('def-5', 'PRESSER', 8, -1.5, -9),
        this._makeDefender('def-6', 'BLOCKER', 6, 0.4, -16),
      ];
    }

    this.gk = {
      id: 'gk-1',
      role: 'GK',
      number: 1,
      color: ROLE_META.GK.color,
      x: 0,
      y: 0,
      z: this.pitch.goalZ + 1.8,
      vx: 0,
      vz: 0,
      facing: 0,
      diveDir: 0,
      diveProgress: 0,
      reactionTimer: 0,
      reacting: false,
      rushActive: false,
      angleClosing: false,
      blockWidth: 1.18,
      diveSpeed: 3.75,
      startDiveX: 0,
      targetDiveX: 0,
      beaten: false,
      stunTimer: 0,
      runCycle: 0,
    };

    return {
      defenders: this.getDefenders(),
      goalkeeper: this.getGoalkeeper(),
      isSpecialWave: this.isSpecialWave,
    };
  }

  spawnShotLab({ strikerX = 0, distance = 20, defenderMode = 'SWAY' } = {}) {
    this.isShotLab = true;
    this.isFreeKick = false;
    this.labDefenderMode = defenderMode;
    this.isSpecialWave = null;
    this.labTime = 0;
    this.wave = 2;

    const sx = clamp(Number.isFinite(strikerX) ? strikerX : 0, -8.5, 8.5);
    const sz = clamp(
      this.pitch.goalZ + (Number.isFinite(distance) ? distance : 20),
      this.pitch.goalZ + 10,
      this.pitch.startZ
    );

    if (defenderMode === 'NONE' || defenderMode === 'GK_RUSH') {
      this.defenders = [];
    } else {
      const t = Math.min(0.65, 5.8 / Math.max(6, sz - this.pitch.goalZ));
      const bx = sx * (1 - t);
      const bz = sz + (this.pitch.goalZ - sz) * t;
      const isStatic = defenderMode === 'STATIC';
      const labBaseX = isStatic ? clamp(bx + 0.65, -4.5, 4.5) : bx;
      const startX = isStatic ? labBaseX : clamp(bx, -5.5, 5.5);
      const blocker = this._makeDefender('lab-blocker-1', 'BLOCKER', 6, startX, bz);
      blocker.labMode = isStatic ? 'STATIC' : 'SWAY';
      blocker.labBaseX = labBaseX;
      blocker.labAmp = isStatic ? 0 : 2.35;
      blocker.facing = Math.atan2(sx - startX, sz - bz);
      this.defenders = [blocker];
    }

    const isGkRush = defenderMode === 'GK_RUSH';
    let gkX = 0;
    let gkZ = this.pitch.goalZ + 1.8;
    let gkFacing = 0;
    if (isGkRush) {
      gkZ = clamp(sz - 4.5, -29, -18);
      const spanZ = Math.max(0.01, sz - this.pitch.goalZ);
      const t = clamp((gkZ - this.pitch.goalZ) / spanZ, 0, 1);
      gkX = clamp(sx * t, -2.8, 2.8);
      gkFacing = Math.atan2(sx - gkX, sz - gkZ);
    }

    this.gk = {
      id: 'gk-1',
      role: 'GK',
      number: 1,
      color: ROLE_META.GK.color,
      x: gkX,
      y: 0,
      z: gkZ,
      vx: 0,
      vz: 0,
      facing: gkFacing,
      diveDir: 0,
      diveProgress: 0,
      reactionTimer: 0,
      reacting: false,
      rushActive: false,
      angleClosing: isGkRush,
      blockWidth: isGkRush ? 1.58 : 1.18,
      diveSpeed: 3.85,
      startDiveX: gkX,
      targetDiveX: gkX,
      beaten: false,
      stunTimer: 0,
      runCycle: 0,
    };

    return {
      defenders: this.getDefenders(),
      goalkeeper: this.getGoalkeeper(),
      isSpecialWave: null,
    };
  }

  spawnFreeKick({ strikerX = -2.5, distance = 21, wallCount = 3 } = {}) {
    this.isFreeKick = true;
    this.isShotLab = false;
    this.labDefenderMode = null;
    this.isSpecialWave = null;
    this.labTime = 0;

    const sx = clamp(Number.isFinite(strikerX) ? strikerX : -2.5, -7.0, 7.0);
    const sz = clamp(
      this.pitch.goalZ + (Number.isFinite(distance) ? distance : 21),
      this.pitch.goalZ + 14,
      this.pitch.startZ
    );
    const count = Math.round(clamp(Number.isFinite(wallCount) ? wallCount : 3, 3, 4));
    const nearPostX = sx >= 0 ? 1.85 : -1.85;
    const dirX = nearPostX - sx;
    const dirZ = this.pitch.goalZ - sz;
    const lineLen = Math.hypot(dirX, dirZ) || 1;
    const ux = dirX / lineLen;
    const uz = dirZ / lineLen;
    const wallCenterX = sx + ux * 9.15;
    const wallCenterZ = sz + uz * 9.15;
    const perpX = -uz;
    const perpZ = ux;

    const minX = -this.pitch.halfWidth + 0.8;
    const maxX = this.pitch.halfWidth - 0.8;
    const minZ = this.pitch.goalZ + 2.5;
    const maxZ = this.pitch.startZ + 4;

    this.defenders = [];
    for (let i = 0; i < count; i += 1) {
      const offset = (i - (count - 1) / 2) * 0.95;
      const wx = clamp(wallCenterX + perpX * offset, minX, maxX);
      const wz = clamp(wallCenterZ + perpZ * offset, minZ, maxZ);
      const wallDef = this._makeDefender(`fk-wall-${i + 1}`, 'BLOCKER', 3 + i, wx, wz, offset);
      wallDef.wallRole = 'FK_WALL';
      wallDef.active = true;
      wallDef.jumping = false;
      wallDef.jumpTimer = 0;
      wallDef.y = 0;
      wallDef.facing = Math.atan2(sx - wx, sz - wz);
      this.defenders.push(wallDef);
    }

    const gkX = sx >= 0 ? -1.45 : 1.45;
    const gkZ = this.pitch.goalZ + 1.8;
    this.gk = {
      id: 'gk-1',
      role: 'GK',
      number: 1,
      color: ROLE_META.GK.color,
      x: gkX,
      y: 0,
      z: gkZ,
      vx: 0,
      vz: 0,
      facing: Math.atan2(sx - gkX, sz - gkZ),
      diveDir: 0,
      diveProgress: 0,
      reactionTimer: 0,
      reacting: false,
      rushActive: false,
      angleClosing: false,
      blockWidth: 1.18,
      diveSpeed: 3.85,
      startDiveX: gkX,
      targetDiveX: gkX,
      beaten: false,
      stunTimer: 0,
      runCycle: 0,
    };

    return {
      defenders: this.getDefenders(),
      goalkeeper: this.getGoalkeeper(),
      isSpecialWave: null,
    };
  }

  applyPhantomStun(strikerX, strikerZ, dir = 1) {
    const candidates = this.defenders.filter((d) => {
      if (
        d.role !== 'BLOCKER' ||
        d.beaten ||
        d.sliding ||
        d.phantomUsed ||
        d.stunTimer > 0 ||
        d.z >= strikerZ
      ) {
        return false;
      }
      const dist = Math.hypot(d.x - strikerX, d.z - strikerZ);
      return dist <= 7.5;
    });

    if (candidates.length === 0) return [];

    let closest = candidates[0];
    let bestDist = Math.hypot(closest.x - strikerX, closest.z - strikerZ);
    for (let i = 1; i < candidates.length; i += 1) {
      const dist = Math.hypot(candidates[i].x - strikerX, candidates[i].z - strikerZ);
      if (dist < bestDist) {
        bestDist = dist;
        closest = candidates[i];
      }
    }

    // Damping k=2.6 over 1.15s integrates to ~0.365s, so v0 = 6.6 slides ~2.4m sideways
    const pushDir = dir < 0 ? 1 : -1;
    closest.stunTimer = 1.15;
    closest.stunVelX = pushDir * 6.6;
    closest.active = false;
    closest.warning = false;
    closest.sliding = false;
    closest.slideTimer = 0;
    if (!this.isShotLab) {
      closest.phantomUsed = true;
    }

    return [closest.id];
  }

  onShotFired(shotOriginX, shotOriginZ, curve = 0, speed = 27.5, aimYaw = 0, aimOffset = 0) {
    const safeYaw = Number.isFinite(aimYaw) ? aimYaw : 0;
    const safeAimOffset = clamp(Number.isFinite(aimOffset) ? aimOffset : 0, -1, 1);
    const safeCurve = Number.isFinite(curve) ? curve : 0;
    const safeSpeed = Math.max(5.0, Number.isFinite(speed) ? speed : 27.5);
    const aimedYaw = safeYaw - safeAimOffset * 0.23;
    const launchYaw = aimedYaw + safeCurve * 0.068;
    const vx = -Math.sin(launchYaw) * safeSpeed;
    const vz = -Math.cos(launchYaw) * safeSpeed;
    const gkZ = this.pitch.goalZ + 1.8;
    const t = Math.max(0.05, (gkZ - shotOriginZ) / Math.min(-1, vz));
    const speedXZ = Math.hypot(vx, vz);
    const perpRightX = speedXZ > 1e-6 ? -vz / speedXZ : 1;
    const a = safeCurve * 18.0;
    const predictedX = shotOriginX + vx * t + 0.5 * a * 0.52 * perpRightX * t * t;
    const curveHesitation = Math.abs(safeCurve) >= 0.35 ? 0.04 : 0;

    if (this.isFreeKick) {
      for (const d of this.defenders) {
        if (d.wallRole === 'FK_WALL') {
          d.jumping = true;
          d.jumpTimer = 0.55;
        }
      }
      this.gk.reactionTimer = 0.25 + curveHesitation;
      this.gk.diveSpeed = 3.85;
    } else {
      this.gk.reactionTimer = this.isShotLab
        ? 0.23 + curveHesitation
        : Math.max(0.165, 0.24 - (this.wave - 1) * 0.014) + curveHesitation;
      this.gk.diveSpeed = this.isShotLab
        ? 3.85
        : Math.min(5.3, 3.75 + (this.wave - 1) * 0.30);
    }
    this.gk.startDiveX = this.gk.x;
    this.gk.targetDiveX = clamp(predictedX, -3.25, 3.25);
    this.gk.diveDir = Math.sign(this.gk.targetDiveX - this.gk.x);
    this.gk.diveProgress = 0;
    this.gk.reacting = true;
    this.gk.rushActive = false;
  }

  update(dt, strikerState, shotInFlight = false, ballTransform = null) {
    const events = [];
    if (dt <= 0) return events;

    const minX = -this.pitch.halfWidth + 0.8;
    const maxX = this.pitch.halfWidth - 0.8;
    const minZ = this.pitch.goalZ + 2.5;
    const maxZ = this.pitch.startZ + 4;
    const notFatigued = !strikerState.dribbleFatigued;
    const skillAge = strikerState.elapsed - strikerState.lastSkillTime;
    const marseilleEarly =
      notFatigued && strikerState.skill === 'MARSEILLE' && skillAge <= 0.18;
    const marseilleSpinGrace =
      notFatigued && strikerState.skill === 'MARSEILLE' && skillAge <= 0.15;
    const isChargingRisk = Boolean(strikerState.isCharging) && !this.isShotLab && !this.isFreeKick;
    const approachMult = isChargingRisk ? 1.25 : 1.0;
    const tackleReach = isChargingRisk ? 1.42 : 1.18;
    const bx =
      ballTransform?.x ??
      ballTransform?.pos?.x ??
      strikerState.ballTarget?.x ??
      strikerState.x;
    const bz =
      ballTransform?.z ??
      ballTransform?.pos?.z ??
      strikerState.ballTarget?.z ??
      strikerState.z - 1.25;

    if (this.isShotLab) {
      this.labTime += dt;
    }

    for (const d of this.defenders) {
      let endedSlideThisTick = false;
      if (this.isFreeKick) {
        if (d.wallRole === 'FK_WALL') {
          if (d.jumping || d.jumpTimer > 0) {
            d.jumpTimer = Math.max(0, d.jumpTimer - dt);
            const p = 1 - d.jumpTimer / 0.55;
            d.y = Math.sin(clamp(p, 0, 1) * Math.PI) * 0.56;
            if (d.jumpTimer === 0) {
              d.jumping = false;
              d.y = 0;
            }
          } else {
            d.y = 0;
            d.jumping = false;
          }
          d.active = true;
          d.vx = 0;
          d.vz = 0;
        }
        continue;
      }

      if (d.stunTimer > 0) {
        d.stunTimer = Math.max(0, d.stunTimer - dt);
        d.active = false;
        d.warning = false;
        d.sliding = false;
        d.x = clamp(d.x + d.stunVelX * dt, minX, maxX);
        d.vx = d.stunVelX;
        d.vz = 0;
        d.stunVelX *= Math.exp(-2.6 * dt);
      } else if (this.isShotLab) {
        if (d.labMode === 'SWAY') {
          const newX = clamp(d.labBaseX + Math.sin(this.labTime * 1.65) * d.labAmp, -5.5, 5.5);
          d.vx = (newX - d.x) / Math.max(dt, 1e-4);
          d.x = newX;
          d.vz = 0;
          d.facing = Math.atan2(strikerState.x - d.x, strikerState.z - d.z);
          d.runCycle += Math.abs(d.vx) * dt * 0.9;
        } else if (d.labMode === 'STATIC') {
          d.vx = 0;
          d.vz = 0;
          d.facing = Math.atan2(strikerState.x - d.x, strikerState.z - d.z);
        }
      } else if (d.beaten) {
        d.active = false;
        d.warning = false;
        d.sliding = false;
        d.vx *= Math.exp(-5 * dt);
        d.vz *= Math.exp(-5 * dt);
        d.x = clamp(d.x + d.vx * dt, minX, maxX);
        d.z = clamp(d.z + d.vz * dt, minZ, maxZ);
        continue;
      } else if (!shotInFlight && !strikerState.hasShot) {
        const dz = strikerState.z - d.z;
        const dx = strikerState.x - d.x;
        const dist = Math.hypot(dx, dz);

        if (d.role === 'PRESSER') {
          d.active = dz < 16 && dz > -1.0;
          if (d.sliding) {
            d.slideTimer = Math.max(0, d.slideTimer - dt);
            d.vx = d.slideVx;
            d.vz = d.slideVz;
            const damp = Math.exp(-1.35 * dt);
            d.slideVx *= damp;
            d.slideVz *= damp;
            d.facing = Math.atan2(d.slideVx, d.slideVz);
            d.warning = true;
            d.active = true;
            if (d.slideTimer === 0) {
              endedSlideThisTick = true;
            }
          } else {
            d.warning = d.active && dist < 6.5;
            // Require dz > 1.8 so mid-range lunges commit to slides while standing/charging tackle reach remains intact.
            if (d.active && !d.slideUsed && dist < 5.6 && dz > 1.8) {
              const leadX = bx + clamp(strikerState.vx || 0, -5.0, 5.0) * 0.14;
              const tx = leadX - d.x;
              const tz = bz - d.z;
              const len = Math.hypot(tx, tz);
              const dirX = len > 1e-4 ? tx / len : 0;
              const dirZ = len > 1e-4 ? tz / len : 1;
              const slideSpd = 10.6 + Math.min(2.0, (this.wave - 1) * 0.35);
              d.sliding = true;
              d.slideUsed = true;
              d.slideTimer = 0.52;
              d.slideVx = dirX * slideSpd;
              d.slideVz = dirZ * slideSpd;
              d.vx = d.slideVx;
              d.vz = d.slideVz;
              d.facing = Math.atan2(d.slideVx, d.slideVz);
              d.warning = true;
            } else if (d.active) {
              const chargeSpeed = 5.0 + this.wave * 0.35;
              d.vx = clamp(dx * 4.8, -4.2, 4.2);
              d.vz = dz > 0 ? Math.min(chargeSpeed, Math.max(2.0, dz * 2.5)) : 0;
              d.facing = Math.atan2(dx, dz);
              d.runCycle += Math.hypot(d.vx, d.vz) * dt * 0.95;
            } else {
              d.vx = 0;
              d.vz = 0;
            }
          }
        } else if (d.role === 'MARKER') {
          d.active = dz < 17 && dz > -1.0;
          d.warning = dist < 5.5;
          if (d.active) {
            const maxMarkerLat = 7.2 + Math.min(1.4, (this.wave - 1) * 0.25);
            d.vx = clamp(dx * 7.8, -maxMarkerLat, maxMarkerLat);
            d.vz =
              dz > 0
                ? dist < 5.5
                  ? 4.6 + this.wave * 0.35
                  : dist < 15
                    ? 3.2 + this.wave * 0.25
                    : 0
                : 0;
            d.facing = Math.atan2(dx, dz);
            d.runCycle += Math.hypot(d.vx, d.vz) * dt * 0.95;
          } else {
            d.vx = 0;
            d.vz = 0;
          }
        } else if (d.role === 'BLOCKER') {
          d.active = dz < 22 && dz > -1.0;
          d.warning = dist < 5.5;
          const isWall = d.wallOffsetX !== null;
          const targetX = isWall
            ? clamp(strikerState.x * 0.42 + d.wallOffsetX, -7.5, 7.5)
            : strikerState.x * (dz < 11 ? 0.90 : 0.78);
          const maxLat = isWall ? 3.8 : 5.8;
          d.vx = clamp((targetX - d.x) * 6.2, -maxLat, maxLat);

          if (!isWall && dz < 5.5 && dz > 0) {
            d.vz = 2.6 + this.wave * 0.22;
          } else if (!isWall && d.z > -18 && dz < 18) {
            d.vz = -Math.min(2.0, (d.z + 18) * 1.2);
          } else {
            d.vz = 0;
          }
          d.facing = Math.atan2(dx, dz);
          d.runCycle += Math.hypot(d.vx, d.vz) * dt * 0.9;
        }

        if (d.active && isChargingRisk && !d.sliding) {
          d.vx *= approachMult;
          d.vz *= approachMult;
        }

        d.x = clamp(d.x + d.vx * dt, minX, maxX);
        d.z = clamp(d.z + d.vz * dt, minZ, maxZ);
      } else {
        d.warning = false;
        d.sliding = false;
        d.vx *= Math.exp(-6 * dt);
        d.vz *= Math.exp(-6 * dt);
      }

      if (!this.isShotLab && !this.isFreeKick && !strikerState.hasShot && !d.beaten) {
        if (strikerState.z < d.z - 0.85) {
          d.beaten = true;
          d.active = false;
          d.warning = false;
          d.sliding = false;
          const perfectTiming =
            strikerState.elapsed - strikerState.lastSkillTime <= 0.45 &&
            strikerState.lastSkillType !== 'NONE';
          const closeShave = Math.abs(strikerState.x - d.x) < 1.35;
          events.push({
            type: 'dodged',
            defender: this._snapshotDefender(d),
            perfectTiming,
            closeShave,
            slideDodged: Boolean(d.slideUsed),
            skill: strikerState.lastSkillType,
          });
        } else if (d.stunTimer <= 0) {
          const distToBall = Math.hypot(bx - d.x, bz - d.z);
          const distToStriker = Math.hypot(strikerState.x - d.x, strikerState.z - d.z);

          if (d.sliding) {
            if (!marseilleSpinGrace && (distToBall < 1.15 || distToStriker < 0.96)) {
              events.push({
                type: 'tackled',
                reason: 'slide_tackle',
                defender: this._snapshotDefender(d),
              });
            }
          } else if (strikerState.ballExposed && d.active) {
            if (distToBall < 1.28 || distToStriker < 1.12) {
              events.push({
                type: 'tackled',
                reason: 'heavy_touch',
                defender: this._snapshotDefender(d),
              });
            }
          } else {
            const cutCounter =
              strikerState.skill === 'CUT' &&
              !strikerState.isHeavyTouch &&
              skillAge <= 0.17;
            const tapCounter =
              strikerState.skill === 'TAP_TOUCH' &&
              strikerState.skillDir !== 0 &&
              skillAge <= 0.14;
            const marseilleCounter =
              strikerState.skill === 'MARSEILLE' &&
              skillAge <= 0.28;
            const countered =
              notFatigued &&
              ((d.role === 'PRESSER' && (cutCounter || tapCounter || marseilleCounter)) ||
                (d.role === 'MARKER' && marseilleCounter) ||
                (d.role === 'BLOCKER' && marseilleEarly));

            if (!countered && distToStriker < tackleReach) {
              events.push({
                type: 'tackled',
                reason: 'tackle',
                defender: this._snapshotDefender(d),
              });
            }
          }
        }
      }

      if (endedSlideThisTick) {
        d.sliding = false;
        d.warning = false;
      }
    }

    const defendersAhead = this.defenders.reduce(
      (count, d) => (!d.beaten && d.z < strikerState.z ? count + 1 : count),
      0
    );
    this._updateGoalkeeper(dt, strikerState, shotInFlight, ballTransform, events, defendersAhead);
    return events;
  }

  _updateGoalkeeper(dt, strikerState, shotInFlight, ballTransform, events, defendersAhead = 0) {
    const gk = this.gk;
    const baseZ = this.pitch.goalZ + 1.8;

    if (!shotInFlight) {
      const dxToStriker = strikerState.x - gk.x;
      const dzToStriker = strikerState.z - gk.z;
      gk.facing = Math.atan2(dxToStriker, dzToStriker);

      if (this.isFreeKick) {
        gk.angleClosing = false;
        gk.rushActive = false;
        gk.vx = 0;
        gk.vz = 0;
        gk.z = baseZ;
        return;
      }

      if (this.isShotLab && this.labDefenderMode === 'GK_RUSH') {
        const targetZ = clamp(strikerState.z - 4.2, -29, -17);
        const spanZ = Math.max(0.01, strikerState.z - this.pitch.goalZ);
        const t = clamp((targetZ - this.pitch.goalZ) / spanZ, 0, 1);
        const targetX = clamp(strikerState.x * t, -2.8, 2.8);
        const toTargetX = targetX - gk.x;
        const toTargetZ = targetZ - gk.z;
        const toTargetDist = Math.hypot(toTargetX, toTargetZ);
        if (toTargetDist > 0.005) {
          const speed = Math.min(5.8, toTargetDist * 6.5);
          const moveDist = Math.min(toTargetDist, speed * dt);
          gk.vx = (toTargetX / toTargetDist) * (moveDist / dt);
          gk.vz = (toTargetZ / toTargetDist) * (moveDist / dt);
          gk.x = clamp(gk.x + gk.vx * dt, -2.8, 2.8);
          gk.z = clamp(gk.z + gk.vz * dt, -29, -17);
          gk.runCycle += moveDist * 0.85;
        } else {
          gk.vx = 0;
          gk.vz = 0;
        }
        gk.angleClosing = true;
        gk.blockWidth = 1.58;
        gk.rushActive = false;
      } else if (
        !this.isShotLab &&
        !strikerState.hasShot &&
        defendersAhead === 0 &&
        strikerState.z < -16
      ) {
        gk.angleClosing = true;
        gk.rushActive = true;
        gk.blockWidth = 1.58;
        const goalDistZ = strikerState.z - this.pitch.goalZ;
        if (goalDistZ < 6.5) {
          const dist = Math.hypot(dxToStriker, dzToStriker);
          if (dist > 0.01) {
            const rushSpeed = 5.8;
            gk.vx = (dxToStriker / dist) * rushSpeed;
            gk.vz = (dzToStriker / dist) * rushSpeed;
            gk.x = clamp(gk.x + gk.vx * dt, -3.6, 3.6);
            gk.z = clamp(gk.z + gk.vz * dt, baseZ, this.pitch.goalZ + 9.0);
            gk.runCycle += rushSpeed * dt * 0.95;
          }
          if (Math.hypot(strikerState.x - gk.x, strikerState.z - gk.z) < 1.15) {
            events.push({
              type: 'tackled',
              defender: this.getGoalkeeper(),
            });
          }
        } else {
          const targetZ = clamp(Math.min(-25.5, strikerState.z - 3.2), baseZ, this.pitch.goalZ + 9.0);
          const spanZ = Math.max(0.01, goalDistZ);
          const t = clamp((targetZ - this.pitch.goalZ) / spanZ, 0, 1);
          const targetX = clamp(strikerState.x * t, -2.8, 2.8);
          const toTargetX = targetX - gk.x;
          const toTargetZ = targetZ - gk.z;
          const toTargetDist = Math.hypot(toTargetX, toTargetZ);
          if (toTargetDist > 0.005) {
            const speed = Math.min(6.2, toTargetDist * 4.5);
            const moveDist = Math.min(toTargetDist, speed * dt);
            gk.vx = (toTargetX / toTargetDist) * (moveDist / dt);
            gk.vz = (toTargetZ / toTargetDist) * (moveDist / dt);
            gk.x = clamp(gk.x + gk.vx * dt, -2.8, 2.8);
            gk.z = clamp(gk.z + gk.vz * dt, baseZ, this.pitch.goalZ + 9.0);
            gk.runCycle += moveDist * 0.95;
          } else {
            gk.vx = 0;
            gk.vz = 0;
          }
        }
      } else if (!this.isShotLab && !strikerState.hasShot && strikerState.z - this.pitch.goalZ < 8.5) {
        gk.angleClosing = false;
        gk.blockWidth = 1.18;
        gk.rushActive = true;
        const dist = Math.hypot(dxToStriker, dzToStriker);
        if (dist > 0.01) {
          const rushSpeed = 5.8;
          gk.vx = (dxToStriker / dist) * rushSpeed;
          gk.vz = (dzToStriker / dist) * rushSpeed;
          gk.x = clamp(gk.x + gk.vx * dt, -3.6, 3.6);
          gk.z = clamp(gk.z + gk.vz * dt, baseZ, this.pitch.goalZ + 9.0);
          gk.runCycle += rushSpeed * dt * 0.95;
        }
        if (Math.hypot(strikerState.x - gk.x, strikerState.z - gk.z) < 1.05) {
          events.push({
            type: 'tackled',
            defender: this.getGoalkeeper(),
          });
        }
      } else {
        gk.angleClosing = false;
        gk.blockWidth = 1.18;
        gk.rushActive = false;
        const targetX = clamp(strikerState.x * 0.45, -2.6, 2.6);
        const stepX = clamp((targetX - gk.x) * 5.0, -4.5, 4.5);
        gk.vx = stepX;
        gk.vz = clamp((baseZ - gk.z) * 4.0, -4.0, 4.0);
        gk.x = clamp(gk.x + gk.vx * dt, -2.6, 2.6);
        gk.z = gk.z + gk.vz * dt;
        gk.runCycle += Math.abs(gk.vx) * dt * 0.8;
      }
      return;
    }

    gk.rushActive = false;
    if (gk.reactionTimer > 0) {
      gk.reactionTimer = Math.max(0, gk.reactionTimer - dt);
      gk.vx = 0;
      gk.vz = 0;
      if (ballTransform) {
        gk.facing = Math.atan2(ballTransform.x - gk.x, ballTransform.z - gk.z);
      }
      return;
    }

    const dx = gk.targetDiveX - gk.x;
    if (Math.abs(dx) > 0.01) {
      const step = Math.sign(dx) * Math.min(Math.abs(dx), gk.diveSpeed * dt);
      gk.x = clamp(gk.x + step, -3.5, 3.5);
      gk.vx = step / dt;
      gk.diveDir = Math.sign(dx);
    } else {
      gk.vx = 0;
    }

    const totalDist = Math.abs(gk.targetDiveX - gk.startDiveX);
    if (totalDist > 0.15) {
      gk.diveProgress = clamp(Math.abs(gk.x - gk.startDiveX) / totalDist, 0, 1);
    } else {
      gk.diveProgress = clamp(gk.diveProgress + dt * 3.0, 0, 1);
    }
  }

  getDefenders() {
    return this.defenders.map((d) => this._snapshotDefender(d));
  }

  getGoalkeeper() {
    const gk = this.gk;
    return {
      id: gk.id,
      role: 'GK',
      number: 1,
      color: gk.color,
      x: gk.x,
      y: gk.y,
      z: gk.z,
      facing: gk.facing,
      diveDir: gk.diveDir,
      diveProgress: gk.diveProgress,
      reacting: Boolean(gk.reacting),
      rushActive: gk.rushActive,
      angleClosing: Boolean(gk.angleClosing),
      blockWidth: gk.blockWidth ?? 1.18,
      beaten: false,
      stunTimer: 0,
      runCycle: gk.runCycle,
    };
  }

  getLaneTelemetry(strikerX, strikerZ) {
    let defendersAhead = 0;
    const activeAhead = [];
    for (const d of this.defenders) {
      if (!d.beaten && d.z < strikerZ) {
        defendersAhead += 1;
        if (d.stunTimer <= 0) {
          activeAhead.push(d);
        }
      }
    }

    const isLaneClear = (targetX) => {
      for (const d of activeAhead) {
        if (pointToSegmentDist(d.x, d.z, strikerX, strikerZ, targetX, this.pitch.goalZ) <= 1.15) {
          return false;
        }
      }
      return true;
    };

    return {
      defendersAhead,
      distanceToGoal: Math.round(Math.hypot(strikerX, Math.max(0, strikerZ - this.pitch.goalZ)) * 10) / 10,
      openAngles: {
        left: isLaneClear(-2.4),
        center: isLaneClear(0),
        right: isLaneClear(2.4),
      },
    };
  }
}
