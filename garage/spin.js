/* 360° 둘러보기
   spin.mp4: 576프레임(24fps, 24초) 한 바퀴. 모든 프레임이 키프레임이라 드래그로 아무 데나 바로 감을 수 있다 */
(() => {
  const $ = s => document.querySelector(s);
  const FPS = 24, N = 576;
  const spin = $('#spin'), v = $('#spinV');
  if (!spin || !v) return;

  const frameOf = t => ((Math.round(t * FPS) % N) + N) % N;
  const showDeg = () => { $('#spinDeg').textContent = Math.round(frameOf(v.currentTime) / N * 360) + '°'; };
  v.addEventListener('timeupdate', showDeg);
  v.addEventListener('seeked', showDeg);

  /* 평소엔 턴테이블처럼 천천히, 끌면 손 따라, 놓으면 관성 */
  let pos = 0, vel = 0, drag = null, auto = true, idleT = 0, ready = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = f => ((f % N) + N) % N;
  function startAuto() { if (!ready) return; auto = true; v.loop = true; v.play().catch(() => { auto = false; }); }
  function stopAuto() { auto = false; v.pause(); pos = v.currentTime * FPS; }
  function seekTo(f) {
    const fr = Math.round(wrap(f));
    if (!v.seeking && fr !== frameOf(v.currentTime)) v.currentTime = (fr + 0.5) / FPS;
  }
  function tick() {
    if (!auto && !drag) {
      if (Math.abs(vel) > 0.05) { pos += vel; vel *= 0.92; seekTo(pos); }
      else if (Date.now() - idleT > 6000 && ready && !calm.matches) startAuto();
    }
    requestAnimationFrame(tick);
  }
  spin.addEventListener('pointerdown', e => {
    if (e.target.closest('a,button')) return;
    stopAuto(); drag = { x: e.clientX, p: pos, t: performance.now(), lx: e.clientX };
    spin.setPointerCapture(e.pointerId); spin.classList.add('drag'); $('#spinHint').classList.add('off');
  });
  spin.addEventListener('pointermove', e => {
    if (!drag) return;
    const per = N / 2 / spin.clientWidth; // 화면 폭만큼 끌면 반 바퀴
    pos = drag.p + (e.clientX - drag.x) * per;   // 손을 미는 방향으로 차가 돈다 (실내와 같게, 운영자 요청 2026-12-16)
    const now = performance.now(), dt = Math.max(1, now - drag.t);
    vel = (e.clientX - drag.lx) * per * (16 / dt); drag.t = now; drag.lx = e.clientX;
    seekTo(pos);
  });
  const end = () => { if (!drag) return; drag = null; spin.classList.remove('drag'); idleT = Date.now(); vel = Math.max(-12, Math.min(12, vel)); };
  spin.addEventListener('pointerup', end); spin.addEventListener('pointercancel', end);
  spin.tabIndex = 0; spin.setAttribute('aria-label', '360도 둘러보기. 왼쪽·오른쪽 화살표로 돌릴 수 있어요');
  spin.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); if (auto) stopAuto();
    vel = e.key === 'ArrowLeft' ? -3 : 3; idleT = Date.now(); $('#spinHint').classList.add('off');
  });

  v.addEventListener('canplay', () => {
    if (ready) return; ready = true; $('#spinLoad').remove();
    const p = spin.querySelector('.poster'); if (p) p.remove();
    if (calm.matches) { auto = false; idleT = Infinity; } else startAuto();
  }, { once: true });
  v.addEventListener('error', () => { const l = $('#spinLoad'); if (l) l.textContent = '영상을 불러오지 못했어요'; });
  requestAnimationFrame(tick);
  /* 트렁크(trunk.js)가 쓰는 손잡이: 지금 각도, 멈추기, 특정 각도에서 다시 시작 */
  window.__spin = {
    frame: () => frameOf(v.currentTime),
    ready: () => ready,
    hold: f => { stopAuto(); vel = 0; drag = null; pos = f; idleT = Infinity; v.currentTime = (f + 0.5) / FPS; },
    resume: f => { pos = f; vel = 0; idleT = Date.now(); v.currentTime = (f + 0.5) / FPS; },
    video: v
  };
})();
