import test from 'node:test';
import assert from 'node:assert/strict';

import { AutoRunStriker } from '../src/gameplay/AutoRunStriker.js';
import { DEFAULT_PITCH, DefenderLineAI } from '../src/gameplay/DefenderLineAI.js';
import {
  SCORE_TABLE,
  LeaderboardStore,
  ScoreComboManager,
} from '../src/gameplay/ScoreComboManager.js';
import { evaluateShotForm } from '../src/gameplay/ShotCoach.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

test('AutoRunStriker runs toward -Z, executes Cut/Marseille/Phantom, and stops on Shoot', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  const startState = striker.getState();
  assert.equal(startState.x, 0);
  assert.equal(startState.z, DEFAULT_PITCH.startZ);
  assert.equal(startState.skill, 'NONE');

  // Auto-run forward toward -Z
  striker.update(0.5);
  const afterRun = striker.getState();
  assert.ok(afterRun.z < startState.z, 'striker should advance toward -Z');
  assert.ok(afterRun.vz < 0, 'vz should be negative');
  assert.ok(afterRun.runCycle > 0, 'runCycle should advance');

  // Cut right
  const cutRes = striker.triggerGesture({ type: 'CUT', direction: 1 });
  assert.equal(cutRes.accepted, true);
  assert.equal(cutRes.skill, 'CUT');
  assert.equal(striker.getState().skill, 'CUT');
  const cutDribble = striker.getBallDribbleTarget();
  striker.update(0.12);
  assert.ok(striker.getState().x > 0, 'CUT right should ease striker toward +X');
  assert.ok(cutDribble.z < afterRun.z, 'dribble target should lead striker toward goal');

  // Wait for Cut to finish
  striker.update(0.25);
  assert.equal(striker.getState().skill, 'NONE');

  // Marseille turn left
  const marsRes = striker.triggerGesture({ type: 'MARSEILLE_TURN', spinDir: -1 });
  assert.equal(marsRes.accepted, true);
  assert.equal(marsRes.skill, 'MARSEILLE');
  const beforeMarsZ = striker.getState().z;
  striker.update(0.1);
  assert.ok(striker.getState().z < beforeMarsZ);
  assert.equal(striker.getState().lastSkillType, 'MARSEILLE');

  // Phantom dribble with DefenderLineAI integration
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);
  // Move striker within 8.5m ahead of the Wave 1 BLOCKER at (0.8, -11)
  striker.x = 0.0;
  striker.z = -4.0;
  const phantomRes = striker.triggerGesture({ type: 'PHANTOM_DRIBBLE', firstDir: 1 }, ai);
  assert.equal(phantomRes.accepted, true);
  assert.equal(phantomRes.skill, 'PHANTOM');
  assert.deepEqual(phantomRes.stunnedIds, ['def-3']);

  // Shoot halts auto-run and rejects subsequent gestures
  const shootRes = striker.triggerGesture({ type: 'SHOOT', curve: -0.65 });
  assert.equal(shootRes.accepted, true);
  assert.equal(shootRes.skill, 'SHOOT');
  assert.equal(shootRes.curve, -0.65);
  assert.equal(striker.getState().hasShot, true);

  const shotZ = striker.getState().z;
  striker.update(0.5);
  assert.equal(striker.getState().z, shotZ, 'striker should stay stopped after shooting');
  assert.equal(striker.getState().vx, 0);
  assert.equal(striker.getState().vz, 0);

  const ignored = striker.triggerGesture({ type: 'CUT', direction: -1 });
  assert.equal(ignored.accepted, false);
});

test('DefenderLineAI spawns Wave 1 (3 defenders), Wave 3 (GOLDEN), Wave 6 (WALL), and tracks passing live', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);

  const wave1 = ai.spawnWave(1);
  assert.equal(wave1.defenders.length, 3);
  assert.equal(wave1.isSpecialWave, null);
  assert.equal(wave1.goalkeeper.role, 'GK');
  assert.equal(wave1.goalkeeper.number, 1);

  const roles1 = wave1.defenders.map((d) => d.role);
  assert.deepEqual(roles1, ['PRESSER', 'MARKER', 'BLOCKER']);

  // Wave 3 should be GOLDEN with 5 defenders
  const wave3 = ai.spawnWave(3);
  assert.equal(wave3.isSpecialWave, 'GOLDEN');
  assert.equal(wave3.defenders.length, 5);

  // Wave 6 should be WALL with 4-man wall at Z = -13
  const wave6 = ai.spawnWave(6);
  assert.equal(wave6.isSpecialWave, 'WALL');
  assert.equal(wave6.defenders.length, 4);
  for (const d of wave6.defenders) {
    assert.equal(d.z, -13);
  }

  // Passing Wave 1 defenders shrinks defendersAhead: 3 -> 2 -> 1 -> 0
  ai.spawnWave(1);
  assert.equal(ai.getLaneTelemetry(0, 34).defendersAhead, 3);

  const baseStriker = {
    x: 4.0,
    vx: 0,
    vz: -8.2,
    skill: 'CUT',
    skillProgress: 0.2,
    skillDir: 1,
    hasShot: false,
    runCycle: 0,
    lastSkillTime: 1.0,
    lastSkillType: 'CUT',
    elapsed: 1.1,
  };

  // Pass PRESSER at Z=+16
  let events = ai.update(0.016, { ...baseStriker, z: 14.5 }, false);
  assert.equal(events.filter((e) => e.type === 'dodged').length, 1);
  assert.equal(ai.getLaneTelemetry(4.0, 14.5).defendersAhead, 2);

  // Pass MARKER at Z=+2
  events = ai.update(0.016, { ...baseStriker, z: 0.5 }, false);
  assert.equal(events.filter((e) => e.type === 'dodged').length, 1);
  assert.equal(ai.getLaneTelemetry(4.0, 0.5).defendersAhead, 1);

  // Pass BLOCKER at Z=-11
  events = ai.update(0.016, { ...baseStriker, z: -12.5 }, false);
  assert.equal(events.filter((e) => e.type === 'dodged').length, 1);
  assert.equal(ai.getLaneTelemetry(4.0, -12.5).defendersAhead, 0);
});

test('DefenderLineAI Phantom Dribble stuns BLOCKER, slides sideways, and opens lane telemetry', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);

  // Blocker is at (0.8, -11), right across center shot lane from (0, -4) -> (0, -34)
  const beforeLane = ai.getLaneTelemetry(0, -4);
  assert.equal(beforeLane.openAngles.center, false, 'center lane should be blocked by BLOCKER');

  const stunned = ai.applyPhantomStun(0, -4, 1);
  assert.deepEqual(stunned, ['def-3']);

  const blockerAfter = ai.getDefenders().find((d) => d.id === 'def-3');
  assert.equal(blockerAfter.stunTimer, 1.15);
  assert.ok(blockerAfter.stunVelX < 0, 'firstDir=1 should push blocker toward -X');

  const afterLane = ai.getLaneTelemetry(0, -4);
  assert.equal(afterLane.openAngles.center, true, 'stunned blocker opens center lane immediately');

  // Verify sideways slide over stun window
  const initialBlockerX = blockerAfter.x;
  for (let i = 0; i < 60; i += 1) {
    ai.update(1 / 60, {
      x: 0,
      z: -4,
      vx: 0,
      vz: 0,
      skill: 'PHANTOM',
      skillProgress: 0.5,
      skillDir: 1,
      hasShot: false,
      runCycle: 0,
      lastSkillTime: 0,
      lastSkillType: 'PHANTOM',
      elapsed: 0.2,
    }, true);
  }
  const blockerSlid = ai.getDefenders().find((d) => d.id === 'def-3');
  assert.ok(
    initialBlockerX - blockerSlid.x > 1.8,
    'stunned blocker should slide substantially sideways'
  );
});

test('DefenderLineAI counters tackle during skill windows and dives GK after shot', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);

  // PRESSER at (0.4, 16) is countered by CUT
  const counteredEvents = ai.update(
    0.016,
    {
      x: 0.4,
      z: 16,
      vx: 0,
      vz: -8,
      skill: 'CUT',
      skillProgress: 0.3,
      skillDir: 1,
      hasShot: false,
      runCycle: 1,
      lastSkillTime: 0.1,
      lastSkillType: 'CUT',
      elapsed: 0.2,
    },
    false
  );
  assert.equal(counteredEvents.filter((e) => e.type === 'tackled').length, 0);

  // PRESSER tackles if skill is NONE
  const tackledEvents = ai.update(
    0.016,
    {
      x: 0.4,
      z: 16,
      vx: 0,
      vz: -8,
      skill: 'NONE',
      skillProgress: 0,
      skillDir: 1,
      hasShot: false,
      runCycle: 1,
      lastSkillTime: -99,
      lastSkillType: 'NONE',
      elapsed: 0.3,
    },
    false
  );
  assert.equal(tackledEvents.filter((e) => e.type === 'tackled').length, 1);

  // GK reacts and dives on shot
  ai.onShotFired(0, -14, 0.8, 27.5);
  for (let i = 0; i < 30; i += 1) {
    ai.update(
      1 / 60,
      { x: 0, z: -14, hasShot: true, skill: 'NONE', elapsed: 1, lastSkillTime: -99, lastSkillType: 'NONE' },
      true
    );
  }
  const gk = ai.getGoalkeeper();
  assert.ok(gk.x > 0.5, 'GK should dive toward +X for positive curve shot');
  assert.ok(gk.diveProgress > 0.3, 'GK diveProgress should advance');
});

test('ScoreComboManager handles combos, IN ZONE, goal breakdown, GOLDEN heal, miss reset, and game over', () => {
  const store = new LeaderboardStore(createMemoryStorage());
  const mgr = new ScoreComboManager(store);
  mgr.startNewGame('NEO');

  // 1st dodge: 1.0x
  const d1 = mgr.recordDodge({ skill: 'CUT', perfectTiming: true, closeShave: false });
  assert.equal(d1.points, SCORE_TABLE.CUT + SCORE_TABLE.PERFECT_TIMING); // 270
  assert.equal(d1.comboCount, 1);
  assert.equal(d1.comboMultiplier, 1.5);
  assert.equal(d1.inZone, false);
  assert.equal(d1.enteredZone, false);

  // 2nd dodge: 1.5x
  const d2 = mgr.recordDodge({ skill: 'MARSEILLE', perfectTiming: false, closeShave: true });
  assert.equal(d2.points, Math.round((SCORE_TABLE.MARSEILLE + SCORE_TABLE.CLOSE_SHAVE) * 1.5)); // 555
  assert.equal(d2.comboCount, 2);
  assert.equal(d2.comboMultiplier, 2.0);
  assert.equal(d2.inZone, false);

  // 3rd dodge: triggers IN ZONE!
  const d3 = mgr.recordDodge({ skill: 'PHANTOM', perfectTiming: true, closeShave: true });
  assert.equal(d3.points, Math.round((280 + 150 + 150) * 2.0)); // 1160
  assert.equal(d3.comboCount, 3);
  assert.equal(d3.comboMultiplier, 2.5);
  assert.equal(d3.inZone, true);
  assert.equal(d3.enteredZone, true);

  // Lose 1 heart (so GOLDEN heal can restore it)
  const miss1 = mgr.recordMiss('TACKLED');
  assert.equal(miss1.hearts, 2);
  assert.equal(miss1.gameOver, false);
  assert.equal(mgr.comboCount, 0);
  assert.equal(mgr.comboMultiplier, 1.0);
  assert.equal(mgr.inZone, false);

  // Score a huge goal on a normal wave
  const goalRes = mgr.recordGoal({
    distance: 28,
    defendersAheadAtShot: 2,
    curve: 0.65,
    topCorner: true,
    postAndIn: true,
    isSpecialWave: null,
  });
  const expectedBase =
    SCORE_TABLE.GOAL_BASE +
    Math.round((28 - 18) * 30) + // 300 long range
    2 * SCORE_TABLE.DEFENDER_THREADED + // 360
    SCORE_TABLE.CURVE_GOAL + // 250
    SCORE_TABLE.TOP_CORNER + // 300
    SCORE_TABLE.POST_AND_IN; // 400
  assert.equal(goalRes.basePoints, expectedBase);
  assert.equal(goalRes.points, expectedBase);
  assert.equal(goalRes.healedHeart, false);
  assert.equal(goalRes.wave, 2);

  // WALL wave doubles goal score
  const wallGoal = mgr.recordGoal({
    distance: 15,
    defendersAheadAtShot: 0,
    curve: 0,
    topCorner: false,
    postAndIn: false,
    isSpecialWave: 'WALL',
  });
  assert.equal(wallGoal.waveMult, 2);
  assert.equal(wallGoal.points, SCORE_TABLE.GOAL_BASE * 2);

  // GOLDEN wave heals 1 heart when below maxHearts
  const goldenGoal = mgr.recordGoal({
    distance: 14,
    defendersAheadAtShot: 0,
    curve: 0,
    topCorner: false,
    postAndIn: false,
    isSpecialWave: 'GOLDEN',
  });
  assert.equal(goldenGoal.healedHeart, true);
  assert.equal(goldenGoal.hearts, 3);

  // Lose all 3 hearts -> gameOver
  assert.equal(mgr.recordMiss('WIDE').gameOver, false);
  assert.equal(mgr.recordMiss('SAVED').gameOver, false);
  const finalMiss = mgr.recordMiss('TACKLED');
  assert.equal(finalMiss.hearts, 0);
  assert.equal(finalMiss.gameOver, true);

  // Finalize saves to leaderboard as #1
  const finalized = mgr.finalizeGame();
  assert.equal(finalized.rank, 1);
  assert.equal(finalized.isNewBest, true);
  assert.equal(finalized.summary.name, 'NEO');
});

test('LeaderboardStore sorts Top 10, detects new #1, and reports targetToBeat', () => {
  const store = new LeaderboardStore(createMemoryStorage());
  assert.deepEqual(store.getEntries(), []);
  assert.equal(store.getTargetToBeat(0), null);

  for (let i = 1; i <= 12; i += 1) {
    store.addEntry({
      name: `P${i}`,
      score: i * 1000,
      wave: i,
      maxCombo: i,
      longestGoal: 15 + i,
    });
  }

  const entries = store.getEntries();
  assert.equal(entries.length, 10, 'should cap at Top 10');
  assert.equal(entries[0].score, 12000);
  assert.equal(entries[9].score, 3000);

  // Lower than Top 10
  const low = store.addEntry({ name: 'LOW', score: 500, wave: 1, maxCombo: 0, longestGoal: 0 });
  assert.equal(low.rank, null);
  assert.equal(low.isNewBest, false);

  // Target to beat below #10 points to #10
  assert.equal(store.getTargetToBeat(2500).targetScore, 3000);
  assert.equal(store.getTargetToBeat(2500).isLeading, false);

  // Target to beat above #1 shows leading
  const leading = store.getTargetToBeat(13500);
  assert.equal(leading.isLeading, true);
  assert.equal(leading.diff, 1500);

  // New #1 record
  const best = store.addEntry({ name: 'CHAMP', score: 15000, wave: 8, maxCombo: 9, longestGoal: 31 });
  assert.equal(best.rank, 1);
  assert.equal(best.isNewBest, true);
  assert.equal(store.getEntries()[0].name, 'CHAMP');

  // Mid-run record crossing signal
  const mgr = new ScoreComboManager(store);
  mgr.startNewGame('CHALLENGER');
  mgr.score = 14900;
  const beatRes = mgr.recordDodge({ skill: 'PHANTOM', perfectTiming: true, closeShave: false });
  assert.equal(beatRes.beatRecordNow, true);
  const secondDodge = mgr.recordDodge({ skill: 'CUT' });
  assert.equal(secondDodge.beatRecordNow, false, 'beatRecordNow should fire only once per run');
});

test('AutoRunStriker faces goal after left/right CUT, aligns dribble ball along facingYaw, and emits aimYaw on SHOOT', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  striker.x = 0;
  striker.z = 10;

  // Left cut moves striker to -X wing, turning right toward goal (facingYaw < 0)
  striker.triggerGesture({ type: 'CUT', direction: -1 });
  for (let i = 0; i < 45; i += 1) {
    striker.update(1 / 60, 0);
  }
  const leftState = striker.getState();
  assert.ok(leftState.x < -2.0, 'left CUT should place striker on left wing');
  assert.ok(leftState.facingYaw < 0, 'after left CUT, facingYaw should be < 0 (turning right toward goal)');

  // Dribble ball sits ahead along facingYaw (closer to goal X=0 than striker X on left wing)
  const leftDribble = striker.getBallDribbleTarget();
  const expectedFwdX = -Math.sin(leftState.facingYaw);
  const expectedFwdZ = -Math.cos(leftState.facingYaw);
  assert.ok(leftDribble.x > leftState.x, 'left wing dribble ball X should be closer to goal X=0 than striker X');
  assert.ok(
    Math.hypot(
      leftDribble.x - (leftState.x + expectedFwdX * 1.32),
      leftDribble.z - (leftState.z + expectedFwdZ * 1.32)
    ) < 1e-6,
    'dribble target should align 1.32m ahead along facingYaw when skill is NONE'
  );

  // Shooting returns aimYaw matching facingYaw and locks facingYaw afterwards
  const shot = striker.triggerGesture({ type: 'SHOOT', curve: 0 });
  assert.equal(shot.accepted, true);
  assert.equal(shot.aimYaw, leftState.facingYaw);
  striker.update(0.5, 2.0);
  assert.equal(striker.getState().facingYaw, leftState.facingYaw, 'facingYaw should remain locked after shooting');

  // Right cut moves striker to +X wing, turning left toward goal (facingYaw > 0)
  striker.reset(1);
  striker.x = 0;
  striker.z = 10;
  striker.triggerGesture({ type: 'CUT', direction: 1 });
  for (let i = 0; i < 45; i += 1) {
    striker.update(1 / 60, 0);
  }
  const rightState = striker.getState();
  assert.ok(rightState.x > 2.0, 'right CUT should place striker on right wing');
  assert.ok(rightState.facingYaw > 0, 'after right CUT, facingYaw should be > 0 (turning left toward goal)');
});

test('AutoRunStriker preserves wing freedom until Z < -14 outside CUT and drifts inward gently near byline', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  striker.x = -6;
  striker.z = 10;
  striker.targetX = -6;

  // Midfield run preserves full targetX
  striker.update(0.5, 0);
  assert.ok(striker.z > -14);
  assert.equal(striker.targetX, -6);

  // Near goal line (z < -14) outside CUT gently drifts targetX inward
  striker.z = -16;
  striker.update(0.5, 0);
  assert.ok(striker.targetX > -6 && striker.targetX < -4.5, 'targetX should gently drift toward center when z < -14 and not cutting');

  // During CUT near goal line, targetX is preserved (no inward drift)
  striker.triggerGesture({ type: 'CUT', direction: -1 });
  const cutTargetX = striker.targetX;
  striker.update(0.05, 0);
  assert.equal(striker.targetX, cutTargetX);
});

test('DefenderLineAI.onShotFired predicts angled left-wing straight shot near goal center and computes Euclidean distanceToGoal', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);

  const shotX = -6;
  const shotZ = -10;
  const aimYaw = Math.atan2(shotX, Math.max(4.5, shotZ - DEFAULT_PITCH.goalZ));
  ai.onShotFired(shotX, shotZ, 0, 27.5, aimYaw);

  assert.ok(
    Math.abs(ai.gk.targetDiveX) < 0.8,
    `expected GK targetDiveX near goal center, got ${ai.gk.targetDiveX}`
  );

  // Verify Euclidean distanceToGoal: hypot(-6, -10 - (-34)) = hypot(-6, 24) = 24.738... -> 24.7
  const telemetry = ai.getLaneTelemetry(shotX, shotZ);
  assert.equal(telemetry.distanceToGoal, 24.7);
});

test('AutoRunStriker setupShotLabSpot holds Z stationary, allows lateral CUT, and forwards aimOffset/shotStyle on SHOOT', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  striker.setupShotLabSpot({ x: -6, distance: 18, gkX: 1.0 });

  const expectedZ = DEFAULT_PITCH.goalZ + 18; // -16
  const expectedYaw = Math.atan2(-6 - 0.3, 18);
  assert.equal(striker.x, -6);
  assert.equal(striker.z, expectedZ);
  assert.equal(striker.vx, 0);
  assert.equal(striker.vz, 0);
  assert.ok(Math.abs(striker.facingYaw - expectedYaw) < 1e-6);

  // Keeps z stationary and preserves targetX (no byline inward drift even at z < -14)
  striker.update(0.5, 1.0);
  assert.equal(striker.z, expectedZ);
  assert.equal(striker.vz, 0);
  assert.equal(striker.targetX, -6);
  assert.equal(striker.x, -6);

  // Lateral CUT still eases x sideways while keeping z stationary
  const runBeforeCut = striker.runCycle;
  const cutRes = striker.triggerGesture({ type: 'CUT', direction: 1 });
  assert.equal(cutRes.accepted, true);
  striker.update(0.15, 0);
  assert.ok(striker.x > -6, 'CUT should move striker laterally in Shot Lab');
  assert.equal(striker.z, expectedZ, 'z should stay stationary during CUT in Shot Lab');
  assert.equal(striker.vz, 0);
  assert.ok(striker.runCycle > runBeforeCut, 'runCycle should advance with lateral movement');

  // SHOOT forwards aimOffset and shotStyle
  const shotRes = striker.triggerGesture({
    type: 'SHOOT',
    curve: -0.45,
    aimOffset: 0.65,
    shotStyle: 'TRIVELA',
  });
  assert.equal(shotRes.accepted, true);
  assert.equal(shotRes.curve, -0.45);
  assert.equal(shotRes.aimOffset, 0.65);
  assert.equal(shotRes.shotStyle, 'TRIVELA');
  assert.equal(shotRes.aimYaw, striker.facingYaw);

  // Defaults and clamping
  striker.setupShotLabSpot({ x: 20, distance: 2 });
  assert.equal(striker.x, 8.5);
  assert.equal(striker.z, DEFAULT_PITCH.goalZ + 10);
  const defaultShot = striker.triggerGesture({ type: 'SHOOT', curve: 0 });
  assert.equal(defaultShot.aimOffset, 0);
  assert.equal(defaultShot.shotStyle, 'ANGLE_CURL');

  // reset() exits stationary Shot Lab mode
  striker.reset(1);
  assert.equal(striker.shotLabStationary, false);
  striker.update(0.2);
  assert.ok(striker.z < DEFAULT_PITCH.startZ);
});

test('DefenderLineAI spawnShotLab supports SWAY, STATIC, and NONE with no tackles or GK rush', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);

  // SWAY mode oscillates smoothly around labBaseX without emitting tackles or dodges
  const sway = ai.spawnShotLab({ strikerX: 0, distance: 20, defenderMode: 'SWAY' });
  assert.equal(sway.isSpecialWave, null);
  assert.equal(sway.defenders.length, 1);
  assert.equal(sway.defenders[0].role, 'BLOCKER');
  assert.equal(sway.defenders[0].number, 6);
  assert.equal(sway.goalkeeper.role, 'GK');

  const initialSwayX = ai.defenders[0].x;
  const expectedBZ = DEFAULT_PITCH.goalZ + 20 - 5.8;
  assert.ok(Math.abs(ai.defenders[0].z - expectedBZ) < 1e-6);

  const overlapStriker = {
    x: initialSwayX,
    z: expectedBZ - 1.5,
    vx: 0,
    vz: 0,
    skill: 'NONE',
    hasShot: false,
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 0,
  };

  let minX = initialSwayX;
  let maxX = initialSwayX;
  for (let i = 0; i < 160; i += 1) {
    const events = ai.update(0.025, overlapStriker, false);
    assert.equal(events.length, 0, 'Shot Lab should never emit tackled or dodged events');
    minX = Math.min(minX, ai.defenders[0].x);
    maxX = Math.max(maxX, ai.defenders[0].x);
  }
  assert.ok(maxX > initialSwayX + 2.0, `SWAY should oscillate right, got maxX=${maxX}`);
  assert.ok(minX < initialSwayX - 2.0, `SWAY should oscillate left, got minX=${minX}`);
  assert.ok(maxX <= 5.5 && minX >= -5.5, 'SWAY should stay clamped within [-5.5, 5.5]');
  assert.equal(ai.gk.rushActive, false, 'GK must not rush out in Shot Lab');

  // STATIC mode stays planted on the right side of the lane
  const staticLab = ai.spawnShotLab({ strikerX: 1, distance: 20, defenderMode: 'STATIC' });
  assert.equal(staticLab.defenders.length, 1);
  const startStaticX = staticLab.defenders[0].x;
  const t = 5.8 / 20;
  const bx = 1 * (1 - t);
  assert.ok(Math.abs(startStaticX - (bx + 0.65)) < 1e-6);
  for (let i = 0; i < 40; i += 1) {
    const events = ai.update(0.025, { ...overlapStriker, x: 4, z: DEFAULT_PITCH.goalZ + 5 }, false);
    assert.equal(events.length, 0);
  }
  assert.equal(ai.defenders[0].x, startStaticX, 'STATIC blocker X should stay planted');
  assert.equal(ai.gk.rushActive, false, 'GK must never rush out even when striker is within 8.5m');
  assert.ok(ai.gk.x > 0.5, 'GK should track strikerX * 0.45 before shot');

  // NONE mode spawns 0 defenders
  const noneLab = ai.spawnShotLab({ strikerX: 0, distance: 20, defenderMode: 'NONE' });
  assert.equal(noneLab.defenders.length, 0);
  assert.equal(noneLab.goalkeeper.role, 'GK');
  assert.equal(ai.update(0.05, overlapStriker, false).length, 0);

  // spawnWave exits Shot Lab mode
  ai.spawnWave(1);
  assert.equal(ai.isShotLab, false);
});

test('Phantom Dribble stuns the Shot Lab blocker and slides it sideways', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  striker.setupShotLabSpot({ x: 0, distance: 20, gkX: 0 });
  ai.spawnShotLab({ strikerX: 0, distance: 20, defenderMode: 'SWAY' });

  const initialX = ai.defenders[0].x;
  const res = striker.triggerGesture({ type: 'PHANTOM_DRIBBLE', firstDir: 1 }, ai);
  assert.equal(res.accepted, true);
  assert.deepEqual(res.stunnedIds, ['lab-blocker-1']);
  assert.ok(ai.defenders[0].stunTimer > 0);

  for (let i = 0; i < 30; i += 1) {
    striker.update(1 / 60, ai.gk.x);
    ai.update(1 / 60, striker.getState(), false);
  }
  assert.ok(ai.defenders[0].x < initialX - 1.5, 'stunned lab blocker should slide away');
});

test('DefenderLineAI onShotFired shifts GK targetDiveX with aimOffset and uses balanced Shot Lab reaction', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnShotLab({ strikerX: 0, distance: 20, defenderMode: 'NONE' });

  const shotZ = DEFAULT_PITCH.goalZ + 20;
  ai.onShotFired(0, shotZ, 0, 27.5, 0, 0.7);
  const rightDiveX = ai.gk.targetDiveX;
  assert.ok(rightDiveX > 0.5, `aimOffset > 0 should shift targetDiveX right, got ${rightDiveX}`);
  assert.equal(ai.gk.reactionTimer, 0.23);
  assert.equal(ai.gk.diveSpeed, 3.85);

  ai.onShotFired(0, shotZ, 0, 27.5, 0, -0.7);
  const leftDiveX = ai.gk.targetDiveX;
  assert.ok(leftDiveX < -0.5, `aimOffset < 0 should shift targetDiveX left, got ${leftDiveX}`);
  assert.ok(Math.abs(leftDiveX + rightDiveX) < 1e-6, 'symmetric aimOffset should mirror targetDiveX');
  assert.equal(ai.gk.reactionTimer, 0.23);
  assert.equal(ai.gk.diveSpeed, 3.85);
});

test('AutoRunStriker slows forward speed to 0.55x while charging and forwards TrackMan impact fields on SHOOT', () => {
  const normal = new AutoRunStriker(DEFAULT_PITCH);
  const charging = new AutoRunStriker(DEFAULT_PITCH);

  normal.update(0.2, 0, false);
  charging.update(0.2, 0, true);

  assert.equal(normal.getState().isCharging, false);
  assert.equal(charging.getState().isCharging, true);

  const normalDist = DEFAULT_PITCH.startZ - normal.getState().z;
  const chargingDist = DEFAULT_PITCH.startZ - charging.getState().z;
  assert.ok(
    Math.abs(chargingDist / normalDist - 0.55) < 1e-6,
    `expected charging speed ratio 0.55, got ${chargingDist / normalDist}`
  );
  assert.ok(
    Math.abs(charging.getState().vz / normal.getState().vz - 0.55) < 1e-6,
    'vz should also scale by 0.55 while charging'
  );

  // Also works multiplicatively during skills (MARSEILLE)
  normal.triggerGesture({ type: 'MARSEILLE_TURN', spinDir: 1 });
  charging.triggerGesture({ type: 'MARSEILLE_TURN', spinDir: 1 });
  const nPrevZ = normal.z;
  const cPrevZ = charging.z;
  normal.update(0.1, 0, false);
  charging.update(0.1, 0, true);
  assert.ok(Math.abs((cPrevZ - charging.z) / (nPrevZ - normal.z) - 0.55) < 1e-6);

  // Releasing charge restores normal speed
  charging.update(0.05, 0, false);
  assert.equal(charging.getState().isCharging, false);

  // Charging then shooting clears isCharging and forwards TrackMan fields
  charging.update(0.05, 0, true);
  assert.equal(charging.getState().isCharging, true);
  const impactObj = { sweetSpot: 0.94, strikeHeight: 0.2, toeAngle: -0.05 };
  const shotRes = charging.triggerGesture({
    type: 'SHOOT',
    curve: 0.35,
    aimOffset: -0.25,
    shotStyle: 'DRIVEN',
    speed: 33.4,
    loft: 0.19,
    contactGrade: 'PURE',
    impact: impactObj,
  });
  assert.equal(shotRes.accepted, true);
  assert.equal(charging.getState().isCharging, false);
  assert.equal(shotRes.speed, 33.4);
  assert.equal(shotRes.loft, 0.19);
  assert.equal(shotRes.contactGrade, 'PURE');
  assert.deepEqual(shotRes.impact, impactObj);

  // Passing isCharging=true after shooting keeps it false
  charging.update(0.1, 0, true);
  assert.equal(charging.getState().isCharging, false);

  // Omitted impact defaults to null
  const plainShot = normal.triggerGesture({ type: 'SHOOT', curve: 0 });
  assert.equal(plainShot.impact, null);
  assert.equal(plainShot.speed, undefined);
  assert.equal(plainShot.loft, undefined);
  assert.equal(plainShot.contactGrade, undefined);
});

test('DefenderLineAI closes 1.25x faster and tackles within 1.05..1.42m when strikerState.isCharging is true', () => {
  const aiNormal = new DefenderLineAI(DEFAULT_PITCH);
  const aiCharge = new DefenderLineAI(DEFAULT_PITCH);
  aiNormal.spawnWave(1);
  aiCharge.spawnWave(1);

  const baseStriker = {
    x: 0.4,
    z: 24,
    vx: 0,
    vz: -8.2,
    skill: 'NONE',
    hasShot: false,
    isCharging: false,
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 1.0,
  };

  aiNormal.update(0.05, baseStriker, false);
  aiCharge.update(0.05, { ...baseStriker, isCharging: true }, false);

  const normalPresser = aiNormal.getDefenders()[0];
  const chargePresser = aiCharge.getDefenders()[0];
  assert.ok(
    Math.abs(chargePresser.vz / normalPresser.vz - 1.25) < 1e-6,
    `expected PRESSER vz ratio 1.25, got ${chargePresser.vz / normalPresser.vz}`
  );
  assert.ok(chargePresser.z > normalPresser.z, 'charging striker should be closed down faster');

  // Verify wider tackle reach: PRESSER at (0.4, 16), striker at (0.4, 17.28) -> 1.28m (in 1.05..1.42m)
  aiNormal.spawnWave(1);
  aiCharge.spawnWave(1);
  const reachStriker = {
    ...baseStriker,
    x: 0.4,
    z: 17.36, // stays > 1.05m even after 0.016s of normal PRESSER movement (~0.068m)
  };
  const normalEvents = aiNormal.update(0.016, reachStriker, false);
  assert.equal(normalEvents.filter((e) => e.type === 'tackled').length, 0);

  const chargeEvents = aiCharge.update(0.016, { ...reachStriker, isCharging: true }, false);
  assert.equal(chargeEvents.filter((e) => e.type === 'tackled').length, 1);

  // Outside 1.42m does not tackle even while charging
  aiCharge.spawnWave(1);
  const safeEvents = aiCharge.update(0.016, { ...reachStriker, z: 17.7, isCharging: true }, false);
  assert.equal(safeEvents.filter((e) => e.type === 'tackled').length, 0);
});

test('DefenderLineAI 1v1 GK advances into Starfish angle-closing rush and tackles inside 6.5m', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);
  // Mark all outfield defenders beaten for 1v1 breakaway
  for (const d of ai.defenders) {
    d.beaten = true;
  }

  const striker1v1 = {
    x: 2.0,
    z: -18.0,
    vx: 0,
    vz: -8.2,
    skill: 'NONE',
    hasShot: false,
    isCharging: false,
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 4.0,
  };

  for (let i = 0; i < 45; i += 1) {
    ai.update(1 / 60, striker1v1, false);
  }
  const gk = ai.getGoalkeeper();
  assert.ok(
    gk.z > DEFAULT_PITCH.goalZ + 2.5,
    `expected GK to advance off goal line past ${DEFAULT_PITCH.goalZ + 2.5}, got ${gk.z}`
  );
  assert.equal(gk.angleClosing, true);
  assert.equal(gk.rushActive, true);
  assert.equal(gk.blockWidth, 1.58);
  assert.ok(gk.x > 0.4, 'GK should track along goal-center -> striker bisector toward +X');

  // Once shot starts flying, GK retains Starfish blockWidth & angleClosing
  ai.onShotFired(striker1v1.x, striker1v1.z, 0, 0, 0, 0); // speed=0 exercises safeSpeed floor
  ai.update(0.05, { ...striker1v1, hasShot: true }, true);
  const gkFlying = ai.getGoalkeeper();
  assert.equal(gkFlying.angleClosing, true);
  assert.equal(gkFlying.blockWidth, 1.58);
  assert.equal(gkFlying.rushActive, false);
  assert.ok(Number.isFinite(ai.gk.targetDiveX), 'safeSpeed floor prevents NaN/Infinity on 0 speed');

  // Inside 6.5m of goal line (z < -27.5) and dist < 1.15 triggers GK tackle
  ai.spawnWave(1);
  for (const d of ai.defenders) {
    d.beaten = true;
  }
  ai.gk.x = 0;
  ai.gk.z = -29.0;
  const closeEvents = ai.update(
    0.016,
    { ...striker1v1, x: 0.9, z: -28.4 }, // goalDistZ=5.6 < 6.5, dist~1.08 < 1.15
    false
  );
  assert.equal(closeEvents.filter((e) => e.type === 'tackled' && e.defender.role === 'GK').length, 1);

  // spawnWave resets angleClosing and blockWidth
  ai.spawnWave(1);
  assert.equal(ai.getGoalkeeper().angleClosing, false);
  assert.equal(ai.getGoalkeeper().blockWidth, 1.18);
  assert.equal(ai.labDefenderMode, null);
});

test('DefenderLineAI spawnShotLab GK_RUSH places 0 defenders and holds GK in angle-closing stance with no tackles', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  const lab = ai.spawnShotLab({ strikerX: 2.0, distance: 14, defenderMode: 'GK_RUSH' });

  assert.equal(lab.defenders.length, 0);
  assert.equal(lab.goalkeeper.angleClosing, true);
  assert.equal(lab.goalkeeper.blockWidth, 1.58);
  assert.equal(lab.goalkeeper.rushActive, false);
  assert.ok(lab.goalkeeper.z >= -29 && lab.goalkeeper.z <= -18);

  const sz = DEFAULT_PITCH.goalZ + 14; // -20
  assert.ok(Math.abs(lab.goalkeeper.z - (sz - 4.5)) < 1e-6);
  assert.ok(lab.goalkeeper.x > 0, 'GK should sit on bisector toward strikerX=2.0');

  const striker = {
    x: 2.0,
    z: sz,
    vx: 0,
    vz: 0,
    skill: 'NONE',
    hasShot: false,
    isCharging: true,
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 0,
  };

  for (let i = 0; i < 60; i += 1) {
    const events = ai.update(1 / 60, striker, false);
    assert.equal(events.length, 0, 'GK_RUSH Shot Lab must emit zero tackles');
  }
  const gkAfter = ai.getGoalkeeper();
  assert.equal(gkAfter.angleClosing, true);
  assert.equal(gkAfter.blockWidth, 1.58);
  assert.equal(gkAfter.rushActive, false);
  assert.ok(gkAfter.z >= -29 && gkAfter.z <= -17);
  assert.ok(Math.abs(gkAfter.z - (sz - 4.2)) < 0.05);

  // Even overlapping striker directly produces zero tackles in Shot Lab
  const overlapEvents = ai.update(0.05, { ...striker, x: gkAfter.x, z: gkAfter.z }, false);
  assert.equal(overlapEvents.length, 0);
});

test('AutoRunStriker short CUT stays tight while heavy CUT knocks ball exposed > 2.0m ahead and setupFreeKickSpot sets stationary spot', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  striker.x = 0;
  striker.z = 10;

  // Short CUT
  const shortRes = striker.triggerGesture({ type: 'CUT', direction: 1, touchStrength: 0.5 });
  assert.equal(shortRes.accepted, true);
  assert.equal(shortRes.skill, 'CUT');
  assert.equal(shortRes.isHeavyTouch, false);
  assert.equal(shortRes.touchStrength, 0.5);
  assert.ok(Math.abs(striker.targetX - (1.45 + 0.5 * 2.35)) < 1e-6);

  striker.update(0.12, 0);
  const shortState = striker.getState();
  assert.equal(shortState.isHeavyTouch, false);
  assert.equal(shortState.ballExposed, false);
  const shortDistAhead = shortState.z - shortState.ballTarget.z;
  assert.ok(shortDistAhead < 1.5, `short CUT should keep ball tight, got ${shortDistAhead}`);

  // Heavy CUT
  striker.reset(1);
  striker.x = 0;
  striker.z = 10;
  const heavyRes = striker.triggerGesture({ type: 'CUT', direction: -1, touchStrength: 1.1 });
  assert.equal(heavyRes.accepted, true);
  assert.equal(heavyRes.skill, 'CUT');
  assert.equal(heavyRes.isHeavyTouch, true);
  assert.equal(heavyRes.touchStrength, 1.1);
  assert.ok(Math.abs(striker.targetX - -(1.45 + 1.1 * 2.35)) < 1e-6);

  striker.update(0.21, 0);
  const heavyState = striker.getState();
  assert.equal(heavyState.isHeavyTouch, true);
  assert.equal(heavyState.ballExposed, true);
  const heavyDistAhead = heavyState.z - heavyState.ballTarget.z;
  assert.ok(heavyDistAhead > 2.0, `heavy CUT should knock ball > 2.0m ahead, got ${heavyDistAhead}`);
  const ballOffset = Math.hypot(
    heavyState.ballTarget.x - heavyState.x,
    heavyState.ballTarget.z - heavyState.z
  );
  assert.ok(ballOffset > 2.2, `heavy CUT total ball separation should exceed 2.2m, got ${ballOffset}`);

  // After exposure timer expires, ballExposed and isHeavyTouch clear
  striker.update(0.25, 0);
  assert.equal(striker.getState().ballExposed, false);
  assert.equal(striker.getState().isHeavyTouch, false);

  // setupFreeKickSpot sets stationary spot and resets touch fields
  striker.triggerGesture({ type: 'CUT', direction: 1, touchStrength: 1.2 });
  striker.setupFreeKickSpot({ x: -2.5, distance: 21, gkX: 1.45 });
  const fkState = striker.getState();
  assert.equal(fkState.x, -2.5);
  assert.equal(fkState.z, DEFAULT_PITCH.goalZ + 21);
  assert.equal(fkState.vx, 0);
  assert.equal(fkState.vz, 0);
  assert.equal(fkState.ballExposed, false);
  assert.equal(fkState.isHeavyTouch, false);
  assert.equal(fkState.touchStrength, 0.65);
  striker.update(0.4, 1.45);
  assert.equal(striker.getState().z, DEFAULT_PITCH.goalZ + 21);
});

test('DefenderLineAI PRESSER commits straight-line slide tackle, steals with slide_tackle, and reports slideDodged when beaten', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);

  // PRESSER starts at (0.4, 16); striker approaches from (0.4, 21) -> dz = 5.0 (in 1.8..6.4)
  const approachState = {
    x: 0.4,
    z: 21.0,
    vx: 0,
    vz: -8.2,
    skill: 'NONE',
    hasShot: false,
    isCharging: false,
    ballExposed: false,
    ballTarget: { x: 0.4, z: 19.75 },
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 1.0,
  };

  ai.update(1 / 60, approachState, false);
  const presserCommit = ai.getDefenders()[0];
  assert.equal(presserCommit.sliding, true, 'PRESSER should commit to slide tackle');
  const initialAngle = Math.atan2(presserCommit.vx, presserCommit.vz);

  // Even when striker cuts sharply sideways, slide velocity angle stays locked straight-line
  const sideCutState = {
    ...approachState,
    x: 4.5,
    skill: 'CUT',
    ballTarget: { x: 5.0, z: 19.75 },
    lastSkillTime: 1.01,
    lastSkillType: 'CUT',
    elapsed: 1.05,
  };
  ai.update(1 / 60, sideCutState, false);
  const presserLocked = ai.getDefenders()[0];
  assert.equal(presserLocked.sliding, true);
  const lockedAngle = Math.atan2(presserLocked.vx, presserLocked.vz);
  assert.ok(
    Math.abs(lockedAngle - initialAngle) < 1e-6,
    `slide angle should remain locked (${initialAngle} vs ${lockedAngle})`
  );

  // Dodge past the committed slide -> dodged event includes slideDodged: true
  const dodgeEvents = ai.update(
    1 / 60,
    { ...sideCutState, z: presserLocked.z - 1.2, ballTarget: { x: 5.0, z: presserLocked.z - 2.4 } },
    false
  );
  const dodge = dodgeEvents.find((e) => e.type === 'dodged' && e.defender.id === 'def-1');
  assert.ok(dodge, 'expected dodged event when passing committed slider');
  assert.equal(dodge.slideDodged, true);

  // Fresh wave: no magic CUT invulnerability when ball/striker stays in the slide path
  ai.spawnWave(1);
  let tackleEvent = null;
  const straightCut = {
    ...approachState,
    skill: 'CUT',
    lastSkillTime: 1.0,
    lastSkillType: 'CUT',
  };
  for (let i = 0; i < 30; i += 1) {
    const stepState = {
      ...straightCut,
      z: 21.0 - i * 0.14,
      ballTarget: { x: 0.4, z: 19.75 - i * 0.14 },
      elapsed: 1.0 + i * (1 / 60),
    };
    const events = ai.update(1 / 60, stepState, false);
    const hit = events.find((e) => e.type === 'tackled');
    if (hit) {
      tackleEvent = hit;
      break;
    }
  }
  assert.ok(tackleEvent, 'expected sliding PRESSER to steal even during CUT');
  assert.equal(tackleEvent.reason, 'slide_tackle');
});

test('DefenderLineAI active defender steals exposed heavy-touch ball with reason heavy_touch', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);
  // Mark PRESSER beaten so we test standing active MARKER at (-1.6, 2)
  ai.defenders[0].beaten = true;

  const events = ai.update(
    0.016,
    {
      x: -1.6,
      z: 5.0, // striker is 3.0m away (safe from standing tackle), but heavy touch ball is exposed near MARKER
      vx: 0,
      vz: -8.2,
      skill: 'CUT',
      hasShot: false,
      isCharging: false,
      ballExposed: true,
      ballTarget: { x: -1.6, z: 2.8 }, // < 1.22m from MARKER at z=2
      lastSkillTime: 1.0,
      lastSkillType: 'CUT',
      elapsed: 1.15,
    },
    false
  );

  const steal = events.find((e) => e.type === 'tackled');
  assert.ok(steal, 'active defender should steal exposed heavy-touch ball');
  assert.equal(steal.reason, 'heavy_touch');
  assert.equal(steal.defender.role, 'MARKER');
});

test('DefenderLineAI spawnFreeKick creates jumping FK_WALL and far-post GK with zero tackles', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  const fk = ai.spawnFreeKick({ strikerX: -2.5, distance: 21, wallCount: 3 });

  assert.equal(fk.isSpecialWave, null);
  assert.equal(fk.defenders.length, 3);
  for (const d of fk.defenders) {
    assert.equal(d.role, 'BLOCKER');
    assert.equal(d.wallRole, 'FK_WALL');
    assert.equal(d.active, true);
    assert.equal(d.jumping, false);
    assert.equal(d.y, 0);
  }
  // Right-side strikerX flips GK to left far post; negative strikerX keeps GK on +1.45
  assert.equal(fk.goalkeeper.x, 1.45);
  assert.equal(fk.goalkeeper.angleClosing, false);
  assert.equal(fk.goalkeeper.blockWidth, 1.18);

  // Wall defenders stand ~0.95m apart shoulder-to-shoulder
  const spacing = Math.hypot(
    fk.defenders[1].x - fk.defenders[0].x,
    fk.defenders[1].z - fk.defenders[0].z
  );
  assert.ok(Math.abs(spacing - 0.95) < 0.05, `expected ~0.95m wall spacing, got ${spacing}`);

  // Before shot: zero tackles/dodges even overlapping the wall, GK holds far post
  const overlapStriker = {
    x: fk.defenders[1].x,
    z: fk.defenders[1].z - 2.0,
    vx: 0,
    vz: 0,
    skill: 'NONE',
    hasShot: false,
    ballExposed: true,
    ballTarget: { x: fk.defenders[1].x, z: fk.defenders[1].z },
    lastSkillTime: -99,
    lastSkillType: 'NONE',
    elapsed: 0.5,
  };
  const preEvents = ai.update(0.1, overlapStriker, false);
  assert.equal(preEvents.length, 0);
  assert.equal(ai.getGoalkeeper().x, 1.45);
  assert.equal(ai.getGoalkeeper().rushActive, false);
  assert.equal(ai.getGoalkeeper().angleClosing, false);

  // Fire free kick shot -> wall jumps above 0.5m then lands back at 0
  ai.onShotFired(-2.5, DEFAULT_PITCH.goalZ + 21, 0.75, 26, 0, -0.3);
  assert.equal(ai.gk.reactionTimer, 0.29);
  assert.equal(ai.gk.diveSpeed, 3.85);
  const jumpingNow = ai.getDefenders();
  assert.ok(jumpingNow.every((d) => d.jumping === true));

  const midEvents = ai.update(0.275, { ...overlapStriker, hasShot: true }, true);
  assert.equal(midEvents.length, 0);
  const peakWall = ai.getDefenders();
  for (const d of peakWall) {
    assert.equal(d.jumping, true);
    assert.ok(d.y > 0.5, `expected FK wall peak y > 0.5, got ${d.y}`);
  }

  ai.update(0.275, { ...overlapStriker, hasShot: true }, true);
  const landedWall = ai.getDefenders();
  for (const d of landedWall) {
    assert.equal(d.jumping, false);
    assert.equal(d.y, 0);
  }

  // Positive strikerX places GK on left far post (-1.45) and clamps wallCount to 4
  const fkRight = ai.spawnFreeKick({ strikerX: 3.0, distance: 24, wallCount: 6 });
  assert.equal(fkRight.defenders.length, 4);
  assert.equal(fkRight.goalkeeper.x, -1.45);
});

test('ScoreComboManager recordFreeKickGoal grants >= 1200, applies bonuses, heals 1 heart, and keeps wave unchanged', () => {
  const store = new LeaderboardStore(createMemoryStorage());
  store.addEntry({ name: 'PRO', score: 2000, wave: 3, maxCombo: 4, longestGoal: 25 });

  const mgr = new ScoreComboManager(store);
  mgr.startNewGame('CURVER');
  mgr.wave = 4;
  mgr.recordMiss('WIDE'); // hearts: 3 -> 2

  const plainFk = mgr.recordFreeKickGoal({
    distance: 21,
    curve: 0,
    topCorner: false,
    postAndIn: false,
    contactGrade: 'CLEAN',
  });
  assert.equal(plainFk.points, 1200);
  assert.equal(plainFk.healedHeart, true);
  assert.equal(plainFk.beatRecordNow, false);
  assert.equal(mgr.hearts, 3);
  assert.equal(mgr.wave, 4, 'free kick goal must not increment wave');
  assert.equal(mgr.goalsScored, 1);
  assert.equal(mgr.longestGoal, 21);

  // Full-bonus free kick while already full hearts -> no heal, crosses record mid-run
  const curlFk = mgr.recordFreeKickGoal({
    distance: 27,
    curve: 0.65,
    topCorner: true,
    postAndIn: true,
    contactGrade: 'PURE',
  });
  // 1200 + 300 (curve) + 350 (topCorner) + 400 (postAndIn) + 300 (PURE) + 150 ((27-22)*30) = 2700
  assert.equal(curlFk.points, 2700);
  assert.equal(curlFk.healedHeart, false);
  assert.equal(curlFk.beatRecordNow, true);
  assert.equal(mgr.hearts, 3);
  assert.equal(mgr.wave, 4, 'free kick goal must still leave wave unchanged');
  assert.equal(mgr.goalsScored, 2);
  assert.equal(mgr.longestGoal, 27);
  assert.equal(mgr.score, 3900);
});

test('TAP_TOUCH shifts tightly sideways, bursts forward (double-tap exposes ball), counters standing PRESSER, and awards score', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  striker.x = 0;
  striker.z = 10;

  // Side tap shifts tightly 1.15m with ballExposed false
  const leftRes = striker.triggerGesture({ type: 'TAP_TOUCH', direction: -1 });
  assert.equal(leftRes.accepted, true);
  assert.equal(leftRes.skill, 'TAP_TOUCH');
  assert.equal(leftRes.direction, -1);
  assert.ok(Math.abs(striker.targetX - -1.15) < 1e-6);
  striker.update(0.1, 0);
  assert.equal(striker.getState().ballExposed, false);
  assert.equal(striker.getState().skill, 'TAP_TOUCH');

  // Center tap boosts forward speed; single tap stays safe, rapid double forward tap exposes ball
  const normal = new AutoRunStriker(DEFAULT_PITCH);
  normal.update(0.1, 0);
  const normalVz = normal.getState().vz;

  striker.reset(1);
  const push1 = striker.triggerGesture({ type: 'TAP_TOUCH', direction: 0 });
  assert.equal(push1.rapidForward, false);
  striker.update(0.1, 0);
  assert.ok(striker.getState().vz < normalVz * 1.2, `expected forward burst vz, got ${striker.getState().vz} vs ${normalVz}`);
  assert.equal(striker.getState().ballExposed, false);

  const push2 = striker.triggerGesture({ type: 'TAP_TOUCH', direction: 0 });
  assert.equal(push2.rapidForward, true);
  assert.equal(striker.getState().ballExposed, true);

  // Standing PRESSER is countered during TAP_TOUCH
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);
  const events = ai.update(
    0.016,
    {
      x: 0.4,
      z: 16,
      vx: 0,
      vz: -8,
      skill: 'TAP_TOUCH',
      skillProgress: 0.4,
      skillDir: 1,
      hasShot: false,
      ballExposed: false,
      lastSkillTime: 0.2,
      lastSkillType: 'TAP_TOUCH',
      elapsed: 0.25,
    },
    false
  );
  assert.equal(events.filter((e) => e.type === 'tackled').length, 0);

  // ScoreComboManager awards SCORE_TABLE.TAP_TOUCH (100)
  assert.equal(SCORE_TABLE.TAP_TOUCH, 100);
  const mgr = new ScoreComboManager(new LeaderboardStore(createMemoryStorage()));
  mgr.startNewGame('TAPPER');
  const dodgeRes = mgr.recordDodge({ skill: 'TAP_TOUCH' });
  assert.equal(dodgeRes.points, 100);
});

test('applyPhantomStun ignores PRESSER and MARKER (and sliding defenders) and only stuns each BLOCKER once', () => {
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);

  // PRESSER at (0.4, 16) ahead of striker at (0.4, 21) -> ignored
  assert.deepEqual(ai.applyPhantomStun(0.4, 21, 1), []);
  // MARKER at (-1.6, 2) ahead of striker at (-1.6, 7) -> ignored
  assert.deepEqual(ai.applyPhantomStun(-1.6, 7, 1), []);

  // Sliding BLOCKER -> ignored
  ai.defenders[2].sliding = true;
  assert.deepEqual(ai.applyPhantomStun(0.8, -6, 1), []);
  ai.defenders[2].sliding = false;

  // Normal unused BLOCKER -> stunned once
  assert.deepEqual(ai.applyPhantomStun(0.8, -6, 1), ['def-3']);
  assert.equal(ai.defenders[2].phantomUsed, true);

  // Wait out stun timer; second Phantom against same BLOCKER is ignored
  ai.defenders[2].stunTimer = 0;
  assert.deepEqual(ai.applyPhantomStun(0.8, -6, -1), []);
});

test('sloppy scribble PHANTOM, skill cooldowns, and rapid CUT spam expose ball, fatigue striker, and allow defender tackles', () => {
  const striker = new AutoRunStriker(DEFAULT_PITCH);
  const ai = new DefenderLineAI(DEFAULT_PITCH);
  ai.spawnWave(1);
  // Place striker 6m ahead of BLOCKER at (0.8, -11)
  striker.x = 0.8;
  striker.z = -5.0;

  // 1. Sloppy scribble PHANTOM exposes ball, sets dribbleFatigued, does not stun
  const sloppyRes = striker.triggerGesture({ type: 'PHANTOM_DRIBBLE', firstDir: 1, sloppy: true }, ai);
  assert.equal(sloppyRes.sloppy, true);
  assert.deepEqual(sloppyRes.stunnedIds, []);
  assert.equal(striker.getState().ballExposed, true);
  assert.equal(striker.getState().dribbleFatigued, true);
  assert.equal(ai.defenders[2].stunTimer, 0);

  // Ensure dribble target offset stays forward (non-negative sine envelope) during >0.24s exposure
  striker.update(0.1, 0);
  const targetAhead = striker.z - striker.getState().ballTarget.z;
  assert.ok(targetAhead > 1.3, `expected ball exposed forward >1.3m, got ${targetAhead}`);

  // Defender steals exposed ball with heavy_touch
  const stealEvents = ai.update(
    0.016,
    { ...striker.getState(), z: ai.defenders[2].z + 1.0, ballTarget: { x: ai.defenders[2].x, z: ai.defenders[2].z + 0.5 } },
    false
  );
  const heavySteal = stealEvents.find((e) => e.type === 'tackled');
  assert.ok(heavySteal, 'expected active defender to tackle exposed scribble ball');
  assert.equal(heavySteal.reason, 'heavy_touch');

  // 2. Back-to-back PHANTOM and MARSEILLE hit cooldowns
  striker.reset(1);
  ai.spawnWave(1);
  striker.x = 0.8;
  striker.z = -5.0;
  const p1 = striker.triggerGesture({ type: 'PHANTOM_DRIBBLE', firstDir: 1 }, ai);
  assert.deepEqual(p1.stunnedIds, ['def-3']);
  striker.update(0.2, 0);
  const p2 = striker.triggerGesture({ type: 'PHANTOM_DRIBBLE', firstDir: -1 }, ai);
  assert.equal(p2.onCooldown, true);
  assert.deepEqual(p2.stunnedIds, []);
  assert.equal(striker.getState().ballExposed, true);
  assert.equal(striker.getState().dribbleFatigued, true);

  striker.reset(1);
  const m1 = striker.triggerGesture({ type: 'MARSEILLE_TURN', spinDir: 1 });
  assert.equal(m1.onCooldown, undefined);
  striker.update(0.2, 0);
  const m2 = striker.triggerGesture({ type: 'MARSEILLE_TURN', spinDir: -1 });
  assert.equal(m2.onCooldown, true);
  assert.equal(striker.getState().ballExposed, true);
  assert.equal(striker.getState().dribbleFatigued, true);

  // 3. 3rd rapid CUT within 1.2s triggers spamPenalty and exposes ball
  striker.reset(1);
  assert.equal(striker.triggerGesture({ type: 'CUT', direction: 1, touchStrength: 0.5 }).spamPenalty, undefined);
  striker.update(0.25, 0);
  assert.equal(striker.triggerGesture({ type: 'CUT', direction: -1, touchStrength: 0.5 }).spamPenalty, undefined);
  striker.update(0.25, 0);
  const c3 = striker.triggerGesture({ type: 'CUT', direction: 1, touchStrength: 0.5 });
  assert.equal(c3.spamPenalty, true);
  assert.equal(striker.getState().ballExposed, true);
  assert.equal(striker.getState().dribbleFatigued, true);
});

test('ScoreComboManager prevents repeated Golden Wave heart-heal on retries, full hearts, and back-to-back Free Kick Bonus heal', () => {
  const mgr = new ScoreComboManager(new LeaderboardStore(createMemoryStorage()));
  mgr.startNewGame('TEST');

  // 1. Full hearts (3/3) at Wave 3 -> not eligible
  mgr.wave = 3;
  assert.equal(mgr.isGoldenHealEligible(3), false);
  assert.equal(mgr.getSnapshot().goldenHealEligible, false);

  // 2. Dying on Wave 3 disables Golden heal on retry of Wave 3
  mgr.recordMiss('WIDE'); // hearts 3 -> 2, goldenFailedWave = 3
  assert.equal(mgr.hearts, 2);
  assert.equal(mgr.goldenFailedWave, 3);
  assert.equal(mgr.isGoldenHealEligible(3), false);
  const retryGoal = mgr.recordGoal({ distance: 20, isSpecialWave: 'GOLDEN' });
  assert.equal(retryGoal.healedHeart, false);
  assert.equal(retryGoal.hearts, 2);

  // 3. Healing in Free Kick Bonus after Wave 2 (wave already incremented to 3) blocks Golden heal on Wave 3
  mgr.startNewGame('TEST');
  mgr.recordGoal({ distance: 18 }); // wave 1 -> 2
  mgr.recordMiss('SAVED'); // hearts 3 -> 2 (wave 2)
  mgr.recordMiss('SAVED'); // hearts 2 -> 1 (wave 2)
  mgr.recordGoal({ distance: 18 }); // wave 2 -> 3
  const fkHeal = mgr.recordFreeKickGoal({ distance: 21, curve: 0.5 });
  assert.equal(fkHeal.healedHeart, true);
  assert.equal(mgr.hearts, 2);
  assert.equal(mgr.lastHealedWave, 3);
  assert.equal(mgr.isGoldenHealEligible(3), false);

  const w3Miss1 = mgr.recordMiss('TACKLED'); // hearts 2 -> 1
  assert.equal(w3Miss1.gameOver, false);
  assert.equal(mgr.isGoldenHealEligible(3), false);
  const w3Miss2 = mgr.recordMiss('TACKLED'); // hearts 1 -> 0
  assert.equal(w3Miss2.gameOver, true);

  // 4. Missing Free Kick Bonus after Wave 2 keeps Wave 3 1st attempt eligible to heal once
  mgr.startNewGame('TEST');
  mgr.recordGoal({ distance: 18 }); // wave 1 -> 2
  mgr.recordMiss('WIDE'); // hearts 3 -> 2
  mgr.recordMiss('WIDE'); // hearts 2 -> 1
  mgr.recordGoal({ distance: 18 }); // wave 2 -> 3 (FK bonus missed, no heal)
  assert.equal(mgr.wave, 3);
  assert.equal(mgr.hearts, 1);
  assert.equal(mgr.isGoldenHealEligible(3), true);
  const w3Golden = mgr.recordGoal({ distance: 20, isSpecialWave: 'GOLDEN' });
  assert.equal(w3Golden.healedHeart, true);
  assert.equal(w3Golden.hearts, 2);
  assert.equal(w3Golden.wave, 4);
});

test('evaluateShotForm grades PURE curved goal, WHIFF, overcharge, midDwell, short follow-through, and center save', () => {
  // 1. PURE curved goal -> S / S+ with high axes and praise tip
  const pureGoal = evaluateShotForm(
    {
      contactGrade: 'PURE',
      curve: -0.65,
      aimOffset: 0.45,
      impact: {
        u: 0.35,
        v: -0.05,
        quality: 96,
        holdMs: 420,
        midDwellMs: 18,
        followThrough: 0.92,
        loftDeg: 13,
        spinRpm: -780,
        speedKmh: 108,
        overcharged: false,
      },
    },
    { type: 'goal', topCorner: true }
  );
  assert.ok(pureGoal.letter === 'S' || pureGoal.letter === 'S+', `expected S/S+, got ${pureGoal.letter} (${pureGoal.score})`);
  assert.equal(pureGoal.tier, 's');
  assert.equal(pureGoal.axes.length, 4);
  assert.ok(pureGoal.axes.every((a) => a.value >= 88));
  assert.match(pureGoal.tip, /감아차기/);

  // 2. WHIFF -> D / 0
  const whiff = evaluateShotForm(
    { contactGrade: 'WHIFF', impact: { quality: 0, holdMs: 100, midDwellMs: 0, followThrough: 0 } },
    { type: 'whiff' }
  );
  assert.equal(whiff.letter, 'D');
  assert.equal(whiff.score, 0);
  assert.equal(whiff.tier, 'c');
  assert.match(whiff.tip, /공 아래/);

  // 3. Overcharged backswing (>780ms)
  const overcharged = evaluateShotForm(
    {
      contactGrade: 'CLEAN',
      impact: {
        u: 0.2,
        v: 0,
        quality: 72,
        holdMs: 920,
        midDwellMs: 25,
        followThrough: 0.78,
        loftDeg: 22,
        spinRpm: -200,
        speedKmh: 92,
        overcharged: true,
      },
    },
    { type: 'wide' }
  );
  const timingAxis = overcharged.axes.find((a) => a.key === 'timing');
  assert.ok(timingAxis.value <= 46, `expected low timing score on overcharge, got ${timingAxis.value}`);
  assert.match(overcharged.tip, /백스윙/);

  // 4. Mid-stroke dwell (>125ms)
  const dwell = evaluateShotForm(
    {
      contactGrade: 'MISHIT',
      impact: {
        u: 0.3,
        v: 0.1,
        quality: 52,
        holdMs: 300,
        midDwellMs: 185,
        followThrough: 0.7,
        loftDeg: 9,
        spinRpm: -150,
        speedKmh: 76,
        overcharged: false,
      },
    },
    { type: 'saved' }
  );
  const swingAxis = dwell.axes.find((a) => a.key === 'swing');
  assert.ok(swingAxis.value < 60, `expected penalized swing score, got ${swingAxis.value}`);
  assert.match(dwell.tip, /멈췄/);

  // 5. Short follow-through (<0.55)
  const shortFollow = evaluateShotForm(
    {
      contactGrade: 'CLEAN',
      impact: {
        u: 0.1,
        v: 0,
        quality: 76,
        holdMs: 350,
        midDwellMs: 20,
        followThrough: 0.4,
        loftDeg: 10,
        spinRpm: 0,
        speedKmh: 84,
        overcharged: false,
      },
    },
    { type: 'saved' }
  );
  const followAxis = shortFollow.axes.find((a) => a.key === 'follow');
  assert.ok(followAxis.value < 55, `expected low follow-through, got ${followAxis.value}`);
  assert.match(shortFollow.tip, /팔로스루/);

  // 6. Straight center saved shot -> corner/curve coaching tip
  const centerSave = evaluateShotForm(
    {
      contactGrade: 'CLEAN',
      curve: 0,
      aimOffset: 0.05,
      impact: {
        u: 0.04,
        v: 0,
        quality: 84,
        holdMs: 320,
        midDwellMs: 20,
        followThrough: 0.85,
        loftDeg: 11,
        spinRpm: 40,
        speedKmh: 94,
        overcharged: false,
      },
    },
    { type: 'saved' }
  );
  assert.match(centerSave.tip, /코너/);
});



