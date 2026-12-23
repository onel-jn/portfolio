/* 학지사 리뉴얼 시안 — 공통 레이아웃 + 페이지별 동작 */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PAGE = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const IC = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.2" fill="currentColor"/><circle cx="4" cy="12" r="1.2" fill="currentColor"/><circle cx="4" cy="18" r="1.2" fill="currentColor"/></svg>',
  shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 20h18"/><rect x="5" y="6" width="3.5" height="14" rx=".6"/><rect x="10" y="4" width="3.5" height="16" rx=".6"/><path d="m16 8 3-.8 3.2 12.6-3 .8z"/></svg>'
};

/* 도서안내 하위 메뉴 → 실제 연결 */
const SUB_LINK = { '신간도서': 'books.html?tab=new', '분야별 도서': 'books.html', '심리/언어치료 카드': 'books.html?tab=card' };
const subHref = s => SUB_LINK[s] || '#';

/* ── 공통 레이아웃 주입 ── */
function chrome() {
  const curMenu = PAGE === 'books' || PAGE === 'book' ? '도서안내' : '';
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="sr" href="#main">본문 바로가기</a>
  <div class="util"><div class="wrap">
    <div class="fam"><a href="#" data-soon>학지사에듀</a><a href="#" data-soon>교재</a><a href="#" data-soon>뉴논문</a><a href="#" data-soon>캠퍼스북</a></div>
    <nav><a href="#" data-soon>로그인</a><a href="#" data-soon>회원가입</a><a href="#" data-soon class="hide-m">최근 본 도서</a><a href="#" data-soon class="hide-m">고객센터 02) 330-5114</a></nav>
  </div></div>
  <header class="hd"><div class="wrap">
    <a class="logo" href="index.html" aria-label="학지사 홈"><img src="images/logo_gray.png" alt="학지사 깨끗한 마음을 드립니다." width="250" height="68"></a>
    <ul class="gnb">${GNB.map(([m, subs]) => `<li class="${m === curMenu ? 'on' : ''}"><a href="${m === '도서안내' ? 'books.html' : '#'}" ${m === '도서안내' ? '' : 'data-soon'}>${m}</a>
      <div class="sub">${subs.map(s => `<a href="${subHref(s)}" ${SUB_LINK[s] ? '' : 'data-soon'}>${s}</a>`).join('')}</div></li>`).join('')}</ul>
    <div class="hd-act">
      <a class="ic-btn" href="books.html" aria-label="도서 검색">${IC.search}</a>
      <button class="ic-btn" data-cart aria-label="장바구니">${IC.bag}<span class="cnt" hidden>0</span></button>
      <button class="ic-btn menu-btn" data-menu aria-label="메뉴">${IC.menu}</button>
    </div>
  </div></header>
  <div class="fbar"><div class="wrap">
    <a class="chip all ${PAGE === 'books' && !params.get('field') && !params.get('tab') ? 'on' : ''}" href="books.html">분야별 도서 전체</a>
    ${FIELDS.map(f => `<a class="chip ${params.get('field') === f ? 'on' : ''}" style="--c:${FIELD_COLOR[f]}" href="books.html?field=${encodeURIComponent(f)}"><i></i>${f}</a>`).join('')}
  </div></div>`);

  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ft"><div class="wrap">
    <div class="top">
      <div><a class="logo" href="index.html"><img src="images/logo_gray.png" alt="학지사 깨끗한 마음을 드립니다." width="250" height="68"></a>
        <div class="fam">${['인싸이트', '학지사 뉴논문', '학지사에듀 카운피아', '학지사 메디컬', '캠퍼스북'].map(s => `<a href="#" data-soon>${s}</a>`).join('')}</div></div>
      <nav><a href="#" data-soon>회사소개</a><a href="#" data-soon>이용약관</a><a href="#" data-soon>개인정보취급방침</a><a href="books.html">도서안내</a></nav>
    </div>
    <address><span>(주)학지사</span><span>대표 김진환</span><span>서울특별시 마포구 양화로 15길 20 마인드월드빌딩 5층</span><br>
      <span>고객센터 02) 330-5114</span><span>FAX 02) 324-2345</span><span>통신판매업신고번호 2008-서울마포-0666</span><span>사업자등록번호 105-87-03735</span></address>
    <p class="copy">COPYRIGHT(C) HAKJISA, INC. ALL RIGHTS RESERVED.</p>
    <p class="demo">이 페이지는 학지사 공식 홈페이지를 리뉴얼한 포트폴리오 시안이며, 실제 주문·결제·로그인은 동작하지 않습니다.</p>
  </div></footer>

  <div class="dim" data-close></div>
  <aside class="drawer" id="cart" aria-label="장바구니"><div class="dh">장바구니 <button data-close aria-label="닫기">✕</button></div><div class="db"></div>
    <div class="df"><div class="sum"><span>합계</span><span class="total">0원</span></div><button class="btn pri" data-soon>주문하기</button></div></aside>
  <aside class="drawer" id="mnav" aria-label="전체 메뉴"><div class="dh">전체 메뉴 <button data-close aria-label="닫기">✕</button></div>
    <div class="db m-nav">${GNB.map(([m, subs]) => `<details ${m === '도서안내' ? 'open' : ''}><summary>${m}</summary><ul>${subs.map(s => `<li><a href="${subHref(s)}" ${SUB_LINK[s] ? '' : 'data-soon'}>${s}</a></li>`).join('')}</ul></details>`).join('')}</div></aside>

  <dialog class="dlg" id="pf"><div class="pf">
    <div class="t"><span class="stk" style="--r:-4deg">PORTFOLIO</span><h2>포트폴리오용<br>리뉴얼 페이지입니다</h2></div>
    <p class="b">학지사 공식 홈페이지를 바탕으로 도서 안내 화면을 새롭게 디자인한 시안입니다. 공식 사이트가 아니며, 로그인·주문·결제 기능은 동작하지 않습니다. 도서 정보는 공식 홈페이지 기준입니다.</p>
    <div class="f"><label><input type="checkbox" id="pf-hide"> 오늘 하루 보지 않기</label><button class="btn pri" data-pf-close>확인</button></div>
  </div></dialog>
  <div class="toast" role="status"></div>`);
}

/* ── toast / drawers ── */
let tt;
function toast(msg) { const t = $('.toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200) }
function openDrawer(id) { $('.dim').classList.add('on'); $('#' + id).classList.add('on') }
function closeDrawers() { $$('.drawer.on,.dim.on').forEach(e => e.classList.remove('on')) }

/* ── cart ── */
const CART_KEY = 'hakjisa-cart';
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || [] } catch { return [] } };
const setCart = c => { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart() };
function addCart(id) { const c = getCart(); const it = c.find(x => x.id === id); it ? it.qty++ : c.push({ id, qty: 1 }); setCart(c); toast(`『${byId(id).title}』을(를) 장바구니에 담았습니다`) }
function renderCart() {
  const c = getCart(), n = c.reduce((s, x) => s + x.qty, 0), cnt = $('.hd .cnt');
  cnt.hidden = !n; cnt.textContent = n;
  $('#cart .db').innerHTML = c.length ? c.map(x => { const b = byId(x.id); return `<div class="cart-it"><span class="bk ${b.type === 'card' ? 'card-type' : ''}"><img src="${b.cover}" alt=""></span>
    <div class="t">${esc(b.title)}<small>${won(b.price)} × ${x.qty}</small></div><button data-rm="${b.id}">삭제</button></div>` }).join('') : '<p class="cart-empty">장바구니가 비어 있습니다.</p>';
  $('#cart .total').textContent = won(c.reduce((s, x) => s + byId(x.id).price * x.qty, 0));
}

/* ── book helpers ── */
const cover = (b, cls = '') => `<span class="bk ${b.type === 'card' ? 'card-type' : ''} ${cls}"><img src="${b.cover}" alt="${esc(b.title)} 표지" loading="lazy"></span>`;
const dispTitle = b => b.tag ? `[${b.tag}] ${b.title}` : b.title;
const shelfItem = b => `<a class="it" href="book.html?id=${b.id}" draggable="false">${isNew(b) ? '<span class="badge stk" style="--r:-8deg">NEW</span>' : ''}${cover(b)}<span class="tip">${esc(b.title)}<b>${won(b.price)}</b></span></a>`;
function gcard(b) {
  return `<a class="gcard" href="book.html?id=${b.id}" style="--c:${FIELD_COLOR[b.field]}">
    <div class="cv"><div class="badges">${isNew(b) ? '<span class="badge-s">NEW</span>' : ''}${b.type === 'card' ? '<span class="badge-s w">카드·교구</span>' : ''}</div>${cover(b)}<div class="shadowbox"></div></div>
    <div class="meta"><span class="fld"><i></i>${b.field}${b.tag ? ' · ' + b.tag : ''}</span><h4>${esc(b.title)}</h4><span class="au">${esc(b.author)}${b.trans ? ' 저 · ' + esc(b.trans) + ' 역' : ''}</span>
      <p class="intro">${esc(b.intro || '도서 소개가 준비 중입니다.')}</p><span class="pr">${won(b.price)}</span></div>
    <div class="side-r"><span class="badge-s w">${b.date.replaceAll('-', '.')}</span></div></a>`;
}

/* 드래그 스크롤 (선반) */
function dragScroll(el, onScroll) {
  let down = false, sx = 0, sl = 0, moved = false;
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; el.classList.add('drag') } el.scrollLeft = sl - dx });
  addEventListener('pointerup', () => { down = false; el.classList.remove('drag') });
  el.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false } }, true);
  if (onScroll) { el.addEventListener('scroll', onScroll, { passive: true }); onScroll() }
}

/* 검색 폼 */
function searchForm(val = '', by = 'all') {
  return `<form class="search" action="books.html" role="search">
    <select name="by" aria-label="검색 범위">${[['all', '통합검색'], ['title', '도서명'], ['author', '저자/역자'], ['isbn', 'ISBN']].map(([v, l]) => `<option value="${v}" ${v === by ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <input name="q" value="${esc(val)}" placeholder="도서명, 저자, 역자, 키워드, ISBN 등으로 검색" aria-label="검색어">
    <button type="submit">${IC.search}<span>검색</span></button></form>`;
}

/* reveal on scroll */
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
}

/* ══ HOME ══ */
function home() {
  const m = $('#main');
  const FL = [ // 히어로에 떠 있는 표지: 위치·회전·깊이
    [6868, '6%', '9%', -9, 170, 30], [6870, '79%', '7%', 8, 150, 18], [6880, '-2%', '52%', 7, 160, 40, 'hm'], [6857, '86%', '48%', -8, 168, 34, 'hm'],
    [6894, '15%', '76%', 10, 120, 24], [6875, '72%', '78%', -6, 140, 28], [6869, '25%', '-6%', 4, 118, 14, 'hm'], [6884, '63%', '-5%', -5, 124, 16, 'hm']
  ];
  const newB = BOOKS.filter(isNew).sort((a, b) => b.date.localeCompare(a.date));
  const SETS = { new: newB, steady: BOOKS.filter(b => b.steady), hot: BOOKS.filter(b => b.type === 'card') };
  const cards = SETS.hot;

  m.innerHTML = `
  <section class="hero" aria-label="학지사 도서 검색">
    ${FL.map(([id, x, y, r, w, d, c], i) => `<a class="float in ${c || ''}" href="book.html?id=${id}" style="left:${x};top:${y};--rot:${r}deg;--w:${w}px;--d:${d}px;--dl:${(i * .08).toFixed(2)}s" aria-label="${esc(byId(id).title)}">${cover(byId(id))}</a>`).join('')}
    <div class="hero-c">
      <div class="stk-row"><span class="stk" style="--r:-5deg">SINCE 1992</span><span class="stk" style="--r:4deg;--c:#fff">심리 · 상담 · 교육 전문 출판</span></div>
      <h1>마음을 읽는<br>책<span class="inl"><img src="images/b6870_2.jpg" alt=""></span>을 <mark>찾고 계신가요?</mark></h1>
      <p class="lead">책은 영혼을 치유하는 약상자. 학지사의 신간과 분야별 도서를 한곳에서 만나보세요.</p>
      ${searchForm()}
      <p class="quick">추천 검색어 ${['인지행동치료', 'DSM-5-TR', '학교상담', '발달심리학', '경영학총서'].map(k => `<a href="books.html?q=${encodeURIComponent(k)}">#${k}</a>`).join('')}</p>
    </div>
    <div class="hero-ticker" aria-hidden="true"><div class="tr">${Array(2).fill(newB.slice(0, 8).map(b => `<span>NEW · ${esc(b.title)}</span>`).join('')).join('')}</div></div>
  </section>

  <section class="sec shelf-sec" aria-labelledby="sh-t"><div class="wrap">
    <div class="sec-hd rv"><div><span class="eyebrow">Bookshelf</span><h2 class="h2" id="sh-t">이번 달 <em>책장</em></h2></div>
      <div class="tabs" role="tablist">${[['new', 'NEW 신간'], ['steady', 'STEADY 스테디셀러'], ['hot', 'HOT 카드·교구']].map(([k, l], i) => `<button role="tab" data-set="${k}" class="${i ? '' : 'on'}" aria-selected="${!i}">${l}</button>`).join('')}</div></div>
    <div class="shelf rv"><div class="shelf-row" id="shelf"></div><div class="board"></div>
      <div class="shelf-meta"><span id="sh-cnt"></span><span class="bar"><i id="sh-bar"></i></span><a class="more" id="sh-more" href="books.html?tab=new">전체 보기 →</a></div></div>
  </div></section>

  <section class="sec" aria-labelledby="bn-t" style="padding-bottom:0"><div class="wrap">
    <div class="sec-hd rv"><div><span class="eyebrow">Hakjisa Pick</span><h2 class="h2" id="bn-t">신간 & <em>온라인 강의</em></h2></div><a class="more" href="#" data-soon>온라인 강의 전체 →</a></div>
    <div class="bn rv"><div class="bn-prog"><i></i></div><div class="bn-track">${BANNERS.map(b => `<a class="bn-slide" href="${b.href || '#'}" ${b.href ? '' : 'data-soon'}><img src="${b.img}" alt="${esc(b.title)}" loading="lazy"></a>`).join('')}</div>
      <div class="bn-ui"><div class="bn-cap"><span class="stk"></span><span class="ttl"></span></div><div class="bn-nav"><button data-bn="-1" aria-label="이전">←</button><span class="num"></span><button data-bn="1" aria-label="다음">→</button></div></div></div>
  </div></section>

  <section class="sec fields" aria-labelledby="fd-t"><div class="wrap">
    <div class="sec-hd rv"><div><span class="eyebrow">Fields</span><h2 class="h2" id="fd-t">분야별로 <em>둘러보기</em></h2></div><a class="more" href="books.html">분야별 도서 전체 →</a></div>
    <div class="fgrid">${FIELDS.map((f, i) => { const list = BOOKS.filter(b => b.field === f); return `<a class="fcard rv ${list.length ? '' : 'empty'}" style="--c:${FIELD_COLOR[f]};transition-delay:${(i % 3) * .06}s" href="books.html?field=${encodeURIComponent(f)}">
      <span class="no">${String(i + 1).padStart(2, '0')}</span><h3>${f}</h3><span class="cnt2">${list.length}권</span><p>${list.slice(0, 2).map(b => esc(b.title)).join(' · ') || '&nbsp;'}</p>
      <div class="peek">${list.slice(0, 3).map(b => cover(b)).join('')}</div></a>` }).join('')}</div>
  </div></section>

  <section class="sec tools" aria-labelledby="tl-t"><div class="wrap tools-in">
    <div class="rv"><span class="eyebrow">Cards & Tools</span><h2 class="h2" id="tl-t">심리·언어치료<br><em>카드와 교구</em></h2>
      <p class="d">상담 현장과 언어치료실에서 바로 쓰는 카드·보드게임·셀프상담 노트. 감정 기록부터 문장 산출, 주의력 훈련까지 활동으로 배웁니다.</p>
      <div class="btns"><a class="btn pri" href="books.html?tab=card">카드·교구 전체 보기</a><a class="btn line" href="book.html?id=${cards[0].id}">새로 나온 교구</a></div></div>
    <div class="deck rv">${cards.slice(0, 7).map((b, i) => { const P = [[2, 8, -10], [22, 0, 6], [44, 10, -4], [66, 2, 9], [10, 46, 7], [36, 50, -7], [60, 44, 4]][i]; return `<a class="cd" href="book.html?id=${b.id}" style="--x:${P[0]}%;--y:${P[1]}%;--rot:${P[2]}deg;--z:${i + 1}">${cover(b)}<span class="lb stk" style="--c:#fff;--r:${P[2] / -2}deg">${esc(b.tag)}</span></a>` }).join('')}</div>
  </div></section>

  <section class="sec" aria-label="고객 안내"><div class="wrap bento">
    <div class="box nlb rv"><h3>뉴스레터 <a href="#" data-soon>더보기 +</a></h3><ul class="nl">${NEWSLETTER.map(([t, d]) => `<li><a href="#" data-soon><span>${t}</span><time>${d}</time></a></li>`).join('')}</ul></div>
    <div class="box tel rv"><h3>대표전화</h3><p class="num">02) 330-5114</p><dl><dt>평일</dt><dd>월–금 9시 ~ 6시</dd><dt>점심</dt><dd>12시 ~ 1시</dd><dt>FAX</dt><dd>02) 324-2345</dd></dl></div>
    <div class="side-stack"><a class="box link rv" href="#" data-soon><span class="arr">→</span><small>FAQ</small><b>자주 묻는<br>질문</b></a><a class="box link rv" href="#" data-soon><span class="arr">→</span><small>Conference hall rental</small><b>회의실 대관</b></a></div>
  </div></section>`;

  /* 히어로 패럴랙스 */
  const hero = $('.hero');
  if (!reduce && matchMedia('(pointer:fine)').matches) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });

  /* 책장 탭 */
  const row = $('#shelf'), bar = $('#sh-bar');
  const prog = () => { const max = row.scrollWidth - row.clientWidth; const vis = row.clientWidth / row.scrollWidth; bar.style.width = Math.min(100, vis * 100) + '%'; bar.style.transform = `translateX(${max > 0 ? (row.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)` };
  function setShelf(k) {
    const list = SETS[k]; row.innerHTML = list.map(shelfItem).join(''); row.scrollLeft = 0;
    $('#sh-cnt').textContent = `${list.length}권`;
    $('#sh-more').href = { new: 'books.html?tab=new', steady: 'books.html?tab=steady', hot: 'books.html?tab=card' }[k];
    $$('.tabs button').forEach(b => { b.classList.toggle('on', b.dataset.set === k); b.setAttribute('aria-selected', b.dataset.set === k) });
    if (!reduce) $$('.it', row).forEach((it, i) => it.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: i * 40, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' }));
    prog();
  }
  $$('.tabs button').forEach(b => b.addEventListener('click', () => setShelf(b.dataset.set)));
  dragScroll(row, prog); setShelf('new');

  /* 배너 슬라이더 */
  const track = $('.bn-track'), pi = $('.bn-prog i'); let cur = 0, timer;
  function go(n) {
    cur = (n + BANNERS.length) % BANNERS.length; track.style.transform = `translateX(-${cur * 100}%)`;
    $('.bn-cap .stk').textContent = BANNERS[cur].label; $('.bn-cap .ttl').textContent = BANNERS[cur].title; $('.bn-nav .num').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(BANNERS.length).padStart(2, '0')}`;
    pi.getAnimations().forEach(a => a.cancel()); if (!reduce) pi.animate([{ width: '0%' }, { width: '100%' }], { duration: 5500, easing: 'linear', fill: 'forwards' });
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 5500);
  }
  $$('[data-bn]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); go(cur + +b.dataset.bn) }));
  let tx = 0; track.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)) });
  go(0);
}

/* ══ BOOKS (도서안내) ══ */
function books() {
  const st = { tab: params.get('tab') || '', field: params.get('field') || '', q: params.get('q') || '', by: params.get('by') || 'all', sort: params.get('sort') || 'new', view: params.get('view') || 'grid' };
  const m = $('#main');
  const cnt = f => BOOKS.filter(f).length;
  m.innerHTML = `
  <section class="page-hd"><div class="wrap">
    <nav class="crumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/</span><a href="books.html">도서안내</a><span>/</span><span id="crumb-cur"></span></nav>
    <h1 id="pg-t"></h1>${searchForm(st.q, st.by)}
  </div></section>
  <div class="wrap lib">
    <aside class="side" aria-label="도서 분류">
      <h4>도서안내</h4>
      <a href="?" data-k="all"><span>전체 도서</span><i>${BOOKS.length}</i></a>
      <a href="?tab=new" data-k="new"><span>신간도서</span><i>${cnt(isNew)}</i></a>
      <a href="?tab=steady" data-k="steady"><span>스테디셀러</span><i>${cnt(b => b.steady)}</i></a>
      <a href="?tab=card" data-k="card"><span>심리/언어치료 카드</span><i>${cnt(b => b.type === 'card')}</i></a>
      <a href="#" data-soon><span>E-BOOK</span><i>↗</i></a><a href="#" data-soon><span>온라인 강의</span><i>↗</i></a><a href="#" data-soon><span>도서목록 PDF</span><i>↓</i></a>
      <hr><h4>분야별 도서</h4>
      ${FIELDS.map(f => `<a href="?field=${encodeURIComponent(f)}" data-k="f:${f}" style="--c:${FIELD_COLOR[f]}"><span><span class="dot"></span>${f}</span><i>${cnt(b => b.field === f)}</i></a>`).join('')}
      <div class="cont"><b>최근 본 도서</b><div id="recent"></div></div>
    </aside>
    <div>
      <div class="toolbar"><p class="res" id="res"></p><div class="r">
        <select id="sort" aria-label="정렬"><option value="new">신간순</option><option value="old">오래된순</option><option value="title">도서명순</option><option value="low">낮은 가격순</option><option value="high">높은 가격순</option></select>
        <div class="view" role="group" aria-label="보기 방식">${[['grid', '바둑판'], ['shelf', '책장'], ['list', '목록']].map(([k, l]) => `<button data-v="${k}" aria-label="${l} 보기">${IC[k]}</button>`).join('')}</div>
      </div></div>
      <div id="out"></div>
    </div>
  </div>`;
  $('#sort').value = st.sort;

  /* 최근 본 도서 */
  const rec = JSON.parse(localStorage.getItem('hakjisa-recent') || '[]').map(byId).filter(Boolean)[0];
  $('#recent').innerHTML = rec ? `<a href="book.html?id=${rec.id}" style="display:block;padding:0;background:none">${cover(rec)}<b>${esc(rec.title)}</b></a>` : '<p style="margin-top:8px">아직 본 도서가 없습니다.</p>';

  function filtered() {
    let L = BOOKS.slice();
    if (st.tab === 'new') L = L.filter(isNew); else if (st.tab === 'steady') L = L.filter(b => b.steady); else if (st.tab === 'card') L = L.filter(b => b.type === 'card');
    if (st.field) L = L.filter(b => b.field === st.field);
    if (st.q) {
      const q = st.q.toLowerCase().replace(/\s+/g, '');
      const hay = b => ({ title: [b.title, b.sub, b.tag], author: [b.author, b.trans], isbn: [b.isbn] }[st.by] || [b.title, b.sub, b.tag, b.author, b.trans, b.isbn, b.field, b.intro]).join(' ').toLowerCase().replace(/[\s-]+/g, '');
      L = L.filter(b => hay(b).includes(q.replace(/-/g, '')));
    }
    const S = { new: (a, b) => b.date.localeCompare(a.date), old: (a, b) => a.date.localeCompare(b.date), title: (a, b) => a.title.localeCompare(b.title, 'ko'), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };
    return L.sort(S[st.sort]);
  }
  function render() {
    const L = filtered();
    const label = st.field || { new: '신간도서', steady: '스테디셀러', card: '심리/언어치료 카드' }[st.tab] || '분야별 도서';
    $('#crumb-cur').textContent = label; document.title = `${label} | 학지사 리뉴얼`;
    $('#pg-t').innerHTML = st.q ? `“${esc(st.q)}” <em>검색 결과</em>` : `<em>${label}</em>`;
    $('#res').innerHTML = `<b>${L.length}</b>권${st.q ? ` · <span class="q">${esc(st.q)}</span> 검색` : ''}`;
    const key = st.tab ? st.tab : st.field ? 'f:' + st.field : 'all';
    $$('.side a[data-k]').forEach(a => a.classList.toggle('on', a.dataset.k === key));
    $$('.view button').forEach(b => b.classList.toggle('on', b.dataset.v === st.view));
    $$('.fbar .chip').forEach(c => c.classList.toggle('on', st.field ? c.textContent.trim() === st.field : (!st.tab && c.classList.contains('all'))));
    const out = $('#out');
    if (!L.length) { out.innerHTML = `<div class="empty-st"><b>찾는 도서가 없어요</b>${st.field === '사회복지학' ? '사회복지학 분야는 이 시안에 담긴 도서가 없습니다.' : '다른 검색어나 분야를 선택해 보세요.'}<br><br><a class="more" href="books.html">전체 도서 보기</a></div>`; return }
    if (st.view === 'shelf') {
      const groups = FIELDS.map(f => [f, L.filter(b => b.field === f)]).filter(([, l]) => l.length);
      out.innerHTML = groups.map(([f, l]) => `<div class="group" style="--c:${FIELD_COLOR[f]}"><div class="group-hd"><h3><i></i>${f} <small>${l.length}권</small></h3>${st.field ? '' : `<a href="?field=${encodeURIComponent(f)}&view=shelf">전체 책장 →</a>`}</div>
        <div class="shelf-row">${l.map(shelfItem).join('')}</div><div class="board"></div><div style="height:20px"></div></div>`).join('');
      $$('#out .shelf-row').forEach(r => dragScroll(r));
    } else out.innerHTML = `<div class="${st.view}">${L.map(gcard).join('')}</div>`;
    if (!reduce) $$('#out .gcard, #out .group').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: Math.min(i, 12) * 35, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
  }
  function sync(push) {
    const p = new URLSearchParams(); ['tab', 'field', 'q'].forEach(k => st[k] && p.set(k, st[k])); if (st.q && st.by !== 'all') p.set('by', st.by); if (st.sort !== 'new') p.set('sort', st.sort); if (st.view !== 'grid') p.set('view', st.view);
    history[push ? 'pushState' : 'replaceState'](null, '', '?' + p); render();
  }
  $$('.side a[data-k]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); const k = a.dataset.k; st.q = ''; $('.page-hd input').value = '';
    if (k === 'all') { st.tab = ''; st.field = '' } else if (k.startsWith('f:')) { st.field = k.slice(2); st.tab = '' } else { st.tab = k; st.field = '' }
    sync(true); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }));
  $('#sort').addEventListener('change', e => { st.sort = e.target.value; sync() });
  $$('.view button').forEach(b => b.addEventListener('click', () => { st.view = b.dataset.v; sync() }));
  $('.page-hd .search').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target); st.q = f.get('q').trim(); st.by = f.get('by'); st.tab = ''; st.field = ''; sync(true) });
  addEventListener('popstate', () => location.reload());
  render();
}

/* ══ BOOK DETAIL ══ */
function book() {
  const b = byId(params.get('id')) || BOOKS[0];
  const i = BOOKS.indexOf(b), prev = BOOKS[(i - 1 + BOOKS.length) % BOOKS.length], next = BOOKS[(i + 1) % BOOKS.length];
  const rec = JSON.parse(localStorage.getItem('hakjisa-recent') || '[]').filter(x => x !== b.id); rec.unshift(b.id); localStorage.setItem('hakjisa-recent', JSON.stringify(rec.slice(0, 10)));
  document.title = `${b.title} | 학지사 리뉴얼`;
  const liked = JSON.parse(localStorage.getItem('hakjisa-like') || '[]');
  const specs = b.type === 'card'
    ? [['구분', '심리/언어치료 카드'], ['분류', b.tag], ['발행일', b.date.replaceAll('-', '.')]]
    : [['판형', b.pan], ['제본', b.bind], ['페이지', b.page + 'p'], ['ISBN', b.isbn], ['발행일', b.date.replaceAll('-', '.')], ['분야', b.field]];
  const rel = BOOKS.filter(x => x.field === b.field && x.id !== b.id);
  const relList = (rel.length >= 4 ? rel : rel.concat(BOOKS.filter(x => x.field !== b.field && x.type === b.type))).slice(0, 12);

  $('#main').innerHTML = `
  <section class="dt" style="--c:${FIELD_COLOR[b.field]}"><div class="wrap">
    <div class="dt-nav"><nav class="crumb" aria-label="현재 위치"><a href="index.html">홈</a><span>/</span><a href="books.html">도서안내</a><span>/</span><a href="books.html?field=${encodeURIComponent(b.field)}">${b.field}</a></nav>
      <div class="pn"><a href="book.html?id=${prev.id}" aria-label="이전 도서: ${esc(prev.title)}">←</a><a href="book.html?id=${next.id}" aria-label="다음 도서: ${esc(next.title)}">→</a></div></div>
    <div class="dt-in">
      <div class="dt-cover"><span class="blob"></span>${cover(b)}
        ${isNew(b) ? '<span class="stk" style="top:12%;right:12%;--r:10deg">NEW</span>' : ''}${b.steady ? '<span class="stk" style="top:14%;right:10%;--r:8deg;--c:#fff">STEADY</span>' : ''}
        ${b.sub === '2020 올해의 책' ? '<span class="stk" style="bottom:14%;left:8%;--r:-8deg">2020 올해의 책</span>' : ''}</div>
      <div class="dt-info">
        <span class="fld"><i></i>${b.field}${b.tag ? ' · ' + b.tag : ''}</span>
        <h1>${esc(b.title)}</h1>${b.sub && b.sub !== '2020 올해의 책' ? `<p class="sub">${esc(b.sub)}</p>` : ''}
        <p class="au"><b>${esc(b.author)}</b> 저${b.trans ? ` · <b>${esc(b.trans)}</b> 역` : ''}</p>
        <dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="price-row"><p class="p">${won(b.price)}<small>정가</small></p>
          <div class="act"><button class="like ${liked.includes(b.id) ? 'on' : ''}" aria-pressed="${liked.includes(b.id)}" aria-label="좋아요">♥</button>
            <button class="btn line" data-add="${b.id}">장바구니</button><button class="btn yel" data-soon>바로 구매</button>${b.type === 'book' ? '<button class="btn pri" data-soon>견본신청</button>' : ''}</div></div>
      </div>
    </div>
  </div></section>
  <div class="dt-tabs"><div class="wrap" role="tablist">${['책소개', '책요약(저자작성)', '목차', '저자/역자소개', 'PPT/도서자료'].map((t, k) => `<button role="tab" data-p="${k}" class="${k ? '' : 'on'}">${t}</button>`).join('')}</div></div>
  <section class="dt-body"><div class="wrap">
    <div class="pane on" data-pane="0"><div class="note"><span class="tape"></span>${esc(b.intro) || '도서 소개가 준비 중입니다.'}</div></div>
    ${[1, 2, 3, 4].map(k => `<div class="pane" data-pane="${k}"><div class="lock"><b>로그인 후 이용할 수 있어요</b>공식 홈페이지와 같이, 이 정보는 회원 로그인 이후에 열람할 수 있습니다.<button class="btn pri" data-soon>로그인</button></div></div>`).join('')}
  </div></section>
  <section class="rel"><div class="wrap">
    <div class="sec-hd"><div><span class="eyebrow">Related</span><h2 class="h2">관련분야 <em>도서</em></h2></div><a class="more" href="books.html?field=${encodeURIComponent(b.field)}">${b.field} 전체 →</a></div>
    <div class="shelf"><div class="shelf-row" id="rel">${relList.map(shelfItem).join('')}</div><div class="board"></div></div>
  </div></section>`;

  dragScroll($('#rel'));
  $$('.dt-tabs button').forEach(t => t.addEventListener('click', () => { $$('.dt-tabs button').forEach(x => x.classList.toggle('on', x === t)); $$('.pane').forEach(p => p.classList.toggle('on', p.dataset.pane === t.dataset.p)) }));
  $('.like').addEventListener('click', e => {
    const L = JSON.parse(localStorage.getItem('hakjisa-like') || '[]'), on = !L.includes(b.id);
    localStorage.setItem('hakjisa-like', JSON.stringify(on ? [...L, b.id] : L.filter(x => x !== b.id)));
    e.currentTarget.classList.toggle('on', on); e.currentTarget.setAttribute('aria-pressed', on);
    e.currentTarget.classList.remove('pop'); void e.currentTarget.offsetWidth; e.currentTarget.classList.add('pop'); toast(on ? '좋아요한 도서에 담았습니다' : '좋아요를 취소했습니다');
  });
  /* 표지 3D 틸트 */
  const cv = $('.dt-cover'), bk = $('.dt-cover .bk');
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); bk.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 30).toFixed(1) + 'deg'); bk.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 16).toFixed(1) + 'deg') });
    cv.addEventListener('pointerleave', () => { bk.style.removeProperty('--ry'); bk.style.removeProperty('--rx') });
  }
}

/* ── 안내 팝업: 처음 들어올 때만 + 오늘 하루 보지 않기 ── */
function notice() {
  const HIDE = 'hakjisa-notice-hide', SEEN = 'hakjisa-notice-seen', d = $('#pf');
  if (+localStorage.getItem(HIDE) > Date.now() || sessionStorage.getItem(SEEN)) return;
  sessionStorage.setItem(SEEN, '1');
  d.showModal();
  const close = () => { if ($('#pf-hide').checked) { const t = new Date(); t.setHours(24, 0, 0, 0); localStorage.setItem(HIDE, t.getTime()) } d.close() };
  $('[data-pf-close]').addEventListener('click', close);
  d.addEventListener('click', e => { if (e.target === d) close() });
  d.addEventListener('cancel', e => { e.preventDefault(); close() });
}

/* ── init ── */
chrome();
({ home, books, book })[PAGE]?.();
renderCart(); reveal(); notice();

document.addEventListener('click', e => {
  const t = e.target.closest('[data-soon],[data-cart],[data-menu],[data-close],[data-add],[data-rm]');
  if (!t) return;
  if (t.matches('[data-soon]')) { e.preventDefault(); toast('포트폴리오 시안에서는 연결되지 않은 메뉴입니다') }
  else if (t.matches('[data-cart]')) openDrawer('cart');
  else if (t.matches('[data-menu]')) openDrawer('mnav');
  else if (t.matches('[data-close]')) closeDrawers();
  else if (t.matches('[data-add]')) addCart(+t.dataset.add);
  else if (t.matches('[data-rm]')) setCart(getCart().filter(x => x.id !== +t.dataset.rm));
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawers() });
