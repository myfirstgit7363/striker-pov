import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyStroke, GestureRecognizer } from '../src/engine/GestureRecognizer.js';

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
  assert.deepEqual(left, { type: 'CUT', direction: -1 });

  const right = classifyStroke(makeLine(140, 320, 260, 325, 8));
  assert.deepEqual(right, { type: 'CUT', direction: 1 });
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
});

test('rapid opposite two-swipe within 300ms classifies as PHANTOM_DRIBBLE', () => {
  const firstCut = classifyStroke(makeLine(220, 300, 120, 300, 6), null, 1000);
  assert.deepEqual(firstCut, { type: 'CUT', direction: -1 });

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
  assert.deepEqual(secondLate, { type: 'CUT', direction: 1 });

  // Same direction within 300ms stays a normal CUT
  const sameDir = classifyStroke(
    makeLine(220, 300, 120, 300, 6),
    { direction: firstCut.direction, time: 1000 },
    1250
  );
  assert.deepEqual(sameDir, { type: 'CUT', direction: -1 });
});

test('straight upward swipe classifies as SHOOT with curve === 0', () => {
  const straight = classifyStroke(makeLine(200, 460, 204, 240, 12));
  assert.deepEqual(straight, { type: 'SHOOT', curve: 0 });
});

test('up-right and bowed-right swipes classify as SHOOT with curve > 0', () => {
  const diagRight = classifyStroke(makeLine(200, 460, 340, 260, 12));
  assert.equal(diagRight?.type, 'SHOOT');
  assert.ok(diagRight.curve > 0.3 && diagRight.curve <= 1, `expected positive curve, got ${diagRight?.curve}`);

  const bowedRight = classifyStroke(makeBowedUp(200, 460, 200, 240, 70, 16));
  assert.equal(bowedRight?.type, 'SHOOT');
  assert.ok(bowedRight.curve > 0.3 && bowedRight.curve <= 1, `expected positive bow curve, got ${bowedRight?.curve}`);
});

test('up-left and bowed-left swipes classify as SHOOT with curve < 0', () => {
  const diagLeft = classifyStroke(makeLine(260, 460, 120, 260, 12));
  assert.equal(diagLeft?.type, 'SHOOT');
  assert.ok(diagLeft.curve < -0.3 && diagLeft.curve >= -1, `expected negative curve, got ${diagLeft?.curve}`);

  const bowedLeft = classifyStroke(makeBowedUp(200, 460, 200, 240, -70, 16));
  assert.equal(bowedLeft?.type, 'SHOOT');
  assert.ok(bowedLeft.curve < -0.3 && bowedLeft.curve >= -1, `expected negative bow curve, got ${bowedLeft?.curve}`);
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
