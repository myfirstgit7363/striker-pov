/**
 * GameLoop — 고정 타임스텝(Fixed Timestep) 기반 게임 엔진 심장부
 *
 * 왜 Fixed Timestep을 쓰나요?
 * - 모니터 주사율(60Hz, 120Hz, 144Hz)이 달라도 물리 계산(공 속도, 중력, 충돌)이
 *   항상 동일한 1/60초 단위로 실행되도록 보장하기 위함입니다.
 * - Unity의 FixedUpdate() / Update() 분리와 동일한 구조입니다.
 */
export class GameLoop {
  constructor({ fixedDt = 1 / 60, onFixedUpdate, onRender }) {
    this.fixedDt = fixedDt;
    this.onFixedUpdate = onFixedUpdate;
    this.onRender = onRender;

    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.accumulator = 0;
    this.timeScale = 1.0; // 골 슬로모션 시 0.28 등으로 조절 가능

    // 실시간 엔진 학습 모니터용 텔레메트리
    this.fps = 60;
    this.frameCount = 0;
    this.fpsTimer = 0;
    this.ticksThisFrame = 0;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    const tick = (now) => {
      if (!this.running) return;
      this.rafId = requestAnimationFrame(tick);

      // 탭 전환 등으로 프레임 간격이 너무 벌어졌을 때 물리 폭주 방지 (최대 50ms)
      const rawDt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;

      this.frameCount += 1;
      this.fpsTimer += rawDt;
      if (this.fpsTimer >= 0.5) {
        this.fps = Math.round(this.frameCount / this.fpsTimer);
        this.frameCount = 0;
        this.fpsTimer = 0;
      }

      const scaledDt = rawDt * this.timeScale;
      this.accumulator += scaledDt;

      let steps = 0;
      const maxSteps = 4;
      while (this.accumulator >= this.fixedDt && steps < maxSteps) {
        this.onFixedUpdate(this.fixedDt, rawDt);
        this.accumulator -= this.fixedDt;
        steps += 1;
      }
      this.ticksThisFrame = steps;

      const alpha = this.accumulator / this.fixedDt;
      this.onRender(rawDt, alpha);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
