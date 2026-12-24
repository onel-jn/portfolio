/* 공통 : 헤더 / 전체메뉴 / 검색 / 장바구니 / 푸터 / 상품카드 */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const IMG = 'images/';
const won = n => n.toLocaleString('ko-KR') + '원';
const byId = id => PRODUCTS.find(p => p.id === +id);
const short = n => n.replace(/^(\[[^\]]+\])?\s*정샘물 /, '$1 ').trim();
const param = k => new URLSearchParams(location.search).get(k);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const ICON = {
  search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l1 12.5H4z"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17c-5-5-5-12 0-17"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11z"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 8v10H8"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M20 12H4m6-6-6 6 6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>'
};
/* 아직 제작하지 않은 메뉴는 공식몰의 해당 페이지로 연결 */
const OFFICIAL = 'https://www.jsmbeauty.com';
const MENU = [
  ['BRAND', 'brand.html', [['아티스트 정샘물', 'artist.html'], ['브랜드 스토리', 'brand.html'], ['ARCHIVE', OFFICIAL + '/shop/page.html?id=100']]],
  ['SHOP', 'list.html', [['정샘물', 'list.html?brand=jsm'], ['비긴스', 'list.html?brand=begins'], ['살롱집', 'list.html?brand=salon'], ['키즈', 'list.html?brand=kids']]],
  ['EVENT', OFFICIAL + '/board/board.html?code=jsmbeauty_image1&board_cate=10', [['이벤트', OFFICIAL + '/board/board.html?code=jsmbeauty_image1&board_cate=10']]],
  ['COMMUNITY', OFFICIAL + '/shop/page.html?id=111', [['멤버십', OFFICIAL + '/shop/page.html?id=111'], ['리뷰', OFFICIAL + '/shop/page.html?id=20231224'], ['공지사항', OFFICIAL + '/board/board.html?code=jsmbeauty_board1'], ['컨텐츠', OFFICIAL + '/board/board.html?code=jsmbeauty_image2&board_cate=5'], ['FAQ & 문의하기', OFFICIAL + '/shop/faq.html'], ['매장안내', OFFICIAL + '/shop/page.html?id=114']]]
];
const LOGIN = OFFICIAL + '/shop/member.html?type=login';
const link = (t, h) => `<a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;

/* ---------- 상품 카드 ---------- */
const pic = (p, cls = '') => `<img class="${cls}" src="${IMG}${p.img}" alt="" loading="lazy"${p.pos ? ` style="object-position:${p.pos}"` : ''}>`;
const price = p => p.s ? '<b class="sold">SOLD OUT</b>'
  : `<b>${won(p.p)}</b>${p.o ? `<del>${won(p.o)}</del><em>${Math.floor((1 - p.p / p.o) * 100)}%</em>` : ''}`;
function card(p, cls = '') {
  const w = store.get('jsm-wish', []).includes(p.id);
  return `<article class="card ${cls}${p.s ? ' is-sold' : ''}">
    <a class="card-pic" href="detail.html?id=${p.id}" tabindex="-1" aria-hidden="true">${pic(p)}</a>
    <div class="card-act">
      <button data-wish="${p.id}" aria-pressed="${w}" aria-label="찜하기">${ICON.heart}</button>
      ${p.s ? '' : `<button data-cart="${p.id}" aria-label="장바구니 담기">${ICON.bag}</button>`}
    </div>
    <h3><a href="detail.html?id=${p.id}">${short(p.n)}</a></h3>
    ${p.d ? `<p>${p.d}</p>` : ''}
    <div class="price">${price(p)}${p.r ? `<span>리뷰 ${p.r.toLocaleString()}</span>` : ''}</div>
  </article>`;
}

/* ---------- 헤더 / 레이어 ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">본문 바로가기</a>
<div class="topbar" id="topbar"><a href="${LOGIN}" target="_blank" rel="noopener">카카오 1초가입하고 다양한 혜택을 누리세요</a><button aria-label="상단 배너 닫기">${ICON.close}</button></div>
<header class="header" id="header">
  <button class="burger" data-open="menu" aria-label="전체 메뉴"><i></i><i></i></button>
  <a class="logo" href="index.html"><img src="${IMG}logo_bk.png" alt="JUNG SAEM MOOL"></a>
  <nav class="gnb" aria-label="주 메뉴">${MENU.map(([t, h, s]) => `<div>${link(t, h)}<ul>${s.map(x => `<li>${link(...x)}</li>`).join('')}</ul></div>`).join('')}</nav>
  <div class="util">
    <button data-open="search" aria-label="검색">${ICON.search}</button>
    <button data-open="cart" aria-label="장바구니">${ICON.bag}<span class="count" id="cartCount"></span></button>
    <a class="pc" href="${LOGIN}" target="_blank" rel="noopener" aria-label="마이페이지">${ICON.user}</a>
    <div class="lang pc"><button aria-label="해외몰">${ICON.globe}</button><ul><li>${link('English', 'https://www.jsmbeauty.us')}</li><li>${link('日本語', 'https://www.qoo10.jp/shop/jungsaemmool')}</li><li>${link('Thai', 'https://www.jungsaemmool-th.com')}</li></ul></div>
  </div>
</header>
<div class="layer menu" id="menu" role="dialog" aria-modal="true" aria-label="전체 메뉴" hidden>
  <button class="layer-x" data-close aria-label="닫기">${ICON.close}</button>
  <div class="menu-in">${MENU.map(([t, h, s]) => `<section><h2>${link(t, h)}</h2><ul>${s.map(x => `<li>${link(...x)}</li>`).join('')}</ul></section>`).join('')}</div>
  <p class="menu-foot">${link('LOGIN', LOGIN)}${link('MYPAGE', OFFICIAL + '/shop/member.html?type=mynewmain')}${link('English', 'https://www.jsmbeauty.us')}${link('日本語', 'https://www.qoo10.jp/shop/jungsaemmool')}${link('Thai', 'https://www.jungsaemmool-th.com')}</p>
</div>
<div class="layer search" id="search" role="dialog" aria-modal="true" aria-label="검색" hidden>
  <button class="layer-x" data-close aria-label="닫기">${ICON.close}</button>
  <input id="q" type="search" placeholder="어떤 제품을 찾으세요?" aria-label="상품 검색" autocomplete="off">
  <p class="search-msg" id="qMsg" aria-live="polite"></p><div class="search-list" id="qList"></div>
</div>
<div class="layer cart" id="cart" role="dialog" aria-modal="true" aria-label="장바구니" hidden>
  <button class="layer-x" data-close aria-label="닫기">${ICON.close}</button>
  <h2>장바구니</h2><div id="cartList"></div><div class="cart-foot" id="cartFoot"></div>
</div>
<div class="dim" id="dim" hidden></div><div class="toast" id="toast" role="status"></div>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="footer">
  <div class="f-top">
    <section><h2>Customer Service</h2><a class="tel" href="tel:080-816-7671">080-816-7671</a><p>10:00~17:00 (토, 일 휴무)</p></section>
    <section><h2>Partnership</h2><dl>
      <dt>마케팅 제안, 업무제휴</dt><dd><a href="mailto:jsmbeauty@jsmbeauty.com">jsmbeauty@jsmbeauty.com</a></dd>
      <dt>공식 CS (상품, 주문)</dt><dd><a href="mailto:jsmbeauty_CS@jsmbeauty.com">jsmbeauty_CS@jsmbeauty.com</a></dd>
      <dt>해외 사업 문의</dt><dd><a href="mailto:overseas@jsmbeauty.com">overseas@jsmbeauty.com</a></dd></dl></section>
    <section><h2>SNS</h2><p>${link('Instagram', 'https://www.instagram.com/jsmbeauty_')}</p><p>${link('YouTube', 'https://www.youtube.com/@jungsaemmool')}</p></section>
  </div>
  <div class="f-btm">
    <img src="${IMG}logo_bk.png" alt="JUNG SAEM MOOL" width="200">
    <address>상호명 : 주식회사 정샘물뷰티 / 대표자 : 유민석 / 개인정보보호최고책임자 : 유민석<br>사업자등록번호 : 261-81-20935 / 통신판매업신고 : 2015-서울강남02896 ${link('사업자정보확인', 'https://www.ftc.go.kr/bizCommPop.do?wrkr_no=2618120935')}<br>서울 강남구 언주로 726, 두산빌딩 11층</address>
    <p>${link('이용약관', OFFICIAL)}<b>${link('개인정보 처리방침', OFFICIAL)}</b><small>© 2015-2026 JUNGSAEMMOOL Inc. All Rights Reserved.</small></p>
  </div>
</footer>`);

/* 상단 배너 */
if (store.get('jsm-topbar', 1) === 0) $('#topbar').remove();
$('#topbar button')?.addEventListener('click', () => { $('#topbar').remove(); store.set('jsm-topbar', 0); dispatchEvent(new Event('resize')); });
const onScroll = () => $('#header').classList.toggle('on', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* 레이어 열고 닫기 */
let lastFocus;
function openLayer(id) {
  closeLayer(); lastFocus = document.activeElement;
  const l = $('#' + id); l.hidden = false; $('#dim').hidden = false;
  document.documentElement.classList.add('lock');
  (id === 'search' ? $('#q') : $('[data-close]', l)).focus();
  if (id === 'cart') drawCart(); if (id === 'search') drawSearch();
}
function closeLayer() {
  if ($$('.layer').every(l => l.hidden)) return;
  $$('.layer').forEach(l => l.hidden = true); $('#dim').hidden = true;
  document.documentElement.classList.remove('lock'); lastFocus?.focus({ preventScroll: true });
}
$('#dim').onclick = closeLayer;
addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLayer();
  const l = $$('.layer').find(l => !l.hidden);
  if (e.key === 'Tab' && l) {
    const f = $$('a,button,input', l); const a = f[0], z = f.at(-1);
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }

/* 장바구니 : [{id, opt, q}] */
const cart = () => store.get('jsm-cart', []).filter(x => byId(x.id));
function saveCart(c) { store.set('jsm-cart', c); const n = c.reduce((a, x) => a + x.q, 0); $('#cartCount').textContent = n || ''; }
function addCart(id, opt = '', q = 1) {
  const c = cart(), f = c.find(x => x.id === +id && x.opt === opt);
  f ? f.q += q : c.push({ id: +id, opt, q }); saveCart(c);
}
function drawCart() {
  const c = cart(), sum = c.reduce((a, x) => a + byId(x.id).p * x.q, 0);
  $('#cartList').innerHTML = c.map((x, i) => { const p = byId(x.id); return `<div class="line">${pic(p)}<div><a href="detail.html?id=${p.id}">${short(p.n)}</a>${x.opt ? `<small>${x.opt}</small>` : ''}
    <span class="qty"><button data-q="${i},-1" aria-label="수량 줄이기">−</button><b>${x.q}</b><button data-q="${i},1" aria-label="수량 늘리기">+</button></span></div>
    <div class="line-r"><button data-del="${i}" aria-label="삭제">${ICON.close}</button><b>${won(p.p * x.q)}</b></div></div>`; }).join('')
    || '<p class="empty">아직 담은 상품이 없어요.<br><a class="more" href="list.html">상품 보러 가기</a></p>';
  $('#cartFoot').innerHTML = c.length ? `<p><span>상품 금액</span><b>${won(sum)}</b></p><p><span>배송비</span><b>${sum >= 30000 ? '무료' : won(2500)}</b></p>${sum < 30000 ? `<small>${won(30000 - sum)} 더 담으면 무료배송</small>` : ''}<button class="btn" data-soon="주문서 페이지는 쇼핑몰 연동 후 연결됩니다">${won(sum + (sum >= 30000 ? 0 : 2500))} 주문하기</button>` : '';
}
saveCart(cart());

/* 검색 */
function drawSearch() {
  const q = $('#q').value.trim().toLowerCase().replace(/\s/g, '');
  const r = q ? PRODUCTS.filter(p => (p.n + p.d + p.c + BRANDS[p.b].n).toLowerCase().replace(/\s/g, '').includes(q)) : PRODUCTS.filter(p => p.best).slice(0, 4);
  $('#qMsg').textContent = q ? (r.length ? `${r.length}개의 상품을 찾았어요` : '찾는 상품이 없어요. 다른 단어로 검색해 보세요.') : '많이 찾는 상품';
  $('#qList').innerHTML = r.slice(0, 8).map(p => card(p)).join('');
}
$('#q').addEventListener('input', drawSearch);

/* 클릭 위임 */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open],[data-close],[data-cart],[data-wish],[data-q],[data-del],[data-soon]'); if (!b) return;
  const d = b.dataset;
  if (d.open) openLayer(d.open);
  else if ('close' in d) closeLayer();
  else if (d.cart) { if (byId(d.cart).opt) { location.href = `detail.html?id=${d.cart}`; return; } addCart(d.cart); toast('장바구니에 담았어요'); }
  else if (d.wish) { let w = store.get('jsm-wish', []); const id = +d.wish, on = w.includes(id); w = on ? w.filter(x => x !== id) : [...w, id]; store.set('jsm-wish', w); $$(`[data-wish="${id}"]`).forEach(x => x.setAttribute('aria-pressed', !on)); toast(on ? '찜을 해제했어요' : '찜한 상품에 담았어요'); }
  else if (d.q) { const [i, n] = d.q.split(',').map(Number), c = cart(); c[i].q = Math.max(1, c[i].q + n); saveCart(c); drawCart(); }
  else if (d.del) { const c = cart(); c.splice(+d.del, 1); saveCart(c); drawCart(); }
  else if (d.soon) toast(d.soon);
});

/* 큰 글자를 가로폭에 맞춤 : data-fit="최대 높이(화면 높이 비율)" */
function fit() {
  $$('[data-fit]').forEach(el => {
    el.style.fontSize = '100px';
    const w = el.firstElementChild.getBoundingClientRect().width, cs = getComputedStyle(el), W = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (w && W) el.style.fontSize = Math.min(W / w * 100, innerHeight * (+el.dataset.fit || 9)) + 'px';
  });
}
addEventListener('resize', fit); document.fonts?.ready.then(fit); addEventListener('load', fit);

/* 공용 슬라이더 : 이전/다음/자동/스와이프 */
function slider(root, { auto = 0, onChange = () => {} } = {}) {
  const s = $$('[data-slide]', root); let i = 0, t;
  const go = n => {
    i = (n + s.length) % s.length;
    s.forEach((x, k) => { x.classList.toggle('on', k === i); x.inert = k !== i; });
    $$('[data-now]', root).forEach(x => x.textContent = i + 1); onChange(i, s[i]); play();
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = () => { clearTimeout(t); if (auto && !still) t = setTimeout(() => go(i + 1), auto); };
  root.addEventListener('click', e => { if (e.target.closest('[data-prev]')) go(i - 1); if (e.target.closest('[data-next]')) go(i + 1); });
  root.addEventListener('mouseenter', () => clearTimeout(t)); root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', () => clearTimeout(t)); root.addEventListener('focusout', play);
  let x0; root.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); });
  go(0); return go;
}
const pager = n => `<div class="pager"><button data-prev aria-label="이전">${ICON.prev}</button><span><b data-now>1</b><i class="sl"></i>${n}</span><button data-next aria-label="다음">${ICON.next}</button></div>`;
$$('[data-pager]').forEach(x => x.outerHTML = pager(x.dataset.pager));

/* ---------- 포트폴리오 안내 팝업 : 첫 진입 1회 (같은 탭 세션) · 오늘 하루 보지 않기 (자정까지) ---------- */
(() => {
  const HIDE = 'jsm-notice-hide', SEEN = 'jsm-notice-seen';
  try {
    if (+localStorage.getItem(HIDE) > Date.now() || sessionStorage.getItem(SEEN)) return;
    sessionStorage.setItem(SEEN, '1');
  } catch {}
  document.body.insertAdjacentHTML('beforeend', `
<dialog class="pf" id="pf" aria-labelledby="pf-h">
  <p class="pf-tag">PORTFOLIO<i class="sl"></i>RENEWAL</p>
  <h2 id="pf-h">포트폴리오용<br>리뉴얼 페이지입니다</h2>
  <p class="pf-txt">이 사이트는 정샘물뷰티 공식 사이트가 아닌, 개인 포트폴리오 목적으로 제작한 리뉴얼 시안입니다. 주문·결제·로그인 등 실제 기능은 동작하지 않습니다.</p>
  <div class="pf-foot"><label><input type="checkbox" id="pf-day"> 오늘 하루 보지 않기</label><button class="btn" data-pf-close>확인</button></div>
</dialog>`);
  const d = $('#pf');
  d.addEventListener('close', () => {
    if (!$('#pf-day').checked) return;
    const t = new Date(); t.setHours(24, 0, 0, 0);
    try { localStorage.setItem(HIDE, t.getTime()); } catch {}
  });
  $('[data-pf-close]', d).addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.showModal();
})();
