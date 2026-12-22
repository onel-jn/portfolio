/* SARTU renewal — 공통 데이터 · 헤더/푸터 · 장바구니 · 팝업 · 페이지별 인터랙션 */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = 'images/', jpg = h => `${IMG}${h}.jpg`;
const won = n => '₩ ' + n.toLocaleString('ko-KR');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
document.documentElement.classList.add('js');

/* 상품: 이름·가격은 공식몰 기준 (2026.12), 이미지 파일명은 공식몰 이미지와 동일 */
const P = [
  { id: 'lie-croc', f: 'LIE', c: 'shoulder', en: 'LIE SHOULDER CROCODILE BAG (BLACK)', ko: '리에 숄더 크로커다일 백 블랙', p: 225000, s: 153000, t: 'NEW', img: '1b63653f7b4057ad22e7be6291f35268', col: 'CROCODILE', mat: 'Embossed Cow Leather 100' },
  { id: 'lie-black', f: 'LIE', c: 'shoulder', en: 'LIE SHOULDER BAG (BLACK)', ko: '리에 숄더 백 블랙', p: 215000, s: 146200, t: 'NEW', img: '6ed217be5b4947e47ca4ae305e26af13', col: 'BLACK' },
  { id: 'nue-boston-black', f: 'NUE', c: 'shoulder', en: 'NUE BOSTON BAG (BLACK)', ko: '누 보스턴 백 블랙', p: 225000, s: 148500, t: 'BEST', img: 'ab43b9d3e44edd499229cbf4f389b202', col: 'BLACK' },
  { id: 'nue-boston-milk', f: 'NUE', c: 'shoulder', en: 'NUE BOSTON BAG (MILK)', ko: '누 보스턴 백 밀크', p: 225000, s: 148500, t: 'BEST', img: '170bc7053ef3c83db0d71f6ac69febb4', col: 'MILK' },
  { id: 'nue-mini-black', f: 'NUE', c: 'mini', en: 'NUE MINI BAG (BLACK)', ko: '누 미니 백 블랙', p: 205000, s: 135300, t: 'BEST', img: '1b137aaaec47fe1af7a3fdd3d4243e79', col: 'BLACK' },
  { id: 'nue-mini-brown', f: 'NUE', c: 'mini', en: 'NUE MINI BAG (DARK BROWN)', ko: '누 미니 백 다크 브라운', p: 205000, s: 135300, t: 'BEST', img: '30ec7e248214455319f0fa5e06e1c1a4', col: 'DARK BROWN' },
  { id: 'nue-mini-egg', f: 'NUE', c: 'mini', en: 'NUE MINI BAG (EGG SHELL)', ko: '누 미니 백 에그 쉘', p: 205000, t: 'NEW IN', img: 'a811dd8244a0b0981b4c1c0e0e7c487b', col: 'EGG SHELL' },
  { id: 'uye-shoulder-brown', f: 'UYE', c: 'shoulder', en: 'UYE SHOULDER BAG (DEEP BROWN)', ko: '유이 숄더 백 딥 브라운', p: 315000, t: 'NEW IN', img: '2bd7c8b5c287e66ddc22aa5e1b5c6f2d', col: 'DEEP BROWN' },
  { id: 'uye-shoulder-olive', f: 'UYE', c: 'shoulder', en: 'UYE SHOULDER BAG (OLIVE GREEN)', ko: '유이 숄더 백 올리브 그린', p: 315000, s: 207900, t: 'BEST', img: '7351619b4f1fc2e98bc1f9cceb31515f', col: 'OLIVE GREEN' },
  { id: 'uye-shoulder-etoupe', f: 'UYE', c: 'shoulder', en: 'UYE SHOULDER BAG (ETOUPE)', ko: '유이 숄더 백 에토프', p: 315000, s: 207900, t: 'BEST', img: 'e3283ddfd2fa322f3ab430b373efaae0', col: 'ETOUPE' },
  { id: 'uye-shoulder-milk', f: 'UYE', c: 'shoulder', en: 'UYE SHOULDER BAG (MILK)', ko: '유이 숄더 백 밀크', p: 315000, s: 207900, t: 'BEST', img: '3ab2c827b9b8707e809139a4a9342315', col: 'MILK' },
  { id: 'uye-suede-khaki', f: 'UYE', c: 'shoulder', en: 'UYE SHOULDER SUEDE BAG (KHAKI BROWN)', ko: '유이 숄더 스웨이드 백 카키 브라운', p: 325000, s: 204750, t: '한정 수량', img: 'e86fc7086e5bd71dc995a8a796c282e4', col: 'KHAKI SUEDE', mat: 'Suede Cow Leather 100' },
  { id: 'uye-tote-etoupe', f: 'UYE', c: 'tote', en: 'UYE TOTE BAG (ETOUPE)', ko: '유이 토트 백 에토프', p: 236000, t: 'NEW IN', img: '365e450329c51bf32a48c0fede62984e', col: 'ETOUPE' },
  { id: 'uye-tote-black', f: 'UYE', c: 'tote', en: 'UYE TOTE BAG (BLACK)', ko: '유이 토트 백 블랙', p: 236000, s: 165200, t: 'BEST', img: 'ca5346418b51acef94f17b9778e6e1ee', col: 'BLACK' },
  { id: 'uye-tote-olive', f: 'UYE', c: 'tote', en: 'UYE TOTE BAG (OLIVE GREEN)', ko: '유이 토트 백 올리브 그린', p: 236000, s: 165200, t: 'BEST', img: '54e35496b6ac9f72d4926ece9ffff91c', col: 'OLIVE GREEN' },
  { id: 'loe-tote-black', f: 'LOE', c: 'tote', en: 'LOE TOTE BAG (BLACK)', ko: '로에 토트 백 블랙', p: 238000, s: 149940, t: 'BEST', img: 'c8612e7f88c6aec4e351ff0023fb5cd0', col: 'BLACK' },
  { id: 'tea-suede-cinnamon', f: 'TEA', c: 'shoulder', en: 'TEA SHOULDER SUEDE BAG (CINNAMON)', ko: '테아 숄더 스웨이드 백 시나몬', p: 340000, s: 214200, t: '한정 수량', img: '2226aee0c77099abcb740dfec3bd1e45', col: 'CINNAMON SUEDE', mat: 'Suede Cow Leather 100' },
];
// 같은 라인(모델) = 이름에서 색상만 뺀 부분
const line = x => x.en.replace(/\s*\(.*\)$/, '');
const byId = id => P.find(x => x.id === id);
const pct = x => x.s ? Math.round((1 - x.s / x.p) * 100) : 0;
const now = x => x.s || x.p;
const href = x => `product.html?id=${x.id}`;
// 공식몰 메인 'SARTU HOLIDAY' 노출 순서
const HOLIDAY = ['lie-croc', 'lie-black', 'nue-boston-black', 'nue-boston-milk', 'nue-mini-black', 'nue-mini-brown', 'tea-suede-cinnamon', 'uye-suede-khaki', 'nue-mini-egg'];
// 라이프스타일 컷
const LOOK = {
  hero: '261109_pc_ban01', heroM: '221f67730f06cf69a84e1d08c995c6e1', newin: '261106mp_ban01', best: '261106mp_ban02', about: '261106pc_ban02',
  coll: ['47bd7d7dad44f7667882d919f4d48663', '4b08422aeacec8690a17ec64c8f848c1', '4fa711e1682b977d7645109f2cbe2f3c', '8705a4e3e97e86f2709801b8f72c8330', 'ea11726e3890266b057631eaf55ac279'],
  store: ['2e32457bf0f37fc817686d21f48dd08a', 'df869b5d78abbc51d7f799741be91743'],
  still: ['b33a4da0dfb6f71be395e31b990d2093', 'b3888f9f0cb2deeb2db56453492d9858', 'c18d34972bcc4df12688b11f168eefaa'],
  bw: '14eea608f2595abf976e74b6a4990970', group: 'a4b860f21bc50c85cd5ebe88159a428d',
};

const I = {
  arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>',
  up: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7"/></svg>',
  l: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg>',
  r: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>',
  x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
  menu: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14"/></svg>',
  search: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13 13 4 4"/></svg>',
  heart: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16.5S3.5 12.6 3.5 7.9A3.4 3.4 0 0 1 10 6a3.4 3.4 0 0 1 6.5 1.9c0 4.7-6.5 8.6-6.5 8.6Z"/></svg>',
};
const priceHTML = x => `<p class="price">${x.s ? `<s>${won(x.p)}</s>${won(x.s)} <em>${pct(x)}%</em>` : won(x.p)}</p>`;
const card = x => `<article class="pc">
  <a class="ph" href="${href(x)}" tabindex="-1" aria-hidden="true"><img src="${jpg(x.img)}" alt="" loading="lazy" width="750" height="750"></a>
  <span class="tag sm badge${x.t === '한정 수량' ? ' sale' : ''}">${x.t}</span>
  <button class="rnd add" data-add="${x.id}" aria-label="${x.ko} 장바구니에 담기">${I.plus}</button>
  <a class="info" href="${href(x)}"><span class="en">${x.en}</span><span class="ko">${x.ko}</span>${priceHTML(x)}</a>
</article>`;

/* ── 상단 공지 · 헤더 · 푸터 · 메뉴/장바구니 (모든 페이지 공통) ── */
const page = document.body.dataset.page;
const MENU = [
  ['SHOP', 'shop.html', 'shop', [['SHOP', [['ALL', 'shop.html'], ['NEW IN', 'shop.html?t=NEW'], ['BEST SELLER', 'shop.html?t=BEST'], ['LAST PIECE', 'shop.html?t=LIMITED']]], ['CATEGORY', [['SHOULDER BAG', 'shop.html?c=shoulder'], ['TOTE BAG', 'shop.html?c=tote'], ['MINI BAG', 'shop.html?c=mini'], ['ACCESSORIES', '#soon']]]]],
  ['BAG', 'shop.html', '', [['BAG', [['ALL', 'shop.html'], ['SHOULDER BAG', 'shop.html?c=shoulder'], ['TOTE BAG', 'shop.html?c=tote'], ['MINI BAG', 'shop.html?c=mini']]], ['COLLECTION', [['NUE', 'shop.html?f=NUE'], ['UYE', 'shop.html?f=UYE'], ['LIE', 'shop.html?f=LIE'], ['LOE', 'shop.html?f=LOE'], ['TEA', 'shop.html?f=TEA']]]]],
  ['BRAND', 'about.html', 'about', [['BRAND', [['ABOUT', 'about.html'], ['ARCHIVE', 'index.html#collection'], ['COLLECTION', 'index.html#collection'], ['EVENT', '#soon']]]]],
  ['COMMUNITY', '#soon', '', [['COMMUNITY', [['MEMBERSHIP', '#soon'], ['REVIEW', '#soon'], ['FAQ', '#soon'], ['CONTACT', '#soon']]], ['INFO', [['STOCKIST', '#soon'], ['LEATHER CARE', 'about.html#care'], ['INSTAGRAM', 'https://www.instagram.com/sartu.official']]]]],
];
const megaPic = { SHOP: [LOOK.newin, 'NEW IN'], BAG: [LOOK.best, 'BEST SELLER'], BRAND: ['pc_pg01', 'ABOUT SARTU'], COMMUNITY: [LOOK.store[1], 'STORE'] };
const ln = ([t, u]) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">본문 바로가기</a>
<div class="topbar" aria-label="공지"><ul>
  <li><a href="shop.html?t=sale">SARTU HOLIDAY ― UP TO 37%</a></li>
  <li><a href="#soon">신규 가입 시 5천 원 할인 쿠폰</a></li>
  <li><a href="#soon">카카오 플러스 친구 추가 시 5천 원 할인 쿠폰</a></li>
  <li aria-hidden="true"><a tabindex="-1" href="shop.html?t=sale">SARTU HOLIDAY ― UP TO 37%</a></li></ul></div>
<header class="hd">
  <ul class="gnb">${MENU.map(([t, u, k, cols]) => `<li><a href="${u}"${k && k === page ? ' aria-current="page"' : ''}>${t}</a>
    <div class="mega">${cols.map(([h, ls]) => `<div><p>${h}</p>${ls.map(ln).join('')}</div>`).join('')}${'<div></div>'.repeat(4 - cols.length)}
    <figure><img src="${jpg(megaPic[t][0])}" alt="" loading="lazy"><figcaption>${megaPic[t][1]}</figcaption></figure></div></li>`).join('')}</ul>
  <button class="ic burger" data-open="menu" aria-label="메뉴 열기">${I.menu}</button>
  <a class="logo" href="index.html" aria-label="SARTU 홈">SARTU</a>
  <div class="util"><button class="u-pc" data-soon>KR</button><a class="u-pc" href="shop.html">SEARCH</a><a class="u-pc" href="#soon">ACCOUNT</a>
    <button class="bagbtn" data-open="bag">BAG <span class="cnt">0</span></button></div>
</header>`);
document.body.insertAdjacentHTML('beforeend', `<footer class="ft">
  <div class="ft-cols">
    <div><p>SHOP</p>${[['ALL', 'shop.html'], ['NEW IN', 'shop.html?t=NEW'], ['BEST SELLER', 'shop.html?t=BEST'], ['SHOULDER BAG', 'shop.html?c=shoulder'], ['TOTE BAG', 'shop.html?c=tote']].map(ln).join('')}</div>
    <div><p>BRAND</p>${[['ABOUT SARTU', 'about.html'], ['COLLECTION', 'index.html#collection'], ['LEATHER CARE', 'about.html#care']].map(ln).join('')}</div>
    <div><p>COMMUNITY</p>${[['MEMBERSHIP', '#soon'], ['REVIEW', '#soon'], ['FAQ', '#soon'], ['CONTACT', '#soon'], ['STOCKIST', '#soon']].map(ln).join('')}</div>
    <div><p>FOLLOW</p>${[['INSTAGRAM', 'https://www.instagram.com/sartu.official']].map(ln).join('')}<span>KR / KRW</span><span>EN / USD</span></div>
    <div><p>NOTICE</p><span>본 사이트는 포트폴리오용 리뉴얼 시안으로, 사르투 공식 사이트가 아닙니다. 주문·결제·회원 기능은 동작하지 않습니다.</span>${[['공식 사이트 바로가기 ↗', 'https://sartu.co/']].map(ln).join('')}</div>
  </div>
  <p class="ft-word" aria-hidden="true">SARTU</p>
  <div class="ft-bot"><span>SARTU 2026 ©</span><span>${['TERMS OF USE', 'PRIVACY POLICY'].join(' · ')}</span><span>Renewal concept by Park Ji An</span></div>
</footer>
<dialog class="drawer left" id="menu" aria-label="메뉴"><div class="dh">MENU<button class="ic" data-close aria-label="닫기">${I.x}</button></div>
  <nav class="m-nav">${MENU.map(([t, u, k, cols]) => `<details><summary>${t}</summary><div class="sub">${cols.flatMap(c => c[1]).map(ln).join('')}</div></details>`).join('')}</nav>
  <div class="m-util"><a class="tag" href="#soon">ACCOUNT</a><a class="tag" href="shop.html">SEARCH</a><span class="tag">KR / KRW</span></div></dialog>
<dialog class="drawer" id="bag" aria-label="장바구니"><div class="dh"><span>BAG (<span class="cnt">0</span>)</span><button class="ic" data-close aria-label="닫기">${I.x}</button></div>
  <div class="lines" id="lines"></div><div class="tot"><span>TOTAL</span><b id="sum">₩ 0</b></div>
  <button class="btn" data-soon="주문"><b>CHECK OUT</b><i>${I.arrow}</i></button></dialog>
<dialog class="pf" id="pf" aria-labelledby="pf-h"><span class="tag sm">PORTFOLIO</span><h2 id="pf-h">포트폴리오용 리뉴얼 페이지입니다</h2>
  <p>이 사이트는 사르투 공식 사이트가 아닌, 개인 포트폴리오 목적으로 제작한 리뉴얼 시안입니다. 주문·결제·로그인 등 실제 기능은 동작하지 않습니다.</p>
  <div class="pf-foot"><label><input type="checkbox" id="pf-day"> 오늘 하루 보지 않기</label><button class="btn" data-close><b>확인</b></button></div></dialog>
<div class="toast" role="status"></div>`);

// 상단 공지 롤링
(() => {
  const ul = $('.topbar ul'); let i = 0;
  if (reduce) return;
  setInterval(() => {
    i++; ul.style.transform = `translateY(${-34 * i}px)`;
    if (i === 3) setTimeout(() => { ul.style.transition = 'none'; i = 0; ul.style.transform = 'none'; void ul.offsetWidth; ul.style.transition = '' }, 650);
  }, 3600);
})();
// 스크롤 시 헤더 라인
const hd = $('.hd');
addEventListener('scroll', () => hd.classList.toggle('line', scrollY > 10), { passive: true });

/* ── 장바구니 (localStorage) ── */
let bag = {};
try { bag = JSON.parse(localStorage.getItem('sartu-bag')) || {} } catch (e) { }
for (const k in bag) if (!byId(k) || !(bag[k] > 0)) delete bag[k];
function drawBag() {
  const ids = Object.keys(bag), n = ids.reduce((a, k) => a + bag[k], 0);
  $$('.cnt').forEach(c => c.textContent = n);
  $('#lines').innerHTML = ids.map(k => { const x = byId(k); return `<div class="ln"><img src="${jpg(x.img)}" alt=""><div><b>${x.en}</b><small>${won(now(x) * bag[k])}</small></div>
    <div class="qty"><button data-q="${k}" data-d="-1" aria-label="${x.ko} 수량 줄이기">−</button><output>${bag[k]}</output><button data-q="${k}" data-d="1" aria-label="${x.ko} 수량 늘리기">+</button></div></div>` }).join('')
    || '<p class="empty">장바구니가 비어 있습니다.</p>';
  $('#sum').textContent = won(ids.reduce((a, k) => a + now(byId(k)) * bag[k], 0));
  try { localStorage.setItem('sartu-bag', JSON.stringify(bag)) } catch (e) { }
}
function add(id, n = 1) { bag[id] = (bag[id] || 0) + n; drawBag(); toast(`${byId(id).ko}을(를) 담았습니다`) }
let tt; function toast(m) { const t = $('.toast'), d = $('dialog[open]'); (d || document.body).append(t); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200) }

document.addEventListener('click', e => {
  const b = e.target.closest('button,a,dialog'); if (!b) return; const d = b.dataset;
  if (b.getAttribute('href') === '#soon' || 'soon' in d) { e.preventDefault(); return toast(`${d.soon || b.textContent.trim()} 기능은 시안에서 연결되지 않았습니다`) }
  if (d.add) add(d.add);
  else if (d.open) $('#' + d.open).showModal();
  else if ('close' in d) b.closest('dialog').close();
  else if (d.q) { bag[d.q] += +d.d; if (bag[d.q] < 1) delete bag[d.q]; drawBag() }
  else if (b.tagName === 'DIALOG' && e.target === b) b.close();
});
drawBag();

/* ── 포트폴리오 안내 팝업: 첫 진입 1회 · 오늘 하루 보지 않기 ── */
(() => {
  const KEY = 'sartu-notice-hide', dlg = $('#pf');
  try {
    if (+localStorage.getItem(KEY) > Date.now() || sessionStorage.getItem('sartu-notice-seen')) return;
    sessionStorage.setItem('sartu-notice-seen', '1');
  } catch (e) { }
  dlg.addEventListener('close', () => {
    if (!$('#pf-day').checked) return;
    const t = new Date(); t.setHours(24, 0, 0, 0);
    try { localStorage.setItem(KEY, t.getTime()) } catch (e) { }
  });
  dlg.showModal();
})();

/* ── 스크롤 등장 ── */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15 });
const reveal = () => $$('.rv:not(.in)').forEach(el => io.observe(el));

/* ── 가로 스크롤 진열 (드래그 · 버튼 · 진행바) ── */
function shelf(root) {
  const el = $('.shelf', root), bar = $('.shelf-bar i', root), [l, r] = $$('.shelf-ctrl .rnd', root);
  const up = () => { const m = el.scrollWidth - el.clientWidth, w = Math.min(1, el.clientWidth / el.scrollWidth); bar.style.width = w * 100 + '%'; bar.style.left = (m > 1 ? el.scrollLeft / m : 0) * (1 - w) * 100 + '%'; l.disabled = el.scrollLeft < 2; r.disabled = el.scrollLeft > m - 2 };
  const step = () => el.firstElementChild.offsetWidth * 2;
  l.onclick = () => el.scrollBy({ left: -step(), behavior: 'smooth' }); r.onclick = () => el.scrollBy({ left: step(), behavior: 'smooth' });
  el.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); up();
  if (fine) { // 마우스 드래그
    let sx = 0, sl = 0, moved = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; sx = e.clientX; sl = el.scrollLeft; moved = false; el.classList.add('drag'); el.setPointerCapture(e.pointerId) });
    el.addEventListener('pointermove', e => { if (!el.classList.contains('drag')) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = sl - dx });
    const end = () => el.classList.remove('drag');
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation() } }, true);
  }
}

/* ───────── MAIN ───────── */
if (page === 'home') {
  const SL = [
    { id: 'nue-boston-black', w: ['NUE', 'Boston'], tags: ['boston', 'two-way', 'daily', 'NUE'], look: LOOK.coll[1] },
    { id: 'uye-shoulder-milk', w: ['UYE', 'Shoulder'], tags: ['shoulder', 'soft', 'leather', 'UYE'], look: LOOK.coll[0] },
    { id: 'lie-croc', w: ['LIE', 'Croco'], tags: ['croco', 'flat', 'holiday', 'LIE'], look: LOOK.heroM },
  ];
  $('.hero').insertAdjacentHTML('afterbegin', SL.map((s, i) => { const x = byId(s.id); return `<div class="slide${i ? '' : ' on'}" aria-hidden="${!!i}">
    <p class="h-word" aria-hidden="true">${s.w.map(w => `<i><span>${w}</span></i>`).join('')}</p>
    <a href="${href(x)}" aria-label="${x.ko} 보기"><img class="h-bag" src="${jpg(x.img)}" alt="${x.ko}" width="1500" height="1500"${i ? ' loading="lazy"' : ''}></a>
    <a class="h-look" href="${href(x)}" tabindex="-1"><img src="${jpg(s.look)}" alt="" loading="lazy"><span>LOOK ${String(i + 1).padStart(2, '0')}</span></a>
    <div class="h-tags">${s.tags.map((t, k) => `<a class="tag${k === 3 ? ' solid' : ''}" href="shop.html?${k === 3 ? 'f=' + x.f : 'c=' + x.c}">${t}</a>`).join('')}</div></div>` }).join(''));
  const slides = $$('.slide'), cnt = $('.h-count b'), prog = $('.h-prog i'), DUR = 6000;
  let cur = 0, timer;
  const go = n => {
    slides[cur].classList.remove('on'); slides[cur].setAttribute('aria-hidden', 'true');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('on'); slides[cur].setAttribute('aria-hidden', 'false');
    cnt.textContent = String(cur + 1).padStart(2, '0');
    prog.classList.remove('run'); void prog.offsetWidth; if (!reduce) prog.classList.add('run');
    clearTimeout(timer); if (!reduce) timer = setTimeout(() => go(cur + 1), DUR);
  };
  prog.style.setProperty('--dur', DUR + 'ms');
  $('.h-next').onclick = () => go(cur + 1); $('.h-prev').onclick = () => go(cur - 1);
  go(0);
  if (fine && !reduce) $('.hero').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    $$('.h-bag').forEach(b => { b.style.setProperty('--px', nx * -24); b.style.setProperty('--py', ny * -16) });
  });

  // SARTU HOLIDAY
  $('#hol .shelf').innerHTML = HOLIDAY.map(id => card(byId(id))).join('');
  shelf($('#hol'));

  // NEW IN / BEST SELLER
  $('#picks .cards').innerHTML = `
    <a class="card rv" href="shop.html?t=NEW"><img src="${jpg(LOOK.newin)}" alt="" loading="lazy"><div><div class="ct"><span class="num">/01</span><span class="tag sm">NEW IN</span></div><h3>Quiet<br>new arrivals.</h3></div><span class="go">${I.up}</span></a>
    <a class="card rv" href="shop.html?t=BEST"><img src="${jpg(LOOK.best)}" alt="" loading="lazy"><div><div class="ct"><span class="num">/02</span><span class="tag sm">BEST SELLER</span></div><h3>Loved,<br>reordered.</h3></div><span class="go">${I.up}</span></a>
    <div class="card txt rv"><div><div class="ct"><span class="num">/03</span><span class="tag sm" style="border-color:#fff;color:#fff;background:none">COLLECTION</span></div><h3>Shape<br>by pattern.</h3></div>
      <div style="display:grid;gap:16px"><p>모든 컬렉션은 가방의 뼈대가 되는 패턴 연구에서 시작합니다. 라인별로 골라 보세요.</p>
      <div class="cols">${['NUE', 'UYE', 'LIE', 'LOE', 'TEA'].map(f => `<a href="shop.html?f=${f}">${f}</a>`).join('')}</div></div></div>`;

  // COLLECTION
  $('#collection .coll-list').innerHTML = LOOK.coll.map((h, i) => `<li class="rv" style="transition-delay:${i * 70}ms"><span>(${String(i + 1).padStart(2, '0')})</span><figure><img src="${jpg(h)}" alt="" loading="lazy"></figure><span>${['Black, softly draped', 'Milk boston, olive mood', 'Light as a thought', 'Croco against the sky', 'Winter white coat'][i]}</span></li>`).join('');

  // ABOUT: *( image ) — 스크롤할수록 괄호 속 사진이 넓어짐
  const enter = $('.enter'), fig = $('.paren figure');
  const grow = () => { const r = enter.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height * .4))); fig.style.setProperty('--w', (10 + p * 40).toFixed(2)) };
  if (!reduce) { addEventListener('scroll', grow, { passive: true }); grow() } else fig.style.setProperty('--w', 40);
  reveal();
}

/* ───────── SHOP ───────── */
if (page === 'shop') {
  const q = new URLSearchParams(location.search);
  const st = { c: q.get('c') || 'all', t: q.get('t') || '', f: q.get('f') || '', sort: 'new' };
  const FAM = ['NUE', 'UYE', 'LIE', 'LOE', 'TEA'];
  $('.coll-row').innerHTML = FAM.map(f => `<button data-f="${f}" aria-pressed="${st.f === f}"><figure><img src="${jpg(P.find(x => x.f === f).img)}" alt=""></figure>${f}</button>`).join('');
  const CATS = [['all', 'ALL'], ['NEW', 'NEW IN'], ['BEST', 'BEST SELLER'], ['sale', 'SALE'], ['shoulder', 'SHOULDER'], ['tote', 'TOTE'], ['mini', 'MINI']];
  $('.filters .pills').innerHTML = CATS.map(([k, t]) => `<button class="tag" data-k="${k}">${t}</button>`).join('');
  const match = x => (st.c === 'all' || x.c === st.c) && (!st.f || x.f === st.f)
    && (!st.t || (st.t === 'NEW' && x.t.startsWith('NEW')) || (st.t === 'BEST' && x.t === 'BEST') || (st.t === 'sale' && x.s) || (st.t === 'LIMITED' && x.t === '한정 수량'));
  const draw = () => {
    let list = P.filter(match);
    if (st.sort === 'low') list = [...list].sort((a, b) => now(a) - now(b));
    if (st.sort === 'high') list = [...list].sort((a, b) => now(b) - now(a));
    if (st.sort === 'sale') list = [...list].sort((a, b) => pct(b) - pct(a));
    const key = st.t || st.c;
    $$('.filters .tag').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === key || (key === 'all' && b.dataset.k === 'all' && !st.f) ? 'true' : 'false'));
    $$('.coll-row button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === st.f));
    const title = st.f || ({ shoulder: 'SHOULDER', tote: 'TOTE', mini: 'MINI' }[st.c]) || ({ NEW: 'NEW IN', BEST: 'BEST SELLER', sale: 'HOLIDAY', LIMITED: 'LAST PIECE' }[st.t]) || 'SHOP';
    $('#shop-t').innerHTML = `${title}<sup>(${list.length})</sup>`;
    const feat = !st.f && st.c === 'all' && !st.t && st.sort === 'new';
    $('.pgrid').innerHTML = (feat ? `<a class="feature" href="index.html#collection"><img src="${jpg(LOOK.group)}" alt="" loading="lazy"><div><span class="tag sm">COLLECTION</span><b>Gate of SARTU,<br>the winter edit.</b></div></a>` : '')
      + (list.map(card).join('') || '<p class="none">조건에 맞는 상품이 없습니다.</p>');
  };
  $('.filters .pills').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; st.f = ''; if (['NEW', 'BEST', 'sale'].includes(k)) { st.t = k; st.c = 'all' } else { st.c = k; st.t = '' } draw() });
  $('.coll-row').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; st.f = st.f === b.dataset.f ? '' : b.dataset.f; draw() });
  $('#sort').addEventListener('change', e => { st.sort = e.target.value; draw() });
  draw();
}

/* ───────── PRODUCT ───────── */
if (page === 'product') {
  const x = byId(new URLSearchParams(location.search).get('id')) || P[2];
  document.title = `${x.en} — SARTU 리뉴얼 시안`;
  const sib = P.filter(y => line(y) === line(x));
  // 같은 라인의 라이프스타일 컷을 갤러리에 함께
  const famLook = { NUE: [LOOK.coll[1], LOOK.best, LOOK.coll[4]], UYE: [LOOK.coll[0], LOOK.still[0], LOOK.store[0]], LIE: [LOOK.heroM, LOOK.coll[3], LOOK.bw], LOE: [LOOK.bw, LOOK.still[2], LOOK.store[1]], TEA: [LOOK.still[1], LOOK.coll[2], LOOK.store[1]] }[x.f];
  const gal = [x.img, ...famLook];
  const DETAIL = {
    NUE: ['사르투 자체 개발 기하학 막대형 지퍼 슬라이더', '양방향 투웨이 지퍼로 양 끝까지 열리는 구조', '데일리 소지품이 안정적으로 담기는 사이즈', '플랫 숄더 스트랩으로 편안한 착용감', '형태는 잡히면서도 유연한 소재감과 가벼운 무게'],
    UYE: ['어깨에 부드럽게 감기는 곡선형 실루엣', '가방 입구를 정리해 주는 사르투 시그니처 락 장식', '소지품이 한눈에 보이는 넓은 내부', '길이를 고려한 슬림 스트랩', '단독으로도, 레이어드로도 어울리는 미니멀 디자인'],
    LIE: ['납작하게 떨어지는 플랫 실루엣', '어깨에 가볍게 걸치는 얇은 스트랩', '휴대폰·카드지갑·립 등 필수 소지품 수납', '시즌 무드를 더하는 크로커다일·스무스 레더 구성'],
    LOE: ['둥글게 감싸는 호보 실루엣', '손에 들고 어깨에 메는 투웨이 연출', '넉넉한 내부 수납', '부드러운 가죽의 자연스러운 주름'],
    TEA: ['계절감을 담은 스웨이드 소재', '넉넉하게 들어가는 오픈형 구조', '어깨에 편하게 걸치는 스트랩 길이', '한정 수량으로 선보이는 컬러'],
  }[x.f];
  const size = x.id.startsWith('nue-boston') ? ['(W)35 × (H)17.5 × (D)15 / Strap 28.5', '480 g'] : null; // 공식몰 표기값이 확인된 상품만
  $('#crumb').innerHTML = `<a href="index.html">HOME</a> / <a href="shop.html">SHOP</a> / <a href="shop.html?f=${x.f}">${x.f}</a> / ${x.col}`;
  $('.gal-main').innerHTML = gal.map((h, i) => `<img src="${jpg(h)}" alt="${i ? x.ko + ' 착용 이미지' : x.ko}" class="${i ? '' : 'on'}"${i ? ' loading="lazy"' : ''}>`).join('');
  $('.thumbs').innerHTML = gal.map((h, i) => `<button aria-current="${!i}" aria-label="${i + 1}번째 이미지"><img src="${jpg(h)}" alt="" loading="lazy"></button>`).join('');
  let gi = 0; const show = n => { gi = (n + gal.length) % gal.length; $$('.gal-main img').forEach((m, k) => m.classList.toggle('on', k === gi)); $$('.thumbs button').forEach((b, k) => b.setAttribute('aria-current', k === gi)); $('.gal-count').textContent = `${String(gi + 1).padStart(2, '0')} / ${String(gal.length).padStart(2, '0')}` };
  $('.thumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show($$('.thumbs button').indexOf(b)) });
  $('.gal-prev').onclick = () => show(gi - 1); $('.gal-next').onclick = () => show(gi + 1); show(0);
  // 스와이프
  let tx = 0; $('.gal-main').addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  $('.gal-main').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) show(gi + (d < 0 ? 1 : -1)) });

  $('.pi').innerHTML = `
    <div class="pi-top"><div class="row"><span class="tag sm${x.t === '한정 수량' ? ' sale' : ''}">${x.t}</span><button class="ic wish" aria-pressed="false" aria-label="관심상품">${I.heart}</button></div>
      <h1>${x.en}</h1><p class="ko">${x.ko}</p>${priceHTML(x)}</div>
    <p class="desc">${{ NUE: '미니멀한 실루엣에 부드러운 곡선을 더한 NUE 라인. 양 끝까지 열리는 투웨이 지퍼로 출근길과 데일리 모두 실용적입니다.', UYE: '어깨에 자연스럽게 감기는 곡선과 사르투의 문(門) 장식이 만나는 UYE 라인. 단정하지만 부드러운 인상을 줍니다.', LIE: '납작하게 떨어지는 플랫 실루엣의 LIE 라인. 가볍게 걸치기 좋은 슬림 숄더백입니다.', LOE: '둥근 호보 실루엣의 LOE 라인. 손에 들어도, 어깨에 메도 자연스럽습니다.', TEA: '스웨이드의 따뜻한 질감을 담은 TEA 라인. 계절의 무드를 더하는 한정 컬러입니다.' }[x.f]}</p>
    <div class="opt"><p>COLOR — ${x.col}</p><div class="sw">${sib.map(y => `<a href="${href(y)}" aria-current="${y.id === x.id}" aria-label="${y.col}"><i><img src="${jpg(y.img)}" alt=""></i>${y.col.split(' ')[0]}</a>`).join('')}</div></div>
    <div class="buy"><div class="row"><div class="qty"><button data-pq="-1" aria-label="수량 줄이기">−</button><output id="pq">1</output><button data-pq="1" aria-label="수량 늘리기">+</button></div>
      <p class="total">TOTAL <b id="ptot">${won(now(x))}</b></p></div>
      <div class="acts"><button class="primary" id="addbag">ADD TO BAG</button><button class="ghost" data-soon="바로 구매">BUY NOW</button></div></div>
    <div class="ship"><span>FREE SHIPPING OVER ₩ 50,000</span><span>1–3 DAYS DELIVERY</span></div>`;
  let qn = 1;
  $('.pi').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pq) { qn = Math.max(1, qn + +b.dataset.pq); $('#pq').textContent = qn; $('#ptot').textContent = won(now(x) * qn) }
    if (b.id === 'addbag') { add(x.id, qn); $('#bag').showModal() }
    if (b.classList.contains('wish')) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); toast(on ? '관심상품에 담았습니다' : '관심상품에서 뺐습니다') }
  });
  $('#details').innerHTML = `<h2>DETAILS</h2><ul class="dot">${DETAIL.map(d => `<li>${d}</li>`).join('')}</ul>
    <dl class="spec">${size ? `<dt>SIZE</dt><dd>${size[0]}</dd><dt>WEIGHT</dt><dd>${size[1]}</dd>` : ''}<dt>MATERIAL</dt><dd>${x.mat || 'Cow Leather 100'} / Lining Twill 100</dd></dl>`;
  $('#care').innerHTML = `<h2>PRODUCT CARE</h2><ul class="dot"><li>사용 후에는 부드러운 천으로 먼지를 가볍게 닦아 주세요.</li><li>물기가 닿았을 때는 문지르지 말고 마른 천으로 눌러 흡수시켜 주세요.</li><li>보관 시 속지를 채워 형태를 유지하고, 직사광선과 습기를 피해 주세요.</li><li>${x.mat?.startsWith('Suede') ? '스웨이드 전용 브러시로 결을 한 방향으로 정리해 주세요.' : '가죽 전용 크림을 소량 사용하면 윤기를 오래 유지할 수 있습니다.'}</li></ul>
    <div class="pics">${['pc_pg04', 'pc_pg02', 'pc_pg05'].map(h => `<img src="${jpg(h)}" alt="" loading="lazy">`).join('')}</div>`;
  $('#like').innerHTML = P.filter(y => y.id !== x.id).sort((a, b) => (b.f === x.f) - (a.f === x.f)).slice(0, 4).map(card).join('');
}

/* ───────── ABOUT ───────── */
if (page === 'about') reveal();
