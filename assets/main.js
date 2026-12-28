/* Portfolio home — boot, page transition, cursor, parallax, wheel-driven TV channel, finder window, dock */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
root.classList.add('js');

/* ── boot: 세션 첫 방문에만 ── */
let booted = false;
try { booted = !!sessionStorage.getItem('pf-boot'); sessionStorage.setItem('pf-boot', '1') } catch (e) { }
if (booted || reduce) body.classList.add('no-boot');
else {
  root.style.setProperty('--boot-delay', '1300ms');
  requestAnimationFrame(() => body.classList.add('booting'));
  setTimeout(() => body.classList.add('booted'), 1300);
}

/* ── hero letters ── */
const K = [-.55, .3, -.2, .5, -.4, .25, -.5, .4, -.3];
$$('.hero-title span').forEach((s, i) => { s.style.setProperty('--d', i); s.style.setProperty('--k', K[i % K.length]) });
// 첫 등장 애니메이션이 끝나면 animation을 풀어 스크롤 transform이 먹게 함
setTimeout(() => $$('.hero-title span').forEach(s => s.style.animation = 'none'), (booted || reduce ? 0 : 1300) + 1700);

/* ── clock ── */
const clock = $('.mb-clock');
const narrow = matchMedia('(max-width: 640px)');
const tick = () => {
  const d = new Date(), time = d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
  // 좁은 화면은 '12.22 (화) 오후 3:12'처럼 짧게
  clock.textContent = narrow.matches
    ? `${d.getMonth() + 1}.${d.getDate()} (${d.toLocaleDateString('ko-KR', { weekday: 'short' })}) ${time}`
    : d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' }) + ' ' + time;
};
narrow.addEventListener('change', tick);
tick(); setInterval(tick, 15000);

/* ── page transition ── */
function go(url, { color = '#2a74ea', name = '', x = innerWidth / 2, y = innerHeight / 2, screen } = {}) {
  if (/^https?:/.test(url) && !url.startsWith(new URL('.', location.href).href)) { window.open(url, "_blank", "noopener"); return } // 포트폴리오 폴더 밖의 사이트는 새 탭 (같은 github.io 주소의 다른 저장소 포함)
  if (body.classList.contains('leaving')) return;
  const w = $('.wipe');
  w.style.setProperty('--wc', color); w.style.setProperty('--wx', x + 'px'); w.style.setProperty('--wy', y + 'px');
  $('.wipe-label').textContent = name;
  const run = () => { body.classList.add('leaving'); setTimeout(() => location.href = url, reduce ? 0 : 950) };
  if (screen && !reduce) { screen.classList.add('off'); setTimeout(run, 380) } else run();
}
// 뒤로가기로 돌아왔을 때 (bfcache) 화면 복구
addEventListener('pageshow', e => { if (e.persisted) { body.classList.remove('leaving'); $$('.tv-screen.off').forEach(s => s.classList.remove('off')) } });

const pt = e => ({ x: e.clientX || innerWidth / 2, y: e.clientY || innerHeight / 2 });
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-color]');
  if (a && !a.closest('.fi')) { e.preventDefault(); go(a.href, { color: a.dataset.color, name: a.dataset.name, ...pt(e) }) }
});

/* TV 전체를 클릭해도 이동 (전원이 꺼지는 연출 후 이동) */
$$('.tv-item[data-href]').forEach(it => {
  const open = e => go(it.dataset.href, { color: it.dataset.color, name: it.dataset.name, ...pt(e), screen: $('.tv-screen', it) });
  $('.tv', it).addEventListener('click', open);
  $$('.go', it).forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); go(a.href, { color: it.dataset.color, name: it.dataset.name, ...pt(e), screen: $('.tv-screen', it) }) }));
});

/* ── toast ── */
let tt; const toast = m => { const t = $('.toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2000) };
document.addEventListener('click', e => { if (e.target.closest('[data-soon]')) toast('다음 프로젝트를 준비하고 있어요 ✳') });

/* ── cursor & pointer parallax ── */
const cur = $('.cursor'), hero = $('.hero');
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
if (fine && !reduce) {
  body.classList.add('has-cursor');
  const hoverState = el => {
    const big = !!el?.closest?.('.tv-item[data-href] .tv, .f-front, .fi>a, .case');
    cur.classList.toggle('big', big);
    cur.classList.toggle('drag', !!el?.closest?.('.stk'));
    cur.classList.toggle('mid', !big && !!el?.closest?.('a, button, .win-bar'));
  };
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; hoverState(e.target) }, { passive: true });
  // 스크롤로 아래 요소가 바뀌어도 커서 상태 갱신
  addEventListener('scroll', () => hoverState(document.elementFromPoint(mx, my)), { passive: true });
  (function loop() {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  })();
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    hero.style.setProperty('--mx', (nx + .5) * 100 + '%'); hero.style.setProperty('--my', (ny + .5) * 100 + '%');
    $$('[data-parallax]', hero).forEach(el => { const f = +el.dataset.parallax * 18; el.style.setProperty('--px', nx * f); el.style.setProperty('--py', ny * f) });
  });
  // TV 기울기
  $$('.tv').forEach(tv => {
    tv.addEventListener('pointermove', e => { const r = tv.getBoundingClientRect(); tv.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 16); tv.style.setProperty('--ry', -((e.clientY - r.top) / r.height - .5) * 12) });
    tv.addEventListener('pointerleave', () => { tv.style.setProperty('--rx', 0); tv.style.setProperty('--ry', 0) });
  });
}

/* ── wheel / scroll driven ── */
const works = $('.works'), track = $('.track'), menubar = $('.menubar'), folder = $('.folder');
const chNow = $('.ch-now'), bar = $('.works-bar'), clouds = $$('.cloud'), tvs = $$('.tv-item');
const mq = $('.mq-track'), dockLinks = $$('.dock a[href^="#"]');
const wide = matchMedia('(min-width: 761px)');
let span = 0;
function size() {
  span = wide.matches ? Math.max(0, track.scrollWidth - innerWidth) : 0;
  works.style.height = wide.matches ? `calc(100svh + ${span}px)` : '';
}
let mqX = 0, lastY = scrollY, vel = 0;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  // hero: 글자 흩어짐, 폴더 열림
  if (y < vh * 1.2) { hero.style.setProperty('--sy', y * .55 + 'px'); folder.classList.toggle('open', y > vh * .12) }
  $$('.hero-title span').forEach(s => s.style.setProperty('--sy', Math.min(y, vh * 1.2) * .55 + 'px'));
  // works: 세로 휠 → 가로 이동
  const top = works.offsetTop, p = span ? clamp((y - top) / span) : 0;
  if (span) track.style.transform = `translate3d(${-p * span}px,0,0)`;
  bar.style.setProperty('--p', p);
  clouds.forEach((c, i) => c.style.setProperty('--cx', -p * (120 + i * 140)));
  const ch = Math.min(tvs.length, Math.round(p * (tvs.length - 1)) + 1);
  chNow.textContent = String(ch).padStart(2, '0');
  // menubar 색
  const mid = y + 17;
  menubar.classList.toggle('dark', (mid > top && mid < top + works.offsetHeight) || mid > $('.contact').offsetTop);
  // dock 현재 위치
  const secs = ['#top', '#works', '#experience', '#finder', '#contact'].map(s => $(s === '#top' ? '.hero' : s));
  let cur = 0; secs.forEach((s, i) => { if (y + vh * .4 >= s.offsetTop) cur = i });
  dockLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === ['#top', '#works', '#experience', '#finder', '#contact'][cur] && !a.hasAttribute('data-ch')));
  vel = y - lastY; lastY = y;
}
// marquee: 스크롤 속도에 따라 빨라지고 방향이 바뀜
let dir = 1;
(function marquee() {
  if (Math.abs(vel) > .5) dir = Math.sign(vel);
  mqX -= (1 + Math.min(Math.abs(vel), 60) * .25) * dir; vel *= .9;
  const w = mq.scrollWidth / 2; if (mqX < -w) mqX += w; if (mqX > 0) mqX -= w;
  mq.style.transform = `translate3d(${mqX}px,0,0)`;
  requestAnimationFrame(marquee);
})();
size(); onScroll();
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => { size(); onScroll() });
addEventListener('load', () => { size(); onScroll() });

/* ── static noise (준비 중 채널) ── */
const noises = $$('canvas.noise');
if (noises.length && !reduce) {
  let vis = false; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(works);
  let t = 0;
  (function draw(now) {
    if (vis && now - t > 60) {
      t = now;
      noises.forEach(c => { const x = c.getContext('2d'), d = x.createImageData(c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 } x.putImageData(d, 0, 0) });
    }
    requestAnimationFrame(draw);
  })(0);
}

/* ── 터치 기기: 마우스 오버 대신 화면 중앙에 온 TV가 켜짐 ── */
if (!fine) {
  const tvOn = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
  $$('.tv-item').forEach(t => tvOn.observe(t));
}

/* ── reveal ── */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .25 });
$$('.reveal').forEach(el => io.observe(el));

/* ── finder window ── */
const win = $('.window'), wbar = $('.win-bar');
let drag = null, dx = 0, dy = 0;
wbar.addEventListener('pointerdown', e => { drag = { x: e.clientX - dx, y: e.clientY - dy }; wbar.setPointerCapture(e.pointerId); win.classList.add('dragging') });
wbar.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - drag.x; dy = e.clientY - drag.y; win.style.setProperty('--dx', dx + 'px'); win.style.setProperty('--dy', dy + 'px') });
const drop = () => { drag = null; win.classList.remove('dragging') };
wbar.addEventListener('pointerup', drop); wbar.addEventListener('pointercancel', drop);
$('.lights .g').addEventListener('click', () => { dx = dy = 0; win.style.setProperty('--dx', '0px'); win.style.setProperty('--dy', '0px') });

// 폴더가 9개를 넘으면 창 안에서 스크롤 (다음 줄이 살짝 보이는 높이로 자른다)
const grid = $('.win-grid'), wbody = $('.win-body');
const more = () => wbody.classList.toggle('more', grid.scrollHeight - grid.clientHeight - grid.scrollTop > 8);
const fitGrid = () => {
  const vis = $$('.fi:not(.hide)'), over = vis.length > 9;
  grid.classList.toggle('scroll', over);
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const next = over && vis[Math.floor(9 / cols) * cols];
  grid.style.maxHeight = next ? next.offsetTop + 36 + 'px' : '';
  more();
};
grid.addEventListener('scroll', more, { passive: true });
addEventListener('resize', fitGrid); addEventListener('load', fitGrid); fitGrid();

// 사이드바 필터
$$('.win-side button').forEach(b => b.addEventListener('click', () => {
  $$('.win-side button').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.filter; let n = 0;
  $$('.fi').forEach(fi => { const show = f === 'all' || fi.dataset.cat === f; fi.classList.toggle('hide', !show); n += show });
  $('.win-status .count').textContent = n + '개 항목';
  grid.scrollTop = 0; fitGrid();
}));
// 클릭 = 선택, 더블클릭 = 열기 (터치·키보드는 바로 열기)
$$('.fi').forEach(fi => {
  const a = $('a', fi);
  fi.addEventListener('click', e => {
    $$('.fi').forEach(x => x.classList.toggle('sel', x === fi));
    if (!a) return;
    e.preventDefault();
    if (e.detail === 0 || !fine) go(a.href, { color: a.dataset.color, name: a.dataset.name, ...pt(e) });
  });
  if (a) fi.addEventListener('dblclick', e => go(a.href, { color: a.dataset.color, name: a.dataset.name, ...pt(e) }));
});

/* ── dock: 마우스 근접 확대 + 바운스 ── */
const dock = $('.dock'), apps = $$('.dock a');
if (fine && !reduce) {
  dock.addEventListener('pointermove', e => {
    dock.classList.remove('idle');
    apps.forEach(a => { const r = a.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); a.style.setProperty('--s', 1 + .55 * Math.max(0, 1 - d / 130)) });
  });
  dock.addEventListener('pointerleave', () => { dock.classList.add('idle'); apps.forEach(a => a.style.setProperty('--s', 1)) });
}
apps.forEach(a => a.addEventListener('click', () => { a.classList.remove('bounce'); void a.offsetWidth; a.classList.add('bounce') }));
