import * as CANNON from 'cannon-es';

/**
 * Pitch & goal geometry constants (meters, Y-up, striker attacks toward -Z).
 */
export const PITCH = {
  halfWidth: 13,        // X in [-13, +13] (playable dribble X in [-8.5, +8.5])
  startZ: 34,           // Striker spawns at Z = +34m
  goalZ: -34,           // Opponent goal line at Z = -34m
  halfGoalWidth: 3.85,  // Goal width = 7.7m
  goalHeight: 2.95,
  goalDepth: 2.6,
  postRadius: 0.14,
  ballRadius: 0.34,
};

export const FIXED_SHOT_SPEED = 27.5;  // Locked shot speed (m/s)
export const FIXED_SHOT_LOFT = 5.6;    // Locked upward velocity (m/s)
export const BASE_GRAVITY = -12.5;     // Arcade gravity (m/s^2)
export const LAUNCH_OFFSET_RAD = 0.08; // Initial opposite offset for banana kick
export const MAX_AIM_SHIFT_RAD = 0.23; // Max lateral aim shift at |aimOffset| = 1
export const IMPACT_AIM_SHIFT_RAD = 0.27; // Wider aim shift for IMPACT_STRIKE shots
export const MAGNUS_ACCEL = 18.0;      // Lateral acceleration at curve=1, full speed

// Collision bitmasks
export const GROUP_BALL = 1;
export const GROUP_ENV = 2;
export const GROUP_DEFENDER = 4;
export const GROUP_GK = 8;

const FIXED_SUBSTEP = 1 / 120;
const MAX_SUBSTEPS = 4;
const BALL_MASS = 0.45;
const BALL_LINEAR_DAMPING = 0.1;
const BALL_ANGULAR_DAMPING = 0.18;
const POST_EVENT_COOLDOWN_S = 0.15;
const MAX_FLIGHT_TIME_S = 3.2;
const PARK_Y = -20;

const BASE_CONTACTS = {
  turf: { friction: 0.38, restitution: 0.62 },
  post: { friction: 0.1, restitution: 0.85 },
  net: { friction: 0.8, restitution: 0.12 },
  defender: { friction: 0.3, restitution: 0.55 },
  gk: { friction: 0.35, restitution: 0.55 },
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Fixed-substep cannon-es 3D soccer physics world for STRIKER POV.
 * Handles dribble steering, fixed-power curved shots with Magnus force,
 * kinematic defender/goalkeeper sync, and event emission.
 */
export class PhysicsWorld {
  constructor() {
    this.world = new CANNON.World();
    this.world.broadphase = new CANNON.SAPBroadphase(this.world);
    this.world.gravity.set(0, BASE_GRAVITY, 0);
    this.world.allowSleep = false;
    this.world.solver.iterations = 10;

    this.modifiers = {
      gravityScale: 1,
      frictionScale: 1,
      restitutionScale: 1,
      curveScale: 1,
    };

    // Physics materials
    this.materials = {
      ball: new CANNON.Material('ball'),
      turf: new CANNON.Material('turf'),
      post: new CANNON.Material('post'),
      net: new CANNON.Material('net'),
      defender: new CANNON.Material('defender'),
      gk: new CANNON.Material('gk'),
    };

    this.contactMaterials = {
      turf: new CANNON.ContactMaterial(this.materials.ball, this.materials.turf, {
        ...BASE_CONTACTS.turf,
      }),
      post: new CANNON.ContactMaterial(this.materials.ball, this.materials.post, {
        ...BASE_CONTACTS.post,
      }),
      net: new CANNON.ContactMaterial(this.materials.ball, this.materials.net, {
        ...BASE_CONTACTS.net,
      }),
      defender: new CANNON.ContactMaterial(this.materials.ball, this.materials.defender, {
        ...BASE_CONTACTS.defender,
      }),
      gk: new CANNON.ContactMaterial(this.materials.ball, this.materials.gk, {
        ...BASE_CONTACTS.gk,
      }),
    };

    for (const cm of Object.values(this.contactMaterials)) {
      this.world.addContactMaterial(cm);
    }

    this.world.defaultContactMaterial.friction = 0.35;
    this.world.defaultContactMaterial.restitution = 0.5;

    // Flight & event state
    this.inFlight = false;
    this.hitPost = false;
    this.resolved = false;
    this.shotCurve = 0;
    this.shotAimOffset = 0;
    this.shotDistance = 0;
    this.shotContactGrade = null;
    this.shotSpeed = FIXED_SHOT_SPEED;
    this.shotLoft = FIXED_SHOT_LOFT;
    this.shotImpact = null;
    this.feverBoost = false;
    this.flightTime = 0;

    this._simTime = 0;
    this._lastPostTime = -1;
    this._pendingEvents = [];

    this.defenderBodies = new Map();
    this.gkBody = null;
    this._gkDims = { width: 1.35, height: 2.0, depth: 0.95 };

    this._buildEnvironment();
    this._buildBall();
    this._buildGoalkeeper();

    // Apply Magnus force on every internal substep because cannon-es clears forces per substep.
    this._onPreStep = () => this._applyMagnusForce();
    this.world.addEventListener('preStep', this._onPreStep);

    this.resetRun([]);
  }

  _buildEnvironment() {
    // Ground plane (turf)
    const groundBody = new CANNON.Body({
      mass: 0,
      material: this.materials.turf,
      collisionFilterGroup: GROUP_ENV,
      collisionFilterMask: GROUP_BALL,
    });
    groundBody.addShape(new CANNON.Plane());
    groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    groundBody.userData = { role: 'turf' };
    this.world.addBody(groundBody);

    // Goalposts (Y-aligned cylinders in cannon-es 0.20.0)
    const postShape = new CANNON.Cylinder(
      PITCH.postRadius,
      PITCH.postRadius,
      PITCH.goalHeight,
      12
    );

    const addPost = (x, y, z, shape, euler) => {
      const body = new CANNON.Body({
        mass: 0,
        material: this.materials.post,
        collisionFilterGroup: GROUP_ENV,
        collisionFilterMask: GROUP_BALL,
      });
      body.addShape(shape);
      body.position.set(x, y, z);
      if (euler) {
        body.quaternion.setFromEuler(euler[0], euler[1], euler[2]);
      }
      body.userData = { role: 'post' };
      this.world.addBody(body);
      return body;
    };

    // Left and right vertical posts
    addPost(-PITCH.halfGoalWidth, PITCH.goalHeight / 2, PITCH.goalZ, postShape);
    addPost(PITCH.halfGoalWidth, PITCH.goalHeight / 2, PITCH.goalZ, postShape);

    // Horizontal crossbar rotated from Y-axis to X-axis
    const crossbarShape = new CANNON.Cylinder(
      PITCH.postRadius,
      PITCH.postRadius,
      PITCH.halfGoalWidth * 2,
      12
    );
    addPost(0, PITCH.goalHeight, PITCH.goalZ, crossbarShape, [0, 0, Math.PI / 2]);

    // Smooth corner joints at post/crossbar intersections
    const cornerShape = new CANNON.Sphere(PITCH.postRadius);
    addPost(-PITCH.halfGoalWidth, PITCH.goalHeight, PITCH.goalZ, cornerShape);
    addPost(PITCH.halfGoalWidth, PITCH.goalHeight, PITCH.goalZ, cornerShape);

    // Goal net containment walls (inner faces sit at goal width/height/depth)
    const netHalfThick = 0.125;
    const addNetWall = (hx, hy, hz, x, y, z) => {
      const body = new CANNON.Body({
        mass: 0,
        material: this.materials.net,
        collisionFilterGroup: GROUP_ENV,
        collisionFilterMask: GROUP_BALL,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(hx, hy, hz)));
      body.position.set(x, y, z);
      body.userData = { role: 'net' };
      this.world.addBody(body);
    };

    // Back net wall
    addNetWall(
      PITCH.halfGoalWidth + netHalfThick * 2,
      PITCH.goalHeight / 2 + netHalfThick,
      netHalfThick,
      0,
      PITCH.goalHeight / 2,
      PITCH.goalZ - PITCH.goalDepth - netHalfThick
    );
    // Top net wall
    addNetWall(
      PITCH.halfGoalWidth + netHalfThick * 2,
      netHalfThick,
      PITCH.goalDepth / 2 + netHalfThick,
      0,
      PITCH.goalHeight + netHalfThick,
      PITCH.goalZ - PITCH.goalDepth / 2
    );
    // Left and right net side walls
    addNetWall(
      netHalfThick,
      PITCH.goalHeight / 2 + netHalfThick,
      PITCH.goalDepth / 2 + netHalfThick,
      -PITCH.halfGoalWidth - netHalfThick,
      PITCH.goalHeight / 2,
      PITCH.goalZ - PITCH.goalDepth / 2
    );
    addNetWall(
      netHalfThick,
      PITCH.goalHeight / 2 + netHalfThick,
      PITCH.goalDepth / 2 + netHalfThick,
      PITCH.halfGoalWidth + netHalfThick,
      PITCH.goalHeight / 2,
      PITCH.goalZ - PITCH.goalDepth / 2
    );

    // Side & back ad-board rebound walls (back board well behind goalZ - 0.55 wide-shot plane)
    const boardHalfThick = 0.4;
    const addBoard = (hx, hy, hz, x, y, z) => {
      const body = new CANNON.Body({
        mass: 0,
        material: this.materials.turf,
        collisionFilterGroup: GROUP_ENV,
        collisionFilterMask: GROUP_BALL,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(hx, hy, hz)));
      body.position.set(x, y, z);
      body.userData = { role: 'board' };
      this.world.addBody(body);
    };

    const pitchHalfLen = Math.max(Math.abs(PITCH.startZ), Math.abs(PITCH.goalZ)) + 7;
    addBoard(boardHalfThick, 1.5, pitchHalfLen, -PITCH.halfWidth - boardHalfThick, 1.5, 0);
    addBoard(boardHalfThick, 1.5, pitchHalfLen, PITCH.halfWidth + boardHalfThick, 1.5, 0);
    addBoard(PITCH.halfWidth + boardHalfThick * 2, 4.0, boardHalfThick, 0, 4.0, PITCH.goalZ - 6 - boardHalfThick);
    addBoard(PITCH.halfWidth + boardHalfThick * 2, 2.0, boardHalfThick, 0, 2.0, PITCH.startZ + 6 + boardHalfThick);
  }

  _buildBall() {
    this.ballBody = new CANNON.Body({
      mass: BALL_MASS,
      material: this.materials.ball,
      linearDamping: BALL_LINEAR_DAMPING,
      angularDamping: BALL_ANGULAR_DAMPING,
      collisionFilterGroup: GROUP_BALL,
      collisionFilterMask: GROUP_ENV,
    });
    this.ballBody.addShape(new CANNON.Sphere(PITCH.ballRadius));
    this.ballBody.userData = { role: 'ball' };
    this.world.addBody(this.ballBody);

    this.ballBody.addEventListener('collide', (event) => this._handleBallCollide(event));
  }

  _buildGoalkeeper() {
    const { width, height, depth } = this._gkDims;
    this.gkBody = new CANNON.Body({
      mass: 0,
      type: CANNON.Body.KINEMATIC,
      material: this.materials.gk,
      collisionFilterGroup: 0,
      collisionFilterMask: 0,
    });
    this.gkBody.addShape(new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, depth / 2)));
    this.gkBody.position.set(0, PARK_Y, 0);
    this.gkBody.userData = { role: 'gk' };
    this.world.addBody(this.gkBody);
  }

  _replaceBoxShape(body, width, height, depth) {
    while (body.shapes.length > 0) {
      body.removeShape(body.shapes[0]);
    }
    body.addShape(new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, depth / 2)));
    body.updateBoundingRadius();
  }

  _handleBallCollide(event) {
    const other = event.body;
    const role = other?.userData?.role;
    if (!role) return;

    if (role === 'post') {
      if (this._simTime - this._lastPostTime >= POST_EVENT_COOLDOWN_S) {
        this._lastPostTime = this._simTime;
        this.hitPost = true;
        const normalSpeed = event.contact
          ? Math.abs(event.contact.getImpactVelocityAlongNormal())
          : 0;
        const speed = Math.max(normalSpeed, this.ballBody.velocity.length());
        this._pendingEvents.push({ type: 'post', speed });
      }
      return;
    }

    if (!this.inFlight || this.resolved) return;

    if (role === 'defender') {
      this.resolved = true;
      this._pendingEvents.push({
        type: 'blocked',
        defenderId: other.userData.defenderId,
      });
    } else if (role === 'gk') {
      this.resolved = true;
      this._pendingEvents.push({ type: 'saved' });
    }
  }

  _applyMagnusForce() {
    if (!this.inFlight || this.resolved) return;
    if (this.ballBody.position.y <= PITCH.ballRadius + 0.05) return;
    if (Math.abs(this.shotCurve) <= 0.01) return;

    const vx = this.ballBody.velocity.x;
    const vz = this.ballBody.velocity.z;
    const speedXZ = Math.hypot(vx, vz);
    if (speedXZ < 0.5) return;

    // Right-hand perpendicular to horizontal flight velocity (Y-up: vel x up = (-vz, 0, vx))
    const perpRightX = -vz / speedXZ;
    const perpRightZ = vx / speedXZ;

    const mag =
      this.shotCurve *
      MAGNUS_ACCEL *
      (this.feverBoost ? 1.35 : 1.0) *
      Math.min(1.3, speedXZ / FIXED_SHOT_SPEED) *
      BALL_MASS *
      this.modifiers.curveScale;

    this.ballBody.force.x += perpRightX * mag;
    this.ballBody.force.z += perpRightZ * mag;
  }

  _computeMissCm(x, y) {
    const overX = Math.max(0, Math.abs(x) - PITCH.halfGoalWidth);
    const overY = Math.max(0, y - PITCH.goalHeight);
    return Math.max(1, Math.round(Math.hypot(overX, overY) * 100));
  }

  /**
   * Scales arcade gravity, surface friction, restitution, and Magnus curve strength.
   */
  setModifiers({
    gravityScale = 1,
    frictionScale = 1,
    restitutionScale = 1,
    curveScale = 1,
  } = {}) {
    this.modifiers = {
      gravityScale,
      frictionScale,
      restitutionScale,
      curveScale,
    };

    this.world.gravity.set(0, BASE_GRAVITY * gravityScale, 0);

    for (const [key, cm] of Object.entries(this.contactMaterials)) {
      const base = BASE_CONTACTS[key];
      cm.friction = Math.max(0, base.friction * frictionScale);
      cm.restitution = clamp(base.restitution * restitutionScale, 0, 0.98);
    }
  }

  /**
   * Rebuilds defender colliders, parks goalkeeper until synced, and resets ball to dribble spawn.
   */
  resetRun(defenderDefs = []) {
    // Clear existing defender bodies
    for (const entry of this.defenderBodies.values()) {
      this.world.removeBody(entry.body);
    }
    this.defenderBodies.clear();

    // Create requested defenders
    for (const def of defenderDefs) {
      this.syncDefenderBody(
        def.id,
        def.x ?? 0,
        def.z ?? 0,
        def.radius ?? 0.62,
        def.height ?? 1.85,
        def.active !== false,
        def.baseY ?? 0
      );
    }

    // Park GK until actively synced by gameplay
    this.gkBody.position.set(0, PARK_Y, 0);
    this.gkBody.velocity.set(0, 0, 0);
    this.gkBody.collisionFilterGroup = 0;
    this.gkBody.collisionFilterMask = 0;
    this.gkBody.updateAABB();

    // Reset ball to dribble start
    this.ballBody.position.set(0, PITCH.ballRadius, PITCH.startZ - 1.2);
    this.ballBody.velocity.set(0, 0, 0);
    this.ballBody.angularVelocity.set(0, 0, 0);
    this.ballBody.force.set(0, 0, 0);
    this.ballBody.torque.set(0, 0, 0);
    this.ballBody.quaternion.set(0, 0, 0, 1);
    this.ballBody.collisionFilterMask = GROUP_ENV;
    this.ballBody.updateAABB();
    this.ballBody.wakeUp();

    // Clear flight state
    this.inFlight = false;
    this.hitPost = false;
    this.resolved = false;
    this.shotCurve = 0;
    this.shotAimOffset = 0;
    this.shotDistance = 0;
    this.shotContactGrade = null;
    this.shotSpeed = FIXED_SHOT_SPEED;
    this.shotLoft = FIXED_SHOT_LOFT;
    this.shotImpact = null;
    this.feverBoost = false;
    this.flightTime = 0;
    this._lastPostTime = -1;
    this._pendingEvents = [];
  }

  /**
   * Smoothly guides the ball toward the striker's dribble target with forward roll.
   */
  setBallDribbleTarget(x, z, dt = 1 / 60) {
    if (this.inFlight) return;

    const safeDt = Math.max(dt, FIXED_SUBSTEP);
    const dx = x - this.ballBody.position.x;
    const dz = z - this.ballBody.position.z;

    // Critically damped pursuit without overshoot across variable dt
    const responseTime = Math.max(safeDt, 0.065);
    let vx = dx / responseTime;
    let vz = dz / responseTime;

    const maxSpeed = 24;
    const speedXZ = Math.hypot(vx, vz);
    if (speedXZ > maxSpeed) {
      const s = maxSpeed / speedXZ;
      vx *= s;
      vz *= s;
    }

    this.ballBody.velocity.x = vx;
    this.ballBody.velocity.z = vz;
    if (this.ballBody.position.y < PITCH.ballRadius) {
      this.ballBody.position.y = PITCH.ballRadius;
      this.ballBody.velocity.y = Math.max(0, this.ballBody.velocity.y);
    }

    // Forward (-Z) motion rolls top toward -Z -> negative angular velocity around X
    this.ballBody.angularVelocity.set(
      vz / PITCH.ballRadius,
      0,
      -vx / PITCH.ballRadius
    );
    this.ballBody.wakeUp();
  }

  /**
   * Launches a locked-speed shot along aimYaw shifted by aimOffset, with opposite initial offset and Magnus curl spin.
   */
  shootFixedPower(originPos, curve = 0, feverBoost = false, aimYaw = 0, aimOffset = 0) {
    const safeYaw = Number.isFinite(aimYaw) ? aimYaw : 0;
    const safeCurve = clamp(Number.isFinite(curve) ? curve : 0, -1, 1);
    const safeAimOffset = clamp(Number.isFinite(aimOffset) ? aimOffset : 0, -1, 1);
    // Positive aimOffset = screen-right = negative yaw in Three.js Y-up
    const aimedYaw = safeYaw - safeAimOffset * MAX_AIM_SHIFT_RAD;
    const fwdX = -Math.sin(aimedYaw);
    const fwdZ = -Math.cos(aimedYaw);

    this.inFlight = true;
    this.resolved = false;
    this.hitPost = false;
    this.shotCurve = safeCurve;
    this.shotAimOffset = safeAimOffset;
    this.shotContactGrade = null;
    this.shotSpeed = FIXED_SHOT_SPEED;
    this.shotLoft = FIXED_SHOT_LOFT;
    this.shotImpact = null;
    this.feverBoost = Boolean(feverBoost);
    this.shotDistance = Math.hypot(originPos.x, Math.max(0, originPos.z - PITCH.goalZ));
    this.flightTime = 0;
    this._lastPostTime = -1;
    this._pendingEvents = [];

    this.ballBody.collisionFilterMask = GROUP_ENV | GROUP_DEFENDER | GROUP_GK;
    this.ballBody.position.set(
      originPos.x + fwdX * 0.9,
      PITCH.ballRadius + 0.06,
      originPos.z + fwdZ * 0.9
    );
    this.ballBody.force.set(0, 0, 0);
    this.ballBody.torque.set(0, 0, 0);

    // Opposite launch offset so right curl (curve > 0) launches slightly screen-left and bends hard screen-right
    const launchYaw = aimedYaw + safeCurve * LAUNCH_OFFSET_RAD;
    const vx = -Math.sin(launchYaw) * FIXED_SHOT_SPEED;
    const vy = FIXED_SHOT_LOFT;
    const vz = -Math.cos(launchYaw) * FIXED_SHOT_SPEED;

    this.ballBody.velocity.set(vx, vy, vz);
    this.ballBody.angularVelocity.set(0, -safeCurve * 18, 0);
    this.ballBody.updateAABB();
    this.ballBody.wakeUp();
  }

  /**
   * Launches a variable-speed/loft/spin impact strike produced by IMPACT_STRIKE analysis.
   */
  shootWithImpact(originPos, params = {}) {
    const {
      speed = FIXED_SHOT_SPEED,
      loft = FIXED_SHOT_LOFT,
      curve = 0,
      aimYaw = 0,
      aimOffset = 0,
      contactGrade = 'CLEAN',
      feverBoost = false,
      impact = null,
    } = params;

    const safeYaw = Number.isFinite(aimYaw) ? aimYaw : 0;
    const safeSpeed = clamp(Number.isFinite(speed) ? speed : FIXED_SHOT_SPEED, 5.0, 36.0);
    const safeLoft = clamp(Number.isFinite(loft) ? loft : FIXED_SHOT_LOFT, 1.0, 11.5);
    const safeCurve = clamp(Number.isFinite(curve) ? curve : 0, -1.25, 1.25);
    const safeAimOffset = clamp(Number.isFinite(aimOffset) ? aimOffset : 0, -1.15, 1.15);

    // Positive aimOffset = screen-right = negative yaw in Three.js Y-up
    const aimedYaw = safeYaw - safeAimOffset * IMPACT_AIM_SHIFT_RAD;
    const fwdX = -Math.sin(aimedYaw);
    const fwdZ = -Math.cos(aimedYaw);

    this.inFlight = true;
    this.resolved = false;
    this.hitPost = false;
    this.shotCurve = safeCurve;
    this.shotAimOffset = safeAimOffset;
    this.shotContactGrade = contactGrade;
    this.shotSpeed = safeSpeed;
    this.shotLoft = safeLoft;
    this.shotImpact = impact;
    this.feverBoost = Boolean(feverBoost);
    this.shotDistance = Math.hypot(originPos.x, Math.max(0, originPos.z - PITCH.goalZ));
    this.flightTime = 0;
    this._lastPostTime = -1;
    this._pendingEvents = [];

    this.ballBody.collisionFilterMask = GROUP_ENV | GROUP_DEFENDER | GROUP_GK;
    this.ballBody.position.set(
      originPos.x + fwdX * 0.9,
      PITCH.ballRadius + 0.06,
      originPos.z + fwdZ * 0.9
    );
    this.ballBody.force.set(0, 0, 0);
    this.ballBody.torque.set(0, 0, 0);

    const launchYaw = aimedYaw + safeCurve * 0.068;
    const vx = -Math.sin(launchYaw) * safeSpeed;
    const vy = safeLoft;
    const vz = -Math.cos(launchYaw) * safeSpeed;

    this.ballBody.velocity.set(vx, vy, vz);
    this.ballBody.angularVelocity.set((safeLoft - 5.2) * 2.4, -safeCurve * 18, 0);
    this.ballBody.updateAABB();
    this.ballBody.wakeUp();
  }

  /**
   * Creates or updates a kinematic defender collider. Uses >=0.90m Z depth to prevent tunneling.
   */
  syncDefenderBody(id, x, z, radius = 0.62, height = 1.85, active = true, baseY = 0) {
    const safeBaseY = Number.isFinite(baseY) ? baseY : 0;
    const width = radius * 2.05;
    const depth = 0.9;

    let entry = this.defenderBodies.get(id);
    if (!entry) {
      const body = new CANNON.Body({
        mass: 0,
        type: CANNON.Body.KINEMATIC,
        material: this.materials.defender,
        collisionFilterGroup: active ? GROUP_DEFENDER : 0,
        collisionFilterMask: active ? GROUP_BALL : 0,
      });
      body.addShape(new CANNON.Box(new CANNON.Vec3(width / 2, height / 2, depth / 2)));
      body.userData = { role: 'defender', defenderId: id };
      this.world.addBody(body);
      entry = { body, width, height, depth };
      this.defenderBodies.set(id, entry);
    } else if (
      Math.abs(entry.width - width) > 0.01 ||
      Math.abs(entry.height - height) > 0.01
    ) {
      this._replaceBoxShape(entry.body, width, height, depth);
      entry.width = width;
      entry.height = height;
      entry.depth = depth;
    }

    if (!active) {
      entry.body.position.set(x, PARK_Y, z);
      entry.body.collisionFilterGroup = 0;
      entry.body.collisionFilterMask = 0;
    } else {
      entry.body.position.set(x, safeBaseY + height / 2, z);
      entry.body.collisionFilterGroup = GROUP_DEFENDER;
      entry.body.collisionFilterMask = GROUP_BALL;
    }
    entry.body.velocity.set(0, 0, 0);
    entry.body.updateAABB();
  }

  /**
   * Updates the kinematic goalkeeper collider with anti-tunnel depth (0.95m).
   */
  syncGoalkeeperBody(x, y, z, width = 1.35, height = 2.0) {
    const depth = 0.95;
    if (
      Math.abs(this._gkDims.width - width) > 0.01 ||
      Math.abs(this._gkDims.height - height) > 0.01
    ) {
      this._replaceBoxShape(this.gkBody, width, height, depth);
      this._gkDims = { width, height, depth };
    }

    this.gkBody.position.set(x, y, z);
    this.gkBody.velocity.set(0, 0, 0);
    this.gkBody.collisionFilterGroup = GROUP_GK;
    this.gkBody.collisionFilterMask = GROUP_BALL;
    this.gkBody.updateAABB();
  }

  /**
   * Steps physics at 1/120s fixed substeps and returns gameplay events emitted this tick.
   */
  step(dt) {
    const clampedDt = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.1);
    this._pendingEvents = [];

    if (clampedDt > 0) {
      this.world.step(FIXED_SUBSTEP, clampedDt, MAX_SUBSTEPS);
      this._simTime += clampedDt;
      if (this.inFlight && !this.resolved) {
        this.flightTime += clampedDt;
      }
    }

    const events = this._pendingEvents;
    this._pendingEvents = [];

    if (this.inFlight && !this.resolved) {
      const p = this.ballBody.position;
      const v = this.ballBody.velocity;

      // Goal check runs before wide check so balls cleanly inside the mouth always score
      const crossedGoalPlane = p.z < PITCH.goalZ - PITCH.ballRadius * 0.4;
      const insideWidth = Math.abs(p.x) < PITCH.halfGoalWidth - PITCH.ballRadius * 0.1;
      const insideHeight = p.y < PITCH.goalHeight - PITCH.ballRadius * 0.1;

      if (crossedGoalPlane && insideWidth && insideHeight) {
        this.resolved = true;
        const impactX = p.x;
        const impactY = p.y;
        const topCorner =
          Math.abs(impactX) > PITCH.halfGoalWidth - 1.35 &&
          impactY > PITCH.goalHeight - 1.15;

        events.push({
          type: 'goal',
          meta: {
            distance: this.shotDistance,
            curve: this.shotCurve,
            aimOffset: this.shotAimOffset,
            contactGrade: this.shotContactGrade,
            speed: this.shotSpeed,
            loft: this.shotLoft,
            topCorner,
            postAndIn: this.hitPost,
            impactX,
            impactY,
          },
        });
      } else if (p.z < PITCH.goalZ - 0.55) {
        this.resolved = true;
        events.push({
          type: this.hitPost ? 'post_miss' : 'wide',
          missCm: this._computeMissCm(p.x, p.y),
        });
      } else if (this.hitPost && v.z > 0.5 && p.z > PITCH.goalZ + 0.2) {
        this.resolved = true;
        events.push({
          type: 'post_miss',
          missCm: this._computeMissCm(p.x, p.y),
        });
      } else if (this.shotContactGrade === 'WHIFF' && this.flightTime > 1.05) {
        this.resolved = true;
        events.push({ type: 'whiff' });
      } else if (this.flightTime > MAX_FLIGHT_TIME_S) {
        this.resolved = true;
        events.push({
          type: 'wide',
          missCm: 100,
        });
      }
    }

    return events;
  }

  /**
   * Returns a plain snapshot of ball transform, velocity, curve spin, and flight state.
   */
  getBallTransform() {
    const p = this.ballBody.position;
    const q = this.ballBody.quaternion;
    const v = this.ballBody.velocity;
    return {
      pos: { x: p.x, y: p.y, z: p.z },
      quat: { x: q.x, y: q.y, z: q.z, w: q.w },
      vel: { x: v.x, y: v.y, z: v.z },
      spinY: this.shotCurve,
      inFlight: this.inFlight,
    };
  }
}
