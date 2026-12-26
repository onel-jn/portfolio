/* 메인 추가 인터랙션: 물결 글자, 겹치는 카드, 선택 하이라이트, 스티커 드래그, 눈동자 — $, $$, clamp, fine, reduce는 main.js */
(() => {
  /* 선택 영역 손잡이 */
  const sels = $$('.sel'); sels.forEach(s => s.append(document.createElement('i')));

  /* 물결 글자: 스크롤로 흐르고, 휠을 빨리 굴릴수록 크게 출렁임 */
  const svg = $('.wave'), path = $('#wv'), tp = $('.wave textPath');
  const unit = '<tspan>UXUI부터</tspan> ✳ <tspan class="c1">웹디자인</tspan> ✳ <tspan>퍼블리싱까지</tspan> ✳ <tspan class="c2">한 흐름으로</tspan> ✳ ';
  if (tp) tp.innerHTML = unit.repeat(4);
  let amp = 52, last = scrollY, shown = false;
  const draw = a => {
    let d = `M-400 170`; for (let i = 0; i < 6; i++) d += i ? ` T ${-400 + (i + 1) * 440} 170` : ` Q -180 ${170 - a * 2} 40 170`;
    path.setAttribute('d', d);
  };
  if (path) draw(amp);

  const pans = $$('.pan'), arts = pans.map(p => $('article', p));
  function onScroll() {
    const vh = innerHeight;
    if (!reduce) pans.forEach((p, i) => {
      const r = p.getBoundingClientRect(), a = arts[i];
      if (r.top > vh || r.bottom < -vh) return;
      a.style.setProperty('--e', clamp((vh - r.top) / (vh * .8)));                 // 들어온 정도
      const n = pans[i + 1]; if (n) a.style.setProperty('--k', clamp(1 - (n.getBoundingClientRect().top - 50) / r.height)); // 다음 카드에 덮인 정도
    });
    sels.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) s.style.setProperty('--w', reduce ? 1 : clamp((vh * .92 - r.top) / (vh * .4))) });
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  if (svg) new IntersectionObserver(e => { const was = shown; shown = e[0].isIntersecting; if (shown && !was) { last = scrollY; flow() } }, { rootMargin: '80px' }).observe(svg);
  let drift = 0;
  function flow() {
    const v = Math.abs(scrollY - last); last = scrollY; drift += reduce ? 0 : .6;
    amp += ((52 + Math.min(v * 2, 70)) - amp) * .08; if (!reduce) draw(amp);
    const r = svg.getBoundingClientRect();
    tp.setAttribute('startOffset', reduce ? 0 : -((innerHeight - r.top) * .9 + drift) % 1500);
    if (shown && !reduce) requestAnimationFrame(flow);
  }

  if (fine && !reduce) {
    /* 사례 카드 기울기 */
    $$('.case').forEach(c => {
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 9); c.style.setProperty('--ry', -((e.clientY - r.top) / r.height - .5) * 7) });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', 0); c.style.setProperty('--ry', 0) });
    });
    /* 강점 카드 색 번짐이 커서를 따라감 */
    arts.forEach(a => a.addEventListener('pointermove', e => { const r = a.getBoundingClientRect(); a.style.setProperty('--bx', (e.clientX - r.left) / r.width * 2 - 1); a.style.setProperty('--by', (e.clientY - r.top) / r.height * 2 - 1) }));
    /* 스티커: 끌고 던지기 */
    $$('.stk').forEach(s => {
      let x = 0, y = 0, sx, sy, vx = 0, vy = 0, on = false;
      const put = () => { s.style.setProperty('--dx', x + 'px'); s.style.setProperty('--dy', y + 'px') };
      s.addEventListener('pointerdown', e => { on = true; sx = e.clientX - x; sy = e.clientY - y; vx = vy = 0; s.setPointerCapture(e.pointerId); s.classList.add('held'); e.preventDefault() });
      s.addEventListener('pointermove', e => { if (!on) return; const nx = e.clientX - sx, ny = e.clientY - sy; vx = nx - x; vy = ny - y; x = nx; y = ny; put(); s.style.setProperty('--r', clamp(vx, -22, 22) + 'deg') });
      const up = () => { if (!on) return; on = false; vx = clamp(vx, -9, 9); vy = clamp(vy, -9, 9); s.classList.remove('held'); (function glide() { if (on || Math.abs(vx) + Math.abs(vy) < .4) return; x += vx *= .92; y += vy *= .92; put(); requestAnimationFrame(glide) })() };
      s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    });
    /* 눈동자 */
    const eyes = $$('.eye');
    addEventListener('pointermove', e => eyes.forEach(o => { const r = o.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .6, m = Math.hypot(dx, dy) || 1, k = Math.min(r.width * .2, m * .2); o.style.setProperty('--ex', dx / m * k); o.style.setProperty('--ey', dy / m * k) }), { passive: true });
  }
})();
