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
    /* 스티커: 끌어서 같은 줄 안에서 순서 바꾸기 — 놓으면 제자리로 정리 */
    const drop = (s, cx, cy) => {
      const list = s.parentElement, items = [...list.children];
      const first = new Map(items.map(el => [el, el.getBoundingClientRect()]));
      const lr = list.getBoundingClientRect();
      let best = null, bd = Infinity;
      items.forEach(el => { if (el === s) return; const r = first.get(el), d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2)); if (d < bd) { bd = d; best = el } });
      items.forEach(el => el.style.animation = 'none'); // 다시 넣을 때 떨어지는 등장 효과가 반복되지 않게
      if (best && cx > lr.left - 60 && cx < lr.right + 60 && cy > lr.top - 16 && cy < lr.bottom + 16) {
        const r = first.get(best);
        list.insertBefore(s, cx > r.left + r.width / 2 ? best.nextSibling : best);
      }
      s.style.setProperty('--dx', '0px'); s.style.setProperty('--dy', '0px'); s.style.removeProperty('--r');
      items.forEach(el => {
        const a = first.get(el), b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) return;
        el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,1.25,.4,1)' });
      });
    };
    $$('.stk').forEach(s => {
      let x = 0, y = 0, sx, sy, on = false;
      const put = () => { s.style.setProperty('--dx', x + 'px'); s.style.setProperty('--dy', y + 'px') };
      s.addEventListener('pointerdown', e => { on = true; x = y = 0; sx = e.clientX; sy = e.clientY; s.setPointerCapture(e.pointerId); s.classList.add('held'); e.preventDefault() });
      s.addEventListener('pointermove', e => { if (!on) return; const nx = e.clientX - sx, ny = e.clientY - sy; s.style.setProperty('--r', clamp(nx - x, -22, 22) + 'deg'); x = nx; y = ny; put() });
      const up = e => { if (!on) return; on = false; s.classList.remove('held'); drop(s, e.clientX, e.clientY) };
      s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    });
    /* 눈동자 */
    const eyes = $$('.eye');
    addEventListener('pointermove', e => eyes.forEach(o => { const r = o.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .6, m = Math.hypot(dx, dy) || 1, k = Math.min(r.width * .2, m * .2); o.style.setProperty('--ex', dx / m * k); o.style.setProperty('--ey', dy / m * k) }), { passive: true });
  }
})();
