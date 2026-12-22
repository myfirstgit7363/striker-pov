export const SCORE_TABLE = {
  CUT: 120,
  TAP_TOUCH: 100,
  MARSEILLE: 220,
  PHANTOM: 280,
  PERFECT_TIMING: 150,
  CLOSE_SHAVE: 150,
  GOAL_BASE: 500,
  DEFENDER_THREADED: 180,
  CURVE_GOAL: 250,
  TOP_CORNER: 300,
  POST_AND_IN: 400,
  FREE_KICK_BASE: 1200,
};

const LEADERBOARD_KEY = 'striker_pov_leaderboard_v1';
const MAX_LEADERBOARD_ENTRIES = 10;

function resolveStorage(customStorage) {
  if (customStorage && typeof customStorage.getItem === 'function') {
    return customStorage;
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeEntry(entry) {
  const rawName = entry?.name ? String(entry.name).trim() : '';
  return {
    name: (rawName || 'PLAYER').slice(0, 20),
    score: Math.max(0, Math.round(Number(entry?.score) || 0)),
    wave: Math.max(1, Math.floor(Number(entry?.wave) || 1)),
    maxCombo: Math.max(0, Math.floor(Number(entry?.maxCombo) || 0)),
    longestGoal: Math.max(0, Math.round((Number(entry?.longestGoal) || 0) * 10) / 10),
    date: entry?.date || new Date().toISOString(),
  };
}

export class LeaderboardStore {
  constructor(storage = null) {
    this._storage = resolveStorage(storage);
    this._memoryEntries = [];
    this._entries = this._load();
  }

  _load() {
    if (!this._storage) {
      return this._memoryEntries.map((e) => ({ ...e }));
    }
    try {
      const raw = this._storage.getItem(LEADERBOARD_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map(normalizeEntry)
        .sort((a, b) => b.score - a.score || b.wave - a.wave)
        .slice(0, MAX_LEADERBOARD_ENTRIES);
    } catch {
      return [];
    }
  }

  _save() {
    if (!this._storage) {
      this._memoryEntries = this._entries.map((e) => ({ ...e }));
      return;
    }
    try {
      this._storage.setItem(LEADERBOARD_KEY, JSON.stringify(this._entries));
    } catch {
      this._memoryEntries = this._entries.map((e) => ({ ...e }));
    }
  }

  getEntries() {
    return this._entries.map((e) => ({ ...e }));
  }

  addEntry(entry) {
    const prevTopScore = this._entries.length > 0 ? this._entries[0].score : 0;
    const hadEntries = this._entries.length > 0;
    const normalized = normalizeEntry(entry);

    const combined = [...this._entries, normalized].sort(
      (a, b) => b.score - a.score || b.wave - a.wave
    );
    const trimmed = combined.slice(0, MAX_LEADERBOARD_ENTRIES);
    this._entries = trimmed;
    this._save();

    const index = trimmed.indexOf(normalized);
    const rank = index >= 0 ? index + 1 : null;
    const isNewBest =
      rank === 1 && (hadEntries ? normalized.score > prevTopScore : normalized.score > 0);

    return {
      rank,
      isNewBest,
      entries: this.getEntries(),
    };
  }

  getTargetToBeat(currentScore = 0) {
    if (this._entries.length === 0) return null;

    const top = this._entries[0];
    if (currentScore > top.score) {
      return {
        targetName: top.name,
        targetScore: top.score,
        diff: currentScore - top.score,
        isLeading: true,
      };
    }

    let target = top;
    for (let i = this._entries.length - 1; i >= 0; i -= 1) {
      if (this._entries[i].score >= currentScore) {
        target = this._entries[i];
        break;
      }
    }

    return {
      targetName: target.name,
      targetScore: target.score,
      diff: Math.max(0, target.score - currentScore),
      isLeading: false,
    };
  }
}

export class ScoreComboManager {
  constructor(leaderboardStore = null) {
    this.leaderboard = leaderboardStore || new LeaderboardStore();
    this.maxHearts = 3;
    this.startNewGame('STRIKER');
  }

  startNewGame(playerName = 'STRIKER') {
    const cleanName = playerName ? String(playerName).trim() : '';
    this.playerName = cleanName || 'STRIKER';
    this.hearts = this.maxHearts;
    this.wave = 1;
    this.score = 0;
    this.comboCount = 0;
    this.maxCombo = 0;
    this.comboMultiplier = 1.0;
    this.inZone = false;
    this.longestGoal = 0;
    this.goalsScored = 0;
    this.skillsLanded = 0;
    this.passedRecordMidRun = false;
    this.lastMissReason = null;
    this.lastHealedWave = -99;
    this.goldenFailedWave = null;

    const existing = this.leaderboard.getEntries();
    this._initialRecordScore = existing.length > 0 ? existing[0].score : 0;

    return this.getSnapshot();
  }

  isGoldenHealEligible(waveNum = this.wave) {
    if (this.hearts >= this.maxHearts) return false;
    if (this.goldenFailedWave === waveNum) return false;
    if (this.lastHealedWave >= waveNum - 1) return false;
    return true;
  }

  startNextWave() {
    // Combo and Zone intentionally persist across waves and reset only on miss/tackle.
    return this.getSnapshot();
  }

  _checkBeatRecordNow() {
    if (
      !this.passedRecordMidRun &&
      this._initialRecordScore > 0 &&
      this.score > this._initialRecordScore
    ) {
      this.passedRecordMidRun = true;
      return true;
    }
    return false;
  }

  recordDodge({ skill = 'NONE', perfectTiming = false, closeShave = false } = {}) {
    const breakdown = [];
    let basePoints = 0;

    if (skill && Object.prototype.hasOwnProperty.call(SCORE_TABLE, skill)) {
      const skillPts = SCORE_TABLE[skill];
      basePoints += skillPts;
      breakdown.push({ label: skill, points: skillPts });
      this.skillsLanded += 1;
    }

    if (perfectTiming) {
      basePoints += SCORE_TABLE.PERFECT_TIMING;
      breakdown.push({ label: 'PERFECT_TIMING', points: SCORE_TABLE.PERFECT_TIMING });
    }

    if (closeShave) {
      basePoints += SCORE_TABLE.CLOSE_SHAVE;
      breakdown.push({ label: 'CLOSE_SHAVE', points: SCORE_TABLE.CLOSE_SHAVE });
    }

    const zoneMult = this.inZone ? 2 : 1;
    const points = Math.round(basePoints * this.comboMultiplier * zoneMult);
    this.score += points;

    this.comboCount += 1;
    if (this.comboCount > this.maxCombo) {
      this.maxCombo = this.comboCount;
    }
    this.comboMultiplier = Math.min(4.0, 1 + Math.floor(this.comboCount) * 0.5);

    const wasInZone = this.inZone;
    if (this.comboCount >= 3) {
      this.inZone = true;
    }
    const enteredZone = !wasInZone && this.inZone;
    const beatRecordNow = this._checkBeatRecordNow();

    return {
      points,
      breakdown,
      comboCount: this.comboCount,
      comboMultiplier: this.comboMultiplier,
      inZone: this.inZone,
      enteredZone,
      beatRecordNow,
    };
  }

  recordGoal({
    distance = 0,
    defendersAheadAtShot = 0,
    curve = 0,
    topCorner = false,
    postAndIn = false,
    isSpecialWave = null,
  } = {}) {
    const safeDist = Math.max(0, Number(distance) || 0);
    const breakdown = [{ label: 'GOAL_BASE', points: SCORE_TABLE.GOAL_BASE }];
    let basePoints = SCORE_TABLE.GOAL_BASE;

    const longRange = safeDist > 18 ? Math.round((safeDist - 18) * 30) : 0;
    if (longRange > 0) {
      basePoints += longRange;
      breakdown.push({ label: 'LONG_RANGE', points: longRange });
    }

    const threaded = Math.max(0, Math.floor(defendersAheadAtShot)) * SCORE_TABLE.DEFENDER_THREADED;
    if (threaded > 0) {
      basePoints += threaded;
      breakdown.push({ label: 'DEFENDER_THREADED', points: threaded });
    }

    const curveBonus = Math.abs(curve) > 0.2 ? SCORE_TABLE.CURVE_GOAL : 0;
    if (curveBonus > 0) {
      basePoints += curveBonus;
      breakdown.push({ label: 'CURVE_GOAL', points: curveBonus });
    }

    if (topCorner) {
      basePoints += SCORE_TABLE.TOP_CORNER;
      breakdown.push({ label: 'TOP_CORNER', points: SCORE_TABLE.TOP_CORNER });
    }

    if (postAndIn) {
      basePoints += SCORE_TABLE.POST_AND_IN;
      breakdown.push({ label: 'POST_AND_IN', points: SCORE_TABLE.POST_AND_IN });
    }

    const waveMult = isSpecialWave === 'WALL' ? 2 : 1;
    const zoneMult = this.inZone ? 2 : 1;
    const totalMultiplier = this.comboMultiplier * zoneMult * waveMult;
    const points = Math.round(basePoints * totalMultiplier);

    this.score += points;
    this.goalsScored += 1;
    this.longestGoal = Math.max(this.longestGoal, Math.round(safeDist * 10) / 10);

    let healedHeart = false;
    if (isSpecialWave === 'GOLDEN' && this.isGoldenHealEligible(this.wave)) {
      this.hearts += 1;
      healedHeart = true;
      this.lastHealedWave = this.wave;
    }

    this.wave += 1;
    const beatRecordNow = this._checkBeatRecordNow();

    return {
      points,
      basePoints,
      totalMultiplier,
      waveMult,
      zoneMult,
      breakdown,
      healedHeart,
      hearts: this.hearts,
      wave: this.wave,
      score: this.score,
      beatRecordNow,
    };
  }

  recordFreeKickGoal({
    distance = 21,
    curve = 0,
    topCorner = false,
    postAndIn = false,
    contactGrade = 'CLEAN',
  } = {}) {
    const safeDist = Math.max(0, Number(distance) || 0);
    const breakdown = [{ label: 'FREE_KICK_BASE', points: SCORE_TABLE.FREE_KICK_BASE }];
    let points = SCORE_TABLE.FREE_KICK_BASE;

    const curveBonus = Math.abs(curve) > 0.2 ? 300 : 0;
    if (curveBonus > 0) {
      points += curveBonus;
      breakdown.push({ label: 'CURVE_GOAL', points: curveBonus });
    }

    if (topCorner) {
      points += 350;
      breakdown.push({ label: 'TOP_CORNER', points: 350 });
    }

    if (postAndIn) {
      points += 400;
      breakdown.push({ label: 'POST_AND_IN', points: 400 });
    }

    if (contactGrade === 'PURE') {
      points += 300;
      breakdown.push({ label: 'PURE_STRIKE', points: 300 });
    }

    const longRange = safeDist > 22 ? Math.round((safeDist - 22) * 30) : 0;
    if (longRange > 0) {
      points += longRange;
      breakdown.push({ label: 'LONG_RANGE', points: longRange });
    }

    this.score += points;
    this.goalsScored += 1;
    this.longestGoal = Math.max(this.longestGoal, Math.round(safeDist * 10) / 10);

    let healedHeart = false;
    if (this.hearts < this.maxHearts) {
      this.hearts += 1;
      healedHeart = true;
      this.lastHealedWave = this.wave;
    }

    const beatRecordNow = this._checkBeatRecordNow();

    return {
      points,
      breakdown,
      healedHeart,
      beatRecordNow,
    };
  }

  recordMiss(reason = 'MISS') {
    this.hearts = Math.max(0, this.hearts - 1);
    this.goldenFailedWave = this.wave;
    this.comboCount = 0;
    this.comboMultiplier = 1.0;
    this.inZone = false;
    this.lastMissReason = reason;
    return {
      hearts: this.hearts,
      gameOver: this.hearts === 0,
      reason,
    };
  }

  finalizeGame() {
    const summary = {
      name: this.playerName,
      score: this.score,
      wave: this.wave,
      maxCombo: this.maxCombo,
      longestGoal: this.longestGoal,
      goalsScored: this.goalsScored,
      skillsLanded: this.skillsLanded,
    };

    const result = this.leaderboard.addEntry({
      name: this.playerName,
      score: this.score,
      wave: this.wave,
      maxCombo: this.maxCombo,
      longestGoal: this.longestGoal,
    });

    return {
      rank: result.rank,
      isNewBest: result.isNewBest,
      entries: result.entries,
      summary,
    };
  }

  getSnapshot() {
    return {
      playerName: this.playerName,
      hearts: this.hearts,
      maxHearts: this.maxHearts,
      wave: this.wave,
      score: this.score,
      comboCount: this.comboCount,
      maxCombo: this.maxCombo,
      comboMultiplier: this.comboMultiplier,
      inZone: this.inZone,
      longestGoal: this.longestGoal,
      goalsScored: this.goalsScored,
      skillsLanded: this.skillsLanded,
      passedRecordMidRun: this.passedRecordMidRun,
      goldenHealEligible: this.isGoldenHealEligible(this.wave),
      targetToBeat: this.leaderboard.getTargetToBeat(this.score),
    };
  }
}
