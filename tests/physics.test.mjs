import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PITCH,
  FIXED_SHOT_SPEED,
  MAX_AIM_SHIFT_RAD,
  GROUP_DEFENDER,
  GROUP_GK,
  PhysicsWorld,
} from '../src/physics/PhysicsWorld.js';
import { DefenderLineAI } from '../src/gameplay/DefenderLineAI.js';

function stepUntil(pw, maxSteps, dt, predicate) {
  const allEvents = [];
  for (let i = 0; i < maxSteps; i++) {
    const events = pw.step(dt);
    allEvents.push(...events);
    if (predicate(events, allEvents, i)) {
      return allEvents;
    }
  }
  return allEvents;
}

test('shootFixedPower launches at ~27.5 m/s regardless of curve', () => {
  const pw = new PhysicsWorld();

  for (const curve of [0, -0.78, 0.85]) {
    pw.resetRun([]);
    pw.shootFixedPower({ x: 0, y: 0, z: -12 }, curve, false);
    const { vel, inFlight } = pw.getBallTransform();
    assert.equal(inFlight, true);
    const speedXZ = Math.hypot(vel.x, vel.z);
    assert.ok(
      Math.abs(speedXZ - FIXED_SHOT_SPEED) < 0.05,
      `expected horizontal speed ~${FIXED_SHOT_SPEED}, got ${speedXZ}`
    );
    assert.ok(vel.z < 0, 'shot must travel toward opponent goal (-Z)');
  }
});

test('straight shot stays near launch X lane', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  pw.shootFixedPower({ x: 1.1, y: 0, z: -14 }, 0, false);

  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal'));
  const goal = events.find((e) => e.type === 'goal');
  assert.ok(goal, 'straight shot from x=1.1 should score');
  assert.ok(
    Math.abs(goal.meta.impactX - 1.1) < 0.15,
    `straight shot drifted unexpectedly: impactX=${goal.meta.impactX}`
  );
});

test('right and left curve shots bend noticeably along X via Magnus force', () => {
  const pw = new PhysicsWorld();

  pw.resetRun([]);
  pw.shootFixedPower({ x: 0, y: 0, z: -14 }, 0, false);
  for (let i = 0; i < 40; i++) pw.step(1 / 60);
  const straightX = pw.getBallTransform().pos.x;

  pw.resetRun([]);
  pw.shootFixedPower({ x: 0, y: 0, z: -14 }, 0.9, false);
  for (let i = 0; i < 40; i++) pw.step(1 / 60);
  const rightCurveX = pw.getBallTransform().pos.x;

  pw.resetRun([]);
  pw.shootFixedPower({ x: 0, y: 0, z: -14 }, -0.9, false);
  for (let i = 0; i < 40; i++) pw.step(1 / 60);
  const leftCurveX = pw.getBallTransform().pos.x;

  assert.ok(rightCurveX - straightX > 1.0, `right curl should bend right significantly: ${rightCurveX}`);
  assert.ok(straightX - leftCurveX > 1.0, `left curl should bend left significantly: ${leftCurveX}`);
});

test('active defender blocks shot and emits blocked event with defenderId', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([{ id: 'def-7', x: 0, z: -22, radius: 0.62, height: 1.85, active: true }]);
  assert.equal(pw.defenderBodies.get('def-7').body.collisionFilterGroup, GROUP_DEFENDER);

  pw.shootFixedPower({ x: 0, y: 0, z: -14 }, 0, false);
  const events = stepUntil(pw, 90, 1 / 60, (ev) => ev.some((e) => e.type === 'blocked'));
  const blocked = events.find((e) => e.type === 'blocked');

  assert.ok(blocked, 'active defender should block ball');
  assert.equal(blocked.defenderId, 'def-7');
  assert.equal(events.some((e) => e.type === 'goal'), false, 'blocked shot must not score');
});

test('inactive/stunned defender does NOT block shot', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([{ id: 'def-7', x: 0, z: -22, radius: 0.62, height: 1.85, active: true }]);
  pw.syncDefenderBody('def-7', 0, -22, 0.62, 1.85, false);
  assert.equal(pw.defenderBodies.get('def-7').body.collisionFilterGroup, 0);

  pw.shootFixedPower({ x: 0, y: 0, z: -14 }, 0, false);
  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal'));
  assert.equal(events.some((e) => e.type === 'blocked'), false, 'stunned defender must not block');
  assert.equal(events.some((e) => e.type === 'goal'), true, 'ball should pass through stunned defender and score');
});

test('goalkeeper blocks shot and emits saved event', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  pw.syncGoalkeeperBody(0, 1.0, PITCH.goalZ + 1.0, 1.35, 2.0);
  assert.equal(pw.gkBody.collisionFilterGroup, GROUP_GK);

  pw.shootFixedPower({ x: 0, y: 0, z: -18 }, 0, false);
  const events = stepUntil(pw, 90, 1 / 60, (ev) => ev.some((e) => e.type === 'saved'));
  assert.equal(events.some((e) => e.type === 'saved'), true, 'GK should emit saved event');
  assert.equal(events.some((e) => e.type === 'goal'), false, 'saved shot must not score');
});

test('goal detection reports distance and topCorner metadata', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  // Launch from ~12m out into upper-right corner (crosses goal line near apex y~1.8-2.0? adjust height via ball setup)
  pw.shootFixedPower({ x: 3.1, y: 0, z: -22 }, 0, false);
  // Nudge vertical velocity slightly upward in test to cleanly hit top corner window
  pw.ballBody.velocity.y = 7.4;

  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal'));
  const goal = events.find((e) => e.type === 'goal');
  assert.ok(goal, 'shot should score in upper-right corner');
  assert.ok(Math.abs(goal.meta.distance - Math.hypot(3.1, 12)) < 1e-6, `expected Euclidean distance ~${Math.hypot(3.1, 12)}, got ${goal.meta.distance}`);
  assert.equal(goal.meta.postAndIn, false);
  assert.equal(goal.meta.topCorner, true, `expected topCorner=true for impact (${goal.meta.impactX}, ${goal.meta.impactY})`);
});

test('goalpost bounce emits post event and sets postAndIn when deflecting in', () => {
  // Case 1: Graze inside flank of right post (combined radius = 0.48m) -> post event + goal with postAndIn=true
  const pwIn = new PhysicsWorld();
  pwIn.resetRun([]);
  const innerPostX = PITCH.halfGoalWidth - 0.4;
  pwIn.shootFixedPower({ x: innerPostX, y: 0, z: -28 }, 0, false);
  const eventsIn = stepUntil(pwIn, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal' || e.type === 'post_miss'));
  const postEventIn = eventsIn.find((e) => e.type === 'post');
  const goalIn = eventsIn.find((e) => e.type === 'goal');
  assert.ok(postEventIn, 'grazing inside post should emit post event');
  assert.ok(postEventIn.speed > 0, 'post event should report positive impact speed');
  assert.ok(goalIn, `post-and-in shot should score (events: ${JSON.stringify(eventsIn)})`);
  assert.equal(goalIn.meta.postAndIn, true, 'goal after hitting post should mark postAndIn=true');

  // Case 2: Square hit on front face of left post -> post event + post_miss
  const pwOut = new PhysicsWorld();
  pwOut.resetRun([]);
  pwOut.shootFixedPower({ x: -PITCH.halfGoalWidth, y: 0, z: -28 }, 0, false);
  const eventsOut = stepUntil(pwOut, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'post_miss' || e.type === 'goal'));
  assert.equal(eventsOut.some((e) => e.type === 'post'), true, 'direct post hit should emit post event');
  assert.equal(eventsOut.some((e) => e.type === 'post_miss'), true, 'rebound off front of post should emit post_miss');
});

test('feverBoost amplifies Magnus curve and over-crossbar shot emits wide', () => {
  const normal = new PhysicsWorld();
  normal.resetRun([]);
  normal.shootFixedPower({ x: 0, y: 0, z: -14 }, 0.85, false);

  const fever = new PhysicsWorld();
  fever.resetRun([]);
  fever.shootFixedPower({ x: 0, y: 0, z: -14 }, 0.85, true);

  for (let i = 0; i < 35; i++) {
    normal.step(1 / 60);
    fever.step(1 / 60);
  }
  assert.ok(
    fever.getBallTransform().pos.x > normal.getBallTransform().pos.x + 0.3,
    'feverBoost should noticeably increase lateral Magnus curve'
  );

  // High shot sailing over crossbar emits wide with missCm > 0
  const high = new PhysicsWorld();
  high.resetRun([]);
  high.shootFixedPower({ x: 0, y: 0, z: -24 }, 0, false);
  high.ballBody.velocity.y = 16;
  const highEvents = stepUntil(high, 90, 1 / 60, (ev) => ev.some((e) => e.type === 'wide' || e.type === 'goal'));
  const wide = highEvents.find((e) => e.type === 'wide');
  assert.ok(wide, 'shot over crossbar should emit wide event');
  assert.ok(wide.missCm > 0, `expected positive missCm, got ${wide.missCm}`);
});

test('wide shot outside goal mouth emits wide with missCm', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  pw.shootFixedPower({ x: PITCH.halfGoalWidth + 1.4, y: 0, z: -22 }, 0, false);

  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'wide' || e.type === 'goal'));
  const wide = events.find((e) => e.type === 'wide');
  assert.ok(wide, 'shot wide of right post should emit wide event');
  assert.equal(events.some((e) => e.type === 'goal'), false);
  assert.ok(wide.missCm > 80 && wide.missCm < 200, `expected missCm around ~140cm, got ${wide.missCm}`);
});

test('setBallDribbleTarget steers ball smoothly and applies forward rolling spin', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  const startZ = pw.getBallTransform().pos.z;

  for (let i = 0; i < 30; i++) {
    pw.setBallDribbleTarget(2.0, startZ - 5.0, 1 / 60);
    pw.step(1 / 60);
  }

  const tf = pw.getBallTransform();
  assert.ok(tf.pos.x > 1.5, `ball should steer toward target x=2.0, got ${tf.pos.x}`);
  assert.ok(tf.pos.z < startZ - 4.0, `ball should advance forward toward -Z, got ${tf.pos.z}`);
  assert.ok(pw.ballBody.angularVelocity.x < 0, 'forward (-Z) dribble should roll with negative angularVelocity.x');
});

test('setModifiers scales gravity and Magnus curve force', () => {
  const pwLow = new PhysicsWorld();
  pwLow.setModifiers({ gravityScale: 0.5, curveScale: 1.5 });
  pwLow.resetRun([]);
  pwLow.shootFixedPower({ x: 0, y: 0, z: -14 }, 0.8, false);

  const pwBase = new PhysicsWorld();
  pwBase.resetRun([]);
  pwBase.shootFixedPower({ x: 0, y: 0, z: -14 }, 0.8, false);

  for (let i = 0; i < 35; i++) {
    pwLow.step(1 / 60);
    pwBase.step(1 / 60);
  }

  assert.ok(pwLow.getBallTransform().pos.y > pwBase.getBallTransform().pos.y, 'lower gravity keeps ball higher');
  assert.ok(pwLow.getBallTransform().pos.x > pwBase.getBallTransform().pos.x, 'higher curveScale bends ball farther');
});

test('angled straight shot from left wing follows aimYaw and scores near center', () => {
  const pw = new PhysicsWorld();
  const origin = { x: -6.5, y: 0, z: -14 };
  const aimYaw = Math.atan2(origin.x, origin.z - PITCH.goalZ); // Math.atan2(-6.5, 20)

  pw.resetRun([]);
  pw.shootFixedPower(origin, 0, false, aimYaw);

  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal' || e.type === 'wide'));
  const goal = events.find((e) => e.type === 'goal');
  assert.ok(goal, `angled straight shot from left wing should score (events: ${JSON.stringify(events)})`);
  assert.ok(
    Math.abs(goal.meta.impactX) < 1.0,
    `expected impactX near goal center (|x| < 1.0), got ${goal.meta.impactX}`
  );
  assert.ok(
    Math.abs(goal.meta.distance - Math.hypot(-6.5, 20)) < 1e-6,
    `expected Euclidean shotDistance ~${Math.hypot(-6.5, 20)}, got ${goal.meta.distance}`
  );
});

test('angled curved shots from left wing bend right vs left perpendicular to flight velocity', () => {
  const origin = { x: -6.5, y: 0, z: -14 };
  const aimYaw = Math.atan2(origin.x, origin.z - PITCH.goalZ); // Math.atan2(-6.5, 20)
  const rightX = Math.cos(aimYaw);
  const rightZ = -Math.sin(aimYaw);

  const shootAndSample = (curve) => {
    const pw = new PhysicsWorld();
    pw.resetRun([]);
    pw.shootFixedPower(origin, curve, false, aimYaw);
    for (let i = 0; i < 40; i++) pw.step(1 / 60);
    return pw.getBallTransform().pos;
  };

  const straightPos = shootAndSample(0);
  const rightCurvePos = shootAndSample(0.75);
  const leftCurvePos = shootAndSample(-0.75);

  const rightLatOffset =
    (rightCurvePos.x - straightPos.x) * rightX +
    (rightCurvePos.z - straightPos.z) * rightZ;
  const leftLatOffset =
    (leftCurvePos.x - straightPos.x) * rightX +
    (leftCurvePos.z - straightPos.z) * rightZ;

  assert.ok(
    rightLatOffset > 0.8,
    `right curl from left wing should bend screen-right relative to aimYaw line: offset=${rightLatOffset}`
  );
  assert.ok(
    leftLatOffset < -0.8,
    `left curl from left wing should bend screen-left relative to aimYaw line: offset=${leftLatOffset}`
  );
  assert.ok(
    rightCurvePos.x > straightPos.x + 0.8,
    `right curl final X (${rightCurvePos.x}) should exceed straight X (${straightPos.x})`
  );
  assert.ok(
    leftCurvePos.x < straightPos.x - 0.8,
    `left curl final X (${leftCurvePos.x}) should be left of straight X (${straightPos.x})`
  );
});

test('aimOffset shifts straight shot laterally and is reported in goal meta', () => {
  assert.equal(MAX_AIM_SHIFT_RAD, 0.23);

  const pwRight = new PhysicsWorld();
  pwRight.resetRun([]);
  pwRight.shootFixedPower({ x: 0, y: 0, z: -18 }, 0, false, 0, 0.8);
  const rightEvents = stepUntil(pwRight, 120, 1 / 60, (ev) =>
    ev.some((e) => e.type === 'goal' || e.type === 'wide')
  );
  const rightGoal = rightEvents.find((e) => e.type === 'goal');
  assert.ok(rightGoal, `right-aimed shot should score (events: ${JSON.stringify(rightEvents)})`);
  assert.ok(
    rightGoal.meta.impactX > 2.0,
    `expected right-aimed shot impactX > 2.0, got ${rightGoal.meta.impactX}`
  );
  assert.equal(rightGoal.meta.aimOffset, 0.8);
  assert.equal(rightGoal.meta.curve, 0);

  const pwLeft = new PhysicsWorld();
  pwLeft.resetRun([]);
  pwLeft.shootFixedPower({ x: 0, y: 0, z: -18 }, 0, false, 0, -0.8);
  const leftEvents = stepUntil(pwLeft, 120, 1 / 60, (ev) =>
    ev.some((e) => e.type === 'goal' || e.type === 'wide')
  );
  const leftGoal = leftEvents.find((e) => e.type === 'goal');
  assert.ok(leftGoal, `left-aimed shot should score (events: ${JSON.stringify(leftEvents)})`);
  assert.ok(
    leftGoal.meta.impactX < -2.0,
    `expected left-aimed shot impactX < -2.0, got ${leftGoal.meta.impactX}`
  );
  assert.equal(leftGoal.meta.aimOffset, -0.8);
  assert.equal(leftGoal.meta.curve, 0);

  // resetRun clears shotAimOffset
  pwLeft.resetRun([]);
  assert.equal(pwLeft.shotAimOffset, 0);
});

test('shootWithImpact launches at custom speed/loft and bends left/right on curve', () => {
  const pwLow = new PhysicsWorld();
  pwLow.resetRun([]);
  pwLow.shootWithImpact(
    { x: 0, y: 0, z: -14 },
    { speed: 33.5, loft: 2.2, curve: 0, contactGrade: 'PURE' }
  );
  const lowTf = pwLow.getBallTransform();
  assert.equal(lowTf.inFlight, true);
  assert.ok(
    Math.abs(Math.hypot(lowTf.vel.x, lowTf.vel.z) - 33.5) < 0.05,
    `expected horizontal speed ~33.5, got ${Math.hypot(lowTf.vel.x, lowTf.vel.z)}`
  );
  assert.ok(Math.abs(lowTf.vel.y - 2.2) < 1e-6, `expected loft 2.2, got ${lowTf.vel.y}`);
  assert.ok(pwLow.ballBody.angularVelocity.x < 0, 'driven shot should spin forward (topspin)');

  const pwHigh = new PhysicsWorld();
  pwHigh.resetRun([]);
  pwHigh.shootWithImpact(
    { x: 0, y: 0, z: -14 },
    { speed: 18.0, loft: 9.2, curve: 0, contactGrade: 'CLEAN' }
  );
  const highTf = pwHigh.getBallTransform();
  assert.ok(Math.abs(Math.hypot(highTf.vel.x, highTf.vel.z) - 18.0) < 0.05);
  assert.ok(Math.abs(highTf.vel.y - 9.2) < 1e-6);
  assert.ok(pwHigh.ballBody.angularVelocity.x > 0, 'chip shot should carry backspin');

  // Step both and verify chip climbs higher than low driven shot
  for (let i = 0; i < 20; i++) {
    pwLow.step(1 / 60);
    pwHigh.step(1 / 60);
  }
  assert.ok(
    pwHigh.getBallTransform().pos.y > pwLow.getBallTransform().pos.y + 1.5,
    'high chip should climb well above low driven strike'
  );

  // Curve bends left (negative) vs right (positive)
  const shootCurve = (curve) => {
    const pw = new PhysicsWorld();
    pw.resetRun([]);
    pw.shootWithImpact({ x: 0, y: 0, z: -14 }, { speed: 29, loft: 5.2, curve, contactGrade: 'PURE' });
    for (let i = 0; i < 36; i++) pw.step(1 / 60);
    return pw.getBallTransform().pos.x;
  };
  const straightX = shootCurve(0);
  const leftX = shootCurve(-0.9);
  const rightX = shootCurve(0.9);
  assert.ok(leftX < straightX - 1.0, `left curve should bend left: ${leftX} vs ${straightX}`);
  assert.ok(rightX > straightX + 1.0, `right curve should bend right: ${rightX} vs ${straightX}`);
});

test('shootWithImpact includes contactGrade, speed, and loft in goal.meta and resets cleanly', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  pw.shootWithImpact(
    { x: 0, y: 0, z: -14 },
    { speed: 30.2, loft: 4.8, curve: 0, contactGrade: 'PURE', aimOffset: 0.1 }
  );

  const events = stepUntil(pw, 120, 1 / 60, (ev) => ev.some((e) => e.type === 'goal'));
  const goal = events.find((e) => e.type === 'goal');
  assert.ok(goal, 'impact strike should score');
  assert.equal(goal.meta.contactGrade, 'PURE');
  assert.equal(goal.meta.speed, 30.2);
  assert.equal(goal.meta.loft, 4.8);
  assert.equal(goal.meta.aimOffset, 0.1);

  pw.resetRun([]);
  assert.equal(pw.shotContactGrade, null);
  assert.equal(pw.shotSpeed, FIXED_SHOT_SPEED);
});

test('shootWithImpact emits whiff event quickly for WHIFF strikes', () => {
  const pw = new PhysicsWorld();
  pw.resetRun([]);
  pw.shootWithImpact(
    { x: 0, y: 0, z: -14 },
    { speed: 5.5, loft: 1.3, curve: 0, contactGrade: 'WHIFF' }
  );

  const events = stepUntil(pw, 90, 1 / 60, (ev) => ev.some((e) => e.type === 'whiff'));
  assert.equal(events.some((e) => e.type === 'whiff'), true, 'WHIFF strike should emit whiff event');
  assert.ok(
    pw.flightTime > 1.05 && pw.flightTime < 1.25,
    `expected fast whiff resolution around ~1.05s, got ${pw.flightTime}`
  );
  assert.equal(events.some((e) => e.type === 'goal' || e.type === 'wide'), false);
});

test('syncDefenderBody baseY raises collider so low balls pass underneath and high balls hit jumped wall', () => {
  const height = 1.85;
  const jumpY = 0.68;

  // Verify exact collider center Y and NaN fallback
  const pw = new PhysicsWorld();
  pw.resetRun([{ id: 'wall-1', x: 0, z: -22, radius: 0.62, height, active: true, baseY: jumpY }]);
  assert.ok(
    Math.abs(pw.defenderBodies.get('wall-1').body.position.y - (jumpY + height / 2)) < 1e-6,
    'resetRun should forward baseY to syncDefenderBody'
  );
  pw.syncDefenderBody('wall-1', 0, -22, 0.62, height, true, NaN);
  assert.ok(
    Math.abs(pw.defenderBodies.get('wall-1').body.position.y - height / 2) < 1e-6,
    'non-finite baseY should fall back to 0'
  );

  // Case 1: Low rolling ball passes cleanly underneath jumped wall (bottom at 0.68m, ball top at 0.68m)
  pw.resetRun([]);
  pw.syncDefenderBody('wall-1', 0, -22, 0.62, height, true, jumpY);
  pw.inFlight = true;
  pw.ballBody.collisionFilterMask = pw.ballBody.collisionFilterMask | GROUP_DEFENDER;
  pw.ballBody.position.set(0, PITCH.ballRadius, -18);
  pw.ballBody.velocity.set(0, 0, -25);
  pw.ballBody.updateAABB();
  const underEvents = stepUntil(pw, 90, 1 / 60, (ev) =>
    ev.some((e) => e.type === 'blocked' || e.type === 'goal')
  );
  assert.equal(underEvents.some((e) => e.type === 'blocked'), false, 'low ball should pass under jumped wall');
  assert.equal(underEvents.some((e) => e.type === 'goal'), true, 'low ball should score underneath jumped wall');

  // Case 2: High ball clears grounded wall (baseY = 0, top = 1.85m)...
  const pwGround = new PhysicsWorld();
  pwGround.resetRun([]);
  pwGround.syncDefenderBody('wall-1', 0, -22, 0.62, height, true, 0);
  pwGround.shootWithImpact({ x: 0, y: 0, z: -14 }, { speed: 25, loft: 9.0, curve: 0, contactGrade: 'PURE' });
  const groundEvents = stepUntil(pwGround, 120, 1 / 60, (ev) =>
    ev.some((e) => e.type === 'blocked' || e.type === 'goal' || e.type === 'wide')
  );
  assert.equal(groundEvents.some((e) => e.type === 'blocked'), false, 'high ball should clear grounded wall');

  // ...but is physically BLOCKED by the jumped wall (baseY = 0.68, top = 2.53m)
  const pwJump = new PhysicsWorld();
  pwJump.resetRun([]);
  pwJump.syncDefenderBody('wall-1', 0, -22, 0.62, height, true, jumpY);
  assert.ok(
    Math.abs(pwJump.defenderBodies.get('wall-1').body.position.y - (jumpY + height / 2)) < 1e-6
  );
  pwJump.shootWithImpact({ x: 0, y: 0, z: -14 }, { speed: 25, loft: 9.0, curve: 0, contactGrade: 'PURE' });
  const jumpEvents = stepUntil(pwJump, 120, 1 / 60, (ev) =>
    ev.some((e) => e.type === 'blocked' || e.type === 'goal' || e.type === 'wide')
  );
  const blocked = jumpEvents.find((e) => e.type === 'blocked');
  assert.ok(blocked, `high ball should hit jumped wall (events: ${JSON.stringify(jumpEvents)})`);
  assert.equal(blocked.defenderId, 'wall-1');
});

test('end-to-end GK duel balances saves on center/mishit/W3 mid-aim vs goals on corners, curls, 1v1 sharp corner, and free kicks', () => {
  const simulateDuel = ({ mode, wave = 1, rush = false, strikerX = 0, distance = 20, aimOffset = 0, curve = 0, speed = 27, loft = 5.2 }) => {
    const pw = new PhysicsWorld();
    const ai = new DefenderLineAI(PITCH);
    const origin = { x: strikerX, y: 0, z: PITCH.goalZ + distance };
    let spawned;
    if (mode === 'FREE_KICK') {
      spawned = ai.spawnFreeKick({ strikerX, distance, wallCount: 3 });
    } else if (mode === 'MATCH') {
      spawned = ai.spawnWave(wave);
      ai.defenders.forEach((d) => {
        d.beaten = true;
      });
      if (rush) {
        for (let k = 0; k < 36; k++) {
          ai.update(1 / 60, { x: origin.x, z: origin.z, hasShot: false, skill: 'NONE', elapsed: 1, lastSkillTime: -99, lastSkillType: 'NONE' }, false);
        }
      }
    } else {
      spawned = ai.spawnShotLab({ strikerX, distance, defenderMode: 'NONE' });
    }
    const aimYaw = Math.atan2(strikerX - ai.gk.x * 0.3, Math.max(4.5, distance));
    pw.resetRun(mode === 'MATCH' ? [] : spawned.defenders);
    pw.shootWithImpact(origin, { speed, loft, curve, aimYaw, aimOffset, contactGrade: 'CLEAN' });
    ai.onShotFired(origin.x, origin.z, curve, speed, aimYaw, aimOffset);

    const strikerState = {
      x: origin.x,
      z: origin.z,
      hasShot: true,
      skill: 'NONE',
      elapsed: 1,
      lastSkillTime: -99,
      lastSkillType: 'NONE',
    };

    let outcome = null;
    for (let i = 0; i < 180; i++) {
      ai.update(1 / 60, strikerState, true, pw.getBallTransform().pos);
      if (mode !== 'MATCH') {
        for (const d of ai.getDefenders()) {
          pw.syncDefenderBody(d.id, d.x, d.z, 0.62, 1.85, d.active && !d.beaten && d.stunTimer <= 0, d.y ?? 0);
        }
      }
      const gk = ai.getGoalkeeper();
      const gkDiving = Boolean(gk.reacting) && (gk.diveProgress ?? 0) >= 0.25;
      pw.syncGoalkeeperBody(gk.x, gkDiving ? 0.75 : 0.89, gk.z, gk.blockWidth ?? 1.18, gkDiving ? 1.44 : 1.78);

      const events = pw.step(1 / 60);
      const terminal = events.find((e) => e.type === 'goal' || e.type === 'saved' || e.type === 'blocked' || e.type === 'wide' || e.type === 'post_miss');
      if (terminal) {
        outcome = terminal;
        break;
      }
    }
    return outcome;
  };

  // Saved: straight center, weak mishit, half-aim, and Wave 3 mid-aim
  const centerRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0, curve: 0, speed: 27 });
  assert.equal(centerRes?.type, 'saved', `expected straight center shot saved, got ${JSON.stringify(centerRes)}`);

  const weakRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0.35, curve: 0, speed: 17 });
  assert.equal(weakRes?.type, 'saved', `expected weak mishit saved, got ${JSON.stringify(weakRes)}`);

  const moderateRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0.42, curve: 0, speed: 25 });
  assert.equal(moderateRes?.type, 'saved', `expected moderate half-aimed shot saved, got ${JSON.stringify(moderateRes)}`);

  const w3MidRes = simulateDuel({ mode: 'MATCH', wave: 3, strikerX: 0, distance: 16, aimOffset: 0.55, curve: 0, speed: 27 });
  assert.equal(w3MidRes?.type, 'saved', `expected Wave 3 mid-aim shot saved, got ${JSON.stringify(w3MidRes)}`);

  // Goals: good diagonal, corner, strong curl, banana curl, 1v1 sharp corner, and Free Kick curl
  const goodDiagRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0.55, curve: 0, speed: 27 });
  assert.equal(goodDiagRes?.type, 'goal', `expected good diagonal shot goal, got ${JSON.stringify(goodDiagRes)}`);

  const cornerRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0.62, curve: 0, speed: 28 });
  assert.equal(cornerRes?.type, 'goal', `expected diagonal corner shot goal, got ${JSON.stringify(cornerRes)}`);

  const strongCurveRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0, curve: -0.70, speed: 26 });
  assert.equal(strongCurveRes?.type, 'goal', `expected strong curve shot goal, got ${JSON.stringify(strongCurveRes)}`);

  const curveRes = simulateDuel({ mode: 'LAB', strikerX: 0, distance: 20, aimOffset: 0, curve: -0.85, speed: 27 });
  assert.equal(curveRes?.type, 'goal', `expected banana curve shot goal, got ${JSON.stringify(curveRes)}`);

  const rushCornerRes = simulateDuel({ mode: 'MATCH', wave: 1, rush: true, strikerX: 0, distance: 14, aimOffset: 0.60, curve: 0, speed: 27, loft: 5.0 });
  assert.equal(rushCornerRes?.type, 'goal', `expected 1v1 rush sharp corner goal, got ${JSON.stringify(rushCornerRes)}`);

  const fkRes = simulateDuel({ mode: 'FREE_KICK', strikerX: -2.5, distance: 21, aimOffset: 0.60, curve: -0.85, loft: 6.8, speed: 27 });
  assert.equal(fkRes?.type, 'goal', `expected free kick curl goal, got ${JSON.stringify(fkRes)}`);
});


