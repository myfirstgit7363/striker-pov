import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeImpactStroke,
  classifyStroke,
  GestureRecognizer,
  SHOT_STYLES,
} from '../src/engine/GestureRecognizer.js';

function makeCircle(cx, cy, r, count = 24, dir = 1, startAngle = 0, arc = Math.PI * 2) {
  const pts = [];
  for (let i = 0; i <= count; i++) {
    const a = startAngle + dir * (arc * (i / count));
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, t: i * 16 });
  }
  return pts;
}

function makeLine(x0, y0, x1, y1, steps = 10) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, t: i * 16 });
  }
  return pts;
}

function makeBowedUp(x0, y0, x1, y1, bowMidX, steps = 16) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const baseX = x0 + (x1 - x0) * t;
    const baseY = y0 + (y1 - y0) * t;
    const arch = Math.sin(t * Math.PI) * bowMidX;
    pts.push({ x: baseX + arch, y: baseY, t: i * 14 });
  }
  return pts;
}

test('circular clockwise and counter-clockwise strokes classify as MARSEILLE_TURN', () => {
  const cw = classifyStroke(makeCircle(200, 300, 50, 24, 1));
  assert.deepEqual(cw, { type: 'MARSEILLE_TURN', spinDir: 1 });

  const ccw = classifyStroke(makeCircle(200, 300, 50, 24, -1));
  assert.deepEqual(ccw, { type: 'MARSEILLE_TURN', spinDir: -1 });
});

test('three-quarter oval stroke still classifies as MARSEILLE_TURN', () => {
  const oval = [];
  for (let i = 0; i <= 18; i++) {
    const a = (Math.PI * 1.5 * i) / 18;
    oval.push({ x: 200 + Math.cos(a) * 60, y: 300 + Math.sin(a) * 40, t: i * 15 });
  }
  const result = classifyStroke(oval);
  assert.equal(result?.type, 'MARSEILLE_TURN');
  assert.equal(result?.spinDir, 1);
});

test('horizontal left and right swipes classify as CUT', () => {
  const left = classifyStroke(makeLine(260, 320, 140, 315, 8));
  assert.equal(left?.type, 'CUT');
  assert.equal(left?.direction, -1);
  assert.equal(typeof left?.touchStrength, 'number');
  assert.equal(typeof left?.isHeavyTouch, 'boolean');

  const right = classifyStroke(makeLine(140, 320, 260, 325, 8));
  assert.equal(right?.type, 'CUT');
  assert.equal(right?.direction, 1);
  assert.equal(typeof right?.touchStrength, 'number');
  assert.equal(typeof right?.isHeavyTouch, 'boolean');
});

test('CUT scales touchStrength and isHeavyTouch by drag length and speed', () => {
  const shortCut = classifyStroke(makeTimedLine(150, 320, 205, 320, 5, 32)); // dx=55 in 160ms
  assert.equal(shortCut?.type, 'CUT');
  assert.equal(shortCut?.direction, 1);
  assert.ok(
    shortCut.touchStrength >= 0.35 && shortCut.touchStrength < 0.75,
    `expected short CUT touchStrength < 0.75, got ${shortCut.touchStrength}`
  );
  assert.equal(shortCut.isHeavyTouch, false);

  const heavyCut = classifyStroke(makeTimedLine(100, 320, 310, 320, 8, 20)); // dx=210 in 160ms
  assert.equal(heavyCut?.type, 'CUT');
  assert.equal(heavyCut?.direction, 1);
  assert.ok(
    heavyCut.touchStrength >= 0.92 && heavyCut.touchStrength <= 1.35,
    `expected heavy CUT touchStrength >= 0.92, got ${heavyCut.touchStrength}`
  );
  assert.equal(heavyCut.isHeavyTouch, true);

  // Missing timestamps fall back to 160ms cleanly
  const noTimeHeavy = classifyStroke([
    { x: 310, y: 320 },
    { x: 205, y: 320 },
    { x: 100, y: 320 },
  ]);
  assert.equal(noTimeHeavy?.type, 'CUT');
  assert.equal(noTimeHeavy?.direction, -1);
  assert.ok(noTimeHeavy.touchStrength >= 0.92);
  assert.equal(noTimeHeavy.isHeavyTouch, true);
});

test('single horizontal zigzag stroke classifies as PHANTOM_DRIBBLE', () => {
  const rightThenLeft = [
    ...makeLine(150, 300, 230, 295, 5),
    ...makeLine(230, 295, 145, 290, 5).slice(1),
  ];
  assert.deepEqual(classifyStroke(rightThenLeft), {
    type: 'PHANTOM_DRIBBLE',
    firstDir: 1,
  });

  const leftThenRight = [
    ...makeLine(230, 300, 150, 305, 5),
    ...makeLine(150, 305, 240, 310, 5).slice(1),
  ];
  assert.deepEqual(classifyStroke(leftThenRight), {
    type: 'PHANTOM_DRIBBLE',
    firstDir: -1,
  });

  // 4+ alternating legs (frantic horizontal scribble) marks sloppy: true
  const scribble = [
    ...makeLine(240, 300, 140, 302, 4),
    ...makeLine(140, 302, 245, 298, 4).slice(1),
    ...makeLine(245, 298, 135, 301, 4).slice(1),
    ...makeLine(135, 301, 250, 299, 4).slice(1),
  ];
  assert.deepEqual(classifyStroke(scribble), {
    type: 'PHANTOM_DRIBBLE',
    firstDir: -1,
    sloppy: true,
  });
});

test('rapid opposite two-swipe within 300ms classifies as PHANTOM_DRIBBLE', () => {
  const firstCut = classifyStroke(makeLine(220, 300, 120, 300, 6), null, 1000);
  assert.equal(firstCut?.type, 'CUT');
  assert.equal(firstCut?.direction, -1);

  const secondRapid = classifyStroke(
    makeLine(120, 300, 220, 300, 6),
    { direction: firstCut.direction, time: 1000 },
    1300
  );
  assert.deepEqual(secondRapid, { type: 'PHANTOM_DRIBBLE', firstDir: -1 });

  // Outside 420ms window falls back to a normal CUT
  const secondLate = classifyStroke(
    makeLine(120, 300, 220, 300, 6),
    { direction: firstCut.direction, time: 1000 },
    1500
  );
  assert.equal(secondLate?.type, 'CUT');
  assert.equal(secondLate?.direction, 1);

  // Same direction within 300ms stays a normal CUT
  const sameDir = classifyStroke(
    makeLine(220, 300, 120, 300, 6),
    { direction: firstCut.direction, time: 1000 },
    1250
  );
  assert.equal(sameDir?.type, 'CUT');
  assert.equal(sameDir?.direction, -1);
});

test('straight upward swipe classifies as SHOOT with curve === 0', () => {
  const straight = classifyStroke(makeLine(200, 460, 204, 240, 12));
  assert.deepEqual(straight, {
    type: 'SHOOT',
    curve: 0,
    aimOffset: 0,
    shotStyle: 'ANGLE_CURL',
  });
});

test('up-right and bowed-right swipes classify as SHOOT with curve > 0', () => {
  const diagRight = classifyStroke(makeLine(200, 460, 340, 260, 12));
  assert.equal(diagRight?.type, 'SHOOT');
  assert.equal(diagRight?.aimOffset, 0);
  assert.equal(diagRight?.shotStyle, 'ANGLE_CURL');
  assert.ok(diagRight.curve > 0.3 && diagRight.curve <= 1, `expected positive curve, got ${diagRight?.curve}`);

  const bowedRight = classifyStroke(makeBowedUp(200, 460, 200, 240, 70, 16));
  assert.equal(bowedRight?.type, 'SHOOT');
  assert.equal(bowedRight?.aimOffset, 0);
  assert.equal(bowedRight?.shotStyle, 'ANGLE_CURL');
  assert.ok(bowedRight.curve > 0.3 && bowedRight.curve <= 1, `expected positive bow curve, got ${bowedRight?.curve}`);
});

test('up-left and bowed-left swipes classify as SHOOT with curve < 0', () => {
  const diagLeft = classifyStroke(makeLine(260, 460, 120, 260, 12));
  assert.equal(diagLeft?.type, 'SHOOT');
  assert.equal(diagLeft?.aimOffset, 0);
  assert.equal(diagLeft?.shotStyle, 'ANGLE_CURL');
  assert.ok(diagLeft.curve < -0.3 && diagLeft.curve >= -1, `expected negative curve, got ${diagLeft?.curve}`);

  const bowedLeft = classifyStroke(makeBowedUp(200, 460, 200, 240, -70, 16));
  assert.equal(bowedLeft?.type, 'SHOOT');
  assert.equal(bowedLeft?.aimOffset, 0);
  assert.equal(bowedLeft?.shotStyle, 'ANGLE_CURL');
  assert.ok(bowedLeft.curve < -0.3 && bowedLeft.curve >= -1, `expected negative bow curve, got ${bowedLeft?.curve}`);
});

test('SHOT_STYLES exports all 4 supported shot styles', () => {
  assert.deepEqual(SHOT_STYLES, ['ANGLE_CURL', 'ARC_DRAW', 'HOOK_FLICK', 'IMPACT_STRIKE']);
});

test('ARC_DRAW maps chord angle to aimOffset and opposite bow to curve', () => {
  const opts = { shotStyle: 'ARC_DRAW' };

  const diagRight = classifyStroke(makeLine(200, 460, 340, 260, 12), null, 0, opts);
  assert.equal(diagRight?.type, 'SHOOT');
  assert.equal(diagRight?.shotStyle, 'ARC_DRAW');
  assert.ok(diagRight.aimOffset > 0.3 && diagRight.aimOffset <= 1, `expected positive aimOffset, got ${diagRight?.aimOffset}`);
  assert.equal(diagRight.curve, 0);

  const diagLeft = classifyStroke(makeLine(260, 460, 120, 260, 12), null, 0, opts);
  assert.equal(diagLeft?.type, 'SHOOT');
  assert.equal(diagLeft?.shotStyle, 'ARC_DRAW');
  assert.ok(diagLeft.aimOffset < -0.3 && diagLeft.aimOffset >= -1, `expected negative aimOffset, got ${diagLeft?.aimOffset}`);
  assert.equal(diagLeft.curve, 0);

  // '(' arc bows left (bowX < 0) -> curls right (curve > 0)
  const leftBow = classifyStroke(makeBowedUp(200, 460, 200, 240, -55, 16), null, 0, opts);
  assert.equal(leftBow?.type, 'SHOOT');
  assert.equal(leftBow?.shotStyle, 'ARC_DRAW');
  assert.equal(leftBow.aimOffset, 0);
  assert.ok(leftBow.curve > 0.5 && leftBow.curve <= 1, `expected positive curve for '(' arc, got ${leftBow?.curve}`);

  // ')' arc bows right (bowX > 0) -> curls left (curve < 0)
  const rightBow = classifyStroke(makeBowedUp(200, 460, 200, 240, 55, 16), null, 0, opts);
  assert.equal(rightBow?.type, 'SHOOT');
  assert.equal(rightBow?.shotStyle, 'ARC_DRAW');
  assert.equal(rightBow.aimOffset, 0);
  assert.ok(rightBow.curve < -0.5 && rightBow.curve >= -1, `expected negative curve for ')' arc, got ${rightBow?.curve}`);
});

test('HOOK_FLICK maps stem to aimOffset and late hook to curve without misclassifying as CUT', () => {
  const opts = { shotStyle: 'HOOK_FLICK' };

  const straightUp = classifyStroke(makeLine(200, 460, 200, 240, 16), null, 0, opts);
  assert.deepEqual(straightUp, {
    type: 'SHOOT',
    curve: 0,
    aimOffset: 0,
    shotStyle: 'HOOK_FLICK',
  });

  // Straight up stem then sharp wide horizontal hook right at the top (|dx|=130 > |dy|=95 * 1.05)
  const rightHook = [
    ...makeLine(200, 420, 200, 330, 11),
    ...makeLine(200, 330, 330, 325, 8).slice(1),
  ];
  const rightRes = classifyStroke(rightHook, null, 0, opts);
  assert.equal(rightRes?.type, 'SHOOT', `expected SHOOT instead of ${rightRes?.type}`);
  assert.equal(rightRes?.shotStyle, 'HOOK_FLICK');
  assert.equal(rightRes.aimOffset, 0);
  assert.ok(rightRes.curve > 0.5 && rightRes.curve <= 1, `expected positive curve, got ${rightRes?.curve}`);

  // Straight up stem then late hook left
  const leftHook = [
    ...makeLine(260, 420, 260, 330, 11),
    ...makeLine(260, 330, 130, 325, 8).slice(1),
  ];
  const leftRes = classifyStroke(leftHook, null, 0, opts);
  assert.equal(leftRes?.type, 'SHOOT', `expected SHOOT instead of ${leftRes?.type}`);
  assert.equal(leftRes?.shotStyle, 'HOOK_FLICK');
  assert.equal(leftRes.aimOffset, 0);
  assert.ok(leftRes.curve < -0.5 && leftRes.curve >= -1, `expected negative curve, got ${leftRes?.curve}`);

  // Angled up-right stem with late left hook gives positive aimOffset and negative curve
  const angledHook = [
    ...makeLine(200, 460, 270, 340, 11),
    ...makeLine(270, 340, 250, 250, 8).slice(1),
  ];
  const angledRes = classifyStroke(angledHook, null, 0, opts);
  assert.equal(angledRes?.type, 'SHOOT');
  assert.equal(angledRes?.shotStyle, 'HOOK_FLICK');
  assert.ok(angledRes.aimOffset > 0.3, `expected positive aimOffset, got ${angledRes?.aimOffset}`);
  assert.ok(angledRes.curve < -0.3, `expected negative curve, got ${angledRes?.curve}`);
});

test('GestureRecognizer validates shotStyle via constructor, setShotStyle, getShotStyle, and keyboard shots', () => {
  const received = [];
  const gr = new GestureRecognizer(null, (g) => received.push(g));
  assert.equal(gr.getShotStyle(), 'ANGLE_CURL');

  gr.setShotStyle('ARC_DRAW');
  assert.equal(gr.getShotStyle(), 'ARC_DRAW');

  gr.setShotStyle('HOOK_FLICK');
  assert.equal(gr.getShotStyle(), 'HOOK_FLICK');

  gr.setShotStyle('INVALID_STYLE');
  assert.equal(gr.getShotStyle(), 'HOOK_FLICK');

  // Keyboard shortcuts attach aimOffset: 0 and current shotStyle
  gr._handleKeyDown({ code: 'KeyW', repeat: false });
  gr._handleKeyDown({ code: 'KeyQ', repeat: false });
  gr._handleKeyDown({ code: 'KeyE', repeat: false });
  assert.deepEqual(received, [
    { type: 'SHOOT', curve: 0, aimOffset: 0, shotStyle: 'HOOK_FLICK' },
    { type: 'SHOOT', curve: -0.78, aimOffset: 0, shotStyle: 'HOOK_FLICK' },
    { type: 'SHOOT', curve: 0.78, aimOffset: 0, shotStyle: 'HOOK_FLICK' },
  ]);
  gr.destroy();

  const grInit = new GestureRecognizer(null, () => {}, { shotStyle: 'ARC_DRAW' });
  assert.equal(grInit.getShotStyle(), 'ARC_DRAW');
  grInit.destroy();

  const grFallback = new GestureRecognizer(null, () => {}, { shotStyle: 'NOPE' });
  assert.equal(grFallback.getShotStyle(), 'ANGLE_CURL');
  grFallback.destroy();
});

test('tiny taps or short drags return null', () => {
  assert.equal(classifyStroke([{ x: 100, y: 100 }]), null);
  assert.equal(classifyStroke(makeLine(100, 100, 115, 110, 4)), null);
});

test('GestureRecognizer can be imported and safely constructed/destroyed in Node without DOM', () => {
  const received = [];
  const gr = new GestureRecognizer(null, (g) => received.push(g));
  gr.setEnabled(false);
  gr.resize();
  gr.renderTrail(1 / 60);
  gr.destroy();
  assert.equal(received.length, 0);
});

function makeTimedLine(x0, y0, x1, y1, steps = 12, dtMs = 12, startT = 0) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    pts.push({
      x: x0 + (x1 - x0) * f,
      y: y0 + (y1 - y0) * f,
      t: startT + i * dtMs,
    });
  }
  return pts;
}

const BALL = { cx: 195, cy: 650, r: 64 };

test('IMPACT_STRIKE PURE fast smooth strike through ball center', () => {
  const stroke = makeTimedLine(BALL.cx, BALL.cy + 110, BALL.cx, BALL.cy - 150, 12, 12);
  const res = analyzeImpactStroke(stroke, BALL, 0);

  assert.equal(res.type, 'SHOOT');
  assert.equal(res.shotStyle, 'IMPACT_STRIKE');
  assert.equal(res.contactGrade, 'PURE');
  assert.ok(res.impact.radial < 0.3, `expected radial < 0.3, got ${res.impact.radial}`);
  assert.ok(res.impact.speedKmh > 80, `expected speedKmh > 80, got ${res.impact.speedKmh}`);
  assert.ok(
    res.impact.loftDeg >= 8 && res.impact.loftDeg <= 18,
    `expected mid-range loftDeg, got ${res.impact.loftDeg}`
  );
  assert.equal(res.impact.swingPoints.length, 14);
  assert.ok(
    Number.isInteger(res.impact.impactSampleIdx) &&
      res.impact.impactSampleIdx >= 0 &&
      res.impact.impactSampleIdx <= 13,
    `invalid impactSampleIdx: ${res.impact.impactSampleIdx}`
  );
  assert.equal(res.impact.overcharged, false);
});

test('IMPACT_STRIKE right-edge curls LEFT and left-edge curls RIGHT', () => {
  const rightEdgeX = BALL.cx + BALL.r * 0.58;
  const rightStrike = makeTimedLine(rightEdgeX, BALL.cy + 110, rightEdgeX, BALL.cy - 140, 12, 12);
  const rightRes = analyzeImpactStroke(rightStrike, BALL, 0);
  assert.ok(rightRes.impact.u > 0.45, `expected u > 0.45, got ${rightRes.impact.u}`);
  assert.ok(rightRes.curve < -0.25, `expected left curl (< -0.25), got ${rightRes.curve}`);

  const leftEdgeX = BALL.cx - BALL.r * 0.58;
  const leftStrike = makeTimedLine(leftEdgeX, BALL.cy + 110, leftEdgeX, BALL.cy - 140, 12, 12);
  const leftRes = analyzeImpactStroke(leftStrike, BALL, 0);
  assert.ok(leftRes.impact.u < -0.45, `expected u < -0.45, got ${leftRes.impact.u}`);
  assert.ok(leftRes.curve > 0.25, `expected right curl (> 0.25), got ${leftRes.curve}`);
});

test('IMPACT_STRIKE bottom-edge chips high and top-edge drives low', () => {
  // Bottom edge (hitY > cy -> v < 0): horizontal-ish upward graze ending near bottom of ball
  const bottomY = BALL.cy + BALL.r * 0.65;
  const bottomStrike = makeTimedLine(BALL.cx, bottomY + 60, BALL.cx, bottomY, 8, 10);
  const bottomRes = analyzeImpactStroke(bottomStrike, BALL, 0);
  assert.ok(bottomRes.impact.v < -0.5, `expected v < -0.5, got ${bottomRes.impact.v}`);
  assert.ok(bottomRes.loft > 7.5, `expected chip loft > 7.5, got ${bottomRes.loft}`);

  // Top edge (hitY < cy -> v > 0): start above center and drive straight up
  const topY = BALL.cy - BALL.r * 0.55;
  const topStrike = makeTimedLine(BALL.cx, topY, BALL.cx, topY - 140, 10, 10);
  const topRes = analyzeImpactStroke(topStrike, BALL, 0);
  assert.ok(topRes.impact.v > 0.45, `expected v > 0.45, got ${topRes.impact.v}`);
  assert.ok(topRes.loft < 3.8, `expected driven loft < 3.8, got ${topRes.loft}`);
});

test('IMPACT_STRIKE mid-stroke dwell downgrades to MISHIT while initial hold is excluded', () => {
  const dwellStroke = [
    { x: BALL.cx, y: BALL.cy + 110, t: 0 },
    { x: BALL.cx, y: BALL.cy + 75, t: 16 },
    { x: BALL.cx, y: BALL.cy + 40, t: 32 },
    // >180ms pause mid-stroke
    { x: BALL.cx, y: BALL.cy + 38, t: 235 },
    { x: BALL.cx, y: BALL.cy, t: 251 },
    { x: BALL.cx, y: BALL.cy - 45, t: 267 },
    { x: BALL.cx, y: BALL.cy - 95, t: 283 },
    { x: BALL.cx, y: BALL.cy - 145, t: 299 },
  ];
  const dwellRes = analyzeImpactStroke(dwellStroke, BALL, 0);
  assert.ok(
    dwellRes.impact.midDwellMs > 180,
    `expected midDwellMs > 180, got ${dwellRes.impact.midDwellMs}`
  );
  assert.equal(dwellRes.contactGrade, 'MISHIT');

  // Initial stationary hold directly on ball before fast flick should NOT count as mid-stroke dwell
  const heldOnBall = [
    { x: BALL.cx, y: BALL.cy, t: 0 },
    { x: BALL.cx, y: BALL.cy - 6, t: 500 },
    { x: BALL.cx, y: BALL.cy - 34, t: 516 },
    { x: BALL.cx, y: BALL.cy - 68, t: 532 },
    { x: BALL.cx, y: BALL.cy - 104, t: 548 },
    { x: BALL.cx, y: BALL.cy - 140, t: 564 },
  ];
  const heldRes = analyzeImpactStroke(heldOnBall, BALL, 500);
  assert.equal(heldRes.impact.midDwellMs, 0);
  assert.notEqual(heldRes.contactGrade, 'WHIFF');
  assert.ok(heldRes.impact.impactSpeedPxS >= 1200, `expected fast flick speed, got ${heldRes.impact.impactSpeedPxS}`);
});

test('IMPACT_STRIKE thin graze downgrades to MISHIT and off-ball swipe returns WHIFF', () => {
  const grazeX = BALL.cx + BALL.r * 1.15;
  const grazeStroke = makeTimedLine(grazeX, BALL.cy + 110, grazeX, BALL.cy - 140, 12, 12);
  const grazeRes = analyzeImpactStroke(grazeStroke, BALL, 0);
  assert.ok(
    Math.abs(grazeRes.impact.radial - 1.15) < 0.05,
    `expected radial ~1.15, got ${grazeRes.impact.radial}`
  );
  assert.equal(grazeRes.contactGrade, 'MISHIT');

  const offX = BALL.cx + BALL.r * 1.6;
  const offStroke = makeTimedLine(offX, BALL.cy + 110, offX, BALL.cy - 140, 12, 12);
  const whiffRes = analyzeImpactStroke(offStroke, BALL, 0);
  assert.ok(whiffRes.impact.radial > 1.5, `expected radial > 1.5, got ${whiffRes.impact.radial}`);
  assert.equal(whiffRes.contactGrade, 'WHIFF');
  assert.equal(whiffRes.speed, 5.5);
  assert.equal(whiffRes.loft, 1.3);
  assert.equal(whiffRes.curve, 0);
  assert.equal(whiffRes.impact.quality, 0);
  assert.equal(whiffRes.impact.speedKmh, 20);
  assert.equal(whiffRes.impact.loftDeg, 13);
  assert.equal(whiffRes.impact.spinRpm, 0);
  assert.equal(whiffRes.impact.swingPoints.length, 14);
});

test('IMPACT_STRIKE backswing hold boosts speed and overcharges past 780ms', () => {
  const stroke = makeTimedLine(BALL.cx, BALL.cy + 110, BALL.cx, BALL.cy - 150, 12, 12);
  const noHold = analyzeImpactStroke(stroke, BALL, 0);
  const charged = analyzeImpactStroke(stroke, BALL, 600);
  const over = analyzeImpactStroke(stroke, BALL, 900);

  assert.ok(
    charged.speed > noHold.speed + 5.0,
    `expected 600ms hold (${charged.speed}) to beat 0ms hold (${noHold.speed}) significantly`
  );
  assert.equal(charged.impact.overcharged, false);
  assert.equal(over.impact.overcharged, true);
  assert.equal(over.contactGrade, 'MISHIT');
  assert.ok(over.loft > charged.loft, 'overcharged strike should sky loft higher');
});

test('IMPACT_STRIKE still classifies CUT, MARSEILLE_TURN, and PHANTOM_DRIBBLE cleanly', () => {
  const opts = { shotStyle: 'IMPACT_STRIKE', ballBounds: BALL, holdMs: 0 };

  const cutLeft = classifyStroke(makeTimedLine(280, 500, 140, 495, 8, 16), null, 1000, opts);
  assert.equal(cutLeft?.type, 'CUT');
  assert.equal(cutLeft?.direction, -1);
  assert.equal(typeof cutLeft?.touchStrength, 'number');

  const cutRight = classifyStroke(makeTimedLine(140, 500, 280, 505, 8, 16), null, 1000, opts);
  assert.equal(cutRight?.type, 'CUT');
  assert.equal(cutRight?.direction, 1);
  assert.equal(typeof cutRight?.touchStrength, 'number');

  const circle = classifyStroke(makeCircle(200, 400, 50, 24, 1), null, 1000, opts);
  assert.deepEqual(circle, { type: 'MARSEILLE_TURN', spinDir: 1 });

  const zigzag = [
    ...makeLine(150, 400, 230, 395, 5),
    ...makeLine(230, 395, 145, 390, 5).slice(1),
  ];
  assert.deepEqual(classifyStroke(zigzag, null, 1000, opts), {
    type: 'PHANTOM_DRIBBLE',
    firstDir: 1,
  });

  // Upward swipe over ball classifies as IMPACT_STRIKE SHOOT
  const shoot = classifyStroke(
    makeTimedLine(BALL.cx, BALL.cy + 80, BALL.cx, BALL.cy - 90, 10, 12),
    null,
    1000,
    opts
  );
  assert.equal(shoot?.type, 'SHOOT');
  assert.equal(shoot?.shotStyle, 'IMPACT_STRIKE');
});

test('GestureRecognizer handles IMPACT_STRIKE bounds, charge state, keyboard shots, and reticle rendering', () => {
  const received = [];
  const gr = new GestureRecognizer(null, (g) => received.push(g), { shotStyle: 'IMPACT_STRIKE' });
  gr.setBallScreenBounds(BALL);

  // Mock pointer hold and drag sequence with controlled timestamps
  let fakeNow = 1000;
  gr._nowMs = () => fakeNow;

  gr._handlePointerDown({ pointerId: 1, clientX: BALL.cx, clientY: BALL.cy + 60 });
  assert.equal(gr.getChargeState(1050).isCharging, false);
  assert.equal(gr.getChargeState(1300).isCharging, true);
  assert.ok(gr.getChargeState(1300).chargeRatio > 0.25);
  assert.equal(gr.getChargeState(1850).overcharged, true);

  // Cross 16px threshold at t=1400ms to freeze holdMs = 400ms
  fakeNow = 1400;
  gr._handlePointerMove({ pointerId: 1, clientX: BALL.cx, clientY: BALL.cy + 30 });
  assert.equal(gr.getChargeState(1600).holdMs, 400);
  assert.equal(gr.getChargeState(1600).isCharging, false);

  fakeNow = 1416;
  gr._handlePointerMove({ pointerId: 1, clientX: BALL.cx, clientY: BALL.cy });
  fakeNow = 1432;
  gr._handlePointerMove({ pointerId: 1, clientX: BALL.cx, clientY: BALL.cy - 40 });
  fakeNow = 1448;
  gr._handlePointerUp({ pointerId: 1, clientX: BALL.cx, clientY: BALL.cy - 90 });

  assert.equal(received.length, 1);
  assert.equal(received[0].type, 'SHOOT');
  assert.equal(received[0].shotStyle, 'IMPACT_STRIKE');
  assert.equal(received[0].impact.holdMs, 400);
  assert.equal(gr.trails[0].color, '#fde047'); // PURE electric gold trail

  // Keyboard fallback carries compatible IMPACT_STRIKE defaults
  gr._handleKeyDown({ code: 'KeyW', repeat: false });
  assert.deepEqual(received[1], {
    type: 'SHOOT',
    curve: 0,
    aimOffset: 0,
    shotStyle: 'IMPACT_STRIKE',
    speed: 27.5,
    loft: 5.6,
    contactGrade: 'CLEAN',
    impact: null,
  });

  // Smoke-test reticle + charge arc rendering with a minimal stub 2D context
  const noop = () => {};
  gr._ctx = {
    clearRect: noop,
    save: noop,
    restore: noop,
    beginPath: noop,
    setLineDash: noop,
    arc: noop,
    stroke: noop,
    fill: noop,
    moveTo: noop,
    lineTo: noop,
    quadraticCurveTo: noop,
  };
  fakeNow = 2000;
  gr._handlePointerDown({ pointerId: 2, clientX: BALL.cx, clientY: BALL.cy });
  fakeNow = 2400;
  gr.renderTrail(1 / 60);
  fakeNow = 2900; // overcharged branch
  gr.renderTrail(1 / 60);
  gr.destroy();
});

test('analyzeImpactStroke handles single-point and missing timestamps safely', () => {
  const onePt = analyzeImpactStroke([{ x: BALL.cx, y: BALL.cy }], BALL, -50);
  assert.equal(onePt.contactGrade, 'WHIFF');
  assert.equal(onePt.impact.holdMs, 0);
  assert.equal(onePt.impact.swingPoints.length, 14);

  const noTime = analyzeImpactStroke(
    [
      { x: BALL.cx, y: BALL.cy + 100 },
      { x: BALL.cx, y: BALL.cy + 50 },
      { x: BALL.cx, y: BALL.cy },
      { x: BALL.cx, y: BALL.cy - 60 },
      { x: BALL.cx, y: BALL.cy - 120 },
    ],
    null,
    0
  );
  assert.equal(noTime.type, 'SHOOT');
  assert.equal(noTime.shotStyle, 'IMPACT_STRIKE');
  assert.equal(noTime.impact.swingPoints.length, 14);
});

test('IMPACT_STRIKE bottom-entry swipe through center chips high and top-entry drives low', () => {
  // Touch bottom of ball (y = cy + 0.75 * r) and flick straight up past center
  const bottomEntry = makeTimedLine(
    BALL.cx,
    BALL.cy + BALL.r * 0.75,
    BALL.cx,
    BALL.cy - 140,
    10,
    12
  );
  const chipRes = analyzeImpactStroke(bottomEntry, BALL, 0);
  assert.ok(chipRes.impact.v <= -0.45, `expected v <= -0.45, got ${chipRes.impact.v}`);
  assert.ok(chipRes.loft > 7.0, `expected chip loft > 7.0, got ${chipRes.loft}`);

  // Touch top of ball (y = cy - 0.55 * r) and drive straight up/forward
  const topEntry = makeTimedLine(
    BALL.cx,
    BALL.cy - BALL.r * 0.55,
    BALL.cx,
    BALL.cy - 160,
    10,
    12
  );
  const driveRes = analyzeImpactStroke(topEntry, BALL, 0);
  assert.ok(driveRes.impact.v >= 0.35, `expected v >= 0.35, got ${driveRes.impact.v}`);
  assert.ok(driveRes.loft < 4.0, `expected low driven loft < 4.0, got ${driveRes.loft}`);
});

test('IMPACT_STRIKE slow center swipe returns MISHIT with honest quality <= 58', () => {
  // 260px over 960ms -> ~271 px/s (< 420)
  const slowCenter = makeTimedLine(BALL.cx, BALL.cy + 110, BALL.cx, BALL.cy - 150, 12, 80);
  const res = analyzeImpactStroke(slowCenter, BALL, 0);
  assert.ok(
    res.impact.impactSpeedPxS < 420,
    `expected slow speed < 420, got ${res.impact.impactSpeedPxS}`
  );
  assert.equal(res.contactGrade, 'MISHIT');
  assert.ok(res.impact.quality <= 58, `expected quality <= 58, got ${res.impact.quality}`);
});

test('compact curved ")" and "(" swipes classify as SHOOT instead of PHANTOM_DRIBBLE', () => {
  const opts = { shotStyle: 'IMPACT_STRIKE', ballBounds: BALL, holdMs: 0 };

  // Compact ')' swipe bowing right (screen-right mid point) -> left curl (curve < 0)
  const rightArc = [
    ...makeTimedLine(BALL.cx, BALL.cy + 70, BALL.cx + 90, BALL.cy - 40, 6, 14, 0),
    ...makeTimedLine(BALL.cx + 90, BALL.cy - 40, BALL.cx - 30, BALL.cy - 200, 6, 14, 84).slice(1),
  ];
  const rightArcRes = classifyStroke(rightArc, null, 1000, opts);
  assert.equal(rightArcRes?.type, 'SHOOT', `expected SHOOT for ')' curve, got ${rightArcRes?.type}`);
  assert.ok(rightArcRes.curve < -0.5, `expected strong left curl (< -0.5), got ${rightArcRes.curve}`);

  // Compact '(' swipe bowing left (screen-left mid point) -> right curl (curve > 0)
  const leftArc = [
    ...makeTimedLine(BALL.cx, BALL.cy + 70, BALL.cx - 90, BALL.cy - 40, 6, 14, 0),
    ...makeTimedLine(BALL.cx - 90, BALL.cy - 40, BALL.cx + 30, BALL.cy - 200, 6, 14, 84).slice(1),
  ];
  const leftArcRes = classifyStroke(leftArc, null, 1000, opts);
  assert.equal(leftArcRes?.type, 'SHOOT', `expected SHOOT for '(' curve, got ${leftArcRes?.type}`);
  assert.ok(leftArcRes.curve > 0.5, `expected strong right curl (> 0.5), got ${leftArcRes.curve}`);
});

test('diagonal upward shot right after opposite CUT classifies as SHOOT, not PHANTOM_DRIBBLE', () => {
  const opts = { shotStyle: 'IMPACT_STRIKE', ballBounds: BALL, holdMs: 0 };
  const lastCut = { direction: -1, time: 1000 };
  const diagShot = makeTimedLine(BALL.cx, BALL.cy + 40, BALL.cx + 120, BALL.cy - 60, 8, 16, 1250);
  const res = classifyStroke(diagShot, lastCut, 1250, opts);
  assert.equal(res?.type, 'SHOOT', `expected SHOOT after CUT, got ${res?.type}`);
});

test('straight diagonal shot produces strong aimOffset and minimal parasitic curve', () => {
  const stroke = makeTimedLine(BALL.cx, BALL.cy + 75, BALL.cx + 115, BALL.cy - 220, 12, 12);
  const res = analyzeImpactStroke(stroke, BALL, 0);
  assert.equal(res.type, 'SHOOT');
  assert.ok(res.aimOffset > 0.45, `expected aimOffset > 0.45, got ${res.aimOffset}`);
  assert.ok(Math.abs(res.curve) < 0.15, `expected minimal parasitic curve, got ${res.curve}`);
});

test('held-then-flicked stroke excludes hold pause from impactSpeedPxS and grades PURE or CLEAN', () => {
  const heldFlick = [
    { x: BALL.cx, y: BALL.cy + 65, t: 0 },
    { x: BALL.cx, y: BALL.cy - 5, t: 415 }, // jumps 70px after 415ms backswing hold
    { x: BALL.cx, y: BALL.cy - 55, t: 433 },
    { x: BALL.cx, y: BALL.cy - 110, t: 451 },
    { x: BALL.cx, y: BALL.cy - 165, t: 469 },
  ];
  const res = analyzeImpactStroke(heldFlick, BALL, 415);
  assert.ok(
    res.impact.impactSpeedPxS > 1200,
    `expected fast impactSpeedPxS > 1200, got ${res.impact.impactSpeedPxS}`
  );
  assert.ok(
    res.contactGrade === 'PURE' || res.contactGrade === 'CLEAN',
    `expected PURE or CLEAN after clean hold-flick, got ${res.contactGrade}`
  );
});

test('swipe starting just below the ball through center keeps v near 0, loft < 6, and grades PURE', () => {
  const belowStart = makeTimedLine(BALL.cx, BALL.cy + BALL.r * 1.05, BALL.cx, BALL.cy - 150, 12, 12);
  const res = analyzeImpactStroke(belowStart, BALL, 0);
  assert.ok(Math.abs(res.impact.v) < 0.05, `expected |v| < 0.05, got ${res.impact.v}`);
  assert.ok(res.loft < 6.0, `expected loft < 6.0, got ${res.loft}`);
  assert.equal(res.contactGrade, 'PURE');
});

test('Method A keeps shallow ball-crossing swipes as CUT and rejects short upward flicks ending below ball top', () => {
  const opts = { shotStyle: 'IMPACT_STRIKE', ballBounds: BALL, holdMs: 0 };

  const shallow1 = makeTimedLine(BALL.cx - 80, BALL.cy + 15, BALL.cx + 80, BALL.cy - 15, 10, 16); // dx=+160, dy=-30
  assert.equal(classifyStroke(shallow1, null, 1000, opts)?.type, 'CUT');

  const shallow2 = makeTimedLine(BALL.cx - 75, BALL.cy + 30, BALL.cx + 75, BALL.cy - 30, 10, 16); // dx=+150, dy=-60
  assert.equal(classifyStroke(shallow2, null, 1000, opts)?.type, 'CUT');

  // Short upward swipe ending below cy - 0.30 * r must not fire SHOOT
  const lowStop = makeTimedLine(BALL.cx, BALL.cy + 80, BALL.cx, BALL.cy + 10, 8, 16);
  assert.notEqual(classifyStroke(lowStop, null, 1000, opts)?.type, 'SHOOT');
});

test('TAP_TOUCH classifies left/center/right taps when allowTap is true and ignores long holds', () => {
  const opts = { shotStyle: 'IMPACT_STRIKE', ballBounds: BALL, allowTap: true };

  const left = classifyStroke([{ x: 60, y: 560, t: 100 }, { x: 64, y: 562, t: 170 }], null, 170, opts);
  assert.equal(left?.type, 'TAP_TOUCH');
  assert.equal(left?.direction, -1);

  const center = classifyStroke([{ x: 195, y: 560, t: 100 }], null, 100, { ...opts, holdMs: 60 });
  assert.equal(center?.type, 'TAP_TOUCH');
  assert.equal(center?.direction, 0);

  const right = classifyStroke([{ x: 330, y: 560, t: 100 }, { x: 332, y: 558, t: 165 }], null, 165, opts);
  assert.equal(right?.type, 'TAP_TOUCH');
  assert.equal(right?.direction, 1);

  const longHold = classifyStroke([{ x: 60, y: 560, t: 0 }, { x: 62, y: 560, t: 240 }], null, 240, opts);
  assert.equal(longHold, null);
});

test('GestureRecognizer emits TAP_TOUCH rapidSwitch, stores ripples, and renders ripples/live preview cleanly', () => {
  const received = [];
  const gr = new GestureRecognizer(null, (g) => received.push(g), { shotStyle: 'IMPACT_STRIKE' });
  gr.setBallScreenBounds(BALL);
  let fakeNow = 1000;
  gr._nowMs = () => fakeNow;

  // Tap left
  gr._handlePointerDown({ pointerId: 1, clientX: 70, clientY: 560 });
  fakeNow = 1060;
  gr._handlePointerUp({ pointerId: 1, clientX: 72, clientY: 560 });

  // Rapid opposite tap right within 380ms
  fakeNow = 1280;
  gr._handlePointerDown({ pointerId: 2, clientX: 320, clientY: 560 });
  fakeNow = 1330;
  gr._handlePointerUp({ pointerId: 2, clientX: 322, clientY: 560 });

  assert.equal(received.length, 2);
  assert.equal(received[0].type, 'TAP_TOUCH');
  assert.equal(received[0].direction, -1);
  assert.equal(received[1].type, 'TAP_TOUCH');
  assert.equal(received[1].direction, 1);
  assert.equal(received[1].rapidSwitch, true);
  assert.equal(gr.ripples.length, 2);

  // Stub 2D context smoke-test for ripple + active live drag preview rendering
  const noop = () => {};
  gr._ctx = {
    clearRect: noop,
    save: noop,
    restore: noop,
    beginPath: noop,
    setLineDash: noop,
    arc: noop,
    stroke: noop,
    fill: noop,
    moveTo: noop,
    lineTo: noop,
    quadraticCurveTo: noop,
  };
  fakeNow = 1500;
  gr._handlePointerDown({ pointerId: 3, clientX: BALL.cx, clientY: BALL.cy + 70 });
  fakeNow = 1550;
  gr._handlePointerMove({ pointerId: 3, clientX: BALL.cx + 80, clientY: BALL.cy + 55 });
  gr.renderTrail(1 / 60);
  gr.destroy();
  assert.equal(gr.ripples.length, 0);
});
