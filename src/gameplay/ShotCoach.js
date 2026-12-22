function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function colorForValue(val) {
  if (val >= 88) return '#fde047';
  if (val >= 72) return '#34d399';
  if (val >= 56) return '#38bdf8';
  if (val >= 42) return '#fbbf24';
  return '#fb7185';
}

/**
 * Evaluate shooting form from real GestureRecognizer TrackMan impact fields
 * and optional terminal physics outcome.
 */
export function evaluateShotForm(shotRes, outcome = null) {
  const imp = shotRes?.impact || {};
  const grade = String(shotRes?.contactGrade || 'CLEAN').toUpperCase();
  const isWhiff = grade === 'WHIFF' || outcome?.type === 'whiff';

  const u = Number.isFinite(imp.u) ? imp.u : 0;
  const v = Number.isFinite(imp.v) ? imp.v : 0;
  const radial = Math.hypot(u, v);
  const quality = clamp(Number.isFinite(imp.quality) ? imp.quality : (isWhiff ? 0 : 75), 0, 100);
  const holdMs = Math.max(0, Number.isFinite(imp.holdMs) ? imp.holdMs : 0);
  const midDwellMs = Math.max(0, Number.isFinite(imp.midDwellMs) ? imp.midDwellMs : 0);
  const followThrough = clamp(Number.isFinite(imp.followThrough) ? imp.followThrough : 0.72, 0, 1);
  const speedKmh = Math.max(0, Number.isFinite(imp.speedKmh) ? imp.speedKmh : 90);
  const loftDeg = Number.isFinite(imp.loftDeg) ? imp.loftDeg : 12;
  const spinRpm = Number.isFinite(imp.spinRpm) ? imp.spinRpm : 0;
  const overcharged = Boolean(imp.overcharged) || holdMs > 780;
  const aimOffset = Number.isFinite(shotRes?.aimOffset) ? shotRes.aimOffset : 0;
  const curve = Number.isFinite(shotRes?.curve) ? shotRes.curve : 0;

  // 1. Contact axis (타점)
  const radialScore = clamp(100 - Math.max(0, radial - 0.18) * 62, 10, 100);
  const contact = isWhiff
    ? 0
    : Math.round(clamp(radialScore * 0.45 + quality * 0.55, 10, 99));

  // 2. Swing speed & smoothness axis (스윙)
  const speedScore = clamp(32 + ((speedKmh - 56) / 56) * 68, 12, 100);
  const dwellPenalty = midDwellMs <= 60 ? 0 : clamp((midDwellMs - 60) * 0.42, 0, 52);
  const swing = isWhiff
    ? 0
    : Math.round(clamp(speedScore - dwellPenalty, 12, 99));

  // 3. Follow-through axis (팔로스루)
  const follow = isWhiff
    ? 0
    : Math.round(clamp(followThrough * 100, 10, 99));

  // 4. Backswing timing axis (백스윙)
  let timing;
  if (isWhiff) {
    timing = 0;
  } else if (overcharged) {
    timing = Math.round(clamp(46 - (holdMs - 780) * 0.08, 18, 46));
  } else if (holdMs >= 200 && holdMs <= 750) {
    const distFromCenter = Math.abs(holdMs - 475) / 275;
    timing = Math.round(clamp(98 - distFromCenter * 10, 88, 98));
  } else if (holdMs > 750) {
    timing = Math.round(clamp(82 - (holdMs - 750) * 0.5, 66, 82));
  } else {
    timing = Math.round(clamp(76 + (holdMs / 200) * 10, 76, 86));
  }

  // Overall weighted score
  let score;
  if (isWhiff) {
    score = 0;
  } else {
    let base = contact * 0.32 + swing * 0.30 + follow * 0.20 + timing * 0.18;
    if (outcome?.type === 'goal') {
      base += outcome.topCorner || outcome.postAndIn ? 6 : 4;
    }
    score = Math.round(clamp(base, 0, 99));
  }

  // Grade letter & tier
  let letter;
  let tier;
  if (isWhiff) {
    letter = 'D';
    tier = 'c';
  } else if (score >= 92) {
    letter = 'S+';
    tier = 's';
  } else if (score >= 85) {
    letter = 'S';
    tier = 's';
  } else if (score >= 78) {
    letter = 'A';
    tier = 'a';
  } else if (score >= 70) {
    letter = 'A-';
    tier = 'a';
  } else if (score >= 58) {
    letter = 'B';
    tier = 'b';
  } else {
    letter = 'C';
    tier = 'c';
  }

  // Concise Korean status tag
  let outcomeTag;
  if (isWhiff) {
    outcomeTag = 'WHIFF · 헛볼';
  } else if (outcome?.type === 'goal') {
    if (outcome.postAndIn) outcomeTag = '포스트 골!';
    else if (outcome.topCorner) outcomeTag = '코너 골!';
    else outcomeTag = `${grade} · 골`;
  } else if (outcome?.type === 'saved') {
    outcomeTag = `${grade} · 선방`;
  } else if (outcome?.type === 'blocked') {
    outcomeTag = '수비 블록';
  } else if (outcome?.type === 'post_miss') {
    outcomeTag = '골대 강타';
  } else if (outcome?.type === 'wide') {
    outcomeTag = overcharged ? '오버차지 · 뜸' : loftDeg >= 20 ? '높이 뜸' : '빗나감';
  } else if (overcharged) {
    outcomeTag = '오버차지 · 분석중';
  } else if (grade === 'MISHIT') {
    outcomeTag = 'MISHIT · 빗맞음';
  } else {
    outcomeTag = `${grade} · 분석중`;
  }

  // Priority-ordered actionable 1-line coaching tip
  let tip;
  if (isWhiff) {
    tip = '공 아래에서 시작해 공을 통과하도록 위로 쭉 그어주세요';
  } else if (overcharged) {
    tip = `백스윙이 길어 떴어요(${(holdMs / 1000).toFixed(2)}s) — 0.2~0.75초에 끊어보세요`;
  } else if (midDwellMs > 125) {
    tip = `중간에 ${Math.round(midDwellMs)}ms 멈췄어요 — 멈추지 말고 한 번에 쭉!`;
  } else if (followThrough < 0.55) {
    tip = '팔로스루가 짧아요 — 공 위로 조금 더 길게 밀어주세요';
  } else if (speedKmh < 74) {
    tip = '스윙이 느려요 — 손가락을 한 번에 빠르게 휘둘러 보세요';
  } else if (outcome?.type === 'blocked') {
    tip = '수비에 막혔어요 — 옆면 감아차기나 아랫면 칩으로 넘겨요';
  } else if (outcome?.type === 'saved') {
    const isCenter = Math.abs(aimOffset) < 0.42 && Math.abs(curve) < 0.45 && Math.abs(spinRpm) < 700;
    tip = isCenter
      ? '임팩트 깔끔! 옆면 감아차기·대각선으로 코너를 노려요'
      : '좋은 궤적! 조금 더 끝으로 감거나 강하게 차보세요';
  } else if (outcome?.type === 'post_miss') {
    const cm = Math.round(outcome.missCm || 0);
    tip = cm > 0
      ? `아깝다! 골대 ${cm}cm 차이 — 각도를 살짝만 안쪽으로!`
      : '골대를 맞았어요! 같은 폼으로 조금만 안쪽을 노려요';
  } else if (outcome?.type === 'wide') {
    if (loftDeg >= 20) {
      tip = `탄도가 높았어요(${loftDeg}°) — 아랫면 대신 중앙·옆면을 노려요`;
    } else {
      tip = '각도가 컸어요 — 대각선·감기 폭을 조금 줄여보세요';
    }
  } else if (outcome?.type === 'goal') {
    if (score >= 85 && Math.abs(spinRpm) >= 450) {
      tip = '완벽한 감아차기! 골키퍼가 손쓰기 힘든 코너 궤적';
    } else if (score >= 85) {
      tip = '깔끔한 정타 피니시! 이 스윙 템포를 유지하세요';
    } else {
      tip = '골 성공! 백스윙 0.3~0.6초로 파워를 더 올려보세요';
    }
  } else if (Math.abs(spinRpm) >= 500 && grade === 'PURE') {
    tip = '강한 스핀 PURE 타점! 코너로 휘는 중이에요';
  } else {
    tip = '궤적 확인 중 — 끝까지 팔로스루를 유지하세요';
  }

  return {
    score,
    letter,
    tier,
    outcomeTag,
    axes: [
      { key: 'contact', label: '타점', value: contact, color: colorForValue(contact) },
      { key: 'swing', label: '스윙', value: swing, color: colorForValue(swing) },
      { key: 'follow', label: '팔로스루', value: follow, color: colorForValue(follow) },
      { key: 'timing', label: '백스윙', value: timing, color: colorForValue(timing) },
    ],
    tip,
  };
}
