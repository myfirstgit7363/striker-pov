import * as THREE from 'three';

const DEFAULT_RADIUS = 0.34;
const TRAIL_COUNT = 22;

/**
 * BallModel — Classic pentagon soccer ball synced 1:1 with cannon-es,
 * paired with a ground height shadow ring, pooled 3D glowing curve ribbon
 * trail, and optional Physics Lab velocity / Magnus curve Vector arrows.
 */
export class BallModel {
  constructor(scene, radius = DEFAULT_RADIUS) {
    this.scene = scene;
    this.radius = radius;

    this.group = new THREE.Group();
    this.group.name = 'SoccerBall';

    const tex = createSoccerBallTexture();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const geo = new THREE.SphereGeometry(this.radius, 28, 22);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.28,
      metalness: 0.06,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.group.add(this.mesh);

    // Subtle energy aura shell for Zone mode / Golden wave
    this.auraMesh = new THREE.Mesh(
      new THREE.SphereGeometry(this.radius * 1.24, 18, 14),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.group.add(this.auraMesh);

    // Ground height shadow ring (shrinks and softens with height)
    const shadowGeo = new THREE.RingGeometry(0.12, this.radius * 1.18, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x050b16,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.groundRing = new THREE.Mesh(shadowGeo, shadowMat);
    this.groundRing.rotation.x = -Math.PI / 2;
    this.groundRing.position.y = 0.028;

    const shadowCore = new THREE.Mesh(
      new THREE.CircleGeometry(this.radius * 0.72, 20),
      new THREE.MeshBasicMaterial({
        color: 0x020617,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );
    shadowCore.rotation.x = -Math.PI / 2;
    shadowCore.position.y = 0.026;
    this._groundCore = shadowCore;

    scene.add(this.group);
    scene.add(this.groundRing);
    scene.add(this._groundCore);

    // Pooled 3D glowing flight ribbon trail (22 cylindrical segments oriented point-to-point)
    this.trailGroup = new THREE.Group();
    this.trailGroup.name = 'BallFlightTrail';
    this._trailSegGeo = new THREE.CylinderGeometry(1, 0.86, 1, 8, 1, false);
    this._trailSegments = [];
    this._trailPoints = [];
    this._trailSampleTimer = 0;

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const segMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const seg = new THREE.Mesh(this._trailSegGeo, segMat);
      seg.visible = false;
      this.trailGroup.add(seg);
      this._trailSegments.push(seg);
      this._trailPoints.push(new THREE.Vector3());
    }
    this._trailHead = 0;
    this._trailLength = 0;
    this._wasInFlight = false;
    this._lastPos = new THREE.Vector3(0, this.radius, 32);
    this._hasLastPos = false;
    scene.add(this.trailGroup);

    // Optional Physics Lab 3D vector arrows (hidden by default)
    this._showVectors = false;
    this.velArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 0, -1),
      new THREE.Vector3(),
      1.5,
      0x22c55e,
      0.42,
      0.22
    );
    this.magnusArrow = new THREE.ArrowHelper(
      new THREE.Vector3(1, 0, 0),
      new THREE.Vector3(),
      1.0,
      0xf59e0b,
      0.36,
      0.2
    );
    this.velArrow.visible = false;
    this.magnusArrow.visible = false;
    scene.add(this.velArrow, this.magnusArrow);

    // Scratch math objects (avoid per-frame GC allocations)
    this._upAxis = new THREE.Vector3(0, 1, 0);
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
    this._tmpDir = new THREE.Vector3();
    this._tmpVel = new THREE.Vector3();
    this._tmpSpin = new THREE.Vector3();
    this._tmpMagnus = new THREE.Vector3();
    this._rotAxis = new THREE.Vector3();
    this._deltaQuat = new THREE.Quaternion();
    this._colorA = new THREE.Color();
    this._colorB = new THREE.Color();
  }

  /**
   * Toggle 3D Physics Lab velocity (green) and Magnus curve (amber) vector arrows.
   */
  setShowVectors(visible) {
    this._showVectors = Boolean(visible);
    if (!this._showVectors) {
      this.velArrow.visible = false;
      this.magnusArrow.visible = false;
    }
  }

  /**
   * Clear pooled trail segments immediately.
   */
  clearTrail() {
    this._trailHead = 0;
    this._trailLength = 0;
    this._trailSampleTimer = 0;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      this._trailSegments[i].visible = false;
      this._trailSegments[i].material.opacity = 0;
    }
  }

  /**
   * Synchronize 3D ball transform, spin quaternion, flight trail, and vector arrows.
   *
   * @param {object} ballTransform `{ pos, quat, vel, spin/angVel/omega, inFlight, radius }`
   * @param {number} dt Delta time in seconds.
   * @param {{ inZone?: boolean, isGoldenWave?: boolean }} opts Visual FX flags.
   */
  sync(ballTransform, dt = 0.016, { inZone = false, isGoldenWave = false } = {}) {
    if (!ballTransform?.pos) return;
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.08);
    const { pos, quat, vel } = ballTransform;
    const r = ballTransform.radius ?? this.radius;

    // Detect sudden teleport / wave reset so trails never streak across the field
    if (this._hasLastPos) {
      const jumpDist = Math.hypot(
        pos.x - this._lastPos.x,
        pos.y - this._lastPos.y,
        pos.z - this._lastPos.z
      );
      if (jumpDist > 4.2) {
        this.clearTrail();
      }
    }
    this._lastPos.set(pos.x, pos.y, pos.z);
    this._hasLastPos = true;

    // 1:1 cannon-es position & quaternion sync
    this.group.position.set(pos.x, pos.y, pos.z);
    if (quat && Number.isFinite(quat.w)) {
      this.mesh.quaternion.set(quat.x, quat.y, quat.z, quat.w);
    } else if (vel && safeDt > 0) {
      // Fallback velocity roll only when a quaternion isn't supplied
      const speedXZ = Math.hypot(vel.x, vel.z);
      if (speedXZ > 0.08) {
        this._rotAxis.set(vel.z, 0, -vel.x).normalize();
        this._deltaQuat.setFromAxisAngle(this._rotAxis, (speedXZ * safeDt) / r);
        this.mesh.quaternion.premultiply(this._deltaQuat);
      }
    }

    // Ground height shadow ring
    this.groundRing.position.set(pos.x, 0.028, pos.z);
    this._groundCore.position.set(pos.x, 0.026, pos.z);
    const height = Math.max(0, pos.y - r);
    const ringScale = Math.max(0.42, 1.0 - height * 0.11);
    this.groundRing.scale.setScalar(ringScale);
    this._groundCore.scale.setScalar(Math.max(0.38, 1.0 - height * 0.13));
    this.groundRing.material.opacity = Math.max(0.1, 0.42 - height * 0.045);
    this._groundCore.material.opacity = Math.max(0.06, 0.28 - height * 0.038);

    // Aura shell in Zone mode or Golden Wave
    if (inZone) {
      this.auraMesh.material.color.setHex(0x22d3ee);
      this.auraMesh.material.opacity = ballTransform.inFlight ? 0.34 : 0.18;
      this.auraMesh.scale.setScalar(ballTransform.inFlight ? 1.12 : 1.0);
    } else if (isGoldenWave) {
      this.auraMesh.material.color.setHex(0xfbbf24);
      this.auraMesh.material.opacity = ballTransform.inFlight ? 0.28 : 0.14;
      this.auraMesh.scale.setScalar(1.04);
    } else {
      this.auraMesh.material.opacity = 0;
    }

    // Extract spin vector for curve styling + Magnus arrow
    const spin = ballTransform.spin ?? ballTransform.angVel ?? ballTransform.omega;
    const spinX = spin?.x ?? 0;
    const spinY = spin?.y ?? ballTransform.curve ?? 0;
    const spinZ = spin?.z ?? 0;
    const isCurved = Math.abs(spinY) > 1.2 || Math.abs(ballTransform.curve ?? 0) > 0.2;

    // Flight trail update / auto-clear on reset to dribble
    const inFlight = Boolean(ballTransform.inFlight);
    if (inFlight) {
      if (!this._wasInFlight) {
        this.clearTrail();
        this._pushTrailPoint(pos.x, pos.y, pos.z);
        this._trailSampleTimer = 0;
      }
      this._trailSampleTimer += safeDt;
      const lastPt = this._getTrailPoint(0);
      const moved = lastPt
        ? Math.hypot(pos.x - lastPt.x, pos.y - lastPt.y, pos.z - lastPt.z)
        : 1;
      if (this._trailSampleTimer >= 0.016 || moved >= 0.42) {
        this._pushTrailPoint(pos.x, pos.y, pos.z);
        this._trailSampleTimer = 0;
      }
      this._updateTrailMeshes(pos, inZone, isGoldenWave, isCurved);
    } else if (this._wasInFlight || this._trailLength > 0) {
      this.clearTrail();
    }
    this._wasInFlight = inFlight;

    // Physics Lab 3D Vector Arrows
    if (this._showVectors && vel) {
      this._tmpVel.set(vel.x, vel.y, vel.z);
      const speed = this._tmpVel.length();
      if (speed > 0.35) {
        this.velArrow.visible = true;
        this.velArrow.position.set(pos.x, pos.y, pos.z);
        this._tmpDir.copy(this._tmpVel).divideScalar(speed);
        this.velArrow.setDirection(this._tmpDir);
        const velLen = THREE.MathUtils.clamp(speed * 0.14, 0.85, 4.2);
        this.velArrow.setLength(velLen, Math.min(0.45, velLen * 0.28), 0.22);
      } else {
        this.velArrow.visible = false;
      }

      if (ballTransform.magnusForce) {
        this._tmpMagnus.set(
          ballTransform.magnusForce.x,
          ballTransform.magnusForce.y,
          ballTransform.magnusForce.z
        );
      } else {
        // Right-hand Magnus direction: omega × vel
        this._tmpSpin.set(spinX, spinY, spinZ);
        this._tmpMagnus.crossVectors(this._tmpSpin, this._tmpVel);
      }
      const magLenRaw = this._tmpMagnus.length();
      if (magLenRaw > 0.6 && speed > 1.2) {
        this.magnusArrow.visible = true;
        this.magnusArrow.position.set(pos.x, pos.y, pos.z);
        this._tmpMagnus.divideScalar(magLenRaw);
        this.magnusArrow.setDirection(this._tmpMagnus);
        const mLen = THREE.MathUtils.clamp(Math.sqrt(magLenRaw) * 0.18, 0.7, 3.0);
        this.magnusArrow.setLength(mLen, Math.min(0.38, mLen * 0.3), 0.2);
      } else {
        this.magnusArrow.visible = false;
      }
    } else {
      this.velArrow.visible = false;
      this.magnusArrow.visible = false;
    }
  }

  _pushTrailPoint(x, y, z) {
    this._trailHead = (this._trailHead + 1) % TRAIL_COUNT;
    this._trailPoints[this._trailHead].set(x, y, z);
    if (this._trailLength < TRAIL_COUNT) {
      this._trailLength++;
    }
  }

  _getTrailPoint(ageIndex) {
    if (ageIndex >= this._trailLength) return null;
    const idx = (this._trailHead - ageIndex + TRAIL_COUNT * 2) % TRAIL_COUNT;
    return this._trailPoints[idx];
  }

  _updateTrailMeshes(currentPos, inZone, isGoldenWave, isCurved) {
    // Palette: Zone plasma (gold -> cyan), Golden (yellow -> amber), Curved (orange -> red), Straight (cyan)
    if (inZone) {
      this._colorA.setHex(0xfde047);
      this._colorB.setHex(0x22d3ee);
    } else if (isGoldenWave) {
      this._colorA.setHex(0xfef08a);
      this._colorB.setHex(0xf59e0b);
    } else if (isCurved) {
      this._colorA.setHex(0xfb923c);
      this._colorB.setHex(0xef4444);
    } else {
      this._colorA.setHex(0x7dd3fc);
      this._colorB.setHex(0x0284c7);
    }

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const seg = this._trailSegments[i];
      const ptStart = i === 0 ? this._tmpA.set(currentPos.x, currentPos.y, currentPos.z) : this._getTrailPoint(i - 1);
      const ptEnd = i === 0 ? this._getTrailPoint(0) : this._getTrailPoint(i);

      if (!ptStart || !ptEnd) {
        seg.visible = false;
        continue;
      }

      this._tmpDir.subVectors(ptStart, ptEnd);
      const len = this._tmpDir.length();
      if (len < 0.04) {
        seg.visible = false;
        continue;
      }

      const t = i / Math.max(1, TRAIL_COUNT - 1);
      const width = this.radius * THREE.MathUtils.lerp(inZone ? 0.78 : 0.62, 0.09, t);

      seg.visible = true;
      this._tmpB.addVectors(ptStart, ptEnd).multiplyScalar(0.5);
      seg.position.copy(this._tmpB);
      this._tmpDir.divideScalar(len);
      seg.quaternion.setFromUnitVectors(this._upAxis, this._tmpDir);
      seg.scale.set(width, len * 1.12, width);

      seg.material.color.copy(this._colorA).lerp(this._colorB, t);
      seg.material.opacity = (1 - t) * (1 - t) * (inZone ? 0.78 : isCurved ? 0.68 : 0.56);
    }
  }

  dispose() {
    this.group.parent?.remove(this.group);
    this.groundRing.parent?.remove(this.groundRing);
    this._groundCore.parent?.remove(this._groundCore);
    this.trailGroup.parent?.remove(this.trailGroup);
    this.velArrow.parent?.remove(this.velArrow);
    this.magnusArrow.parent?.remove(this.magnusArrow);

    if (this.mesh.material.map) this.mesh.material.map.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.auraMesh.geometry.dispose();
    this.auraMesh.material.dispose();
    this.groundRing.geometry.dispose();
    this.groundRing.material.dispose();
    this._groundCore.geometry.dispose();
    this._groundCore.material.dispose();
    this._trailSegGeo.dispose();
    for (const seg of this._trailSegments) {
      seg.material.dispose();
    }
    this.velArrow.line.geometry.dispose();
    this.velArrow.line.material.dispose();
    this.velArrow.cone.geometry.dispose();
    this.velArrow.cone.material.dispose();
    this.magnusArrow.line.geometry.dispose();
    this.magnusArrow.line.material.dispose();
    this.magnusArrow.cone.geometry.dispose();
    this.magnusArrow.cone.material.dispose();
  }
}

function createSoccerBallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Crisp bright match-ball shell
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle geometric panel seam web with vivid cyan accents for readable spin
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(512, 64);
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.moveTo(0, 192);
  ctx.lineTo(512, 192);
  ctx.stroke();

  // Electric cyan motion-read band stripes
  ctx.strokeStyle = '#0ea5e9';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  for (let x = 0; x <= 512; x += 16) {
    ctx.lineTo(x, 128 + Math.sin((x / 512) * Math.PI * 4) * 34);
  }
  ctx.stroke();

  // Bold classic dark pentagons
  ctx.fillStyle = '#0f172a';
  const centers = [
    [64, 52],
    [192, 52],
    [320, 52],
    [448, 52],
    [0, 128],
    [128, 128],
    [256, 128],
    [384, 128],
    [512, 128],
    [64, 204],
    [192, 204],
    [320, 204],
    [448, 204],
  ];
  for (const [cx, cy] of centers) {
    drawPolygon(ctx, cx, cy, 24, 5);
  }

  // Polar caps for complete sphere coverage
  ctx.fillRect(0, 0, 512, 14);
  ctx.fillRect(0, 242, 512, 14);

  return new THREE.CanvasTexture(canvas);
}

function drawPolygon(ctx, cx, cy, r, sides) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
