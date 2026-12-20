const DEFAULT_FADE_DURATION_S = 0.28;
const DOUBLE_CUT_WINDOW_MS = 420;
const LEG_NOISE_PX = 6;
const ZIGZAG_LEG_MIN_PX = 26;

export const SHOT_STYLES = ['ANGLE_CURL', 'ARC_DRAW', 'HOOK_FLICK'];

const TRAIL_COLORS = {
  active: '#e0f2fe',
  MARSEILLE_TURN: '#facc15', // gold
  PHANTOM_DRIBBLE: '#e879f9', // magenta
  SHOOT_STRAIGHT: '#22d3ee', // cyan
  SHOOT_CURL: '#fb923c', // orange
  CUT: '#34d399', // emerald
  NONE: '#cbd5e1',
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getTrailColor(gesture) {
  if (!gesture) return TRAIL_COLORS.NONE;
  if (gesture.type === 'MARSEILLE_TURN') return TRAIL_COLORS.MARSEILLE_TURN;
  if (gesture.type === 'PHANTOM_DRIBBLE') return TRAIL_COLORS.PHANTOM_DRIBBLE;
  if (gesture.type === 'CUT') return TRAIL_COLORS.CUT;
  if (gesture.type === 'SHOOT') {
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
 * Pure, DOM-free gesture classifier for STRIKER POV pointer strokes.
 * @param {Array<{x: number, y: number, t?: number}>} points
 * @param {{direction: -1 | 1, time: number} | null} [lastCut=null]
 * @param {number} [nowMs=0]
 * @param {{shotStyle?: 'ANGLE_CURL' | 'ARC_DRAW' | 'HOOK_FLICK'}} [options={}]
 * @returns {object | null}
 */
export function classifyStroke(points, lastCut = null, nowMs = 0, options = {}) {
  if (!Array.isArray(points) || points.length < 2) return null;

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

  // 2a. PHANTOM_DRIBBLE via single horizontal zigzag stroke
  if (bboxW >= 60 && bboxW >= bboxH * 0.85) {
    const sigLegs = extractHorizontalLegs(points).filter(
      (leg) => Math.abs(leg) >= ZIGZAG_LEG_MIN_PX
    );
    for (let i = 0; i < sigLegs.length - 1; i++) {
      if (sigLegs[i] * sigLegs[i + 1] < 0) {
        return {
          type: 'PHANTOM_DRIBBLE',
          firstDir: sigLegs[i] >= 0 ? 1 : -1,
        };
      }
    }
  }

  // 2b. PHANTOM_DRIBBLE via rapid opposite two-swipe within 420ms
  const isHorizontalCut = Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.05;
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
  if (shotStyle === 'ARC_DRAW') {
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

  // 4. CUT: single horizontal swipe
  if (isHorizontalCut) {
    return {
      type: 'CUT',
      direction: dx > 0 ? 1 : -1,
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
    this.shotStyle = SHOT_STYLES.includes(options.shotStyle) ? options.shotStyle : 'ANGLE_CURL';
    this.points = [];
    this.trails = [];
    this._lastCut = null;
    this._activePointerId = null;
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

  _handlePointerDown(event) {
    if (!this.enabled || this._activePointerId !== null) return;
    this._activePointerId = event.pointerId;
    try {
      this.canvasEl?.setPointerCapture?.(event.pointerId);
    } catch {
      // Ignore capture errors for synthetic pointers
    }
    this.points = [this._getCanvasPoint(event)];
  }

  _handlePointerMove(event) {
    if (!this.enabled || event.pointerId !== this._activePointerId) return;
    const pt = this._getCanvasPoint(event);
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

    const stroke = this.points;
    this.points = [];
    this._activePointerId = null;

    if (!this.enabled) return;

    const nowMs = this._nowMs();
    const gesture = classifyStroke(stroke, this._lastCut, nowMs, { shotStyle: this.shotStyle });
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
        gesture = { type: 'SHOOT', curve: 0, aimOffset: 0, shotStyle: this.shotStyle };
        break;
      case 'KeyQ':
        gesture = { type: 'SHOOT', curve: -0.78, aimOffset: 0, shotStyle: this.shotStyle };
        break;
      case 'KeyE':
        gesture = { type: 'SHOOT', curve: 0.78, aimOffset: 0, shotStyle: this.shotStyle };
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
    }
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

  renderTrail(dt = 0) {
    const ctx = this._ctx;
    if (!ctx) return;

    const stepDt = Math.max(0, Number.isFinite(dt) ? dt : 0);
    ctx.clearRect(0, 0, this._width, this._height);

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

    // Draw currently active drag stroke
    if (this.points.length >= 2) {
      this._drawSmoothStroke(ctx, this.points, TRAIL_COLORS.active, 0.95, 6);
    }

    if (this.points.length >= 1) {
      const head = this.points[this.points.length - 1];
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 5, 0, Math.PI * 2);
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
    this._activePointerId = null;
    this._lastCut = null;
  }
}
