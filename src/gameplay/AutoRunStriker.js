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
    this.touchStrength = 0.65;
    this.isHeavyTouch = false;
    this.ballExposedTimer = 0;
    this.ballExposedDuration = 0.24;
    this.dribbleFatigueTimer = 0;
    this.phantomCooldown = 0;
    this.marseilleCooldown = 0;
    this.recentCutTimes = [];
    this.recentTapTimes = [];
    this.burstTimer = 0;
    this.lastForwardTapTime = -99;
  }

  _exposeBall(duration, fatigue = 0.65) {
    this.ballExposedTimer = Math.max(this.ballExposedTimer, duration);
    this.ballExposedDuration = Math.max(this.ballExposedDuration, this.ballExposedTimer);
    this.dribbleFatigueTimer = Math.max(this.dribbleFatigueTimer, fatigue);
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
    this.touchStrength = 0.65;
    this.isHeavyTouch = false;
    this.ballExposedTimer = 0;
    this.ballExposedDuration = 0.24;
    this.dribbleFatigueTimer = 0;
    this.phantomCooldown = 0;
    this.marseilleCooldown = 0;
    this.recentCutTimes = [];
    this.recentTapTimes = [];
    this.burstTimer = 0;
    this.lastForwardTapTime = -99;
    const goalTargetX = clamp((Number.isFinite(gkX) ? gkX : 0) * 0.3, -1.8, 1.8);
    this.facingYaw = Math.atan2(this.x - goalTargetX, Math.max(4.5, this.z - this.pitch.goalZ));
  }

  setupFreeKickSpot({ x = -2.5, distance = 21, gkX = 1.45 } = {}) {
    const safeX = clamp(Number.isFinite(x) ? x : -2.5, -7.0, 7.0);
    const safeDistance = clamp(
      Number.isFinite(distance) ? distance : 21,
      14,
      this.pitch.startZ - this.pitch.goalZ
    );
    const safeGkX = Number.isFinite(gkX) ? gkX : 1.45;
    this.setupShotLabSpot({ x: safeX, distance: safeDistance, gkX: safeGkX });
  }

  triggerGesture(gesture, defenderLineAI = null) {
    if (!gesture || this.hasShot) {
      return { accepted: false, skill: this.skill, stunnedIds: [] };
    }

    switch (gesture.type) {
      case 'TAP_TOUCH': {
        this.recentTapTimes = this.recentTapTimes.filter((t) => this.elapsed - t <= 1.0);
        this.recentTapTimes.push(this.elapsed);
        const spamPenalty = !this.shotLabStationary && this.recentTapTimes.length >= 4;
        const dir = gesture.direction === 0 ? 0 : normalizeDir(gesture.direction);
        if (dir === 0) {
          const rapidForward =
            Boolean(gesture.rapidForward) || this.elapsed - this.lastForwardTapTime <= 0.45;
          this.lastForwardTapTime = this.elapsed;
          this.targetX = this.x;
          this.skill = 'TAP_TOUCH';
          this.skillDuration = 0.22;
          this.skillTimer = 0.22;
          this.skillDir = 0;
          this.burstTimer = 0.24;
          this.touchStrength = 0.45;
          this.isHeavyTouch = false;
          if (spamPenalty) {
            this._exposeBall(0.36, 0.65);
          } else {
            this.ballExposedTimer = rapidForward ? 0.24 : 0;
            this.ballExposedDuration = 0.24;
          }
          this.lastSkillTime = this.elapsed;
          this.lastSkillType = 'TAP_TOUCH';
          const out = {
            accepted: true,
            skill: 'TAP_TOUCH',
            direction: 0,
            rapidForward,
            stunnedIds: [],
          };
          if (spamPenalty) out.spamPenalty = true;
          return out;
        }
        const latShift = spamPenalty ? 0.65 : 1.15;
        this.targetX = clamp(this.x + dir * latShift, -8.5, 8.5);
        this.skill = 'TAP_TOUCH';
        this.skillDuration = 0.19;
        this.skillTimer = 0.19;
        this.skillDir = dir;
        this.touchStrength = 0.35;
        this.isHeavyTouch = false;
        if (spamPenalty) {
          this._exposeBall(0.36, 0.65);
        } else {
          this.ballExposedTimer = 0;
          this.ballExposedDuration = 0.24;
        }
        this.lastSkillTime = this.elapsed;
        this.lastSkillType = 'TAP_TOUCH';
        const out = {
          accepted: true,
          skill: 'TAP_TOUCH',
          direction: dir,
          rapidSwitch: Boolean(gesture.rapidSwitch),
          stunnedIds: [],
        };
        if (spamPenalty) out.spamPenalty = true;
        return out;
      }
      case 'CUT': {
        this.recentCutTimes = this.recentCutTimes.filter((t) => this.elapsed - t <= 1.2);
        this.recentCutTimes.push(this.elapsed);
        const spamPenalty = !this.shotLabStationary && this.recentCutTimes.length >= 3;
        const dir = normalizeDir(gesture.direction ?? 1);
        const touchStrength = clamp(
          Number.isFinite(gesture.touchStrength) ? gesture.touchStrength : 0.65,
          0.35,
          1.35
        );
        const isHeavy = Boolean(gesture.isHeavyTouch) || touchStrength >= 0.92;
        const baseShift = 1.45 + touchStrength * 2.35;
        const shift = spamPenalty ? baseShift * 0.55 : baseShift;
        this.targetX = clamp(this.x + dir * shift, -8.5, 8.5);
        this.skill = 'CUT';
        this.skillDuration = isHeavy ? 0.38 : 0.24;
        this.skillTimer = this.skillDuration;
        this.skillDir = dir;
        this.touchStrength = touchStrength;
        this.isHeavyTouch = isHeavy;
        if (spamPenalty) {
          this._exposeBall(0.42, 0.75);
        } else {
          this.ballExposedTimer = isHeavy ? 0.42 : 0;
          this.ballExposedDuration = isHeavy ? 0.42 : 0.24;
        }
        this.lastSkillTime = this.elapsed;
        this.lastSkillType = 'CUT';
        const out = {
          accepted: true,
          skill: 'CUT',
          isHeavyTouch: isHeavy,
          touchStrength,
          stunnedIds: [],
        };
        if (spamPenalty) out.spamPenalty = true;
        return out;
      }
      case 'MARSEILLE_TURN': {
        if (!this.shotLabStationary && this.marseilleCooldown > 0) {
          this.skill = 'NONE';
          this.skillTimer = 0;
          this.skillDuration = 0;
          this._exposeBall(0.36, 0.65);
          return { accepted: true, skill: 'MARSEILLE', onCooldown: true, stunnedIds: [] };
        }
        const spinDir = normalizeDir(gesture.spinDir ?? gesture.direction ?? 1);
        this.marseilleCooldown = this.shotLabStationary ? 0.5 : 1.35;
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
        if (gesture.sloppy) {
          this.skill = 'NONE';
          this.skillTimer = 0;
          this.skillDuration = 0;
          this._exposeBall(0.45, 0.75);
          this.phantomCooldown = Math.max(this.phantomCooldown, 1.0);
          return { accepted: true, skill: 'PHANTOM', sloppy: true, stunnedIds: [] };
        }
        if (!this.shotLabStationary && this.phantomCooldown > 0) {
          this.skill = 'NONE';
          this.skillTimer = 0;
          this.skillDuration = 0;
          this._exposeBall(0.36, 0.65);
          return { accepted: true, skill: 'PHANTOM', onCooldown: true, stunnedIds: [] };
        }
        const firstDir = normalizeDir(gesture.firstDir ?? gesture.direction ?? 1);
        this.phantomCooldown = this.shotLabStationary ? 0.5 : 1.6;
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
        this.burstTimer = 0;
        this.vx = 0;
        this.vz = 0;
        this.skill = 'NONE';
        this.skillTimer = 0;
        this.skillDuration = 0;
        this.isHeavyTouch = false;
        this.ballExposedTimer = 0;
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
      if (this.burstTimer > 0) {
        forwardSpeed *= 1.28;
      }
      if (this.isCharging) {
        forwardSpeed *= 0.55;
      }
      const minZ = this.pitch.goalZ + 2.2;
      this.z = Math.max(minZ, this.z - forwardSpeed * dt);

      if (this.z < -14 && this.skill !== 'CUT') {
        this.targetX *= Math.exp(-0.28 * dt);
      }
    }

    const lateralRate =
      this.skill === 'TAP_TOUCH' ? 16.5 : this.skill === 'CUT' ? 14.0 : 9.5;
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
        : this.skill === 'TAP_TOUCH' && this.skillDir !== 0
          ? goalYaw - this.skillDir * 0.08 * Math.sin(progress * Math.PI)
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

    if (this.burstTimer > 0) {
      this.burstTimer = Math.max(0, this.burstTimer - dt);
    }

    this.ballExposedTimer = Math.max(0, this.ballExposedTimer - dt);
    if (this.ballExposedTimer === 0) {
      this.isHeavyTouch = false;
      this.ballExposedDuration = 0.24;
    }
    this.dribbleFatigueTimer = Math.max(0, this.dribbleFatigueTimer - dt);
    this.phantomCooldown = Math.max(0, this.phantomCooldown - dt);
    this.marseilleCooldown = Math.max(0, this.marseilleCooldown - dt);
  }

  getBallDribbleTarget() {
    const progress =
      this.skillDuration > 0 ? clamp(1 - this.skillTimer / this.skillDuration, 0, 1) : 0;
    let offsetLat = 0;
    let dist = 1.32;

    if (this.ballExposedTimer > 0 && this.isHeavyTouch) {
      const env = Math.sin((1 - this.ballExposedTimer / 0.42) * Math.PI);
      dist = 1.32 + 1.55 * env;
      offsetLat = this.skillDir * 0.85 * env;
    } else if (this.ballExposedTimer > 0) {
      const denom = Math.max(0.24, this.ballExposedDuration || 0.24);
      const env = Math.sin(clamp(1 - this.ballExposedTimer / denom, 0, 1) * Math.PI);
      dist = 1.32 + 0.85 * env;
      offsetLat = 0;
    } else if (this.skill === 'TAP_TOUCH') {
      if (this.skillDir === 0) {
        dist = 1.32 + 0.58 * Math.sin(progress * Math.PI);
        offsetLat = 0;
      } else {
        dist = 1.18;
        offsetLat = this.skillDir * 0.18 * Math.sin(progress * Math.PI);
      }
    } else if (this.skill === 'CUT') {
      dist = 1.26;
      offsetLat = this.skillDir * 0.26 * Math.sin(progress * Math.PI);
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
      touchStrength: this.touchStrength,
      isHeavyTouch: this.isHeavyTouch,
      ballExposed: this.ballExposedTimer > 0,
      dribbleFatigued: this.dribbleFatigueTimer > 0,
      phantomCooldown: this.phantomCooldown,
      marseilleCooldown: this.marseilleCooldown,
      ballTarget: this.getBallDribbleTarget(),
    };
  }
}
