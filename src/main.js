import * as THREE from 'three';
import { GameLoop } from './engine/GameLoop.js';
import { GestureRecognizer, SHOT_STYLES } from './engine/GestureRecognizer.js';
import { SoundEngine } from './engine/SoundEngine.js';
import { PITCH, FIXED_SHOT_SPEED, IMPACT_AIM_SHIFT_RAD, PhysicsWorld } from './physics/PhysicsWorld.js';
import { AutoRunStriker } from './gameplay/AutoRunStriker.js';
import { DefenderLineAI } from './gameplay/DefenderLineAI.js';
import { ScoreComboManager, LeaderboardStore } from './gameplay/ScoreComboManager.js';
import { evaluateShotForm } from './gameplay/ShotCoach.js';
import { FirstPersonRig } from './models/FirstPersonRig.js';
import { buildStadium } from './models/PitchBuilder.js';
import { BallModel } from './models/BallModel.js';
import { PlayerModel } from './models/PlayerModel.js';

const PLAYER_NAME_KEY = 'striker_pov_player_name_v1';
const SHOT_STYLE_KEY = 'striker_pov_shot_style_v2';
const FK_TUTORIAL_KEY = 'striker_pov_fk_tutorial_v1';
const SHOT_STYLE_META = {
  ANGLE_CURL: {
    shortLabel: 'A 방향',
    hint: '↑ 직선 · ↗ 우측 감아차기 · ↖ 좌측 감아차기',
    strip: '탭 잔발 · ←→ 볼터치 · ⇄ 팬텀 · ↑/↖/↗ 슛',
  },
  ARC_DRAW: {
    shortLabel: 'B 궤적',
    hint: '↗ 대각 직선강슛 · ( 우측 감기 · ) 좌측 감기',
    strip: '탭 잔발 · ←→ 볼터치 · ⇄ 팬텀 · ↗/( ) 슛',
  },
  HOOK_FLICK: {
    shortLabel: 'C 끝꺾기',
    hint: '위로 긋다 끝에서 → 우측감기 · ← 좌측감기',
    strip: '탭 잔발 · ←→ 볼터치 · ⇄ 팬텀 · ↑→/← 슛',
  },
  IMPACT_STRIKE: {
    shortLabel: 'D 임팩트',
    hint: '출발 전 꾹(백스윙) → 공을 통과해 위로 스와이프! (옆면=감기 · 아랫면=칩)',
    strip: '탭 잔발 · ←→ 볼터치 · ⇄ 팬텀 · 공 위로 슛',
  },
};

const _tmpBallCenter = new THREE.Vector3();
const _tmpBallSide = new THREE.Vector3();
const _tmpBallEdge = new THREE.Vector3();
const DEFAULT_MODIFIERS = {
  gravityScale: 1,
  frictionScale: 1,
  restitutionScale: 1,
  curveScale: 1,
};

// ---------------------------------------------------------------------------
// 1. Three.js Renderer, Scene, Camera, Lighting & Stadium
// ---------------------------------------------------------------------------
const container = document.getElementById('canvas-container');
const gestureCanvas = document.getElementById('gesture-canvas');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x060d1c);
scene.fog = new THREE.FogExp2(0x081326, 0.0082);

const camera = new THREE.PerspectiveCamera(
  68,
  window.innerWidth / Math.max(1, window.innerHeight),
  0.2,
  180
);

const isMobileViewport = () => window.innerWidth < 768;
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
container.appendChild(renderer.domElement);

// Night-match lighting tuned for mobile clarity & vibrant grass contrast
const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f2f1c, 0.95);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.48);
keyLight.position.set(14, 34, 24);
keyLight.castShadow = true;
const shadowRes = isMobileViewport() ? 1024 : 2048;
keyLight.shadow.mapSize.width = shadowRes;
keyLight.shadow.mapSize.height = shadowRes;
keyLight.shadow.camera.near = 4;
keyLight.shadow.camera.far = 110;
keyLight.shadow.camera.left = -22;
keyLight.shadow.camera.right = 22;
keyLight.shadow.camera.top = 42;
keyLight.shadow.camera.bottom = -42;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.52);
rimLight.position.set(-18, 16, -28);
scene.add(rimLight);

const stadium = buildStadium(scene, PITCH);

// ---------------------------------------------------------------------------
// 2. Game Engine, Physics, Gameplay & 3D Models
// ---------------------------------------------------------------------------
const sound = new SoundEngine();
const physics = new PhysicsWorld();
const striker = new AutoRunStriker(PITCH);
const defenderLineAI = new DefenderLineAI(PITCH);
const leaderboard = new LeaderboardStore();
const score = new ScoreComboManager(leaderboard);

const rig = new FirstPersonRig(camera, scene, PITCH);
const ballModel = new BallModel(scene, PITCH.ballRadius);

const defenderModels = new Map();
let gkModel = null;

function disposeActorModels() {
  for (const model of defenderModels.values()) {
    model.dispose();
  }
  defenderModels.clear();
  if (gkModel) {
    gkModel.dispose();
    gkModel = null;
  }
}

function rebuildActorModels(defenders, goalkeeper) {
  disposeActorModels();
  for (const d of defenders) {
    const model = new PlayerModel(scene, d.role, d.number);
    model.sync({ ...d, stunDir: d.stunVelX ? Math.sign(d.stunVelX) : 1 }, elapsedTime);
    defenderModels.set(d.id, model);
  }
  if (goalkeeper) {
    gkModel = new PlayerModel(scene, 'GK', goalkeeper.number);
    gkModel.sync(goalkeeper, elapsedTime);
  }
}

function syncActorVisuals(timeSec) {
  const defs = defenderLineAI.getDefenders();
  for (const d of defs) {
    const model = defenderModels.get(d.id);
    if (model) {
      model.sync({ ...d, stunDir: d.stunVelX ? Math.sign(d.stunVelX) : 1 }, timeSec);
    }
  }
  if (gkModel) {
    gkModel.sync(defenderLineAI.getGoalkeeper(), timeSec);
  }
}

function syncPhysicsActors() {
  const defs = defenderLineAI.getDefenders();
  for (const d of defs) {
    physics.syncDefenderBody(
      d.id,
      d.x,
      d.z,
      0.62,
      1.85,
      d.active && !d.beaten && d.stunTimer <= 0,
      d.y ?? 0
    );
  }
  const gk = defenderLineAI.getGoalkeeper();
  const gkDiving = Boolean(gk.reacting) && (gk.diveProgress ?? 0) >= 0.25;
  const gkHeight = gkDiving ? 1.44 : 1.78;
  const gkCenterY = gkDiving ? 0.75 : 0.89;
  physics.syncGoalkeeperBody(gk.x, gkCenterY, gk.z, gk.blockWidth ?? 1.18, gkHeight);
}

function enrichBallTransform(bt) {
  const curveVal = bt.spinY || 0;
  return {
    ...bt,
    curve: curveVal,
    spin: { x: 0, y: -curveVal * 18, z: 0 },
  };
}

// ---------------------------------------------------------------------------
// 3. 3D Goal Celebration Confetti System
// ---------------------------------------------------------------------------
const confettiParticles = [];
const confettiGeo = new THREE.BoxGeometry(0.22, 0.22, 0.05);

function spawnGoalConfetti(impactX = 0, impactY = 1.6, golden = false) {
  const colors = golden
    ? [0xfacc15, 0xf59e0b, 0x22d3ee, 0xf8fafc, 0xfef08a]
    : [0x22d3ee, 0x34d399, 0xfacc15, 0xf8fafc, 0x38bdf8];

  for (let i = 0; i < 48; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(confettiGeo, mat);
    mesh.position.set(
      impactX + (Math.random() - 0.5) * 4.2,
      Math.max(0.8, impactY) + (Math.random() - 0.3) * 1.6,
      PITCH.goalZ + (Math.random() - 0.5) * 1.8
    );
    scene.add(mesh);
    confettiParticles.push({
      mesh,
      vx: (Math.random() - 0.5) * 9.5,
      vy: 4.5 + Math.random() * 8.5,
      vz: 2.0 + Math.random() * 8.5,
      rx: (Math.random() - 0.5) * 11,
      ry: (Math.random() - 0.5) * 11,
      life: 1.9 + Math.random() * 0.6,
    });
  }
}

function updateConfetti(dt) {
  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.life -= dt;
    if (p.life <= 0) {
      scene.remove(p.mesh);
      p.mesh.material.dispose();
      confettiParticles.splice(i, 1);
      continue;
    }
    p.vy -= 12.5 * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    p.mesh.rotation.x += p.rx * dt;
    p.mesh.rotation.y += p.ry * dt;
  }
}

// ---------------------------------------------------------------------------
// 4. DOM Bindings
// ---------------------------------------------------------------------------
const ui = {
  zoneVignette: document.getElementById('zone-vignette'),
  impactFlash: document.getElementById('impact-flash'),
  hudTop: document.getElementById('hud-top'),
  scoreValue: document.getElementById('score-value'),
  beatTarget: document.getElementById('beat-target'),
  comboPill: document.getElementById('combo-pill'),
  comboValue: document.getElementById('combo-value'),
  comboMult: document.getElementById('combo-mult'),
  waveBadge: document.getElementById('wave-badge'),
  btnWavePrev: document.getElementById('btn-wave-prev'),
  btnWaveNext: document.getElementById('btn-wave-next'),
  defAhead: document.getElementById('def-ahead'),
  defChip: document.querySelector('.tele-def'),
  goalDist: document.getElementById('goal-dist'),
  heartsRow: document.getElementById('hearts-row'),
  btnMute: document.getElementById('btn-mute'),
  btnLab: document.getElementById('btn-lab'),
  btnRestart: document.getElementById('btn-restart'),
  btnHudHome: document.getElementById('btn-hud-home'),
  shotLabTop: document.getElementById('shot-lab-top'),
  shotLabTeleRow: document.querySelector('#shot-lab-top .shot-lab-tele-row'),
  shotLabTelemetry: document.getElementById('shot-lab-telemetry'),
  btnLabOptions: document.getElementById('btn-lab-options'),
  btnLabFkGuide: document.getElementById('btn-lab-fk-guide'),
  btnLabMute: document.getElementById('btn-lab-mute'),
  btnLabPhysics: document.getElementById('btn-lab-physics'),
  btnShotLabHome: document.getElementById('btn-shot-lab-home'),
  btnFkGuide: document.getElementById('btn-fk-guide'),
  fkTutorialModal: document.getElementById('fk-tutorial-modal'),
  fkTutorialCanvas: document.getElementById('fk-tutorial-canvas'),
  btnFkStart: document.getElementById('btn-fk-start'),
  shotLabPanel: document.getElementById('shot-lab-panel'),
  shotStyleHint: document.getElementById('shot-style-hint'),
  shotStyleBtns: Array.from(document.querySelectorAll('[data-shot-style]')),
  labPosBtns: Array.from(document.querySelectorAll('[data-lab-pos]')),
  labDistBtns: Array.from(document.querySelectorAll('[data-lab-dist]')),
  labDefBtns: Array.from(document.querySelectorAll('[data-lab-def]')),
  btnLabVec: document.getElementById('btn-lab-vec'),
  physicsLab: document.getElementById('physics-lab'),
  btnLabClose: document.getElementById('btn-lab-close'),
  btnLabReset: document.getElementById('btn-lab-reset'),
  sliderGravity: document.getElementById('slider-gravity'),
  valGravity: document.getElementById('val-gravity'),
  sliderFriction: document.getElementById('slider-friction'),
  valFriction: document.getElementById('val-friction'),
  sliderRestitution: document.getElementById('slider-restitution'),
  valRestitution: document.getElementById('val-restitution'),
  sliderCurve: document.getElementById('slider-curve'),
  valCurve: document.getElementById('val-curve'),
  toggleVectors: document.getElementById('toggle-vectors'),
  waveBanner: document.getElementById('wave-banner'),
  waveBannerKicker: document.getElementById('wave-banner-kicker'),
  waveBannerTitle: document.getElementById('wave-banner-title'),
  calloutLayer: document.getElementById('callout-layer'),
  impactCard: document.getElementById('impact-card'),
  impactGrade: document.getElementById('impact-grade'),
  impactCoachTag: document.getElementById('impact-coach-tag'),
  impactCoachBody: document.getElementById('impact-coach-body'),
  coachTip: document.getElementById('coach-tip'),
  coachBars: {
    contact: document.getElementById('coach-bar-contact'),
    swing: document.getElementById('coach-bar-swing'),
    follow: document.getElementById('coach-bar-follow'),
    timing: document.getElementById('coach-bar-timing'),
  },
  coachVals: {
    contact: document.getElementById('coach-val-contact'),
    swing: document.getElementById('coach-val-swing'),
    follow: document.getElementById('coach-val-follow'),
    timing: document.getElementById('coach-val-timing'),
  },
  impactCanvas: document.getElementById('impact-analyzer-canvas'),
  impSpd: document.getElementById('imp-spd'),
  impSpin: document.getElementById('imp-spin'),
  impLoft: document.getElementById('imp-loft'),
  impTiming: document.getElementById('imp-timing'),
  skillToast: document.getElementById('skill-toast'),
  resolutionCard: document.getElementById('resolution-card'),
  resKicker: document.getElementById('res-kicker'),
  resTitle: document.getElementById('res-title'),
  resPoints: document.getElementById('res-points'),
  resSub: document.getElementById('res-sub'),
  resChips: document.getElementById('res-chips'),
  recordToast: document.getElementById('record-toast'),
  gestureStrip: document.getElementById('gesture-strip'),
  overlayTitle: document.getElementById('overlay-title'),
  titleDemoCanvas: document.getElementById('title-demo-canvas'),
  playerNameInput: document.getElementById('player-name-input'),
  btnStart: document.getElementById('btn-start'),
  btnPractice: document.getElementById('btn-practice'),
  btnShotLab: document.getElementById('btn-shot-lab'),
  btnFreeKick: document.getElementById('btn-freekick'),
  btnTitleGuide: document.getElementById('btn-title-guide'),
  titleGuideSheet: document.getElementById('title-guide-sheet'),
  btnTitleGuideClose: document.getElementById('btn-title-guide-close'),
  titleTickerViewport: document.querySelector('.title-ticker-viewport'),
  titleTickerGroupA: document.getElementById('title-ticker-group-a'),
  titleTickerGroupB: document.getElementById('title-ticker-group-b'),
  btnTitleBoard: document.getElementById('btn-title-board'),
  titleBoardSheet: document.getElementById('title-board-sheet'),
  btnTitleBoardClose: document.getElementById('btn-title-board-close'),
  titleLeaderboard: document.getElementById('title-leaderboard'),
  overlayGameOver: document.getElementById('overlay-gameover'),
  goRecordBadge: document.getElementById('go-record-badge'),
  goScore: document.getElementById('go-score'),
  goRankPill: document.getElementById('go-rank-pill'),
  goName: document.getElementById('go-name'),
  goStatWave: document.getElementById('go-stat-wave'),
  goStatGoals: document.getElementById('go-stat-goals'),
  goStatCombo: document.getElementById('go-stat-combo'),
  goStatLongest: document.getElementById('go-stat-longest'),
  gameoverLeaderboard: document.getElementById('gameover-leaderboard'),
  btnRematch: document.getElementById('btn-rematch'),
  btnShare: document.getElementById('btn-share'),
  btnHome: document.getElementById('btn-home'),
  toast: document.getElementById('toast'),
};

// ---------------------------------------------------------------------------
// 5. Runtime State & Helpers
// ---------------------------------------------------------------------------
let appMode = 'MATCH'; // 'MATCH' | 'PRACTICE' | 'SHOT_LAB' | 'FREE_KICK'
let phase = 'TITLE'; // 'TITLE' | 'WAVE_INTRO' | 'DRIBBLE' | 'SHOT_FLIGHT' | 'RESOLUTION' | 'GAME_OVER'
let phaseTimer = 0;
let elapsedTime = 0;
let currentWave = 1;
let currentSpecialWave = null;
let isFreeKickRound = false;
let freeKickNextWave = 2;
let fkTutorialOpen = false;
let fkTutorialAnimTime = 0;
let defendersAheadAtShot = 0;
let shotCurve = 0;
let pendingResolution = null;
let slowMoTimer = 0;
let resolutionTimeScaleTimer = 0;
let skillToastTimer = 0;
let impactCardTimer = 0;
let recordToastTimer = 0;
let toastTimer = 0;
let goalLineRushTimer = 0;
let labOpen = false;
let shotLabMenuOpen = false;
let lastCoachShotRes = null;
let titleBoardOpen = false;
let titleGuideOpen = false;
let prevHearts = 3;

function formatRankOrdinal(rank) {
  const n = Math.max(1, Math.floor(Number(rank) || 1));
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

function setTitleBoardOpen(open) {
  titleBoardOpen = Boolean(open);
  if (titleBoardOpen) {
    titleGuideOpen = false;
    ui.titleGuideSheet?.classList.add('hidden');
  }
  if (ui.titleBoardSheet) {
    ui.titleBoardSheet.classList.toggle('hidden', !titleBoardOpen);
  }
}

function setTitleGuideOpen(open) {
  titleGuideOpen = Boolean(open);
  if (titleGuideOpen) {
    titleBoardOpen = false;
    ui.titleBoardSheet?.classList.add('hidden');
  }
  if (ui.titleGuideSheet) {
    ui.titleGuideSheet.classList.toggle('hidden', !titleGuideOpen);
  }
}

function renderTitleTicker(entries) {
  if (!ui.titleTickerGroupA || !ui.titleTickerGroupB) return;
  const buildGroup = () => {
    const frag = document.createDocumentFragment();
    const tag = document.createElement('span');
    tag.className = 'ticker-live-tag';
    tag.textContent = 'LIVE RANKING';
    frag.appendChild(tag);

    const addSep = () => {
      const sep = document.createElement('span');
      sep.className = 'ticker-sep';
      sep.textContent = '·';
      frag.appendChild(sep);
    };

    if (entries && entries.length > 0) {
      entries.forEach((entry, idx) => {
        const rank = idx + 1;
        addSep();
        const item = document.createElement('span');
        item.className = rank === 1 ? 'ticker-item is-top' : 'ticker-item';
        const rankB = document.createElement('b');
        rankB.textContent = formatRankOrdinal(rank);
        const nameTxt = document.createTextNode(entry.name);
        const scoreEm = document.createElement('em');
        scoreEm.textContent = `${entry.score.toLocaleString()} PTS`;
        item.append(rankB, nameTxt, scoreEm);
        frag.appendChild(item);
      });
    } else {
      const msgs = [
        '아직 등록된 기록이 없어요',
        '첫 번째 1st 스트라이커에 도전하세요',
        '공 옆을 감아 차 코너를 노려보세요',
      ];
      for (const msg of msgs) {
        addSep();
        const item = document.createElement('span');
        item.className = 'ticker-item';
        item.textContent = msg;
        frag.appendChild(item);
      }
    }
    addSep();
    return frag;
  };

  ui.titleTickerGroupA.replaceChildren(buildGroup());
  ui.titleTickerGroupB.replaceChildren(buildGroup());
}

const TITLE_DEMO_SPOT = { x: 0, y: PITCH.ballRadius, z: -14.8 };
const TITLE_DEMO_CYCLE = 3.6;
let titleDemoTime = 0;
let titleDemoLastCycle = -1;
let titleDemoDirty = false;
const _titleDemoQuat = new THREE.Quaternion();

function resizeTitleDemoCanvas() {
  if (!ui.titleDemoCanvas) return;
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ui.titleDemoCanvas.width = Math.round(w * dpr);
  ui.titleDemoCanvas.height = Math.round(h * dpr);
}

function clearTitleDemoCanvas() {
  if (!ui.titleDemoCanvas) return;
  const ctx = ui.titleDemoCanvas.getContext('2d');
  if (ctx) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ui.titleDemoCanvas.width, ui.titleDemoCanvas.height);
  }
  titleDemoDirty = false;
}

function computeTitleDemoBall(t, side) {
  if (t >= 1.18 && t < 2.95) {
    const u = Math.min(1, (t - 1.18) / 1.28);
    const x = side * 2.25 * u - side * 4.55 * u * u;
    const y =
      u < 1
        ? PITCH.ballRadius + 3.42 * u - 1.94 * u * u
        : Math.max(PITCH.ballRadius, 1.70 - (t - 2.46) * 2.1);
    const z = TITLE_DEMO_SPOT.z - 20.2 * u;
    const vx = (side * 2.25 - side * 9.1 * u) / 1.28;
    const vy = u < 1 ? (3.42 - 3.88 * u) / 1.28 : 0;
    const vz = u < 1 ? -20.2 / 1.28 : 0;
    return {
      pos: { x, y, z },
      quat: _titleDemoQuat,
      vel: { x: vx, y: vy, z: vz },
      inFlight: t < 2.55,
      curve: -side * 1.35,
      spin: { x: 0, y: side * 24, z: 0 },
    };
  }
  return {
    pos: { x: TITLE_DEMO_SPOT.x, y: TITLE_DEMO_SPOT.y, z: TITLE_DEMO_SPOT.z },
    quat: _titleDemoQuat,
    vel: { x: 0, y: 0, z: 0 },
    inFlight: false,
    curve: 0,
    spin: { x: 0, y: side * 0.8, z: 0 },
  };
}

function drawTitleSwipeFlow(t, side, ballScreen) {
  if (!ui.titleDemoCanvas) return;
  const ctx = ui.titleDemoCanvas.getContext('2d');
  if (!ctx) return;

  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (phase !== 'TITLE' || titleBoardOpen || titleGuideOpen || !ballScreen) {
    titleDemoDirty = false;
    return;
  }

  const clampVal = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const easeInOutCubic = (p) =>
    p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);
  const quadPt = (p0, p1, p2, p) => {
    const m = 1 - p;
    return {
      x: m * m * p0.x + 2 * m * p * p1.x + p * p * p2.x,
      y: m * m * p0.y + 2 * m * p * p1.y + p * p * p2.y,
    };
  };

  const cx = ballScreen.cx;
  const cy = ballScreen.cy;
  const r = clampVal(ballScreen.r, 24, 44);

  // Pre-impact side target rim & compact pill label
  if (t < 1.42) {
    const rimAlpha =
      t < 1.18 ? 0.6 + 0.32 * Math.sin(t * 9) : 1 - clampVal((t - 1.18) / 0.24, 0, 1);

    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${rimAlpha * 0.22})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 7, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(52, 211, 153, ${rimAlpha})`;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (side > 0) ctx.arc(cx, cy, r + 7, -0.82, 0.82);
    else ctx.arc(cx, cy, r + 7, Math.PI - 0.82, Math.PI + 0.82);
    ctx.stroke();

    const label = side > 0 ? '우측 옆면 감아차기' : '좌측 옆면 감아차기';
    ctx.font = '700 11px "Pretendard", "Noto Sans KR", -apple-system, sans-serif';
    const tw = ctx.measureText(label).width;
    const pw = tw + 16;
    const ph = 22;
    const px = cx - pw * 0.5;
    const py = cy + r + 16;
    ctx.fillStyle = `rgba(6, 12, 22, ${rimAlpha * 0.72})`;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(px, py, pw, ph, 11);
    } else {
      ctx.rect(px, py, pw, ph);
    }
    ctx.fill();
    ctx.fillStyle = `rgba(248, 250, 252, ${rimAlpha * 0.92})`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, py + ph * 0.5 + 0.5);
    ctx.restore();
  }

  // Side-impact contact ripple & curved spin arrow
  if (t >= 1.12 && t < 1.98) {
    const p = clampVal((t - 1.12) / 0.86, 0, 1);
    const ix = cx + side * r * 0.92;
    const iy = cy - r * 0.06;
    ctx.save();
    ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - p) * 0.9})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ix, iy, 6 + easeOutCubic(p) * 26, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - p) * 0.95})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(ix, iy, 3 + easeOutCubic(p) * 16, 0, Math.PI * 2);
    ctx.stroke();

    const sa = clampVal(1 - (t - 1.35) / 0.62, 0, 1);
    if (sa > 0.02) {
      const arcR = r + 15;
      const aL = -Math.PI * 0.82;
      const aR = -Math.PI * 0.18;
      ctx.strokeStyle = `rgba(52, 211, 153, ${sa})`;
      ctx.fillStyle = `rgba(52, 211, 153, ${sa})`;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (side > 0) ctx.arc(cx, cy, arcR, aR, aL, true);
      else ctx.arc(cx, cy, arcR, aL, aR, false);
      ctx.stroke();

      const tipA = side > 0 ? aL : aR;
      const tan = tipA + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
      const tx = cx + Math.cos(tipA) * arcR;
      const ty = cy + Math.sin(tipA) * arcR;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - Math.cos(tan - 0.55) * 6.5, ty - Math.sin(tan - 0.55) * 6.5);
      ctx.lineTo(tx - Math.cos(tan + 0.55) * 6.5, ty - Math.sin(tan + 0.55) * 6.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Silky kinetic curved-swipe flow ribbon grazing outer side rim
  if (t >= 0.35 && t < 1.9) {
    const pRaw = clampVal((t - 0.35) / 0.95, 0, 1);
    const p = easeInOutCubic(pRaw);
    const fadeIn = clampVal((t - 0.35) / 0.15, 0, 1);
    const fadeOut = t > 1.38 ? 1 - clampVal((t - 1.38) / 0.52, 0, 1) : 1;
    const alpha = fadeIn * fadeOut;

    const p0 = { x: cx + side * r * 0.42, y: cy + r * 2.15 };
    const p1 = { x: cx + side * r * 1.88, y: cy + r * 0.12 };
    const p2 = { x: cx - side * r * 0.96, y: cy - r * 2.4 };

    const steps = 26;
    const tailStart = Math.max(0, p - 0.62);
    const tipPt = quadPt(p0, p1, p2, p);

    for (let i = 1; i <= steps; i++) {
      const u0 = tailStart + ((p - tailStart) * (i - 1)) / steps;
      const u1 = tailStart + ((p - tailStart) * i) / steps;
      if (u1 <= u0) continue;
      const segA = quadPt(p0, p1, p2, u0);
      const segB = quadPt(p0, p1, p2, u1);
      const wRatio = i / steps;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = `rgba(52, 211, 153, ${alpha * wRatio * 0.5})`;
      ctx.lineWidth = 2.8 + wRatio * 11;
      ctx.beginPath();
      ctx.moveTo(segA.x, segA.y);
      ctx.lineTo(segB.x, segB.y);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * wRatio * 0.94})`;
      ctx.lineWidth = 1.4 + wRatio * 4.8;
      ctx.beginPath();
      ctx.moveTo(segA.x, segA.y);
      ctx.lineTo(segB.x, segB.y);
      ctx.stroke();
      ctx.restore();
    }

    if (t <= 1.42) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      ctx.arc(tipPt.x, tipPt.y, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(tipPt.x, tipPt.y, 8.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(tipPt.x, tipPt.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  titleDemoDirty = true;
}
let lastGameOverResult = null;
let modifiers = { ...DEFAULT_MODIFIERS };
let shotStyle = loadSavedShotStyle();
let labConfig = {
  x: 0,
  distance: 20,
  defenderMode: 'SWAY',
};
let lastShotTelemetry = null;

function isFkActive() {
  return (
    isFreeKickRound ||
    appMode === 'FREE_KICK' ||
    (appMode === 'SHOT_LAB' && labConfig.defenderMode === 'FREE_KICK')
  );
}

function hasSeenFkTutorial() {
  try {
    return window.localStorage?.getItem(FK_TUTORIAL_KEY) === '1';
  } catch {
    return false;
  }
}

function markFkTutorialSeen() {
  try {
    window.localStorage?.setItem(FK_TUTORIAL_KEY, '1');
  } catch {
    // Ignore storage failures
  }
}

function updateShotLabSummary(extra = '') {
  if (!ui.shotLabTelemetry) return;
  const meta = SHOT_STYLE_META[shotStyle] || SHOT_STYLE_META.IMPACT_STRIKE;
  if (extra) {
    ui.shotLabTelemetry.textContent = extra;
    return;
  }
  const posLabel = labConfig.x < 0 ? '좌' : labConfig.x > 0 ? '우' : '중';
  const defMap = {
    SWAY: '이동',
    STATIC: '고정',
    GK_RUSH: '각좁히기',
    FREE_KICK: '⚽프리킥',
    NONE: '없음',
  };
  const defLabel = defMap[labConfig.defenderMode] || '이동';
  const vecLabel = ui.toggleVectors?.checked ? ' · 화살표' : '';
  ui.shotLabTelemetry.textContent = `${meta.shortLabel} · ${posLabel} · ${labConfig.distance}m · ${defLabel}${vecLabel}`;
}

function setShotLabMenuOpen(open) {
  shotLabMenuOpen = Boolean(open);
  if (ui.shotLabPanel) {
    ui.shotLabPanel.classList.toggle('hidden', !shotLabMenuOpen);
  }
  if (ui.shotLabTeleRow) {
    ui.shotLabTeleRow.classList.toggle('hidden', shotLabMenuOpen);
  }
  if (ui.btnLabOptions) {
    ui.btnLabOptions.textContent = shotLabMenuOpen ? '옵션 ▴' : '옵션 ▾';
    ui.btnLabOptions.setAttribute('aria-expanded', shotLabMenuOpen ? 'true' : 'false');
    ui.btnLabOptions.classList.toggle('is-open', shotLabMenuOpen);
  }
  if (shotLabMenuOpen) {
    hideImpactCard();
  } else if (appMode === 'SHOT_LAB') {
    updateShotLabSummary();
  }
}

function syncFkGuideButton() {
  const visible = isFkActive() && phase !== 'TITLE' && phase !== 'GAME_OVER';
  if (ui.btnFkGuide) {
    ui.btnFkGuide.classList.toggle('hidden', !visible || appMode === 'SHOT_LAB');
    ui.btnFkGuide.classList.remove('shot-lab-pos');
  }
  if (ui.btnLabFkGuide) {
    ui.btnLabFkGuide.classList.toggle('hidden', !visible || appMode !== 'SHOT_LAB');
  }
}

function openFkTutorial() {
  if (!ui.fkTutorialModal) return;
  fkTutorialOpen = true;
  fkTutorialAnimTime = 0;
  ui.fkTutorialModal.classList.remove('hidden');
  gesture.setEnabled(false);
  drawFkTutorialCanvas(0);
}

function closeFkTutorial() {
  markFkTutorialSeen();
  fkTutorialOpen = false;
  if (ui.fkTutorialModal) {
    ui.fkTutorialModal.classList.add('hidden');
  }
  gesture.setEnabled(!labOpen && phase === 'DRIBBLE');
}

function maybeOpenFkTutorial() {
  if (!hasSeenFkTutorial()) {
    openFkTutorial();
  }
}

function loadSavedShotStyle() {
  try {
    const saved = window.localStorage?.getItem(SHOT_STYLE_KEY);
    return SHOT_STYLES.includes(saved) ? saved : 'IMPACT_STRIKE';
  } catch {
    return 'IMPACT_STRIKE';
  }
}

function saveShotStyle(style) {
  try {
    window.localStorage?.setItem(SHOT_STYLE_KEY, style);
  } catch {
    // Ignore storage failures
  }
}

function loadSavedName() {
  try {
    const saved = window.localStorage?.getItem(PLAYER_NAME_KEY);
    return saved ? saved.slice(0, 12) : '';
  } catch {
    return '';
  }
}

function savePlayerName(name) {
  try {
    if (name) {
      window.localStorage?.setItem(PLAYER_NAME_KEY, name);
    } else {
      window.localStorage?.removeItem(PLAYER_NAME_KEY);
    }
  } catch {
    // Ignore storage failures
  }
}

function getActivePlayerName() {
  const raw = ui.playerNameInput?.value.trim() || '';
  return (raw || 'STRIKER').slice(0, 12);
}

function syncProfileChipHighlight() {
  // Preset profile chips removed; kept as no-op for clean compatibility.
}

function triggerAnimationRestart(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

function flashScreen(kind) {
  ui.impactFlash.className = '';
  void ui.impactFlash.offsetWidth;
  ui.impactFlash.className = `flash-${kind}`;
}

function showSkillToast(text, tone = 'cyan', duration = 0.85) {
  ui.skillToast.textContent = text;
  ui.skillToast.className = `skill-toast ${tone}`;
  triggerAnimationRestart(ui.skillToast, tone);
  skillToastTimer = duration;
}

function hideSkillToast() {
  ui.skillToast.classList.add('hidden');
  skillToastTimer = 0;
}

function showRecordBanner(duration = 1.6) {
  ui.recordToast.classList.remove('hidden');
  triggerAnimationRestart(ui.recordToast, 'record-banner');
  recordToastTimer = duration;
}

function showToast(message, duration = 2.0) {
  ui.toast.textContent = message;
  ui.toast.classList.remove('hidden');
  toastTimer = duration;
}

function hideWaveBanner() {
  ui.waveBanner.classList.add('hidden');
}

function showWaveBanner(waveNum, specialKind, defCount) {
  ui.waveBanner.className = 'wave-banner';
  const isPractice = appMode === 'PRACTICE';
  if (specialKind === 'GOLDEN') {
    ui.waveBanner.classList.add('golden');
    ui.waveBannerKicker.textContent = isPractice ? 'PRACTICE · ★ GOLDEN' : '★ GOLDEN WAVE';
    ui.waveBannerTitle.textContent = isPractice ? `WAVE ${waveNum} · ${defCount} DEF` : '골 넣으면 +1♥';
  } else if (specialKind === 'WALL') {
    ui.waveBanner.classList.add('wall');
    ui.waveBannerKicker.textContent = isPractice ? 'PRACTICE · 🧱 THE WALL' : '🧱 THE WALL';
    ui.waveBannerTitle.textContent = `점수 x2 · WAVE ${waveNum}`;
  } else {
    ui.waveBannerKicker.textContent = isPractice ? `PRACTICE · WAVE ${waveNum}` : `WAVE ${waveNum}`;
    ui.waveBannerTitle.textContent = `${defCount} DEF`;
  }
}

function hideResolutionCard() {
  ui.resolutionCard.classList.add('hidden');
}

function hideImpactCard() {
  impactCardTimer = 0;
  lastCoachShotRes = null;
  if (ui.impactCard) {
    ui.impactCard.classList.add('hidden');
  }
  if (ui.impactCoachTag) {
    ui.impactCoachTag.classList.add('hidden');
  }
  if (ui.impactCoachBody) {
    ui.impactCoachBody.classList.add('hidden');
  }
  if (ui.calloutLayer) {
    ui.calloutLayer.classList.remove('has-impact');
  }
}

const IMPACT_GRADE_COLORS = {
  PURE: '#fde047',
  CLEAN: '#22d3ee',
  MISHIT: '#f59e0b',
  WHIFF: '#fb7185',
};

function buildSynthesizedImpact(curve = 0, aimOffset = 0) {
  const safeCurve = Math.max(-1.25, Math.min(1.25, Number.isFinite(curve) ? curve : 0));
  const safeAim = Math.max(-1.15, Math.min(1.15, Number.isFinite(aimOffset) ? aimOffset : 0));
  const u = Math.max(-0.75, Math.min(0.75, -safeCurve * 0.55));
  const v = 0;
  const swingPoints = [];
  for (let i = 0; i < 14; i += 1) {
    const t = i / 13;
    const s = t - 0.5;
    const x = u + safeAim * s * 0.7 + safeCurve * (s * 0.42 + s * s * 0.65);
    const y = 1.1 - t * 2.2;
    swingPoints.push({ x, y });
  }
  return {
    contactGrade: 'PURE',
    impact: {
      u,
      v,
      radial: Math.abs(u),
      quality: 94,
      holdMs: 0,
      impactSpeedPxS: 1100,
      midDwellMs: 0,
      followThrough: 0.9,
      loftDeg: 11,
      spinRpm: Math.round(safeCurve * 1650),
      speedKmh: 99,
      swingPoints,
      impactSampleIdx: 6,
    },
  };
}

function drawFkTutorialCanvas(timeSec = 0) {
  const canvas = ui.fkTutorialCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const cx = w * 0.5;
  const cy = h * 0.49;
  const r = 45;

  ctx.clearRect(0, 0, w, h);

  // Outer pitch glow halo
  const halo = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.9);
  halo.addColorStop(0, 'rgba(34, 211, 238, 0.14)');
  halo.addColorStop(1, 'rgba(4, 9, 20, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Soccer ball sphere
  const sphereGrad = ctx.createRadialGradient(cx - 12, cy - 14, 5, cx, cy, r);
  sphereGrad.addColorStop(0, '#334155');
  sphereGrad.addColorStop(0.62, '#1e293b');
  sphereGrad.addColorStop(1, '#090f1d');

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = sphereGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Clip seams
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
  ctx.clip();

  const pentR = r * 0.36;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const px = cx + Math.cos(a) * pentR;
    const py = cy + Math.sin(a) * pentR;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.fill();
  ctx.stroke();

  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * pentR, cy + Math.sin(a) * pentR);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();

  // 4 labeled zones on the ball
  const zones = [
    { x: cx, y: cy, rad: 12, color: '#fde047' }, // Center (Yellow)
    { x: cx + r * 0.64, y: cy, rad: 10, color: '#22d3ee' }, // Right edge (Cyan)
    { x: cx - r * 0.64, y: cy, rad: 10, color: '#fb923c' }, // Left edge (Orange)
    { x: cx, y: cy + r * 0.66, rad: 10, color: '#34d399' }, // Bottom edge (Emerald)
  ];

  for (const z of zones) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(z.x, z.y, z.rad, 0, Math.PI * 2);
    ctx.fillStyle = z.color;
    ctx.globalAlpha = 0.28;
    ctx.fill();
    ctx.globalAlpha = 0.95;
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = z.color;
    ctx.shadowColor = z.color;
    ctx.shadowBlur = 10;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(z.x, z.y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }

  // Pointer callout lines & crisp labels
  ctx.save();
  ctx.font = '800 10px Pretendard, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Top: 중앙(노랑) 정타 드라이브
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 12);
  ctx.lineTo(cx, 25);
  ctx.stroke();
  ctx.fillStyle = '#fde047';
  ctx.fillText('중앙(노랑) 정타 드라이브', cx, 14);

  // Right: 우측면(시안) ↺ 왼쪽 감아차기
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.72)';
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.64 + 10, cy);
  ctx.lineTo(cx + r + 14, cy);
  ctx.stroke();
  ctx.fillStyle = '#22d3ee';
  ctx.fillText('우측면(시안)', w - 34, cy - 8);
  ctx.fillStyle = '#cffafe';
  ctx.fillText('↺ 왼쪽 감아차기', w - 36, cy + 7);

  // Left: 좌측면(주황) ↻ 오른쪽 감아차기
  ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.64 - 10, cy);
  ctx.lineTo(cx - r - 14, cy);
  ctx.stroke();
  ctx.fillStyle = '#fb923c';
  ctx.fillText('좌측면(주황)', 34, cy - 8);
  ctx.fillStyle = '#ffedd5';
  ctx.fillText('↻ 오른쪽 감아차기', 36, cy + 7);

  // Bottom: 아랫면(에메랄드) ⬆ 칩슛
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.72)';
  ctx.beginPath();
  ctx.moveTo(cx, cy + r * 0.66 + 10);
  ctx.lineTo(cx, h - 22);
  ctx.stroke();
  ctx.fillStyle = '#34d399';
  ctx.fillText('아랫면(에메랄드) ⬆ 칩슛', cx, h - 12);
  ctx.restore();

  // Animated sample curved swipe arrow sweeping through right-side cyan zone -> left curl
  const p = (timeSec * 0.75) % 1;
  const p0 = { x: cx + 38, y: cy + 54 };
  const p1 = { x: cx + 34, y: cy - 2 };
  const p2 = { x: cx + 4, y: cy - 58 };

  const evalQuad = (t) => {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  };

  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.38)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
  ctx.stroke();
  ctx.setLineDash([]);

  const drawEnd = Math.max(0.08, p);
  ctx.strokeStyle = '#22d3ee';
  ctx.shadowColor = '#22d3ee';
  ctx.shadowBlur = 10;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const pt = evalQuad((drawEnd * i) / steps);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();

  const head = evalQuad(drawEnd);
  const prev = evalQuad(Math.max(0, drawEnd - 0.06));
  const ang = Math.atan2(head.y - prev.y, head.x - prev.x);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(head.x, head.y);
  ctx.lineTo(head.x - Math.cos(ang - 0.52) * 7, head.y - Math.sin(ang - 0.52) * 7);
  ctx.lineTo(head.x - Math.cos(ang + 0.52) * 7, head.y - Math.sin(ang + 0.52) * 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function applyShotCoachEval(res, outcome = null) {
  if (!res || !ui.impactCard || !ui.impactGrade) return null;
  const ev = evaluateShotForm(res, outcome);
  const useCoach = appMode === 'SHOT_LAB' || appMode === 'FREE_KICK' || isFreeKickRound;
  if (!useCoach) {
    if (ui.impactCoachTag) ui.impactCoachTag.classList.add('hidden');
    if (ui.impactCoachBody) ui.impactCoachBody.classList.add('hidden');
    return ev;
  }

  ui.impactGrade.className = `impact-grade tier-${ev.tier}`;
  ui.impactGrade.textContent = `${ev.letter} ${ev.score}`;
  if (ui.impactCoachTag) {
    ui.impactCoachTag.textContent = ev.outcomeTag;
    ui.impactCoachTag.classList.remove('hidden');
  }
  if (ui.impactCoachBody) {
    ui.impactCoachBody.classList.remove('hidden');
  }
  for (const axis of ev.axes) {
    const bar = ui.coachBars[axis.key];
    const val = ui.coachVals[axis.key];
    if (bar) {
      bar.style.width = `${axis.value}%`;
      bar.style.background = axis.color;
    }
    if (val) {
      val.textContent = String(axis.value);
    }
  }
  if (ui.coachTip) {
    ui.coachTip.textContent = ev.tip;
  }
  ui.impactCard.className = `impact-card grade-${ev.tier}${appMode === 'SHOT_LAB' ? ' shot-lab-pos' : ''}`;
  return ev;
}

function renderImpactAnalyzer(res) {
  const imp = res?.impact;
  if (!imp || !ui.impactCard || !ui.impactCanvas) return;

  lastCoachShotRes = res;
  const grade = (res.contactGrade || 'CLEAN').toUpperCase();
  const gradeLower = grade.toLowerCase();
  const gradeColor = IMPACT_GRADE_COLORS[grade] || '#22d3ee';

  ui.impactGrade.className = `impact-grade ${gradeLower}`;
  ui.impactGrade.textContent = grade === 'WHIFF' ? 'WHIFF 0%' : `${grade} ${imp.quality}%`;
  ui.impSpd.textContent = String(imp.speedKmh ?? 0);
  const spinVal = imp.spinRpm ?? 0;
  ui.impSpin.textContent = `${spinVal > 0 ? '+' : ''}${spinVal}`;
  ui.impLoft.textContent = `${imp.loftDeg ?? 0}°`;
  ui.impTiming.textContent = `${((imp.holdMs ?? 0) / 1000).toFixed(1)}s/${imp.midDwellMs ?? 0}ms`;

  ui.impactCard.className = `impact-card grade-${gradeLower}${appMode === 'SHOT_LAB' ? ' shot-lab-pos' : ''}`;
  applyShotCoachEval(res, null);
  triggerAnimationRestart(ui.impactCard, 'impact-pop');
  if (ui.calloutLayer) {
    ui.calloutLayer.classList.add('has-impact');
  }
  impactCardTimer = appMode === 'SHOT_LAB' ? 0 : 2.6;

  // Draw TrackMan Mini Ball & Swing Path Canvas
  const ctx = ui.impactCanvas.getContext('2d');
  if (!ctx) return;

  const size = ui.impactCanvas.width;
  const hasSpinArrow = Math.abs(spinVal) >= 80;
  const cx = size * 0.5;
  const cy = hasSpinArrow ? size * 0.535 : size * 0.5;
  const ballR = hasSpinArrow ? 34 : 37;

  ctx.clearRect(0, 0, size, size);

  // Subtle dark soccer ball sphere
  const sphereGrad = ctx.createRadialGradient(cx - 10, cy - 12, 4, cx, cy, ballR);
  sphereGrad.addColorStop(0, '#273549');
  sphereGrad.addColorStop(0.65, '#111c2e');
  sphereGrad.addColorStop(1, '#070d19');

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, ballR, 0, Math.PI * 2);
  ctx.fillStyle = sphereGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Clip seams inside ball sphere
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, ballR - 1, 0, Math.PI * 2);
  ctx.clip();

  // Pentagon seams
  const pentR = ballR * 0.36;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const px = cx + Math.cos(a) * pentR;
    const py = cy + Math.sin(a) * pentR;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.fill();
  ctx.stroke();

  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * pentR, cy + Math.sin(a) * pentR);
    ctx.lineTo(cx + Math.cos(a) * ballR, cy + Math.sin(a) * ballR);
    ctx.stroke();
  }

  // Crosshair axes
  ctx.setLineDash([2, 3]);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.beginPath();
  ctx.moveTo(cx - ballR, cy);
  ctx.lineTo(cx + ballR, cy);
  ctx.moveTo(cx, cy - ballR);
  ctx.lineTo(cx, cy + ballR);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Sweet-spot ring
  ctx.beginPath();
  ctx.arc(cx, cy, ballR * 0.45, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Recorded swingPoints path (cyan pre-impact, glowing grade color post-impact)
  const pts = Array.isArray(imp.swingPoints) ? imp.swingPoints : [];
  if (pts.length >= 2) {
    const split = Math.max(0, Math.min(pts.length - 1, imp.impactSampleIdx ?? Math.floor(pts.length / 2)));
    const mapX = (nx) => Math.max(4, Math.min(size - 4, cx + nx * ballR));
    const mapY = (ny) => Math.max(4, Math.min(size - 4, cy + ny * ballR));

    if (split >= 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 7;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(mapX(pts[0].x), mapY(pts[0].y));
      for (let i = 1; i <= split; i++) {
        ctx.lineTo(mapX(pts[i].x), mapY(pts[i].y));
      }
      ctx.stroke();
      ctx.restore();
    }

    if (split < pts.length - 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = gradeColor;
      ctx.shadowColor = gradeColor;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(mapX(pts[split].x), mapY(pts[split].y));
      for (let i = split + 1; i < pts.length; i++) {
        ctx.lineTo(mapX(pts[i].x), mapY(pts[i].y));
      }
      ctx.stroke();

      // Tiny arrow head on follow-through end
      const pPrev = pts[pts.length - 2];
      const pLast = pts[pts.length - 1];
      const ax = mapX(pLast.x) - mapX(pPrev.x);
      const ay = mapY(pLast.y) - mapY(pPrev.y);
      if (Math.hypot(ax, ay) > 1.5) {
        const ang = Math.atan2(ay, ax);
        const ex = mapX(pLast.x);
        const ey = mapY(pLast.y);
        ctx.fillStyle = gradeColor;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - Math.cos(ang - 0.55) * 5.5, ey - Math.sin(ang - 0.55) * 5.5);
        ctx.lineTo(ex - Math.cos(ang + 0.55) * 5.5, ey - Math.sin(ang + 0.55) * 5.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Contact dot (u, -v)
  const dotX = Math.max(7, Math.min(size - 7, cx + (imp.u ?? 0) * ballR));
  const dotY = Math.max(7, Math.min(size - 7, cy - (imp.v ?? 0) * ballR));

  ctx.save();
  ctx.beginPath();
  ctx.arc(dotX, dotY, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = gradeColor;
  ctx.globalAlpha = 0.28;
  ctx.fill();

  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 4.2, 0, Math.PI * 2);
  ctx.fillStyle = gradeColor;
  ctx.shadowColor = gradeColor;
  ctx.shadowBlur = 12;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(dotX, dotY, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Curved spin arrow (↺ left curl / ↻ right curl) + RPM text when spin is meaningful
  if (hasSpinArrow) {
    const isLeftCurl = spinVal < 0;
    const spinColor = isLeftCurl ? '#22d3ee' : '#fb923c';
    const arcR = ballR + 6;
    const aLeft = -Math.PI * 0.78;
    const aRight = -Math.PI * 0.22;

    ctx.save();
    ctx.strokeStyle = spinColor;
    ctx.fillStyle = spinColor;
    ctx.shadowColor = spinColor;
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';

    ctx.beginPath();
    if (isLeftCurl) {
      // Counter-clockwise sweep from right to left (↺)
      ctx.arc(cx, cy, arcR, aRight, aLeft, true);
    } else {
      // Clockwise sweep from left to right (↻)
      ctx.arc(cx, cy, arcR, aLeft, aRight, false);
    }
    ctx.stroke();

    // Arrowhead at the leading tip of the spin arc
    const tipAngle = isLeftCurl ? aLeft : aRight;
    const tangent = tipAngle + (isLeftCurl ? -Math.PI * 0.5 : Math.PI * 0.5);
    const tipX = cx + Math.cos(tipAngle) * arcR;
    const tipY = cy + Math.sin(tipAngle) * arcR;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - Math.cos(tangent - 0.55) * 5.8, tipY - Math.sin(tangent - 0.55) * 5.8);
    ctx.lineTo(tipX - Math.cos(tangent + 0.55) * 5.8, tipY - Math.sin(tangent + 0.55) * 5.8);
    ctx.closePath();
    ctx.fill();

    // RPM label along top margin
    ctx.shadowBlur = 0;
    ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const glyph = isLeftCurl ? '↺' : '↻';
    ctx.fillText(`${glyph} ${Math.abs(spinVal)}rpm`, cx, 9.5);
    ctx.restore();
  }

  ctx.restore();
}

function showResolutionCard({ variant, kicker, title, points = null, sub = '', chips = [] }) {
  ui.resolutionCard.className = `resolution-card ${variant}`;
  ui.resKicker.textContent = kicker;
  ui.resTitle.textContent = title;

  if (points !== null) {
    ui.resPoints.textContent = `+${points.toLocaleString()}`;
    ui.resPoints.classList.remove('hidden');
  } else {
    ui.resPoints.classList.add('hidden');
  }

  if (sub) {
    ui.resSub.textContent = sub;
    ui.resSub.classList.remove('hidden');
  } else {
    ui.resSub.classList.add('hidden');
  }

  ui.resChips.replaceChildren();
  for (const chip of chips) {
    const span = document.createElement('span');
    span.className = `bonus-chip ${chip.tone || ''}`.trim();
    span.textContent = chip.label;
    ui.resChips.appendChild(span);
  }
}

function renderHearts(hearts, maxHearts, animateDiff = false) {
  const diff = animateDiff ? hearts - prevHearts : 0;
  ui.heartsRow.replaceChildren();
  for (let i = 0; i < maxHearts; i++) {
    const span = document.createElement('span');
    span.className = 'heart-icon';
    const filled = i < hearts;
    if (!filled) span.classList.add('empty');
    if (diff > 0 && i === hearts - 1) span.classList.add('heal');
    if (diff < 0 && i === hearts) span.classList.add('lost');
    span.textContent = '❤️';
    ui.heartsRow.appendChild(span);
  }
  prevHearts = hearts;
}

function renderInfinityHearts() {
  ui.heartsRow.replaceChildren();
  const badge = document.createElement('span');
  badge.className = 'infinity-badge';
  badge.textContent = '∞ 무한';
  ui.heartsRow.appendChild(badge);
}

function renderLeaderboard(listEl, entries, highlightRank = null) {
  listEl.replaceChildren();
  if (!entries || entries.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'board-empty';
    empty.textContent = '첫 기록을 세워보세요!';
    listEl.appendChild(empty);
    return;
  }

  entries.forEach((entry, idx) => {
    const rank = idx + 1;
    const li = document.createElement('li');
    li.className = 'board-row';
    if (rank === 1) li.classList.add('top-one');
    if (highlightRank !== null && rank === highlightRank) li.classList.add('current-run');

    const rankEl = document.createElement('span');
    rankEl.className = 'board-rank';
    rankEl.textContent = formatRankOrdinal(rank);

    const nameEl = document.createElement('span');
    nameEl.className = 'board-name';
    nameEl.textContent = entry.name;

    const metaEl = document.createElement('span');
    metaEl.className = 'board-meta';
    metaEl.textContent = `W${entry.wave}`;

    const scoreEl = document.createElement('span');
    scoreEl.className = 'board-score';
    scoreEl.textContent = entry.score.toLocaleString();

    li.append(rankEl, nameEl, metaEl, scoreEl);
    listEl.appendChild(li);
  });
}

function updateHUD(telemetry) {
  const snap = score.getSnapshot();
  ui.scoreValue.textContent = snap.score.toLocaleString();

  if (appMode === 'FREE_KICK') {
    ui.beatTarget.classList.add('hidden');
  } else if (appMode === 'PRACTICE') {
    ui.beatTarget.classList.remove('hidden', 'leading');
    ui.beatTarget.textContent = '♾️ PRACTICE';
  } else {
    // Live Beat #1 target pill
    const target = snap.targetToBeat;
    if (!target) {
      ui.beatTarget.classList.add('hidden');
    } else {
      ui.beatTarget.classList.remove('hidden');
      if (target.isLeading) {
        ui.beatTarget.classList.add('leading');
        ui.beatTarget.textContent = `👑 #1 +${target.diff.toLocaleString()}`;
      } else {
        ui.beatTarget.classList.remove('leading');
        ui.beatTarget.textContent =
          target.diff === 0
            ? `TIED ${target.targetName}`
            : `Beat ${target.targetName} · ${target.diff.toLocaleString()}`;
      }
    }
  }

  // Combo & Zone x2 pill
  if (appMode !== 'FREE_KICK' && (snap.comboCount > 0 || snap.inZone)) {
    ui.comboPill.classList.remove('hidden');
    ui.comboValue.textContent = String(snap.comboCount);
    ui.comboMult.textContent = snap.inZone
      ? `ZONE x2`
      : `x${snap.comboMultiplier.toFixed(1)}`;
    ui.comboPill.classList.toggle('zone', snap.inZone);
  } else {
    ui.comboPill.classList.add('hidden');
    ui.comboPill.classList.remove('zone');
  }

  ui.zoneVignette.classList.toggle(
    'active',
    appMode !== 'FREE_KICK' && snap.inZone && phase !== 'TITLE' && phase !== 'GAME_OVER'
  );

  // Telemetry row: Wave, DEF Ahead, Distance
  if (appMode === 'FREE_KICK') {
    ui.waveBadge.className = 'tele-chip tele-wave freekick';
    ui.waveBadge.textContent = '⚽ FREE KICK';
  } else if (isFreeKickRound) {
    ui.waveBadge.className = 'tele-chip tele-wave freekick';
    ui.waveBadge.textContent = '⚽ FK BONUS';
  } else if (currentSpecialWave === 'GOLDEN') {
    ui.waveBadge.className = 'tele-chip tele-wave golden';
    ui.waveBadge.textContent = `★ GOLDEN W${currentWave}`;
  } else if (currentSpecialWave === 'WALL') {
    ui.waveBadge.className = 'tele-chip tele-wave wall';
    ui.waveBadge.textContent = `WALL x2 W${currentWave}`;
  } else {
    ui.waveBadge.className = 'tele-chip tele-wave';
    ui.waveBadge.textContent = `W${currentWave}`;
  }

  const ahead = telemetry.defendersAhead;
  if (ahead === 0) {
    ui.defChip.classList.add('one-v-one');
    ui.defAhead.textContent = '1v1!';
  } else {
    ui.defChip.classList.remove('one-v-one');
    ui.defAhead.textContent = String(ahead);
  }
  ui.goalDist.textContent = `${Math.round(telemetry.distanceToGoal)}m`;

  if (appMode === 'FREE_KICK') {
    ui.heartsRow.classList.add('hidden');
  } else {
    ui.heartsRow.classList.remove('hidden');
    if (appMode === 'PRACTICE') {
      if (!ui.heartsRow.querySelector('.infinity-badge')) {
        renderInfinityHearts();
      }
    } else if (snap.hearts !== prevHearts) {
      renderHearts(snap.hearts, snap.maxHearts, true);
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Wave Lifecycle, Gestures & Event Handling
// ---------------------------------------------------------------------------
function startWave(waveNum) {
  isFreeKickRound = false;
  slowMoTimer = 0;
  resolutionTimeScaleTimer = 0;
  loop.timeScale = 1.0;
  pendingResolution = null;
  defendersAheadAtShot = 0;
  shotCurve = 0;
  goalLineRushTimer = 0;

  hideResolutionCard();
  hideSkillToast();

  gesture.setShotStyle(shotStyle);
  gesture.setAllowTap(!isFkActive());
  const styleMeta = SHOT_STYLE_META[shotStyle] || SHOT_STYLE_META.IMPACT_STRIKE;
  if (ui.gestureStrip) {
    ui.gestureStrip.textContent = styleMeta.strip;
  }

  const spawned = defenderLineAI.spawnWave(waveNum);
  currentWave = waveNum;
  currentSpecialWave = spawned.isSpecialWave;
  if (
    appMode === 'MATCH' &&
    currentSpecialWave === 'GOLDEN' &&
    !score.isGoldenHealEligible(waveNum)
  ) {
    currentSpecialWave = null;
  }

  stadium.setSpecialWave(currentSpecialWave);
  stadium.setZoneMode(score.inZone);

  physics.resetRun(spawned.defenders);
  striker.reset(waveNum);
  ballModel.clearTrail();
  rig.reset();

  rebuildActorModels(spawned.defenders, spawned.goalkeeper);
  syncPhysicsActors();

  const tel = defenderLineAI.getLaneTelemetry(striker.x, striker.z);
  stadium.setOpenAngles(tel.openAngles);
  updateHUD(tel);

  phase = 'WAVE_INTRO';
  phaseTimer = 0.55;
  gesture.setEnabled(false);

  ui.hudTop.classList.remove('hidden');
  ui.gestureStrip.classList.add('hidden');
  syncFkGuideButton();
  showWaveBanner(waveNum, currentSpecialWave, spawned.defenders.length);
  sound.playWhistle('kickoff');
}

function setupFreeKickScene({
  strikerX = -2.5,
  distance = 21,
  wallCount = 3,
  bannerKicker = '⚡ BONUS ROUND',
  bannerTitle = 'FREE KICK BONUS!',
  introDuration = 0.85,
} = {}) {
  slowMoTimer = 0;
  resolutionTimeScaleTimer = 0;
  loop.timeScale = 1.0;
  pendingResolution = null;
  defendersAheadAtShot = 0;
  shotCurve = 0;
  goalLineRushTimer = 0;
  lastShotTelemetry = null;

  hideResolutionCard();
  hideSkillToast();
  hideImpactCard();

  currentSpecialWave = null;
  stadium.setSpecialWave(null);
  stadium.setZoneMode(appMode !== 'FREE_KICK' && score.inZone);

  const spawned = defenderLineAI.spawnFreeKick({ strikerX, distance, wallCount });
  striker.setupFreeKickSpot({
    x: strikerX,
    distance,
    gkX: spawned.goalkeeper.x,
  });

  physics.resetRun(spawned.defenders);
  const fkBall = striker.getBallDribbleTarget();
  physics.ballBody.position.set(fkBall.x, PITCH.ballRadius, fkBall.z);
  physics.ballBody.velocity.set(0, 0, 0);
  physics.ballBody.angularVelocity.set(0, 0, 0);
  physics.ballBody.updateAABB();

  rebuildActorModels(spawned.defenders, spawned.goalkeeper);
  syncPhysicsActors();
  ballModel.clearTrail();
  rig.reset();

  // Force IMPACT_STRIKE (D) during Free Kick without clobbering user's normal wave style
  gesture.setShotStyle('IMPACT_STRIKE');
  gesture.setAllowTap(false);
  if (ui.gestureStrip) {
    ui.gestureStrip.textContent = '공 위를 꾹(백스윙) → 타점·스윙·팔로스루로 프리킥!';
  }

  const tel = defenderLineAI.getLaneTelemetry(striker.x, striker.z);
  stadium.setOpenAngles(tel.openAngles);
  updateHUD(tel);

  phase = 'WAVE_INTRO';
  phaseTimer = introDuration;
  gesture.setEnabled(false);

  ui.hudTop.classList.remove('hidden');
  ui.gestureStrip.classList.add('hidden');
  ui.waveBanner.className = 'wave-banner freekick';
  ui.waveBannerKicker.textContent = bannerKicker;
  ui.waveBannerTitle.textContent = bannerTitle;

  syncFkGuideButton();
  sound.playWhistle('kickoff');
  maybeOpenFkTutorial();
}

function startFreeKickBonus(nextWave) {
  isFreeKickRound = true;
  freeKickNextWave = nextWave;
  setupFreeKickScene({
    strikerX: -2.5,
    distance: 21,
    wallCount: 3,
    bannerKicker: '⚡ BONUS ROUND',
    bannerTitle: 'FREE KICK BONUS!',
    introDuration: 0.9,
  });
}

function setupNextFreeKickPracticeSpot() {
  isFreeKickRound = false;
  const rx = Math.round((-6 + Math.random() * 12) * 10) / 10;
  const rDist = Math.round((18 + Math.random() * 7) * 10) / 10;
  const wallCount = 3;
  setupFreeKickScene({
    strikerX: rx,
    distance: rDist,
    wallCount,
    bannerKicker: '⚽ FREE KICK PRACTICE',
    bannerTitle: `${Math.round(rDist)}M · WALL ${wallCount}`,
    introDuration: 0.55,
  });
}

function startFreeKickMode() {
  sound.unlock();
  appMode = 'FREE_KICK';
  isFreeKickRound = false;
  setLabOpen(false);
  setTitleBoardOpen(false);
  setTitleGuideOpen(false);
  hideImpactCard();

  ui.overlayTitle.classList.add('hidden');
  ui.overlayGameOver.classList.add('hidden');
  ui.shotLabTop.classList.add('hidden');
  ui.shotLabPanel.classList.add('hidden');
  ui.recordToast.classList.add('hidden');

  ui.hudTop.classList.remove('hidden');
  ui.gestureStrip.classList.add('hidden');
  ui.btnHudHome.classList.remove('hidden');
  ui.btnWavePrev.classList.add('hidden');
  ui.btnWaveNext.classList.add('hidden');

  score.startNewGame(getActivePlayerName());
  prevHearts = score.maxHearts;
  lastGameOverResult = null;
  setupNextFreeKickPracticeSpot();
}

function applyShotStyle(style, { announce = false } = {}) {
  shotStyle = SHOT_STYLES.includes(style) ? style : 'IMPACT_STRIKE';
  saveShotStyle(shotStyle);
  if (typeof gesture !== 'undefined' && gesture) {
    gesture.setShotStyle(shotStyle);
  }
  const meta = SHOT_STYLE_META[shotStyle] || SHOT_STYLE_META.IMPACT_STRIKE;
  for (const btn of ui.shotStyleBtns) {
    btn.classList.toggle('active', btn.dataset.shotStyle === shotStyle);
  }
  if (ui.shotStyleHint) {
    ui.shotStyleHint.textContent = meta.hint;
  }
  if (ui.gestureStrip) {
    ui.gestureStrip.textContent = meta.strip;
  }
  if (appMode === 'SHOT_LAB' && phase === 'DRIBBLE') {
    updateShotLabSummary();
  }
  if (announce) {
    showSkillToast(meta.shortLabel, 'cyan', 0.65);
  }
}

function syncShotLabChips() {
  for (const btn of ui.labPosBtns) {
    btn.classList.toggle('active', Number(btn.dataset.labPos) === labConfig.x);
  }
  for (const btn of ui.labDistBtns) {
    btn.classList.toggle('active', Number(btn.dataset.labDist) === labConfig.distance);
  }
  for (const btn of ui.labDefBtns) {
    btn.classList.toggle('active', btn.dataset.labDef === labConfig.defenderMode);
  }
  if (ui.btnLabVec) {
    ui.btnLabVec.classList.toggle('active', Boolean(ui.toggleVectors?.checked));
  }
}

function resetShotLabSpot() {
  isFreeKickRound = false;
  slowMoTimer = 0;
  resolutionTimeScaleTimer = 0;
  loop.timeScale = 1.0;
  pendingResolution = null;
  defendersAheadAtShot = 0;
  shotCurve = 0;
  goalLineRushTimer = 0;
  lastShotTelemetry = null;

  hideWaveBanner();
  hideResolutionCard();
  hideSkillToast();

  stadium.setSpecialWave(null);
  stadium.setZoneMode(false);

  const isLabFk = labConfig.defenderMode === 'FREE_KICK';
  const spawned = isLabFk
    ? defenderLineAI.spawnFreeKick({
        strikerX: labConfig.x,
        distance: labConfig.distance,
        wallCount: 3,
      })
    : defenderLineAI.spawnShotLab({
        strikerX: labConfig.x,
        distance: labConfig.distance,
        defenderMode: labConfig.defenderMode,
      });
  if (isLabFk) {
    striker.setupFreeKickSpot({
      x: labConfig.x,
      distance: labConfig.distance,
      gkX: spawned.goalkeeper.x,
    });
  } else {
    striker.setupShotLabSpot({
      x: labConfig.x,
      distance: labConfig.distance,
      gkX: defenderLineAI.getGoalkeeper().x,
    });
  }
  physics.resetRun(spawned.defenders);

  // Place ball directly at striker's dribble spot instead of startZ
  const dribbleInit = striker.getBallDribbleTarget();
  physics.ballBody.position.set(dribbleInit.x, PITCH.ballRadius, dribbleInit.z);
  physics.ballBody.velocity.set(0, 0, 0);
  physics.ballBody.angularVelocity.set(0, 0, 0);
  physics.ballBody.updateAABB();

  rebuildActorModels(spawned.defenders, spawned.goalkeeper);
  syncPhysicsActors();
  ballModel.clearTrail();
  rig.reset();

  const tel = defenderLineAI.getLaneTelemetry(striker.x, striker.z);
  stadium.setOpenAngles(tel.openAngles);

  phase = 'DRIBBLE';
  gesture.setAllowTap(!isLabFk);
  gesture.setEnabled(!labOpen && !fkTutorialOpen);
  syncFkGuideButton();
  updateShotLabSummary();
}

function startShotLab() {
  sound.unlock();
  appMode = 'SHOT_LAB';
  isFreeKickRound = false;
  setLabOpen(false);
  setTitleBoardOpen(false);
  setTitleGuideOpen(false);
  hideImpactCard();

  ui.overlayTitle.classList.add('hidden');
  ui.overlayGameOver.classList.add('hidden');
  ui.hudTop.classList.add('hidden');
  ui.gestureStrip.classList.add('hidden');
  ui.recordToast.classList.add('hidden');
  ui.zoneVignette.classList.remove('active');

  ui.shotLabTop.classList.remove('hidden');
  setShotLabMenuOpen(false);

  applyShotStyle(shotStyle);
  syncShotLabChips();
  resetShotLabSpot();
  if (labConfig.defenderMode === 'FREE_KICK') {
    maybeOpenFkTutorial();
  }
}

function startPracticeMode(startWaveNum = 1) {
  sound.unlock();
  appMode = 'PRACTICE';
  isFreeKickRound = false;
  setLabOpen(false);
  setShotLabMenuOpen(false);
  setTitleBoardOpen(false);
  setTitleGuideOpen(false);
  hideImpactCard();

  ui.overlayTitle.classList.add('hidden');
  ui.overlayGameOver.classList.add('hidden');
  ui.shotLabTop.classList.add('hidden');
  ui.shotLabPanel.classList.add('hidden');
  ui.recordToast.classList.add('hidden');

  ui.hudTop.classList.remove('hidden');
  ui.gestureStrip.classList.add('hidden');
  ui.btnHudHome.classList.remove('hidden');
  ui.btnWavePrev.classList.remove('hidden');
  ui.btnWaveNext.classList.remove('hidden');
  ui.heartsRow.classList.remove('hidden');

  applyShotStyle(shotStyle);
  score.startNewGame(getActivePlayerName());
  prevHearts = score.maxHearts;
  renderInfinityHearts();
  lastGameOverResult = null;
  startWave(startWaveNum);
}

function startNewRun() {
  sound.unlock();
  appMode = 'MATCH';
  isFreeKickRound = false;
  setLabOpen(false);
  setShotLabMenuOpen(false);
  setTitleBoardOpen(false);
  setTitleGuideOpen(false);
  hideImpactCard();

  const name = getActivePlayerName();
  savePlayerName(name);
  ui.playerNameInput.value = name;
  syncProfileChipHighlight(name);

  ui.shotLabTop.classList.add('hidden');
  ui.shotLabPanel.classList.add('hidden');
  ui.overlayTitle.classList.add('hidden');
  ui.overlayGameOver.classList.add('hidden');
  ui.recordToast.classList.add('hidden');
  ui.btnHudHome.classList.add('hidden');
  ui.btnWavePrev.classList.add('hidden');
  ui.btnWaveNext.classList.add('hidden');
  ui.heartsRow.classList.remove('hidden');

  applyShotStyle(shotStyle);
  const snap = score.startNewGame(name);
  prevHearts = snap.hearts;
  renderHearts(snap.hearts, snap.maxHearts, false);
  lastGameOverResult = null;
  startWave(1);
}

function returnToTitle() {
  appMode = 'MATCH';
  isFreeKickRound = false;
  phase = 'TITLE';
  setLabOpen(false);
  setShotLabMenuOpen(false);
  setTitleBoardOpen(false);
  setTitleGuideOpen(false);
  fkTutorialOpen = false;
  ui.fkTutorialModal?.classList.add('hidden');
  hideImpactCard();
  loop.timeScale = 1.0;
  slowMoTimer = 0;
  resolutionTimeScaleTimer = 0;
  pendingResolution = null;
  gesture.setEnabled(false);

  hideWaveBanner();
  hideResolutionCard();
  hideSkillToast();
  ui.recordToast.classList.add('hidden');
  ui.zoneVignette.classList.remove('active');
  ui.hudTop.classList.add('hidden');
  ui.btnHudHome.classList.add('hidden');
  ui.btnWavePrev.classList.add('hidden');
  ui.btnWaveNext.classList.add('hidden');
  ui.heartsRow.classList.remove('hidden');
  ui.shotLabTop.classList.add('hidden');
  ui.shotLabPanel.classList.add('hidden');
  ui.gestureStrip.classList.add('hidden');
  ui.overlayGameOver.classList.add('hidden');
  ui.overlayTitle.classList.remove('hidden');
  syncFkGuideButton();

  // Populate live pitch preview behind Title overlay (clean goal + GK showcase)
  const spawned = defenderLineAI.spawnShotLab({
    strikerX: 0,
    distance: 18,
    defenderMode: 'NONE',
  });
  currentWave = 1;
  currentSpecialWave = null;
  stadium.setSpecialWave(null);
  stadium.setZoneMode(false);
  physics.resetRun(spawned.defenders);
  physics.ballBody.position.set(TITLE_DEMO_SPOT.x, TITLE_DEMO_SPOT.y, TITLE_DEMO_SPOT.z);
  physics.ballBody.velocity.set(0, 0, 0);
  physics.ballBody.angularVelocity.set(0, 0, 0);
  physics.ballBody.updateAABB();
  striker.reset(1);
  ballModel.clearTrail();
  rig.reset();
  rebuildActorModels(spawned.defenders, spawned.goalkeeper);
  syncPhysicsActors();
  titleDemoTime = 0;
  titleDemoLastCycle = -1;

  const entries = leaderboard.getEntries();
  renderLeaderboard(ui.titleLeaderboard, entries);
  renderTitleTicker(entries);
}

function enterGameOver() {
  const result = score.finalizeGame();
  lastGameOverResult = result;
  isFreeKickRound = false;
  phase = 'GAME_OVER';
  loop.timeScale = 1.0;
  slowMoTimer = 0;
  gesture.setEnabled(false);

  hideImpactCard();
  hideWaveBanner();
  hideResolutionCard();
  hideSkillToast();
  syncFkGuideButton();
  ui.zoneVignette.classList.remove('active');
  ui.gestureStrip.classList.add('hidden');
  ui.overlayGameOver.classList.remove('hidden');

  ui.goRecordBadge.classList.toggle('hidden', !result.isNewBest);
  ui.goScore.textContent = result.summary.score.toLocaleString();
  ui.goRankPill.textContent = result.rank ? formatRankOrdinal(result.rank) : 'TOP 10+';
  ui.goName.textContent = result.summary.name;
  ui.goStatWave.textContent = `W${result.summary.wave}`;
  ui.goStatGoals.textContent = String(result.summary.goalsScored);
  ui.goStatCombo.textContent = `${result.summary.maxCombo}x`;
  ui.goStatLongest.textContent = `${result.summary.longestGoal.toFixed(1)}m`;

  renderLeaderboard(ui.gameoverLeaderboard, result.entries, result.rank);
  sound.playWhistle('fulltime');
}

function handleGesture(g) {
  sound.unlock();
  if (phase !== 'DRIBBLE' || labOpen || fkTutorialOpen) return;
  if (isFkActive() && g.type !== 'SHOOT') return;

  const res = striker.triggerGesture(g, defenderLineAI);
  if (!res.accepted) return;

  if (g.type === 'TAP_TOUCH') {
    sound.playBallTap(res.direction === 0);
    sound.haptic(10);
    rig.triggerFovPunch(res.direction === 0 ? 4.2 : 2.0);
    if (res.spamPenalty) {
      showSkillToast('연타 주의! 볼 흔들림', 'amber', 0.75);
    } else if (res.direction === 0) {
      showSkillToast(res.rapidForward ? 'BURST! 볼 주의' : 'PUSH!', 'cyan', 0.45);
    } else {
      showSkillToast(res.rapidSwitch ? 'TOK-TOK!' : 'TOK!', 'emerald', 0.45);
    }
  } else if (g.type === 'CUT') {
    sound.playWhoosh('CUT');
    sound.haptic(16);
    rig.triggerFovPunch(3.5);
    if (res.spamPenalty) {
      showSkillToast('연속 컷 과다! 볼 주의', 'amber', 0.85);
    } else if (res.isHeavyTouch) {
      showSkillToast('HEAVY TOUCH! 볼터치가 길었어요!', 'amber', 0.9);
    } else {
      showSkillToast('TOUCH!', 'emerald', 0.65);
    }
  } else if (g.type === 'MARSEILLE_TURN') {
    sound.playWhoosh('MARSEILLE');
    sound.haptic([18, 22, 20]);
    rig.triggerFovPunch(6.5);
    if (res.onCooldown) {
      showSkillToast('턴 쿨타임! 볼 주의', 'amber', 0.75);
    } else {
      showSkillToast('MARSEILLE 360°!', 'gold', 0.85);
    }
  } else if (g.type === 'PHANTOM_DRIBBLE') {
    sound.playWhoosh('PHANTOM');
    sound.haptic([16, 18, 16]);
    rig.triggerFovPunch(7.5);
    if (res.sloppy) {
      showSkillToast('흔들기 과다! 볼 주의', 'amber', 0.85);
    } else if (res.onCooldown) {
      showSkillToast('팬텀 쿨타임! 볼 주의', 'amber', 0.75);
    } else if (res.stunnedIds && res.stunnedIds.length > 0) {
      rig.addShake(0.2);
      showSkillToast('ANKLE BREAKER!', 'magenta', 0.95);
    } else {
      const strikerPos = striker.getState();
      const nonBlockerAhead = defenderLineAI.getDefenders().some(
        (d) =>
          !d.beaten &&
          (d.role === 'PRESSER' || d.role === 'MARKER') &&
          d.z < strikerPos.z &&
          Math.hypot(d.x - strikerPos.x, d.z - strikerPos.z) <= 7.5
      );
      if (nonBlockerAhead) {
        showSkillToast('READ! 수비수가 안 속아요!', 'amber', 0.8);
      } else {
        showSkillToast('PHANTOM!', 'magenta', 0.78);
      }
    }
  } else if (g.type === 'SHOOT') {
    if (appMode === 'SHOT_LAB' && shotLabMenuOpen) {
      setShotLabMenuOpen(false);
    }
    const tel = defenderLineAI.getLaneTelemetry(res.originPos.x, res.originPos.z);
    defendersAheadAtShot = tel.defendersAhead;
    shotCurve = Math.max(-1.25, Math.min(1.25, res.curve ?? 0));
    const aimOffset = res.aimOffset ?? 0;
    const fever = appMode !== 'SHOT_LAB' && appMode !== 'FREE_KICK' && score.inZone;
    const activeStyle = res.shotStyle || shotStyle;
    const styleShort = (SHOT_STYLE_META[activeStyle] || SHOT_STYLE_META.IMPACT_STRIKE).shortLabel;
    const aimShiftRad = activeStyle === 'IMPACT_STRIKE' ? IMPACT_AIM_SHIFT_RAD : 0.23;
    const aimDeg = Math.round(aimOffset * (aimShiftRad * 180 / Math.PI));
    const curveText =
      Math.abs(shotCurve) < 0.05 ? 'STRAIGHT' : shotCurve > 0 ? 'RIGHT CURL' : 'LEFT CURL';
    const aimStr = `aim ${aimDeg > 0 ? '+' : ''}${aimDeg}°`;
    const curveStr = `curve ${shotCurve >= 0 ? '+' : ''}${shotCurve.toFixed(2)}`;

    if (activeStyle === 'IMPACT_STRIKE' && res.impact) {
      const imp = res.impact;
      const grade = res.contactGrade || 'CLEAN';
      physics.shootWithImpact(res.originPos, {
        speed: res.speed,
        loft: res.loft,
        curve: shotCurve,
        aimYaw: res.aimYaw,
        aimOffset,
        contactGrade: grade,
        feverBoost: fever,
        impact: imp,
      });
      defenderLineAI.onShotFired(
        res.originPos.x,
        res.originPos.z,
        shotCurve,
        res.speed,
        res.aimYaw,
        aimOffset
      );

      renderImpactAnalyzer(res);

      const spinStr = `${imp.spinRpm > 0 ? '+' : ''}${imp.spinRpm}rpm`;
      lastShotTelemetry = {
        styleShort,
        curveText,
        aimDeg,
        aimStr,
        curveStr,
        distM: Math.round(Math.hypot(res.originPos.x, Math.max(0, res.originPos.z - PITCH.goalZ))),
      };

      if (appMode === 'SHOT_LAB') {
        ui.shotLabTelemetry.textContent = `${styleShort} · ${grade} ${imp.quality}% · ${imp.speedKmh}km/h · ${spinStr}`;
      }

      phase = 'SHOT_FLIGHT';
      gesture.setEnabled(false);

      if (grade === 'PURE') {
        sound.playPureStrike();
        sound.haptic([34, 14, 28]);
        rig.addShake(fever ? 0.3 : 0.22);
        rig.triggerFovPunch(fever ? 10.5 : 7.5);
        showSkillToast(`PURE STRIKE! ${imp.quality}%`, 'gold', 0.85);
      } else if (grade === 'MISHIT') {
        sound.playMishit();
        sound.haptic([18, 22, 14]);
        rig.addShake(0.11);
        rig.triggerFovPunch(3.0);
        showSkillToast(`MISHIT ${imp.quality}%`, 'amber', 0.72);
      } else if (grade === 'WHIFF') {
        sound.playWhiff();
        sound.haptic(14);
        rig.addShake(0.06);
        showSkillToast('WHIFF!', 'amber', 0.65);
      } else {
        sound.playKick(fever ? 1.0 : 0.82);
        sound.haptic(fever ? [28, 18, 22] : 26);
        rig.addShake(fever ? 0.24 : 0.14);
        rig.triggerFovPunch(fever ? 9.5 : 5.5);
        if (Math.abs(shotCurve) >= 0.12) {
          showSkillToast(shotCurve < 0 ? '← CURVE SHOT!' : 'CURVE SHOT! →', 'amber', 0.75);
        } else {
          showSkillToast(`CLEAN ${imp.quality}%`, 'cyan', 0.65);
        }
      }
    } else {
      physics.shootFixedPower(res.originPos, shotCurve, fever, res.aimYaw, aimOffset);
      defenderLineAI.onShotFired(
        res.originPos.x,
        res.originPos.z,
        shotCurve,
        FIXED_SHOT_SPEED,
        res.aimYaw,
        aimOffset
      );

      renderImpactAnalyzer(buildSynthesizedImpact(shotCurve, aimOffset));

      lastShotTelemetry = {
        styleShort,
        curveText,
        aimDeg,
        aimStr,
        curveStr,
        distM: Math.round(Math.hypot(res.originPos.x, Math.max(0, res.originPos.z - PITCH.goalZ))),
      };

      if (appMode === 'SHOT_LAB') {
        ui.shotLabTelemetry.textContent = `${styleShort} · ${curveText} · ${aimStr} · ${curveStr}`;
      }

      phase = 'SHOT_FLIGHT';
      gesture.setEnabled(false);

      sound.playKick(fever ? 1.0 : 0.78);
      sound.haptic(fever ? [28, 18, 22] : 26);
      rig.addShake(fever ? 0.24 : 0.14);
      rig.triggerFovPunch(fever ? 9.5 : 5.5);

      if (Math.abs(shotCurve) >= 0.05) {
        showSkillToast(shotCurve < 0 ? '← CURVE SHOT!' : 'CURVE SHOT! →', 'amber', 0.75);
      } else if (Math.abs(aimDeg) >= 3) {
        showSkillToast(`AIM ${aimDeg > 0 ? '+' : ''}${aimDeg}°!`, 'cyan', 0.65);
      } else if (appMode === 'SHOT_LAB') {
        showSkillToast('STRAIGHT SHOT!', 'cyan', 0.65);
      }
    }
  }
}

function handleDodgeEvent(ev) {
  const dodgeRes = score.recordDodge({
    skill: ev.skill,
    perfectTiming: ev.perfectTiming,
    closeShave: ev.closeShave,
  });

  sound.playComboChime(dodgeRes.comboCount);
  triggerAnimationRestart(ui.comboPill, 'pop');

  if (dodgeRes.enteredZone) {
    sound.playZoneStart();
    stadium.setZoneMode(true);
    rig.triggerFovPunch(10);
    flashScreen('zone');
    showSkillToast('⚡ ZONE MODE x2!', 'gold', 1.15);
  } else if (ev.slideDodged) {
    if (ev.perfectTiming) {
      slowMoTimer = 0.16;
      loop.timeScale = 0.35;
      rig.triggerFovPunch(8);
      sound.haptic([20, 18, 28]);
    } else {
      sound.haptic(20);
    }
    showSkillToast('SLIDE DODGED!', 'gold', 0.9);
  } else if (ev.perfectTiming) {
    slowMoTimer = 0.16;
    loop.timeScale = 0.35;
    rig.triggerFovPunch(8);
    sound.haptic([20, 18, 28]);
    showSkillToast(
      ev.closeShave ? `PERFECT & CLOSE! +${dodgeRes.points}` : `PERFECT! +${dodgeRes.points}`,
      'cyan',
      0.85
    );
  } else if (ev.closeShave) {
    sound.haptic(20);
    showSkillToast(`CLOSE SHAVE! +${dodgeRes.points}`, 'emerald', 0.78);
  }

  if (dodgeRes.beatRecordNow && appMode !== 'PRACTICE' && appMode !== 'FREE_KICK') {
    showRecordBanner(1.65);
  }
}

function getShotTelemetryFallback(meta = null) {
  if (lastShotTelemetry) return lastShotTelemetry;
  const c = meta?.curve ?? shotCurve;
  const a = meta?.aimOffset ?? 0;
  const aimDeg = Math.round(a * (0.23 * 180 / Math.PI));
  const curveText = Math.abs(c) < 0.05 ? 'STRAIGHT' : c > 0 ? 'RIGHT CURL' : 'LEFT CURL';
  const styleShort = (SHOT_STYLE_META[shotStyle] || SHOT_STYLE_META.ANGLE_CURL).shortLabel;
  return {
    styleShort,
    curveText,
    aimDeg,
    aimStr: `aim ${aimDeg > 0 ? '+' : ''}${aimDeg}°`,
    curveStr: `curve ${c >= 0 ? '+' : ''}${c.toFixed(2)}`,
    distM: Math.round(meta?.distance ?? labConfig.distance),
  };
}

function handleMiss(reason, detail = {}) {
  if (phase === 'RESOLUTION' || phase === 'GAME_OVER' || phase === 'TITLE') return;
  gesture.setEnabled(false);
  slowMoTimer = 0;
  resolutionTimeScaleTimer = 0;
  loop.timeScale = 1.0;

  let kicker = 'MISS';
  let title = 'WIDE!';
  let sub = '';
  let shake = 0.32;
  let variant = 'miss';
  let resultTag = 'WIDE';

  if (reason === 'blocked') {
    sound.playBlock();
    kicker = 'DEFLECTED';
    title = 'BLOCKED!';
    sub = '수비수에게 막혔어요';
    shake = 0.35;
    resultTag = 'BLOCKED';
  } else if (reason === 'saved') {
    sound.playSave();
    kicker = 'KEEPER';
    title = 'SUPER SAVE!';
    sub = '골키퍼 선방!';
    shake = 0.35;
    resultTag = 'SAVED';
  } else if (reason === 'tackled') {
    sound.playTackle();
    if (detail?.reason === 'slide_tackle') {
      kicker = 'SLIDE TACKLE';
      title = 'SLIDE TACKLED!';
      sub = '슬라이딩 태클에 걸렸어요';
    } else if (detail?.reason === 'heavy_touch') {
      kicker = 'HEAVY TOUCH';
      title = '볼이 길었어요! 뺏김';
      sub = '짧은 볼터치로 돌파하세요';
    } else {
      kicker = 'DISPOSSESSED';
      title = 'TACKLED!';
      sub = '타이밍을 놓쳤어요';
    }
    shake = 0.42;
    resultTag = 'TACKLED';
  } else if (reason === 'whiff') {
    sound.playWhiff();
    kicker = 'MISSED CONTACT';
    title = 'WHIFF! / 헛볼!';
    sub = '공을 빗쳤어요!';
    shake = 0.14;
    resultTag = 'WHIFF';
  } else if (reason === 'post_miss') {
    variant = 'post';
    kicker = 'POST CLANG!!';
    title = 'SO CLOSE!';
    sub = detail.missCm ? `${detail.missCm}cm OFF!` : '골대를 맞고 튕겼어요';
    shake = 0.38;
    resultTag = 'POST';
  } else {
    const cm = Math.max(1, Math.round(detail.missCm || 100));
    kicker = cm <= 90 ? 'RAZOR CLOSE' : 'OFF TARGET';
    title = cm <= 90 ? 'SO CLOSE!' : 'WIDE!';
    sub = cm <= 90 ? `${cm}cm OFF!` : `${(cm / 100).toFixed(1)}m OFF`;
    shake = 0.28;
    resultTag = 'WIDE';
  }

  rig.addShake(shake);
  sound.haptic([50, 28, 50]);
  flashScreen(reason === 'post_miss' ? 'post' : 'miss');
  hideSkillToast();

  if (appMode === 'SHOT_LAB') {
    const tel = getShotTelemetryFallback();
    const coachEval = lastCoachShotRes
      ? applyShotCoachEval(lastCoachShotRes, { type: reason, ...detail })
      : null;
    if (coachEval && lastCoachShotRes?.impact) {
      const imp = lastCoachShotRes.impact;
      const spinStr = `${(imp.spinRpm ?? 0) > 0 ? '+' : ''}${imp.spinRpm ?? 0}rpm`;
      ui.shotLabTelemetry.textContent = `${coachEval.letter} ${coachEval.score} · ${imp.speedKmh ?? 0}km/h · ${spinStr} · ${resultTag}`;
    } else {
      ui.shotLabTelemetry.textContent = `${tel.styleShort} · ${tel.curveText} · ${resultTag}`;
    }
    showResolutionCard({
      variant,
      kicker: `SHOT LAB · ${resultTag}`,
      title,
      sub: `${tel.curveText} · ${sub}`,
      chips: [
        { label: tel.aimStr, tone: 'cyan' },
        { label: tel.curveStr, tone: 'amber' },
        { label: `${tel.distM}m`, tone: 'emerald' },
        { label: resultTag, tone: variant === 'post' ? 'gold' : 'magenta' },
      ],
    });
    phase = 'RESOLUTION';
    phaseTimer = 1.15;
    pendingResolution = { kind: 'RESET_SHOT_LAB' };
    return;
  }

  if (appMode === 'FREE_KICK') {
    if (lastCoachShotRes) {
      applyShotCoachEval(lastCoachShotRes, { type: reason, ...detail });
    }
    showResolutionCard({
      variant,
      kicker: `FREE KICK · ${resultTag}`,
      title,
      sub,
      chips: [{ label: 'NEXT SPOT', tone: 'cyan' }],
    });
    phase = 'RESOLUTION';
    phaseTimer = 1.15;
    pendingResolution = { kind: 'NEXT_FREE_KICK' };
    return;
  }

  if (isFreeKickRound) {
    if (lastCoachShotRes) {
      applyShotCoachEval(lastCoachShotRes, { type: reason, ...detail });
    }
    showResolutionCard({
      variant,
      kicker: `FREE KICK BONUS · ${resultTag}`,
      title,
      sub,
      chips: [{ label: 'NO ♥ LOST · NEXT WAVE', tone: 'cyan' }],
    });
    phase = 'RESOLUTION';
    phaseTimer = 1.25;
    pendingResolution = { kind: 'NEXT_WAVE', wave: freeKickNextWave };
    return;
  }

  if (appMode === 'PRACTICE') {
    score.comboCount = 0;
    score.comboMultiplier = 1.0;
    score.inZone = false;
    score.hearts = score.maxHearts;
    stadium.setZoneMode(false);
    showResolutionCard({
      variant,
      kicker,
      title,
      sub,
      chips: [{ label: '∞ RETRY', tone: 'cyan' }],
    });

    phase = 'RESOLUTION';
    phaseTimer = 1.0;
    pendingResolution = { kind: 'RETRY_WAVE', wave: currentWave };
    return;
  }

  const missRes = score.recordMiss(reason.toUpperCase());
  stadium.setZoneMode(false);
  showResolutionCard({
    variant,
    kicker,
    title,
    sub,
    chips: missRes.gameOver
      ? [{ label: 'GAME OVER', tone: 'magenta' }]
      : [{ label: `♥ ${missRes.hearts} LEFT`, tone: 'amber' }],
  });

  phase = 'RESOLUTION';
  phaseTimer = 1.25;
  pendingResolution = missRes.gameOver
    ? { kind: 'GAME_OVER' }
    : { kind: 'RETRY_WAVE', wave: score.wave };
}

function handleGoalEvent(meta) {
  if (phase === 'RESOLUTION' || phase === 'GAME_OVER' || phase === 'TITLE') return;
  gesture.setEnabled(false);
  slowMoTimer = 0;

  if (appMode === 'SHOT_LAB') {
    sound.playGoalCheer();
    sound.haptic([40, 20, 50, 20, 85]);
    rig.addShake(0.42);
    flashScreen('goal');
    spawnGoalConfetti(meta.impactX, meta.impactY, false);

    const tel = getShotTelemetryFallback(meta);
    const distRounded = Math.round(meta.distance ?? tel.distM);
    const coachEval = lastCoachShotRes
      ? applyShotCoachEval(lastCoachShotRes, { type: 'goal', ...meta })
      : null;
    if (coachEval && lastCoachShotRes?.impact) {
      const imp = lastCoachShotRes.impact;
      const spinStr = `${(imp.spinRpm ?? 0) > 0 ? '+' : ''}${imp.spinRpm ?? 0}rpm`;
      ui.shotLabTelemetry.textContent = `${coachEval.letter} ${coachEval.score} · ${imp.speedKmh ?? 0}km/h · ${spinStr} · GOAL!`;
    } else {
      ui.shotLabTelemetry.textContent = `${tel.styleShort} · ${tel.curveText} · GOAL!`;
    }

    const headline = meta.postAndIn
      ? 'POST & IN!'
      : meta.topCorner
        ? 'TOP BINS!'
        : 'GOAL!!';

    hideSkillToast();
    showResolutionCard({
      variant: 'goal',
      kicker: 'SHOT LAB · GOAL',
      title: headline,
      sub: `${tel.curveText} · ${tel.aimStr} · ${tel.curveStr}`,
      chips: [
        { label: tel.aimStr, tone: 'cyan' },
        { label: tel.curveStr, tone: 'amber' },
        { label: `${distRounded}m`, tone: 'emerald' },
        { label: 'GOAL!', tone: 'gold' },
      ],
    });

    phase = 'RESOLUTION';
    phaseTimer = 1.15;
    resolutionTimeScaleTimer = 0.35;
    loop.timeScale = 0.55;
    pendingResolution = { kind: 'RESET_SHOT_LAB' };
    return;
  }

  if (appMode === 'FREE_KICK') {
    if (lastCoachShotRes) {
      applyShotCoachEval(lastCoachShotRes, { type: 'goal', ...meta });
    }
    const fkRes = score.recordFreeKickGoal({
      distance: meta.distance,
      curve: meta.curve,
      topCorner: meta.topCorner,
      postAndIn: meta.postAndIn,
      contactGrade: meta.contactGrade || 'CLEAN',
    });
    score.hearts = score.maxHearts;

    sound.playGoalCheer();
    sound.haptic([40, 20, 50, 20, 85]);
    rig.addShake(0.42);
    flashScreen('goal');
    spawnGoalConfetti(meta.impactX, meta.impactY, true);

    const distRounded = Math.round(meta.distance);
    const chips = [
      { label: `${distRounded}M`, tone: 'emerald' },
      ...(Math.abs(meta.curve || 0) > 0.2 ? [{ label: 'CURVE', tone: 'amber' }] : []),
      ...(meta.topCorner ? [{ label: 'TOP CORNER!', tone: 'gold' }] : []),
      ...(meta.postAndIn ? [{ label: 'POST & IN!', tone: 'gold' }] : []),
      { label: 'NEXT SPOT', tone: 'cyan' },
    ];
    const headline = meta.postAndIn
      ? 'POST & IN!'
      : meta.topCorner
        ? 'TOP BINS!'
        : 'FREE KICK GOAL!!';

    hideSkillToast();
    showResolutionCard({
      variant: 'goal',
      kicker: 'FREE KICK · GOAL',
      title: headline,
      points: fkRes.points,
      chips,
    });

    phase = 'RESOLUTION';
    phaseTimer = 1.45;
    resolutionTimeScaleTimer = 0.4;
    loop.timeScale = 0.5;
    pendingResolution = { kind: 'NEXT_FREE_KICK' };
    return;
  }

  if (isFreeKickRound) {
    if (lastCoachShotRes) {
      applyShotCoachEval(lastCoachShotRes, { type: 'goal', ...meta });
    }
    const isPractice = appMode === 'PRACTICE';
    const fkRes = isPractice
      ? null
      : score.recordFreeKickGoal({
          distance: meta.distance,
          curve: meta.curve,
          topCorner: meta.topCorner,
          postAndIn: meta.postAndIn,
          contactGrade: meta.contactGrade || 'CLEAN',
        });

    sound.playGoalCheer();
    sound.haptic([40, 20, 50, 20, 85]);
    rig.addShake(0.42);
    flashScreen('goal');
    spawnGoalConfetti(meta.impactX, meta.impactY, true);

    const distRounded = Math.round(meta.distance);
    const chips = [];
    if (fkRes) {
      for (const item of fkRes.breakdown) {
        if (item.label === 'FREE_KICK_BASE') {
          chips.push({ label: `FK +${item.points}`, tone: 'emerald' });
        } else if (item.label === 'CURVE_GOAL') {
          chips.push({ label: `CURVE +${item.points}`, tone: 'amber' });
        } else if (item.label === 'TOP_CORNER') {
          chips.push({ label: `TOP CORNER! +${item.points}`, tone: 'gold' });
        } else if (item.label === 'POST_AND_IN') {
          chips.push({ label: `POST & IN! +${item.points}`, tone: 'gold' });
        } else if (item.label === 'PURE_STRIKE') {
          chips.push({ label: `PURE +${item.points}`, tone: 'gold' });
        } else if (item.label === 'LONG_RANGE') {
          chips.push({ label: `${distRounded}M SNIPE! +${item.points}`, tone: 'gold' });
        }
      }
      if (fkRes.healedHeart) {
        chips.push({ label: '+1 HEART!', tone: 'gold' });
      }
      if (fkRes.beatRecordNow) {
        chips.push({ label: 'NEW #1 RECORD!', tone: 'gold' });
        showRecordBanner(1.8);
      }
    } else {
      chips.push({ label: `${distRounded}M FREE KICK`, tone: 'emerald' });
      if (Math.abs(meta.curve || 0) > 0.2) chips.push({ label: 'CURVE!', tone: 'amber' });
      if (meta.topCorner) chips.push({ label: 'TOP CORNER!', tone: 'gold' });
    }

    const headline = meta.postAndIn
      ? 'POST & IN!'
      : meta.topCorner
        ? 'TOP BINS!'
        : 'FREE KICK GOAL!!';

    hideSkillToast();
    showResolutionCard({
      variant: 'goal',
      kicker: isPractice ? 'PRACTICE · FREE KICK CLEAR' : 'FREE KICK BONUS CLEAR',
      title: headline,
      points: fkRes ? fkRes.points : null,
      chips,
    });

    phase = 'RESOLUTION';
    phaseTimer = 1.65;
    resolutionTimeScaleTimer = 0.45;
    loop.timeScale = 0.48;
    pendingResolution = {
      kind: 'NEXT_WAVE',
      wave: freeKickNextWave,
    };
    return;
  }

  const goalRes = score.recordGoal({
    distance: meta.distance,
    defendersAheadAtShot,
    curve: meta.curve,
    topCorner: meta.topCorner,
    postAndIn: meta.postAndIn,
    isSpecialWave: currentSpecialWave,
  });

  const isPractice = appMode === 'PRACTICE';
  if (isPractice) {
    score.hearts = score.maxHearts;
  }

  sound.playGoalCheer();
  sound.haptic([40, 20, 50, 20, 85]);
  rig.addShake(0.42);
  flashScreen('goal');
  spawnGoalConfetti(meta.impactX, meta.impactY, currentSpecialWave === 'GOLDEN' || score.inZone);

  const distRounded = Math.round(meta.distance);
  const chips = [];
  for (const item of goalRes.breakdown) {
    if (item.label === 'GOAL_BASE') {
      chips.push({ label: `GOAL +${item.points}`, tone: 'emerald' });
    } else if (item.label === 'DEFENDER_THREADED') {
      chips.push({ label: `${defendersAheadAtShot} THREADED +${item.points}`, tone: 'cyan' });
    } else if (item.label === 'LONG_RANGE') {
      chips.push({ label: `${distRounded}M SNIPE! +${item.points}`, tone: 'gold' });
    } else if (item.label === 'CURVE_GOAL') {
      chips.push({ label: `CURVE +${item.points}`, tone: 'amber' });
    } else if (item.label === 'TOP_CORNER') {
      chips.push({ label: `TOP CORNER! +${item.points}`, tone: 'gold' });
    } else if (item.label === 'POST_AND_IN') {
      chips.push({ label: `POST & IN! +${item.points}`, tone: 'gold' });
    }
  }

  if (goalRes.zoneMult === 2) {
    chips.push({ label: 'ZONE x2!', tone: 'cyan' });
  }
  if (goalRes.waveMult === 2) {
    chips.push({ label: 'WALL x2!', tone: 'magenta' });
  }
  if (!isPractice && goalRes.healedHeart) {
    chips.push({ label: '+1 HEART!', tone: 'gold' });
  }
  if (!isPractice && goalRes.beatRecordNow) {
    chips.push({ label: 'NEW #1 RECORD!', tone: 'gold' });
    showRecordBanner(1.8);
  }

  const headline = meta.postAndIn
    ? 'POST & IN!'
    : meta.topCorner
      ? 'TOP BINS!'
      : distRounded >= 24
        ? `${distRounded}M ROCKET!`
        : 'GOAL!!';

  hideSkillToast();
  showResolutionCard({
    variant: 'goal',
    kicker: isPractice ? `PRACTICE · W${currentWave} CLEAR` : `WAVE ${currentWave} CLEAR`,
    title: headline,
    points: goalRes.points,
    sub: goalRes.totalMultiplier > 1 ? `MULTIPLIER x${goalRes.totalMultiplier.toFixed(1)}` : '',
    chips,
  });

  phase = 'RESOLUTION';
  phaseTimer = 1.65;
  resolutionTimeScaleTimer = 0.45;
  loop.timeScale = 0.48;
  const nextWave = isPractice ? currentWave + 1 : goalRes.wave;
  pendingResolution =
    currentWave % 2 === 0
      ? { kind: 'FREE_KICK_BONUS', nextWave }
      : { kind: 'NEXT_WAVE', wave: nextWave };
}

function handlePhysicsEvents(events) {
  for (const ev of events) {
    if (ev.type === 'post') {
      sound.playPostHit();
      rig.addShake(0.45);
      sound.haptic([45, 25, 45]);
      flashScreen('post');
      showSkillToast('POST CLANG!!', 'gold', 0.9);
    } else if (phase === 'SHOT_FLIGHT') {
      if (ev.type === 'goal') {
        handleGoalEvent(ev.meta);
      } else if (
        ev.type === 'blocked' ||
        ev.type === 'saved' ||
        ev.type === 'wide' ||
        ev.type === 'post_miss' ||
        ev.type === 'whiff'
      ) {
        handleMiss(ev.type, ev);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 7. GameLoop (Fixed 60Hz Physics + Variable Render)
// ---------------------------------------------------------------------------
const loop = new GameLoop({
  fixedDt: 1 / 60,
  onFixedUpdate: (dt) => {
    if (labOpen || fkTutorialOpen) return;

    if (phase === 'DRIBBLE') {
      const gkX = defenderLineAI.getGoalkeeper().x;
      const charge = gesture.getChargeState(performance.now());
      striker.update(dt, gkX, charge.isCharging);
      const strikerState = striker.getState();
      const target = striker.getBallDribbleTarget();
      physics.setBallDribbleTarget(target.x, target.z, dt);

      const ballTx = physics.getBallTransform();
      const aiEvents = defenderLineAI.update(dt, strikerState, false, ballTx.pos);
      for (const ev of aiEvents) {
        if (ev.type === 'dodged') {
          handleDodgeEvent(ev);
        } else if (ev.type === 'tackled' && phase === 'DRIBBLE') {
          handleMiss('tackled', ev);
          break;
        }
      }

      syncPhysicsActors();
      physics.step(dt);

      // Soft-lock guard if striker stalls right at the goal line (MATCH / PRACTICE dribble only)
      if (!isFkActive() && appMode !== 'SHOT_LAB' && phase === 'DRIBBLE' && striker.z <= PITCH.goalZ + 2.45) {
        goalLineRushTimer += dt;
        if (goalLineRushTimer > 0.55) {
          handleMiss('tackled');
        }
      } else {
        goalLineRushTimer = 0;
      }
    } else if (phase === 'SHOT_FLIGHT') {
      const strikerState = striker.getState();
      const ballTx = physics.getBallTransform();
      defenderLineAI.update(dt, strikerState, true, ballTx.pos);
      syncPhysicsActors();

      const physEvents = physics.step(dt);
      handlePhysicsEvents(physEvents);
    } else if (phase === 'RESOLUTION') {
      physics.step(dt);
    }
  },
  onRender: (rawDt) => {
    const paused = labOpen || fkTutorialOpen;
    const simDt = paused ? 0 : rawDt;

    if (fkTutorialOpen) {
      fkTutorialAnimTime += rawDt;
      drawFkTutorialCanvas(fkTutorialAnimTime);
    }

    if (!paused) {
      elapsedTime += rawDt;

      // Advance unscaled phase timers
      if (phase === 'WAVE_INTRO') {
        phaseTimer -= rawDt;
        if (phaseTimer <= 0) {
          hideWaveBanner();
          phase = 'DRIBBLE';
          gesture.setEnabled(true);
        }
      } else if (phase === 'RESOLUTION') {
        phaseTimer -= rawDt;
        if (phaseTimer <= 0 && pendingResolution) {
          const next = pendingResolution;
          pendingResolution = null;
          if (next.kind === 'FREE_KICK_BONUS') {
            startFreeKickBonus(next.nextWave);
          } else if (next.kind === 'NEXT_FREE_KICK') {
            setupNextFreeKickPracticeSpot();
          } else if (next.kind === 'NEXT_WAVE') {
            score.startNextWave();
            startWave(next.wave);
          } else if (next.kind === 'RETRY_WAVE') {
            startWave(next.wave);
          } else if (next.kind === 'GAME_OVER') {
            enterGameOver();
          } else if (next.kind === 'RESET_SHOT_LAB') {
            resetShotLabSpot();
          }
        }
      }

      // Dynamic slow-mo controller
      if (slowMoTimer > 0) {
        slowMoTimer = Math.max(0, slowMoTimer - rawDt);
        loop.timeScale = 0.35;
      } else if (phase === 'SHOT_FLIGHT') {
        const bt = physics.getBallTransform();
        const nearGoal = bt.pos.z < PITCH.goalZ + 10 && bt.pos.z > PITCH.goalZ - 1.5;
        const dramaticShot = Math.abs(shotCurve) > 0.15 || (appMode !== 'SHOT_LAB' && appMode !== 'FREE_KICK' && score.inZone);
        const targetScale = nearGoal && dramaticShot ? 0.42 : 1.0;
        loop.timeScale += (targetScale - loop.timeScale) * Math.min(1, rawDt * 9);
      } else if (phase === 'RESOLUTION' && resolutionTimeScaleTimer > 0) {
        resolutionTimeScaleTimer = Math.max(0, resolutionTimeScaleTimer - rawDt);
        loop.timeScale += (1.0 - loop.timeScale) * Math.min(1, rawDt * 5);
      } else {
        loop.timeScale = 1.0;
      }

      // UI transient timers
      if (skillToastTimer > 0) {
        skillToastTimer -= rawDt;
        if (skillToastTimer <= 0) hideSkillToast();
      }
      if (impactCardTimer > 0) {
        impactCardTimer -= rawDt;
        if (impactCardTimer <= 0) hideImpactCard();
      }
      if (recordToastTimer > 0) {
        recordToastTimer -= rawDt;
        if (recordToastTimer <= 0) ui.recordToast.classList.add('hidden');
      }
    }

    if (toastTimer > 0) {
      toastTimer -= rawDt;
      if (toastTimer <= 0) ui.toast.classList.add('hidden');
    }

    // Sync 3D visual entities
    const ballTx = physics.getBallTransform();
    const ballVisual = enrichBallTransform(ballTx);
    const strikerState = striker.getState();
    const rigState = {
      ...strikerState,
      skillDuration: 1,
      skillTimer: 1 - (strikerState.skillProgress ?? 0),
      lastCurve: shotCurve,
    };

    const camMode =
      phase === 'TITLE' || phase === 'GAME_OVER'
        ? 'TITLE'
        : phase === 'SHOT_FLIGHT' || (phase === 'RESOLUTION' && strikerState.hasShot)
          ? 'SHOT_CAM'
          : 'DRIBBLE';

    const matchZoneActive = appMode !== 'SHOT_LAB' && appMode !== 'FREE_KICK' && score.inZone && camMode !== 'TITLE';
    rig.update(simDt, rigState, ballVisual, camMode, matchZoneActive);

    // Project live 3D soccer ball into #gesture-canvas CSS pixels before kick
    if (phase === 'DRIBBLE' || phase === 'WAVE_INTRO') {
      camera.updateMatrixWorld();
      const bPos = ballTx.pos;
      const centerProj = _tmpBallCenter.set(bPos.x, bPos.y, bPos.z).project(camera);
      const sideOffset = _tmpBallSide
        .copy(camera.position)
        .set(1, 0, 0)
        .applyQuaternion(camera.quaternion)
        .multiplyScalar(PITCH.ballRadius);
      const edgeProj = _tmpBallEdge
        .set(bPos.x + sideOffset.x, bPos.y + sideOffset.y, bPos.z + sideOffset.z)
        .project(camera);
      const w = gestureCanvas.clientWidth || window.innerWidth;
      const h = gestureCanvas.clientHeight || window.innerHeight;
      if (centerProj.z >= -1 && centerProj.z <= 1) {
        const cx = (centerProj.x * 0.5 + 0.5) * w;
        const cy = (-centerProj.y * 0.5 + 0.5) * h;
        const ex = (edgeProj.x * 0.5 + 0.5) * w;
        const ey = (-edgeProj.y * 0.5 + 0.5) * h;
        const r = Math.max(28, Math.min(115, Math.hypot(ex - cx, ey - cy)));
        gesture.setBallScreenBounds({ cx, cy, r });
      }
    }

    if (phase === 'TITLE') {
      titleDemoTime += simDt;
      const cycleIdx = Math.floor(titleDemoTime / TITLE_DEMO_CYCLE);
      const demoT = titleDemoTime % TITLE_DEMO_CYCLE;
      const demoSide = cycleIdx % 2 === 0 ? 1 : -1;
      if (cycleIdx !== titleDemoLastCycle) {
        ballModel.clearTrail();
        titleDemoLastCycle = cycleIdx;
      }

      const demoBall = computeTitleDemoBall(demoT, demoSide);
      ballModel.sync(demoBall, simDt, { inZone: false, isGoldenWave: false });

      if (gkModel) {
        const baseGk = defenderLineAI.getGoalkeeper();
        let diveP = 0;
        let reacting = false;
        if (demoT >= 1.32 && demoT < 2.95) {
          const rawP = Math.min(1, (demoT - 1.32) / 0.85);
          diveP = 1 - Math.pow(1 - rawP, 3);
          if (demoT > 2.55) {
            diveP *= Math.max(0, 1 - (demoT - 2.55) / 0.38);
          }
          reacting = demoT < 2.75;
        }
        gkModel.sync(
          {
            ...baseGk,
            x: -demoSide * 1.45 * diveP,
            reacting,
            diveDir: -demoSide,
            diveProgress: diveP,
          },
          elapsedTime
        );
      }

      camera.updateMatrixWorld();
      const centerProj = _tmpBallCenter
        .set(TITLE_DEMO_SPOT.x, TITLE_DEMO_SPOT.y, TITLE_DEMO_SPOT.z)
        .project(camera);
      const sideOffset = _tmpBallSide
        .set(1, 0, 0)
        .applyQuaternion(camera.quaternion)
        .multiplyScalar(PITCH.ballRadius);
      const edgeProj = _tmpBallEdge
        .set(
          TITLE_DEMO_SPOT.x + sideOffset.x,
          TITLE_DEMO_SPOT.y + sideOffset.y,
          TITLE_DEMO_SPOT.z + sideOffset.z
        )
        .project(camera);
      const cw = window.innerWidth;
      const ch = Math.max(1, window.innerHeight);
      let ballScreen = null;
      if (centerProj.z >= -1 && centerProj.z <= 1) {
        const cx = (centerProj.x * 0.5 + 0.5) * cw;
        const cy = (-centerProj.y * 0.5 + 0.5) * ch;
        const ex = (edgeProj.x * 0.5 + 0.5) * cw;
        const ey = (-edgeProj.y * 0.5 + 0.5) * ch;
        ballScreen = { cx, cy, r: Math.hypot(ex - cx, ey - cy) };
      }
      drawTitleSwipeFlow(demoT, demoSide, ballScreen);
    } else {
      ballModel.sync(ballVisual, simDt * loop.timeScale, {
        inZone: matchZoneActive,
        isGoldenWave: appMode !== 'SHOT_LAB' && appMode !== 'FREE_KICK' && currentSpecialWave === 'GOLDEN',
      });
      syncActorVisuals(elapsedTime);
      if (titleDemoDirty) {
        clearTitleDemoCanvas();
      }
    }

    const tel = defenderLineAI.getLaneTelemetry(striker.x, striker.z);
    if (phase === 'DRIBBLE' || phase === 'WAVE_INTRO') {
      stadium.setOpenAngles(tel.openAngles);
    } else if (phase === 'TITLE') {
      stadium.setOpenAngles({ left: 0.4, center: 0.7, right: 0.4 });
    }
    stadium.update(simDt, elapsedTime);
    if (!paused) {
      updateConfetti(rawDt);
    }

    if ((appMode === 'MATCH' || appMode === 'PRACTICE' || appMode === 'FREE_KICK') && phase !== 'TITLE' && phase !== 'GAME_OVER') {
      updateHUD(tel);
    }

    gesture.renderTrail(simDt);
    renderer.render(scene, camera);
  },
});

const gesture = new GestureRecognizer(gestureCanvas, handleGesture, { shotStyle });

const preventTouchScroll = (e) => {
  e.preventDefault();
};
gestureCanvas.addEventListener('touchstart', preventTouchScroll, { passive: false });
gestureCanvas.addEventListener('touchmove', preventTouchScroll, { passive: false });
gestureCanvas.addEventListener('pointerdown', () => {
  if (phase === 'TITLE' || phase === 'GAME_OVER' || labOpen || fkTutorialOpen) return;
  if (appMode === 'SHOT_LAB' && shotLabMenuOpen) {
    setShotLabMenuOpen(false);
  }
  if (ui.impactCard && !ui.impactCard.classList.contains('hidden')) {
    hideImpactCard();
  }
});

// ---------------------------------------------------------------------------
// 8. UI Events (Profile Chips, Lab Drawer, Share, Restart, Keyboard)
// ---------------------------------------------------------------------------
const initialName = loadSavedName();
ui.playerNameInput.value = initialName;

ui.playerNameInput.addEventListener('input', () => {
  const val = ui.playerNameInput.value.trim();
  savePlayerName(val);
});

ui.btnStart.addEventListener('click', startNewRun);
if (ui.btnPractice) {
  ui.btnPractice.addEventListener('click', () => startPracticeMode(1));
}
ui.btnShotLab.addEventListener('click', startShotLab);
if (ui.btnLabOptions) {
  ui.btnLabOptions.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(10);
    setShotLabMenuOpen(!shotLabMenuOpen);
  });
}
if (ui.btnLabFkGuide) {
  ui.btnLabFkGuide.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    setShotLabMenuOpen(false);
    openFkTutorial();
  });
}
if (ui.btnFreeKick) {
  ui.btnFreeKick.addEventListener('click', startFreeKickMode);
}
if (ui.btnTitleGuide) {
  ui.btnTitleGuide.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(10);
    setTitleGuideOpen(true);
  });
}
if (ui.btnTitleGuideClose) {
  ui.btnTitleGuideClose.addEventListener('click', () => setTitleGuideOpen(false));
}
if (ui.titleGuideSheet) {
  ui.titleGuideSheet.addEventListener('click', (e) => {
    if (e.target === ui.titleGuideSheet) {
      setTitleGuideOpen(false);
    }
  });
}
if (ui.titleTickerViewport) {
  const openBoardFromTicker = () => {
    sound.unlock();
    sound.haptic(10);
    setTitleBoardOpen(true);
  };
  ui.titleTickerViewport.addEventListener('click', openBoardFromTicker);
  ui.titleTickerViewport.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openBoardFromTicker();
    }
  });
}
if (ui.btnTitleBoard) {
  ui.btnTitleBoard.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(10);
    setTitleBoardOpen(true);
  });
}
if (ui.btnTitleBoardClose) {
  ui.btnTitleBoardClose.addEventListener('click', () => setTitleBoardOpen(false));
}
if (ui.titleBoardSheet) {
  ui.titleBoardSheet.addEventListener('click', (e) => {
    if (e.target === ui.titleBoardSheet) {
      setTitleBoardOpen(false);
    }
  });
}
ui.btnShotLabHome.addEventListener('click', returnToTitle);
ui.btnHudHome.addEventListener('click', returnToTitle);
ui.btnWavePrev.addEventListener('click', () => {
  if (appMode !== 'PRACTICE') return;
  sound.unlock();
  sound.haptic(12);
  startWave(Math.max(1, currentWave - 1));
});
ui.btnWaveNext.addEventListener('click', () => {
  if (appMode !== 'PRACTICE') return;
  sound.unlock();
  sound.haptic(12);
  startWave(Math.min(12, currentWave + 1));
});
ui.btnRematch.addEventListener('click', startNewRun);
ui.btnHome.addEventListener('click', returnToTitle);
ui.btnRestart.addEventListener('click', () => {
  if (appMode === 'FREE_KICK') {
    startFreeKickMode();
  } else if (appMode === 'PRACTICE') {
    startPracticeMode(currentWave);
  } else {
    startNewRun();
  }
});

if (ui.btnFkGuide) {
  ui.btnFkGuide.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    openFkTutorial();
  });
}

if (ui.btnFkStart) {
  ui.btnFkStart.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(14);
    closeFkTutorial();
  });
}

if (ui.fkTutorialModal) {
  const stopModalEvent = (e) => {
    e.stopPropagation();
  };
  ui.fkTutorialModal.addEventListener('pointerdown', stopModalEvent);
  ui.fkTutorialModal.addEventListener('pointermove', stopModalEvent);
  ui.fkTutorialModal.addEventListener('pointerup', stopModalEvent);
  ui.fkTutorialModal.addEventListener('touchstart', stopModalEvent, { passive: true });
  ui.fkTutorialModal.addEventListener('touchmove', stopModalEvent, { passive: true });
}

function syncMuteButtons(muted) {
  const icon = muted ? '🔇' : '🔊';
  ui.btnMute.textContent = icon;
  ui.btnMute.classList.toggle('active', muted);
  if (ui.btnLabMute) {
    ui.btnLabMute.textContent = icon;
    ui.btnLabMute.classList.toggle('active', muted);
  }
}

function handleMuteToggle() {
  const muted = sound.toggleMute();
  syncMuteButtons(muted);
}

ui.btnMute.addEventListener('click', handleMuteToggle);
ui.btnLabMute.addEventListener('click', handleMuteToggle);

function setLabOpen(open) {
  labOpen = Boolean(open);
  ui.physicsLab.classList.toggle('hidden', !labOpen);
  ui.btnLab.classList.toggle('active', labOpen);
  if (ui.btnLabPhysics) {
    ui.btnLabPhysics.classList.toggle('active', labOpen);
  }
  gesture.setEnabled(!labOpen && !fkTutorialOpen && phase === 'DRIBBLE');
}

ui.btnLab.addEventListener('click', () => setLabOpen(!labOpen));
ui.btnLabPhysics.addEventListener('click', () => setLabOpen(!labOpen));
ui.btnLabClose.addEventListener('click', () => setLabOpen(false));

function applyPhysicsLab() {
  modifiers = {
    gravityScale: parseFloat(ui.sliderGravity.value),
    frictionScale: parseFloat(ui.sliderFriction.value),
    restitutionScale: parseFloat(ui.sliderRestitution.value),
    curveScale: parseFloat(ui.sliderCurve.value),
  };
  ui.valGravity.textContent = `${modifiers.gravityScale.toFixed(2)}x`;
  ui.valFriction.textContent = `${modifiers.frictionScale.toFixed(2)}x`;
  ui.valRestitution.textContent = `${modifiers.restitutionScale.toFixed(2)}x`;
  ui.valCurve.textContent = `${modifiers.curveScale.toFixed(2)}x`;
  physics.setModifiers(modifiers);
}

ui.sliderGravity.addEventListener('input', applyPhysicsLab);
ui.sliderFriction.addEventListener('input', applyPhysicsLab);
ui.sliderRestitution.addEventListener('input', applyPhysicsLab);
ui.sliderCurve.addEventListener('input', applyPhysicsLab);

ui.toggleVectors.addEventListener('change', () => {
  const checked = Boolean(ui.toggleVectors.checked);
  ballModel.setShowVectors(checked);
  if (ui.btnLabVec) {
    ui.btnLabVec.classList.toggle('active', checked);
  }
});

ui.btnLabVec.addEventListener('click', () => {
  sound.unlock();
  sound.haptic(12);
  const next = !ui.toggleVectors.checked;
  ui.toggleVectors.checked = next;
  ballModel.setShowVectors(next);
  ui.btnLabVec.classList.toggle('active', next);
});

for (const btn of ui.shotStyleBtns) {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    hideImpactCard();
    applyShotStyle(btn.dataset.shotStyle, { announce: true });
  });
}

for (const btn of ui.labPosBtns) {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    hideImpactCard();
    labConfig.x = Number(btn.dataset.labPos) || 0;
    syncShotLabChips();
    resetShotLabSpot();
  });
}

for (const btn of ui.labDistBtns) {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    hideImpactCard();
    labConfig.distance = Number(btn.dataset.labDist) || 20;
    syncShotLabChips();
    resetShotLabSpot();
  });
}

for (const btn of ui.labDefBtns) {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.haptic(12);
    hideImpactCard();
    labConfig.defenderMode = btn.dataset.labDef || 'SWAY';
    if (labConfig.defenderMode === 'FREE_KICK') {
      applyShotStyle('IMPACT_STRIKE');
    }
    syncShotLabChips();
    resetShotLabSpot();
    if (labConfig.defenderMode === 'FREE_KICK') {
      maybeOpenFkTutorial();
    }
  });
}

ui.btnLabReset.addEventListener('click', () => {
  ui.sliderGravity.value = '1';
  ui.sliderFriction.value = '1';
  ui.sliderRestitution.value = '1';
  ui.sliderCurve.value = '1';
  applyPhysicsLab();
  showToast('물리 설정 초기화 완료', 1.4);
});

async function copyShareScore() {
  const s = lastGameOverResult?.summary || score.getSnapshot();
  const name = s.name || s.playerName || 'STRIKER';
  const text = `⚽ STRIKER POV\n${name} · ${s.score.toLocaleString()} PTS\nWave ${s.wave} · ${s.goalsScored}골 · Best ${s.maxCombo}x · ${Number(s.longestGoal || 0).toFixed(1)}m`;

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error('Clipboard unavailable');
    }
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy fallback failure
    }
    document.body.removeChild(area);
  }
  showToast('📋 점수가 복사됐어요!', 2.0);
}

ui.btnShare.addEventListener('click', copyShareScore);

window.addEventListener('keydown', (e) => {
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    if (e.key === 'Enter' && phase === 'TITLE') {
      e.preventDefault();
      startNewRun();
    }
    return;
  }
  if (e.key === 'Escape' && (titleBoardOpen || titleGuideOpen)) {
    setTitleBoardOpen(false);
    setTitleGuideOpen(false);
    return;
  }
  if (e.code === 'KeyL') {
    setLabOpen(!labOpen);
  } else if (e.code === 'KeyM') {
    handleMuteToggle();
  } else if (e.code === 'KeyR' && appMode === 'FREE_KICK' && phase !== 'TITLE') {
    startFreeKickMode();
  } else if (e.code === 'KeyR' && appMode === 'PRACTICE' && phase !== 'TITLE') {
    startPracticeMode(currentWave);
  } else if (e.code === 'KeyR' && appMode === 'MATCH' && phase === 'GAME_OVER') {
    startNewRun();
  } else if (e.code === 'Enter' && appMode === 'MATCH' && (phase === 'TITLE' || phase === 'GAME_OVER')) {
    startNewRun();
  }
});

function handleResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  gesture.resize();
  resizeTitleDemoCanvas();
}

window.addEventListener('resize', handleResize);
handleResize();

// ---------------------------------------------------------------------------
// 9. Boot into Live Title Stadium or Direct Shot Lab / Practice / Free Kick
// ---------------------------------------------------------------------------
applyShotStyle(shotStyle);
const initialMode = new URLSearchParams(window.location.search).get('mode');
if (initialMode === 'shotlab') {
  startShotLab();
} else if (initialMode === 'practice') {
  startPracticeMode(1);
} else if (initialMode === 'freekick') {
  startFreeKickMode();
} else {
  returnToTitle();
}
loop.start();
