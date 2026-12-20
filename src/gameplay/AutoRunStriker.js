import { DEFAULT_PITCH } from './DefenderLineAI.js';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function normalizeDir(value) {
  return value < 0 ? -1 : 1;
}

export class AutoRunStriker {
  constructor(pitch = DEFAULT_PITCH) {
    this.pitch = { ...DEFAULT_PITCH, ...pitch };
    this.reset(1);
  }

  reset(waveNumber = 1) {
    const wave = Math.max(1, Math.floor(waveNumber));
    this.wave = wave;
    this.x = 0;
    this.z = this.pitch.startZ;
    this.baseSpeed = 8.2 + Math.min(1.4, (wave - 1) * 0.25);
    this.vx = 0;
    this.vz = -this.baseSpeed;
    this.skill = 'NONE';
    this.skillTimer = 0;
    this.skillDuration = 0;
    this.skillDir = 1;
    this.targetX = 0;
    this.hasShot = false;
    this.runCycle = 0;
    this.lastSkillTime = -99;
    this.lastSkillType = 'NONE';
    this.elapsed = 0;
    this.facingYaw = 0;
    this.shotLabStationary = false;
    this.isCharging = false;
  }

  setupShotLabSpot({ x = 0, distance = 20, gkX = 0 } = {}) {
    this.shotLabStationary = true;
    this.isCharging = false;
    this.hasShot = false;
    this.x = clamp(Number.isFinite(x) ? x : 0, -8.5, 8.5);
    this.targetX = this.x;
    this.z = clamp(
      this.pitch.goalZ + (Number.isFinite(distance) ? distance : 20),
      this.pitch.goalZ + 10,
      this.pitch.startZ
    );
    this.vx = 0;
    this.vz = 0;
    this.skill = 'NONE';
    this.skillTimer = 0;
    this.skillDuration = 0;
    this.lastSkillTime = -99;
    this.lastSkillType = 'NONE';
    this.elapsed = 0;
    const goalTargetX = clamp((Number.isFinite(gkX) ? gkX : 0) * 0.3, -1.8, 1.8);
    this.facingYaw = Math.atan2(this.x - goalTargetX, Math.max(4.5, this.z - this.pitch.goalZ));
  }

  triggerGesture(gesture, defenderLineAI = null) {
    if (!gesture || this.hasShot) {
      return { accepted: false, skill: this.skill, stunnedIds: [] };
    }

    switch (gesture.type) {
      case 'CUT': {
        const dir = normalizeDir(gesture.direction ?? 1);
        this.targetX = clamp(this.x + dir * 3.1, -8.5, 8.5);
        this.skill = 'CUT';
        this.skillDuration = 0.28;
        this.skillTimer = 0.28;
        this.skillDir = dir;
        this.lastSkillTime = this.elapsed;
        this.lastSkillType = 'CUT';
        return { accepted: true, skill: 'CUT', stunnedIds: [] };
      }
      case 'MARSEILLE_TURN': {
        const spinDir = normalizeDir(gesture.spinDir ?? gesture.direction ?? 1);
        this.skill = 'MARSEILLE';
        this.skillDuration = 0.48;
        this.skillTimer = 0.48;
        this.skillDir = spinDir;
        this.targetX = clamp(this.x + spinDir * 1.6, -8.5, 8.5);
        this.lastSkillTime = this.elapsed;
        this.lastSkillType = 'MARSEILLE';
        return { accepted: true, skill: 'MARSEILLE', stunnedIds: [] };
      }
      case 'PHANTOM_DRIBBLE': {
        const firstDir = normalizeDir(gesture.firstDir ?? gesture.direction ?? 1);
        this.skill = 'PHANTOM';
        this.skillDuration = 0.46;
        this.skillTimer = 0.46;
        this.skillDir = firstDir;
        this.targetX = clamp(this.x + firstDir * 1.4, -8.5, 8.5);
        this.lastSkillTime = this.elapsed;
        this.lastSkillType = 'PHANTOM';
        const stunnedIds = defenderLineAI?.applyPhantomStun
          ? defenderLineAI.applyPhantomStun(this.x, this.z, firstDir)
          : [];
        return { accepted: true, skill: 'PHANTOM', stunnedIds };
      }
      case 'SHOOT': {
        this.hasShot = true;
        this.isCharging = false;
        this.vx = 0;
        this.vz = 0;
        this.skill = 'NONE';
        this.skillTimer = 0;
        this.skillDuration = 0;
        return {
          accepted: true,
          skill: 'SHOOT',
          stunnedIds: [],
          curve: gesture.curve ?? 0,
          aimYaw: this.facingYaw,
          aimOffset: gesture.aimOffset ?? 0,
          shotStyle: gesture.shotStyle ?? 'ANGLE_CURL',
          speed: gesture.speed,
          loft: gesture.loft,
          contactGrade: gesture.contactGrade,
          impact: gesture.impact ?? null,
          originPos: { x: this.x, y: 0, z: this.z },
        };
      }
      default:
        return { accepted: false, skill: this.skill, stunnedIds: [] };
    }
  }

  update(dt, gkX = 0, isCharging = false) {
    if (dt <= 0) return;

    this.elapsed += dt;
    this.isCharging = Boolean(isCharging) && !this.hasShot;
    if (this.hasShot) {
      this.vx = 0;
      this.vz = 0;
      return;
    }

    const prevX = this.x;
    const prevZ = this.z;

    if (!this.shotLabStationary) {
      let speedFactor = 1.0;
      if (this.skill === 'MARSEILLE') {
        speedFactor = 0.78;
      } else if (this.skill === 'PHANTOM') {
        speedFactor = 0.8;
      }

      let forwardSpeed = this.baseSpeed * speedFactor;
      if (this.isCharging) {
        forwardSpeed *= 0.55;
      }
      const minZ = this.pitch.goalZ + 2.2;
      this.z = Math.max(minZ, this.z - forwardSpeed * dt);

      if (this.z < -14 && this.skill !== 'CUT') {
        this.targetX *= Math.exp(-0.28 * dt);
      }
    }

    const lateralRate = this.skill === 'CUT' ? 14.0 : 9.5;
    const alpha = 1 - Math.exp(-lateralRate * dt);
    const maxLateralX = this.pitch.halfWidth - 1.0;
    this.x = clamp(this.x + (this.targetX - this.x) * alpha, -maxLateralX, maxLateralX);

    const progress =
      this.skillDuration > 0 ? clamp(1 - this.skillTimer / this.skillDuration, 0, 1) : 0;
    const goalTargetX = clamp((Number.isFinite(gkX) ? gkX : 0) * 0.3, -1.8, 1.8);
    const goalYaw = Math.atan2(this.x - goalTargetX, Math.max(4.5, this.z - this.pitch.goalZ));
    const desiredYaw =
      this.skill === 'CUT'
        ? goalYaw - this.skillDir * 0.14 * Math.sin(progress * Math.PI)
        : goalYaw;
    this.facingYaw += (desiredYaw - this.facingYaw) * (1 - Math.exp(-8.5 * dt));

    this.vx = (this.x - prevX) / dt;
    this.vz = this.shotLabStationary ? 0 : (this.z - prevZ) / dt;
    this.runCycle += this.shotLabStationary
      ? Math.abs(this.vx) * dt * 0.8
      : Math.abs(this.vz) * dt * 0.9;

    if (this.skillTimer > 0) {
      this.skillTimer = Math.max(0, this.skillTimer - dt);
      if (this.skillTimer === 0) {
        this.skill = 'NONE';
        this.skillDuration = 0;
      }
    }
  }

  getBallDribbleTarget() {
    const progress =
      this.skillDuration > 0 ? clamp(1 - this.skillTimer / this.skillDuration, 0, 1) : 0;
    let offsetLat = 0;
    let dist = 1.32;

    if (this.skill === 'CUT') {
      offsetLat = this.skillDir * 0.28 * Math.sin(progress * Math.PI);
    } else if (this.skill === 'PHANTOM') {
      offsetLat = this.skillDir * 0.34 * Math.sin(progress * Math.PI * 2);
    } else if (this.skill === 'MARSEILLE') {
      offsetLat = this.skillDir * 0.16 * Math.sin(progress * Math.PI * 2);
      dist = 1.12;
    }

    const fwdX = -Math.sin(this.facingYaw);
    const fwdZ = -Math.cos(this.facingYaw);
    const rightX = Math.cos(this.facingYaw);
    const rightZ = -Math.sin(this.facingYaw);

    return {
      x: this.x + fwdX * dist + rightX * offsetLat,
      z: this.z + fwdZ * dist + rightZ * offsetLat,
    };
  }

  getState() {
    return {
      x: this.x,
      z: this.z,
      vx: this.vx,
      vz: this.vz,
      facingYaw: this.facingYaw,
      skill: this.skill,
      skillProgress:
        this.skillDuration > 0 ? clamp(1 - this.skillTimer / this.skillDuration, 0, 1) : 0,
      skillDir: this.skillDir,
      hasShot: this.hasShot,
      isCharging: this.isCharging,
      runCycle: this.runCycle,
      lastSkillTime: this.lastSkillTime,
      lastSkillType: this.lastSkillType,
      elapsed: this.elapsed,
    };
  }
}
