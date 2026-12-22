const DEFAULT_FADE_DURATION_S = 0.28;
const DOUBLE_CUT_WINDOW_MS = 420;
const LEG_NOISE_PX = 6;
const ZIGZAG_LEG_MIN_PX = 26;

export const SHOT_STYLES = ['ANGLE_CURL', 'ARC_DRAW', 'HOOK_FLICK', 'IMPACT_STRIKE'];

const TRAIL_COLORS = {
  active: '#e0f2fe',
  MARSEILLE_TURN: '#facc15', // gold
  PHANTOM_DRIBBLE: '#e879f9', // magenta
  SHOOT_STRAIGHT: '#22d3ee', // cyan
  SHOOT_CURL: '#fb923c', // orange
  CUT: '#34d399', // emerald
  TAP_TOUCH: '#34d399', // emerald (forward push uses cyan #38bdf8)
  NONE: '#cbd5e1',
};

const IMPACT_TRAIL_COLORS = {
  PURE: '#fde047', // electric gold
  CLEAN: '#22d3ee', // cyan
  MISHIT: '#f97316', // amber
  WHIFF: '#fb7185', // rose
};

const DEFAULT_BALL_BOUNDS = { cx: 195, cy: 650, r: 64 };
const BACKSWING_MIN_MS = 140;
const BACKSWING_FULL_SPAN_MS = 560;
const BACKSWING_OVERCHARGE_MS = 780;
const DRAG_START_PX = 16;
const TAP_MAX_DIST_PX = 20;
const TAP_MAX_PATH_PX = 24;
const TAP_MAX_DURATION_MS = 190;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function normalizeBallBounds(ballBounds) {
  return {
    cx: Number.isFinite(ballBounds?.cx) ? ballBounds.cx : DEFAULT_BALL_BOUNDS.cx,
    cy: Number.isFinite(ballBounds?.cy) ? ballBounds.cy : DEFAULT_BALL_BOUNDS.cy,
    r: Math.max(24, Number.isFinite(ballBounds?.r) ? ballBounds.r : DEFAULT_BALL_BOUNDS.r),
  };
}

function findClosestHitOnBounds(points, bounds) {
  const { cx, cy } = bounds;
  let dMin = Infinity;
  let hitX = points[0].x;
  let hitY = points[0].y;
  let hitSegIdx = 0;
  let hitS = 0;
  let impactIdx = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const sx = b.x - a.x;
    const sy = b.y - a.y;
    const lenSq = sx * sx + sy * sy;
    const s = lenSq > 0 ? clamp(((cx - a.x) * sx + (cy - a.y) * sy) / lenSq, 0, 1) : 0;
    const px = a.x + sx * s;
    const py = a.y + sy * s;
    const d = Math.hypot(px - cx, py - cy);

    if (d < dMin) {
      dMin = d;
      hitX = px;
      hitY = py;
      hitSegIdx = i;
      hitS = s;
      impactIdx = s <= 0.5 ? i : i + 1;
    }
  }

  return { dMin, hitX, hitY, hitSegIdx, hitS, impactIdx };
}

function resampleSwingPoints(pts, bounds, hitU, hitV, sampleCount = 14) {
  const { cx, cy, r } = bounds;
  const cumLen = [0];
  for (let i = 1; i < pts.length; i++) {
    cumLen.push(cumLen[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  const totalLen = cumLen[cumLen.length - 1];
  const swingPoints = [];

  if (totalLen <= 1e-6) {
    for (let i = 0; i < sampleCount; i++) {
      swingPoints.push({ x: (pts[0].x - cx) / r, y: (pts[0].y - cy) / r });
    }
  } else {
    let segIdx = 0;
    for (let k = 0; k < sampleCount; k++) {
      const targetLen = (totalLen * k) / (sampleCount - 1);
      while (segIdx < pts.length - 2 && cumLen[segIdx + 1] < targetLen) {
        segIdx++;
      }
      const segStart = cumLen[segIdx];
      const segSpan = cumLen[segIdx + 1] - segStart;
      const alpha = segSpan > 0 ? clamp((targetLen - segStart) / segSpan, 0, 1) : 0;
      const x = pts[segIdx].x + (pts[segIdx + 1].x - pts[segIdx].x) * alpha;
      const y = pts[segIdx].y + (pts[segIdx + 1].y - pts[segIdx].y) * alpha;
      swingPoints.push({ x: (x - cx) / r, y: (y - cy) / r });
    }
  }

  let impactSampleIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < swingPoints.length; i++) {
    // Compare against normalized screen-space hit (u, -v) since screen +Y points down
    const dist = Math.hypot(swingPoints[i].x - hitU, swingPoints[i].y + hitV);
    if (dist < bestDist) {
      bestDist = dist;
      impactSampleIdx = i;
    }
  }

  return { swingPoints, impactSampleIdx };
}

function getTrailColor(gesture) {
  if (!gesture) return TRAIL_COLORS.NONE;
  if (gesture.type === 'MARSEILLE_TURN') return TRAIL_COLORS.MARSEILLE_TURN;
  if (gesture.type === 'PHANTOM_DRIBBLE') return TRAIL_COLORS.PHANTOM_DRIBBLE;
  if (gesture.type === 'TAP_TOUCH') return gesture.direction === 0 ? '#38bdf8' : TRAIL_COLORS.TAP_TOUCH;
  if (gesture.type === 'CUT') return TRAIL_COLORS.CUT;
  if (gesture.type === 'SHOOT') {
    if (gesture.shotStyle === 'IMPACT_STRIKE' && gesture.contactGrade) {
      return IMPACT_TRAIL_COLORS[gesture.contactGrade] || TRAIL_COLORS.SHOOT_STRAIGHT;
    }
    return gesture.curve === 0 ? TRAIL_COLORS.SHOOT_STRAIGHT : TRAIL_COLORS.SHOOT_CURL;
  }
  return TRAIL_COLORS.NONE;
}

/**
 * Extracts significant monotonic horizontal legs while ignoring tiny hand jitter.
 */
function extractHorizontalLegs(points) {
  const legs = [];
  let anchorX = points[0].x;
  let extremeX = points[0].x;
  let curDir = 0;

  for (let i = 1; i < points.length; i++) {
    const x = points[i].x;
    if (curDir === 0) {
      const diff = x - anchorX;
      if (Math.abs(diff) >= LEG_NOISE_PX) {
        curDir = diff > 0 ? 1 : -1;
        extremeX = x;
      }
    } else if (curDir > 0) {
      if (x >= extremeX) {
        extremeX = x;
      } else if (extremeX - x >= LEG_NOISE_PX) {
        legs.push(extremeX - anchorX);
        anchorX = extremeX;
        extremeX = x;
        curDir = -1;
      }
    } else if (x <= extremeX) {
      extremeX = x;
    } else if (x - extremeX >= LEG_NOISE_PX) {
      legs.push(extremeX - anchorX);
      anchorX = extremeX;
      extremeX = x;
      curDir = 1;
    }
  }

  if (curDir !== 0) {
    legs.push(extremeX - anchorX);
  }
  return legs;
}

/**
 * Computes the signed maximum horizontal deviation from the start -> end chord.
 */
function computeMaxBowX(points, start, dx, dy) {
  const lenSq = dx * dx + dy * dy;
  let bowX = 0;

  if (lenSq > 0) {
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i];
      const t = clamp(((p.x - start.x) * dx + (p.y - start.y) * dy) / lenSq, 0, 1);
      const expectedX = start.x + dx * t;
      const devX = p.x - expectedX;
      if (Math.abs(devX) > Math.abs(bowX)) {
        bowX = devX;
      }
    }
  }

  return bowX;
}

/**
 * Pure, DOM-free TrackMan-style ball impact analyzer for IMPACT_STRIKE strokes.
 * @param {Array<{x: number, y: number, t?: number}>} points
 * @param {{cx: number, cy: number, r: number} | null} [ballBounds=null]
 * @param {number} [holdMs=0]
 * @returns {object}
 */
export function analyzeImpactStroke(points, ballBounds = null, holdMs = 0) {
  const bounds = normalizeBallBounds(ballBounds);
  const { cx, cy, r } = bounds;

  const source =
    Array.isArray(points) && points.length > 0
      ? points
      : [{ x: cx, y: cy, t: 0 }];
  const pts = source.map((p, idx) => ({
    x: Number.isFinite(p?.x) ? p.x : cx,
    y: Number.isFinite(p?.y) ? p.y : cy,
    t: Number.isFinite(p?.t) ? p.t : idx * 16,
  }));
  if (pts.length === 1) {
    pts.push({ x: pts[0].x, y: pts[0].y, t: pts[0].t + 16 });
  }

  // Step A: Exact closest segment hit against (cx, cy)
  const { hitX, hitY, hitSegIdx, impactIdx } = findClosestHitOnBounds(pts, bounds);
  const u = (hitX - cx) / r; // - left edge, + right edge
  const closestV = (cy - hitY) / r; // - bottom of ball, + top of ball (screen +Y is down)

  // Only blend entryV when touch starts strictly inside the ball's central column near the top/bottom rim,
  // so swipes starting below the ball or on lower-center keep v = closestV ≈ 0.
  const entryDist = Math.hypot(pts[0].x - cx, pts[0].y - cy);
  let v = closestV;
  if (entryDist <= 0.92 * r && Math.abs(pts[0].x - cx) <= 0.65 * r) {
    const entryV = (cy - pts[0].y) / r;
    if (entryV <= -0.55 || entryV >= 0.45) {
      const strokeDx = pts[pts.length - 1].x - pts[0].x;
      const strokeDy = pts[pts.length - 1].y - pts[0].y;
      const isMostlyVertical = Math.abs(strokeDy) > Math.abs(strokeDx) * 1.1;
      const entryWeight = isMostlyVertical ? 0.65 : 0.55;
      v = clamp(closestV * (1 - entryWeight) + entryV * entryWeight, -1.2, 1.2);
    }
  }
  const radial = Math.hypot(u, v);

  const safeHoldMs = Math.max(0, Number.isFinite(holdMs) ? holdMs : 0);

  // Locate first movement past 14px so initial stationary backswing hold is excluded from dwell & speed
  let moveStartIdx = 0;
  for (let i = 1; i < pts.length; i++) {
    if (Math.hypot(pts[i].x - pts[0].x, pts[i].y - pts[0].y) > 14) {
      moveStartIdx = i;
      break;
    }
  }

  // Step B: Impact velocity & angle around impactIdx
  let i0 = Math.max(0, impactIdx - 2);
  let i1 = Math.min(pts.length - 1, impactIdx + 2);
  while (
    Math.hypot(pts[i1].x - pts[i0].x, pts[i1].y - pts[i0].y) < 18 &&
    (i0 > 0 || i1 < pts.length - 1)
  ) {
    if (i0 > 0) i0--;
    if (
      Math.hypot(pts[i1].x - pts[i0].x, pts[i1].y - pts[i0].y) < 18 &&
      i1 < pts.length - 1
    ) {
      i1++;
    }
  }

  // Exclude pre-motion hold pause when measuring swing speed at impact
  const hadInitialHold =
    moveStartIdx > 0 && (safeHoldMs >= 80 || pts[moveStartIdx].t - pts[0].t > 90);
  let vStart = i0;
  if (hadInitialHold && moveStartIdx < pts.length - 1) {
    vStart = Math.max(i0, moveStartIdx);
    if (i1 <= vStart) {
      i1 = Math.min(pts.length - 1, vStart + 1);
    }
    while (
      i1 < pts.length - 1 &&
      Math.hypot(pts[i1].x - pts[vStart].x, pts[i1].y - pts[vStart].y) < 18
    ) {
      i1++;
    }
  } else {
    while (
      vStart < moveStartIdx &&
      vStart < i1 - 1 &&
      pts[vStart + 1].t - pts[vStart].t > 100
    ) {
      const segDtS = Math.max(1, pts[vStart + 1].t - pts[vStart].t) / 1000;
      const segSpeed =
        Math.hypot(pts[vStart + 1].x - pts[vStart].x, pts[vStart + 1].y - pts[vStart].y) / segDtS;
      if (segSpeed < 150) {
        vStart++;
      } else {
        break;
      }
    }
  }

  let rawDtMs = Math.max(1, pts[i1].t - pts[vStart].t);
  if (hadInitialHold && vStart === 0) {
    rawDtMs = Math.max(16, rawDtMs - safeHoldMs);
  }
  const dtImpactS = rawDtMs / 1000;
  const ivx = (pts[i1].x - pts[vStart].x) / dtImpactS;
  const ivy = (pts[i1].y - pts[vStart].y) / dtImpactS;
  const impactSpeedPxS = Math.hypot(ivx, ivy);
  const swingAngleRad = Math.atan2(ivx, Math.max(25, -ivy));

  // Step C: Mid-stroke dwell & follow-through
  let midDwellMs = 0;
  let curDwellMs = 0;
  for (let i = moveStartIdx; i <= pts.length - 2; i++) {
    const dtMs = Math.max(0, pts[i + 1].t - pts[i].t);
    const dist = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    const segSpeed = dtMs > 0 ? dist / (dtMs / 1000) : Infinity;
    if (segSpeed < 150) {
      curDwellMs += dtMs;
      if (curDwellMs > midDwellMs) {
        midDwellMs = curDwellMs;
      }
    } else {
      curDwellMs = 0;
    }
  }

  const end = pts[pts.length - 1];
  let afterPathLen = 0;
  if (hitSegIdx + 1 < pts.length) {
    afterPathLen += Math.hypot(pts[hitSegIdx + 1].x - hitX, pts[hitSegIdx + 1].y - hitY);
    for (let i = hitSegIdx + 1; i < pts.length - 1; i++) {
      afterPathLen += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    }
  }
  const afterTimeMs = Math.max(0, end.t - pts[impactIdx].t);
  const afterSpeed = afterTimeMs > 0 ? afterPathLen / (afterTimeMs / 1000) : 0;
  const afterAngleRad = Math.atan2(end.x - hitX, Math.max(15, hitY - end.y));

  const ftLenRatio = clamp(afterPathLen / (1.35 * r), 0, 1);
  const speedRetention = clamp(afterSpeed / Math.max(220, impactSpeedPxS), 0, 1.15);
  const dwellPenalty = midDwellMs <= 60 ? 0 : clamp((midDwellMs - 60) / 170, 0, 0.65);
  const followThrough = clamp(
    (ftLenRatio * 0.58 + clamp(speedRetention, 0, 1) * 0.42) * (1 - dwellPenalty),
    0,
    1
  );

  // Step D: Resample 14 evenly spaced points for TrackMan Mini Analyzer
  const { swingPoints, impactSampleIdx } = resampleSwingPoints(pts, bounds, u, v, 14);

  // Step E: Physics outputs
  if (radial > 1.38 || (impactSpeedPxS < 180 && afterPathLen < 18)) {
    return {
      type: 'SHOOT',
      shotStyle: 'IMPACT_STRIKE',
      contactGrade: 'WHIFF',
      speed: 5.5,
      loft: 1.3,
      curve: 0,
      aimOffset: clamp(u * 0.45, -0.8, 0.8),
      impact: {
        u,
        v,
        radial,
        quality: 0,
        holdMs: Math.round(safeHoldMs),
        impactSpeedPxS: Math.round(impactSpeedPxS),
        midDwellMs: Math.round(midDwellMs),
        followThrough: 0,
        loftDeg: 13,
        spinRpm: 0,
        speedKmh: 20,
        swingPoints,
        impactSampleIdx,
      },
    };
  }

  const cosContact =
    radial <= 1.02
      ? Math.sqrt(Math.max(0.36, 1 - 0.45 * radial * radial))
      : clamp(0.68 - (radial - 1.02) * 1.15, 0.28, 0.68);
  const holdRatio = clamp((safeHoldMs - BACKSWING_MIN_MS) / BACKSWING_FULL_SPAN_MS, 0, 1);
  const swingRatio = clamp((impactSpeedPxS - 280) / 1150, 0.15, 1.0);
  const speed = clamp(
    (20.5 + swingRatio * 8.0 + holdRatio * 7.5) * cosContact * (0.66 + 0.34 * followThrough),
    8.5,
    36.0
  );

  // Match trajectory aiming & curl directly to what the player drew on screen
  const strokeStart = pts[0];
  const totalDx = end.x - strokeStart.x;
  const totalDy = end.y - strokeStart.y;
  const chordAngleRad = Math.atan2(totalDx, Math.max(30, -totalDy));
  const bowX = computeMaxBowX(pts, strokeStart, totalDx, totalDy);
  const bowCurve = Math.abs(bowX) < 10 ? 0 : clamp(-bowX / 58, -1.0, 1.0);
  const ftTurnRad = clamp(afterAngleRad - swingAngleRad, -1.0, 1.0);
  const ftCurve = Math.abs(ftTurnRad) < 0.12 ? 0 : clamp(ftTurnRad * 0.72, -0.85, 0.85);

  // Avoid parasitic side-spin on straight diagonal shots that pass through the ball off-center due to parallax
  const startU = (strokeStart.x - cx) / r;
  const isStraightCenterDiagonal =
    Math.abs(bowX) < 12 &&
    Math.abs(ftTurnRad) < 0.14 &&
    Math.abs(startU) < 0.3 &&
    Math.abs(chordAngleRad) > 0.16;
  const contactSpinWeight = isStraightCenterDiagonal ? 0.15 : 1.0;
  // Right edge (u > 0) imparts left curl (< 0); left edge (u < 0) imparts right curl (> 0)
  const contactCurve = -u * 0.92 * contactSpinWeight;
  const rawCurve = bowCurve * 0.75 + ftCurve * 0.35 + contactCurve;
  const curve = Math.abs(rawCurve) < 0.12 ? 0 : clamp(rawCurve, -1.25, 1.25);

  const overcharged = safeHoldMs > BACKSWING_OVERCHARGE_MS;
  const loft = clamp(
    5.2 - v * 4.4 + (overcharged ? 3.2 : 0) - (midDwellMs > 145 ? 1.4 : 0),
    1.4,
    10.8
  );
  const effectiveAimRad = chordAngleRad - bowCurve * 0.12;
  const aimOffset = clamp(
    effectiveAimRad / 0.56 + (midDwellMs > 155 ? (u >= 0 ? 0.28 : -0.28) : 0),
    -1.15,
    1.15
  );
  let quality = Math.round(
    clamp(
      cosContact *
        (0.52 + 0.48 * followThrough) *
        (overcharged ? 0.72 : 1.0) *
        clamp(0.45 + 0.55 * swingRatio, 0.45, 1.0) *
        100,
      5,
      100
    )
  );

  let contactGrade = 'CLEAN';
  if (
    radial > 1.02 ||
    midDwellMs > 155 ||
    impactSpeedPxS < 420 ||
    safeHoldMs > 860 ||
    quality < 52
  ) {
    contactGrade = 'MISHIT';
  } else if (
    radial <= 0.72 &&
    impactSpeedPxS >= 780 &&
    followThrough >= 0.55 &&
    midDwellMs <= 75 &&
    safeHoldMs <= BACKSWING_OVERCHARGE_MS &&
    quality >= 78
  ) {
    contactGrade = 'PURE';
  }

  if (contactGrade === 'MISHIT') {
    quality = Math.min(quality, 58);
  }

  const speedKmh = Math.round(speed * 3.6);
  const loftDeg = Math.round((Math.atan2(loft, speed) * 180) / Math.PI);
  const spinRpm = Math.round(curve * 1650);

  return {
    type: 'SHOOT',
    shotStyle: 'IMPACT_STRIKE',
    contactGrade,
    speed,
    loft,
    curve,
    aimOffset,
    impact: {
      u,
      v,
      radial,
      quality,
      holdMs: Math.round(safeHoldMs),
      impactSpeedPxS: Math.round(impactSpeedPxS),
      midDwellMs: Math.round(midDwellMs),
      followThrough,
      loftDeg,
      spinRpm,
      speedKmh,
      overcharged,
      swingPoints,
      impactSampleIdx,
    },
  };
}

/**
 * Pure, DOM-free gesture classifier for STRIKER POV pointer strokes.
 * @param {Array<{x: number, y: number, t?: number}>} points
 * @param {{direction: -1 | 1, time: number} | null} [lastCut=null]
 * @param {number} [nowMs=0]
 * @param {{shotStyle?: 'ANGLE_CURL' | 'ARC_DRAW' | 'HOOK_FLICK' | 'IMPACT_STRIKE', ballBounds?: {cx: number, cy: number, r: number} | null, holdMs?: number}} [options={}]
 * @returns {object | null}
 */
export function classifyStroke(points, lastCut = null, nowMs = 0, options = {}) {
  if (!Array.isArray(points) || points.length === 0) return null;

  if (options?.allowTap === true) {
    const tapStart = points[0];
    const tapEnd = points[points.length - 1];
    const tapDist = Math.hypot(tapEnd.x - tapStart.x, tapEnd.y - tapStart.y);
    let tapPathLen = 0;
    for (let i = 1; i < points.length; i++) {
      tapPathLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }
    const tapDurationMs =
      points.length >= 2 &&
      Number.isFinite(tapStart.t) &&
      Number.isFinite(tapEnd.t) &&
      tapEnd.t >= tapStart.t
        ? tapEnd.t - tapStart.t
        : Math.max(0, Number.isFinite(options?.holdMs) ? options.holdMs : 0);

    if (
      tapDist <= TAP_MAX_DIST_PX &&
      tapPathLen <= TAP_MAX_PATH_PX &&
      tapDurationMs <= TAP_MAX_DURATION_MS
    ) {
      const refCenterX = Number.isFinite(options?.ballBounds?.cx)
        ? options.ballBounds.cx
        : Number.isFinite(options?.viewportWidth) && options.viewportWidth > 0
          ? options.viewportWidth * 0.5
          : DEFAULT_BALL_BOUNDS.cx;
      const refR = Number.isFinite(options?.ballBounds?.r)
        ? options.ballBounds.r
        : DEFAULT_BALL_BOUNDS.r;
      const centerBand = clamp(refR * 0.72, 46, 72);
      const direction =
        tapEnd.x < refCenterX - centerBand ? -1 : tapEnd.x > refCenterX + centerBand ? 1 : 0;
      return {
        type: 'TAP_TOUCH',
        direction,
        x: tapEnd.x,
        y: tapEnd.y,
      };
    }
  }

  if (points.length < 2) return null;

  const shotStyle = SHOT_STYLES.includes(options?.shotStyle) ? options.shotStyle : 'ANGLE_CURL';
  const start = points[0];
  const end = points[points.length - 1];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const startToEnd = Math.hypot(dx, dy);

  let minX = start.x;
  let maxX = start.x;
  let minY = start.y;
  let maxY = start.y;
  let pathLen = 0;

  for (let i = 1; i < points.length; i++) {
    const p = points[i];
    const prev = points[i - 1];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    pathLen += Math.hypot(p.x - prev.x, p.y - prev.y);
  }

  const bboxW = maxX - minX;
  const bboxH = maxY - minY;
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;

  // 1. MARSEILLE_TURN: circular stroke measured via signed angle accumulation around bbox centroid
  if (points.length >= 8 && pathLen >= 120 && bboxW > 0 && bboxH > 0) {
    const aspect = bboxW / bboxH;
    const maxDim = Math.max(bboxW, bboxH);
    if (aspect >= 0.38 && aspect <= 2.6 && startToEnd <= 0.78 * maxDim) {
      let sumDeltaTheta = 0;
      let prevAngle = null;

      for (let i = 0; i < points.length; i++) {
        const rx = points[i].x - cx;
        const ry = points[i].y - cy;
        if (Math.hypot(rx, ry) < 4) continue;

        const angle = Math.atan2(ry, rx);
        if (prevAngle !== null) {
          let dTheta = angle - prevAngle;
          while (dTheta > Math.PI) dTheta -= Math.PI * 2;
          while (dTheta < -Math.PI) dTheta += Math.PI * 2;
          sumDeltaTheta += dTheta;
        }
        prevAngle = angle;
      }

      if (Math.abs(sumDeltaTheta) >= 3.8) {
        return {
          type: 'MARSEILLE_TURN',
          spinDir: sumDeltaTheta >= 0 ? 1 : -1,
        };
      }
    }
  }

  const isStrongUpward = dy <= -60;
  const impactBounds =
    shotStyle === 'IMPACT_STRIKE' ? normalizeBallBounds(options?.ballBounds) : null;
  const isImpactShotCandidate = Boolean(
    impactBounds &&
      dy <= -68 &&
      Math.abs(dy) >= Math.abs(dx) * 0.8 &&
      end.y <= impactBounds.cy - 0.3 * impactBounds.r
  );

  // 2a. PHANTOM_DRIBBLE via single horizontal zigzag stroke
  if (
    !isStrongUpward &&
    !isImpactShotCandidate &&
    bboxW >= 60 &&
    bboxW >= bboxH * 1.45 &&
    Math.abs(dy) <= bboxW * 0.65
  ) {
    const sigLegs = extractHorizontalLegs(points).filter(
      (leg) => Math.abs(leg) >= ZIGZAG_LEG_MIN_PX
    );
    let firstDir = null;
    let reversals = 0;
    for (let i = 0; i < sigLegs.length - 1; i++) {
      if (sigLegs[i] * sigLegs[i + 1] < 0) {
        if (firstDir === null) firstDir = sigLegs[i] >= 0 ? 1 : -1;
        reversals += 1;
      }
    }
    if (firstDir !== null) {
      return reversals >= 3
        ? { type: 'PHANTOM_DRIBBLE', firstDir, sloppy: true }
        : { type: 'PHANTOM_DRIBBLE', firstDir };
    }
  }

  // 2b. PHANTOM_DRIBBLE via rapid opposite two-swipe within 420ms
  const isHorizontalCut =
    Math.abs(dx) >= 38 &&
    Math.abs(dx) > Math.abs(dy) * 1.15 &&
    !isImpactShotCandidate;
  if (isHorizontalCut) {
    const dir = dx > 0 ? 1 : -1;
    if (
      lastCut &&
      typeof lastCut.time === 'number' &&
      nowMs - lastCut.time >= 0 &&
      nowMs - lastCut.time <= DOUBLE_CUT_WINDOW_MS &&
      dir === -lastCut.direction
    ) {
      return {
        type: 'PHANTOM_DRIBBLE',
        firstDir: lastCut.direction,
      };
    }
  }

  // 3. SHOOT: upward swipe classified per active shotStyle (evaluated before horizontal CUT)
  if (shotStyle === 'IMPACT_STRIKE') {
    if (isImpactShotCandidate) {
      return analyzeImpactStroke(points, options?.ballBounds ?? null, options?.holdMs ?? 0);
    }
  } else if (shotStyle === 'ARC_DRAW') {
    if (dy <= -55 && Math.abs(dy) >= Math.abs(dx) * 0.45) {
      const normX = clamp(dx / Math.max(100, Math.abs(dy)), -1.15, 1.15);
      const rawAim = normX * 0.92;
      const aimOffset = Math.abs(rawAim) < 0.08 ? 0 : clamp(rawAim, -1, 1);
      const bowX = computeMaxBowX(points, start, dx, dy);
      // '(' arc bows left (bowX < 0) -> curls right (curve > 0); ')' bows right -> curls left
      const curve = Math.abs(bowX) < 12 ? 0 : clamp(-bowX / 48, -1, 1);
      return {
        type: 'SHOOT',
        curve,
        aimOffset,
        shotStyle,
      };
    }
  } else if (shotStyle === 'HOOK_FLICK') {
    const splitIdx = Math.max(1, Math.min(points.length - 2, Math.floor(points.length * 0.55)));
    const mid = points[splitIdx];
    const stemDy = mid.y - start.y;
    const stemDx = mid.x - start.x;
    const isHookShot =
      dy <= -50 &&
      (Math.abs(dy) >= Math.abs(dx) * 0.42 ||
        (stemDy <= -35 && Math.abs(stemDy) >= Math.abs(stemDx) * 0.6));

    if (isHookShot) {
      const ang1 = Math.atan2(mid.x - start.x, Math.max(20, start.y - mid.y));
      const ang2 = Math.atan2(end.x - mid.x, Math.max(12, mid.y - end.y));
      const hookDelta = ang2 - ang1;
      const curve = Math.abs(hookDelta) < 0.16 ? 0 : clamp(hookDelta / 0.65, -1, 1);
      const aimOffset = Math.abs(ang1) < 0.1 ? 0 : clamp(ang1 / 0.65, -1, 1);
      return {
        type: 'SHOOT',
        curve,
        aimOffset,
        shotStyle,
      };
    }
  } else if (dy <= -55 && Math.abs(dy) >= Math.abs(dx) * 0.5) {
    // Mode A: ANGLE_CURL (default)
    const normX = clamp(dx / Math.max(100, Math.abs(dy)), -1.15, 1.15);
    const bowX = computeMaxBowX(points, start, dx, dy);
    const rawCurve = normX * 0.85 + clamp(bowX / 70, -1, 1) * 0.45;
    const curve = Math.abs(rawCurve) < 0.16 ? 0 : clamp(rawCurve, -1, 1);
    return {
      type: 'SHOOT',
      curve,
      aimOffset: 0,
      shotStyle,
    };
  }

  // 4. CUT: single horizontal swipe scaled by drag length and speed
  if (isHorizontalCut) {
    const hasRealTimestamps =
      Number.isFinite(start.t) && Number.isFinite(end.t) && end.t > start.t;
    const durationMs = hasRealTimestamps ? Math.max(40, end.t - start.t) : 160;
    const distNorm = clamp((Math.abs(dx) - 38) / 150, 0.35, 1.35);
    const speedPxS = Math.abs(dx) / (durationMs / 1000);
    const speedBoost = clamp((speedPxS - 320) / 1400, -0.1, 0.25);
    const touchStrength = clamp(distNorm * 0.88 + speedBoost + 0.08, 0.35, 1.35);
    const isHeavyTouch = touchStrength >= 0.92;
    return {
      type: 'CUT',
      direction: dx > 0 ? 1 : -1,
      touchStrength,
      isHeavyTouch,
    };
  }

  return null;
}

/**
 * PointerEvents gesture listener, neon 2D trail renderer, and keyboard fallback.
 * Safe to import in Node.js (DOM globals are guarded).
 */
export class GestureRecognizer {
  constructor(canvasEl, onGesture, options = {}) {
    this.canvasEl = canvasEl || null;
    this.onGesture = typeof onGesture === 'function' ? onGesture : () => {};
    this.options = {
      enableKeyboard: options.enableKeyboard !== false,
      fadeDurationMs: options.fadeDurationMs ?? DEFAULT_FADE_DURATION_S * 1000,
    };

    this.enabled = true;
    this.allowTap = options.allowTap !== false;
    this.shotStyle = SHOT_STYLES.includes(options.shotStyle) ? options.shotStyle : 'ANGLE_CURL';
    this.points = [];
    this.trails = [];
    this.ripples = [];
    this._lastCut = null;
    this._lastTap = null;
    this._activePointerId = null;
    this._ballBounds = null;
    this._holdStartMs = null;
    this._frozenHoldMs = 0;
    this._dragStartedMoving = false;
    this._width = 0;
    this._height = 0;
    this._dpr = 1;

    this._ctx =
      this.canvasEl && typeof this.canvasEl.getContext === 'function'
        ? this.canvasEl.getContext('2d')
        : null;

    this._onPointerDown = (e) => this._handlePointerDown(e);
    this._onPointerMove = (e) => this._handlePointerMove(e);
    this._onPointerUp = (e) => this._handlePointerUp(e);
    this._onPointerCancel = (e) => this._handlePointerCancel(e);
    this._onKeyDown = (e) => this._handleKeyDown(e);

    if (this.canvasEl && typeof this.canvasEl.addEventListener === 'function') {
      this.canvasEl.addEventListener('pointerdown', this._onPointerDown);
      this.canvasEl.addEventListener('pointermove', this._onPointerMove);
      this.canvasEl.addEventListener('pointerup', this._onPointerUp);
      this.canvasEl.addEventListener('pointercancel', this._onPointerCancel);
      this.resize();
    }

    if (
      this.options.enableKeyboard &&
      typeof window !== 'undefined' &&
      typeof window.addEventListener === 'function'
    ) {
      window.addEventListener('keydown', this._onKeyDown);
    }
  }

  _nowMs() {
    return typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  }

  _getCanvasPoint(event) {
    const rect =
      this.canvasEl && typeof this.canvasEl.getBoundingClientRect === 'function'
        ? this.canvasEl.getBoundingClientRect()
        : { left: 0, top: 0 };
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      t: this._nowMs(),
    };
  }

  _pushTrail(points, color) {
    if (!points || points.length < 2) return;
    this.trails.push({
      points: points.slice(),
      color,
      age: 0,
      duration: Math.max(0.05, this.options.fadeDurationMs / 1000),
    });
  }

  _pushRipple(x, y, direction, color) {
    this.ripples.push({
      x,
      y,
      direction,
      color,
      age: 0,
      duration: 0.28,
    });
  }

  _handlePointerDown(event) {
    if (!this.enabled || this._activePointerId !== null) return;
    this._activePointerId = event.pointerId;
    try {
      this.canvasEl?.setPointerCapture?.(event.pointerId);
    } catch {
      // Ignore capture errors for synthetic pointers
    }
    const pt = this._getCanvasPoint(event);
    this._holdStartMs = pt.t;
    this._frozenHoldMs = 0;
    this._dragStartedMoving = false;
    this.points = [pt];
  }

  _handlePointerMove(event) {
    if (!this.enabled || event.pointerId !== this._activePointerId) return;
    const pt = this._getCanvasPoint(event);
    if (!this._dragStartedMoving && this.points.length >= 1) {
      const start = this.points[0];
      if (Math.hypot(pt.x - start.x, pt.y - start.y) > DRAG_START_PX) {
        this._dragStartedMoving = true;
        this._frozenHoldMs = Math.max(0, pt.t - (this._holdStartMs ?? pt.t));
      }
    }
    const prev = this.points[this.points.length - 1];
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 2) {
      this.points.push(pt);
    }
  }

  _handlePointerUp(event) {
    if (event.pointerId !== this._activePointerId) return;
    try {
      this.canvasEl?.releasePointerCapture?.(event.pointerId);
    } catch {
      // Ignore capture release errors
    }

    const pt = this._getCanvasPoint(event);
    const prev = this.points[this.points.length - 1];
    if (!prev || pt.x !== prev.x || pt.y !== prev.y) {
      this.points.push(pt);
    }

    const nowMs = pt.t;
    const holdMs = this._dragStartedMoving
      ? this._frozenHoldMs
      : Math.max(0, nowMs - (this._holdStartMs ?? nowMs));

    const stroke = this.points;
    this.points = [];
    this._activePointerId = null;
    this._holdStartMs = null;
    this._frozenHoldMs = 0;
    this._dragStartedMoving = false;

    if (!this.enabled) return;

    const gesture = classifyStroke(stroke, this._lastCut, nowMs, {
      shotStyle: this.shotStyle,
      ballBounds: this._ballBounds,
      holdMs,
      allowTap: this.allowTap,
      viewportWidth: this._width,
    });

    if (gesture?.type === 'TAP_TOUCH') {
      if (this._lastTap && nowMs - this._lastTap.time >= 0 && nowMs - this._lastTap.time <= 380) {
        if (
          gesture.direction !== 0 &&
          this._lastTap.direction !== 0 &&
          gesture.direction === -this._lastTap.direction
        ) {
          gesture.rapidSwitch = true;
        } else if (gesture.direction === 0 && this._lastTap.direction === 0) {
          gesture.rapidForward = true;
        }
      }
      this._lastTap = { direction: gesture.direction, time: nowMs };
      this._lastCut = null;
      this._pushRipple(gesture.x, gesture.y, gesture.direction, getTrailColor(gesture));
      this.onGesture(gesture);
      return;
    }

    this._lastTap = null;
    this._pushTrail(stroke, getTrailColor(gesture));

    if (gesture) {
      if (gesture.type === 'CUT') {
        this._lastCut = { direction: gesture.direction, time: nowMs };
      } else {
        this._lastCut = null;
      }
      this.onGesture(gesture);
    }
  }

  _handlePointerCancel(event) {
    if (event.pointerId !== this._activePointerId) return;
    try {
      this.canvasEl?.releasePointerCapture?.(event.pointerId);
    } catch {
      // Ignore capture release errors
    }
    this._pushTrail(this.points, TRAIL_COLORS.NONE);
    this.points = [];
    this._activePointerId = null;
    this._holdStartMs = null;
    this._frozenHoldMs = 0;
    this._dragStartedMoving = false;
  }

  _handleKeyDown(event) {
    if (!this.enabled || event.repeat) return;

    const target = event.target;
    if (
      target &&
      (target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT')
    ) {
      return;
    }

    let gesture = null;
    switch (event.code) {
      case 'KeyA':
      case 'ArrowLeft':
        gesture = { type: 'CUT', direction: -1 };
        break;
      case 'KeyD':
      case 'ArrowRight':
        gesture = { type: 'CUT', direction: 1 };
        break;
      case 'KeyO':
        gesture = { type: 'MARSEILLE_TURN', spinDir: 1 };
        break;
      case 'KeyF':
        gesture = { type: 'PHANTOM_DRIBBLE', firstDir: 1 };
        break;
      case 'KeyW':
      case 'ArrowUp':
        gesture =
          this.shotStyle === 'IMPACT_STRIKE'
            ? {
                type: 'SHOOT',
                curve: 0,
                aimOffset: 0,
                shotStyle: this.shotStyle,
                speed: 27.5,
                loft: 5.6,
                contactGrade: 'CLEAN',
                impact: null,
              }
            : { type: 'SHOOT', curve: 0, aimOffset: 0, shotStyle: this.shotStyle };
        break;
      case 'KeyQ':
        gesture =
          this.shotStyle === 'IMPACT_STRIKE'
            ? {
                type: 'SHOOT',
                curve: -0.78,
                aimOffset: 0,
                shotStyle: this.shotStyle,
                speed: 27.5,
                loft: 5.6,
                contactGrade: 'CLEAN',
                impact: null,
              }
            : { type: 'SHOOT', curve: -0.78, aimOffset: 0, shotStyle: this.shotStyle };
        break;
      case 'KeyE':
        gesture =
          this.shotStyle === 'IMPACT_STRIKE'
            ? {
                type: 'SHOOT',
                curve: 0.78,
                aimOffset: 0,
                shotStyle: this.shotStyle,
                speed: 27.5,
                loft: 5.6,
                contactGrade: 'CLEAN',
                impact: null,
              }
            : { type: 'SHOOT', curve: 0.78, aimOffset: 0, shotStyle: this.shotStyle };
        break;
      default:
        return;
    }

    if (
      event.code === 'ArrowLeft' ||
      event.code === 'ArrowRight' ||
      event.code === 'ArrowUp'
    ) {
      event.preventDefault?.();
    }

    this.onGesture(gesture);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.points = [];
      this._activePointerId = null;
      this._lastCut = null;
      this._lastTap = null;
      this._holdStartMs = null;
      this._frozenHoldMs = 0;
      this._dragStartedMoving = false;
    }
  }

  setAllowTap(enabled) {
    this.allowTap = Boolean(enabled);
    if (!this.allowTap) {
      this._lastTap = null;
    }
  }

  setBallScreenBounds(bounds) {
    if (!bounds) {
      this._ballBounds = null;
      return;
    }
    if (
      Number.isFinite(bounds.cx) &&
      Number.isFinite(bounds.cy) &&
      Number.isFinite(bounds.r) &&
      bounds.r > 0
    ) {
      this._ballBounds = { cx: bounds.cx, cy: bounds.cy, r: bounds.r };
    }
  }

  getChargeState(nowMs = this._nowMs()) {
    const isDown = this._activePointerId !== null && this._holdStartMs !== null;
    const holdMs = isDown
      ? Math.max(0, this._dragStartedMoving ? this._frozenHoldMs : nowMs - this._holdStartMs)
      : 0;
    const isCharging =
      isDown &&
      this.enabled &&
      this.shotStyle === 'IMPACT_STRIKE' &&
      !this._dragStartedMoving &&
      holdMs >= BACKSWING_MIN_MS;
    const chargeRatio = clamp((holdMs - BACKSWING_MIN_MS) / BACKSWING_FULL_SPAN_MS, 0, 1);
    const overcharged = holdMs > BACKSWING_OVERCHARGE_MS;
    return { isCharging, holdMs, chargeRatio, overcharged };
  }

  setShotStyle(style) {
    if (SHOT_STYLES.includes(style)) {
      this.shotStyle = style;
    }
    return this.shotStyle;
  }

  getShotStyle() {
    return this.shotStyle;
  }

  resize() {
    if (!this.canvasEl) return;

    const rect =
      typeof this.canvasEl.getBoundingClientRect === 'function'
        ? this.canvasEl.getBoundingClientRect()
        : null;
    const width =
      rect && rect.width > 0
        ? rect.width
        : this.canvasEl.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 0);
    const height =
      rect && rect.height > 0
        ? rect.height
        : this.canvasEl.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 0);

    const dpr = clamp(
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      1,
      2
    );

    this._width = width;
    this._height = height;
    this._dpr = dpr;

    if (width > 0 && height > 0) {
      this.canvasEl.width = Math.round(width * dpr);
      this.canvasEl.height = Math.round(height * dpr);
      this._ctx?.setTransform?.(dpr, 0, 0, dpr, 0, 0);
    }
  }

  _drawSmoothStroke(ctx, pts, color, alpha, widthBase) {
    if (!pts || pts.length < 2) return;

    const tracePath = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
    };

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer neon glow
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.lineWidth = widthBase * 1.65;
    tracePath();
    ctx.stroke();

    // Bright inner core
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#ffffff';
    ctx.shadowBlur = 6;
    ctx.lineWidth = Math.max(1.5, widthBase * 0.52);
    tracePath();
    ctx.stroke();

    ctx.restore();
  }

  _drawImpactReticle(ctx, nowMs) {
    const { cx, cy, r } = this._ballBounds;

    ctx.save();
    // Thin dashed outer ring
    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.34)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Faint inner sweet-spot ring
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Tiny center crosshair dots
    ctx.fillStyle = 'rgba(248, 250, 252, 0.48)';
    const dots = [
      [cx, cy, 2],
      [cx - r * 0.2, cy, 1.3],
      [cx + r * 0.2, cy, 1.3],
      [cx, cy - r * 0.2, 1.3],
      [cx, cy + r * 0.2, 1.3],
    ];
    for (const [dx, dy, rad] of dots) {
      ctx.beginPath();
      ctx.arc(dx, dy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing clockwise Backswing Charge Arc when charging
    const charge = this.getChargeState(nowMs);
    if (charge.isCharging) {
      const arcRadius = r + 8;
      const startAngle = -Math.PI * 0.5;
      const endAngle = startAngle + Math.max(0.06, charge.chargeRatio) * Math.PI * 2;
      let arcColor = '#34d399';
      let blur = 14;

      if (charge.overcharged) {
        const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.025);
        arcColor = pulse > 0.5 ? '#ef4444' : '#fb7185';
        blur = 14 + pulse * 14;
      } else if (charge.chargeRatio >= 0.55) {
        arcColor = '#fde047';
        blur = 18;
      }

      ctx.beginPath();
      ctx.arc(cx, cy, arcRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 4.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, arcRadius, startAngle, endAngle);
      ctx.lineCap = 'round';
      ctx.strokeStyle = arcColor;
      ctx.shadowColor = arcColor;
      ctx.shadowBlur = blur;
      ctx.lineWidth = 4.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  renderTrail(dt = 0) {
    const ctx = this._ctx;
    if (!ctx) return;

    const stepDt = Math.max(0, Number.isFinite(dt) ? dt : 0);
    ctx.clearRect(0, 0, this._width, this._height);

    if (this.enabled && this.shotStyle === 'IMPACT_STRIKE' && this._ballBounds) {
      this._drawImpactReticle(ctx, this._nowMs());
    }

    // Advance and draw fading completed trails
    const alive = [];
    for (let i = 0; i < this.trails.length; i++) {
      const trail = this.trails[i];
      trail.age += stepDt;
      if (trail.age < trail.duration) {
        const t = 1 - trail.age / trail.duration;
        const alpha = Math.pow(t, 1.5);
        this._drawSmoothStroke(ctx, trail.points, trail.color, alpha, 2 + 5 * t);
        alive.push(trail);
      }
    }
    this.trails = alive;

    // Advance and draw expanding tap ball-touch ripples
    const aliveRipples = [];
    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i];
      rp.age += stepDt;
      if (rp.age < rp.duration) {
        const t = rp.age / rp.duration;
        const radius = 12 + t * 34;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = Math.max(1.5, 3.4 * (1 - t));
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Directional chevron inside ripple (<, >, or ^)
        const s = 6 + t * 4;
        ctx.beginPath();
        if (rp.direction < 0) {
          ctx.moveTo(rp.x + s * 0.4, rp.y - s);
          ctx.lineTo(rp.x - s * 0.6, rp.y);
          ctx.lineTo(rp.x + s * 0.4, rp.y + s);
        } else if (rp.direction > 0) {
          ctx.moveTo(rp.x - s * 0.4, rp.y - s);
          ctx.lineTo(rp.x + s * 0.6, rp.y);
          ctx.lineTo(rp.x - s * 0.4, rp.y + s);
        } else {
          ctx.moveTo(rp.x - s, rp.y + s * 0.4);
          ctx.lineTo(rp.x, rp.y - s * 0.6);
          ctx.lineTo(rp.x + s, rp.y + s * 0.4);
        }
        ctx.stroke();
        ctx.restore();
        aliveRipples.push(rp);
      }
    }
    this.ripples = aliveRipples;

    // Draw currently active drag stroke with live dribble/shot color preview
    let activeColor = TRAIL_COLORS.active;
    let isShootPreview = false;
    if (this.points.length >= 2) {
      const previewNow = this._nowMs();
      const previewHoldMs = this._dragStartedMoving
        ? this._frozenHoldMs
        : Math.max(0, previewNow - (this._holdStartMs ?? previewNow));
      const previewGesture = classifyStroke(this.points, this._lastCut, previewNow, {
        shotStyle: this.shotStyle,
        ballBounds: this._ballBounds,
        holdMs: previewHoldMs,
        allowTap: false,
        viewportWidth: this._width,
      });
      activeColor = previewGesture ? getTrailColor(previewGesture) : TRAIL_COLORS.active;
      isShootPreview = previewGesture?.type === 'SHOOT';
      this._drawSmoothStroke(ctx, this.points, activeColor, 0.95, isShootPreview ? 7 : 6);
    }

    if (this.points.length >= 1) {
      const head = this.points[this.points.length - 1];
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = activeColor;
      ctx.shadowBlur = isShootPreview ? 20 : 16;
      ctx.beginPath();
      ctx.arc(head.x, head.y, isShootPreview ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  destroy() {
    if (this.canvasEl && typeof this.canvasEl.removeEventListener === 'function') {
      this.canvasEl.removeEventListener('pointerdown', this._onPointerDown);
      this.canvasEl.removeEventListener('pointermove', this._onPointerMove);
      this.canvasEl.removeEventListener('pointerup', this._onPointerUp);
      this.canvasEl.removeEventListener('pointercancel', this._onPointerCancel);
    }
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('keydown', this._onKeyDown);
    }
    if (this._ctx) {
      this._ctx.clearRect(0, 0, this._width, this._height);
    }
    this.points = [];
    this.trails = [];
    this.ripples = [];
    this._activePointerId = null;
    this._lastCut = null;
    this._lastTap = null;
    this._holdStartMs = null;
    this._frozenHoldMs = 0;
    this._dragStartedMoving = false;
  }
}
