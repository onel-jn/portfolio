/* 공통: 상품 데이터, 헤더/푸터, 장바구니, 검색 */
const IMG = 'assets/img/';
const P = [
  { id: 'cream', n: '자음생크림 리치', en: 'Concentrated Ginseng Rejuvenating Cream Rich', p: 270000, v: '50ml', t: ['탄력'] },
  { id: 'serum', n: '윤조에센스 6세대', en: 'First Care Activating Serum VI', p: 105000, v: '60ml', t: ['윤기', '탄력'] },
  { id: 'lumi', n: '자정앰플세럼', en: 'Lumiwise Brightening Ampoule Serum', p: 150000, t: ['브라이트닝'] },
  { id: 'mist', n: '윤조에센스미스트', en: 'First Care Activating Serum Mist', p: 65000, t: ['윤기'] },
  { id: 'lip', n: '퍼펙팅 립컬러', en: 'Perfecting Lip Color', p: 45000, t: ['립'] },
  { id: 'cleanser', n: '순행클렌징폼', en: 'Gentle Cleansing Foam', p: 67000, t: ['클렌징'] },
  { id: 'okyong', n: '옥용팩', en: 'Pore Purifying Peel-Off Mask', p: 62000, t: ['마스크'] },
  { id: 'collagen', n: '자음생크림콜라겐마스크', en: 'Concentrated Ginseng Rejuvenating Cream Collagen Mask', p: 155000, t: ['마스크', '탄력'] },
  { id: 'ampmask', n: '자음생앰플마스크', en: 'Concentrated Ginseng Rejuvenating Ampoule Mask', p: 125000, t: ['마스크', '탄력'] },
  { id: 'overnight', n: '여윤팩', en: 'Overnight Recharging Mask', p: 70000, t: ['마스크'] },
  { id: 'white', n: '백삼팩', en: 'White Ginseng Exfoliating Mask', p: 72000, t: ['마스크'] },
  { id: 'corrector', n: '자정기미코렉터', en: 'Lumiwise Discoloration Corrector', p: 150000, t: ['브라이트닝'] },
  { id: 'eye', n: '윤조아이세럼 리필', en: 'First Care Activating Eye Serum', p: 92000, t: ['윤기'] },
  { id: 'fluid', n: '상백선플루이드', en: 'UV Daily Fluid Sunscreen', p: 60000, t: ['선케어'] },
  { id: 'sun', n: '상백선크림', en: 'UV Daily Essential Sunscreen', p: 65000, t: ['선케어'] },
  { id: 'advent', n: '12-DAY 어드벤트 캘린더', en: 'Holiday 12-DAY Advent Calendar', p: 385000, t: ['기프트'] },
];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const won = n => n.toLocaleString('ko-KR') + '원', byId = id => P.find(x => x.id === id);
const link = id => 'product.html' + (id === 'cream' ? '' : '?id=' + id), pic = id => `${IMG}p-${id}.jpg`;
const AR = '<svg class="ar" viewBox="0 0 26 10" aria-hidden="true"><path d="M0 5h25M21 1l4 4-4 4"/></svg>';
const I = {
  l: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg>', r: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>', x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
  s: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L17 17"/></svg>', m: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 7h16M2 13h16"/></svg>',
  pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10"/></svg>', play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l9 6-9 6z"/></svg>'
};
const card = x => `<li class="card"><a class="ph" href="${link(x.id)}" tabindex="-1" aria-hidden="true"><img src="${pic(x.id)}" alt="" loading="lazy" width="640" height="640"></a>
  <button class="rnd add" data-add="${x.id}" aria-label="${x.n} 장바구니에 담기">${I.plus}</button>
  <a href="${link(x.id)}"><dl><dt>${x.n}</dt><dd>${won(x.p)}</dd><dd class="en">${x.en}</dd></dl></a></li>`;

/* header · footer */
const page = document.body.dataset.page;
const NAV = [['윤조', link('serum'), 'serum'], ['자음생', 'product.html', 'product'], ['기프트', 'index.html#gift', ''], ['전체 제품', 'index.html#shelf', ''], ['브랜드', 'brand.html', 'brand']];
const here = page === 'product' && new URLSearchParams(location.search).get('id') ? new URLSearchParams(location.search).get('id') : page;
document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">본문 바로가기</a>
<header class="hd"><nav aria-label="주 메뉴">${NAV.map(n => `<a class="pill" href="${n[1]}"${n[2] && n[2] === here ? ' aria-current="page"' : ''}>${n[0]}</a>`).join('')}</nav>
<button class="ic burger" data-open="menu" aria-label="메뉴 열기" style="justify-self:start">${I.m}</button>
<a class="logo" href="index.html"><img src="${IMG}logo.svg" alt="Sulwhasoo 설화수" width="896" height="188"></a>
<div class="rt"><button class="ic" data-open="find" aria-label="검색">${I.s}</button><a class="ic lg" style="padding:0 10px" href="login.html">로그인</a>
<button class="ic" data-open="cart" aria-label="장바구니 열기"><span class="cnt">0</span></button></div></header>`);
const dead = t => `<li><button data-soon>${t}</button></li>`;
document.body.insertAdjacentHTML('beforeend', (page === 'login' ? `<footer class="ft slim"><p class="copy"><b>비공식 시안</b> · 박지안의 개인 포트폴리오로, 설화수 공식 사이트가 아닙니다. 주문·결제·로그인은 동작하지 않습니다.<br>브랜드명·로고·제품 이미지의 권리는 아모레퍼시픽과 각 권리자에게 있습니다.</p></footer>` : `<footer class="ft"><div class="cols">
<div><p>고객서비스센터 (수신자요금부담)</p><a class="tel" href="tel:0800235454">080-023-5454</a><p>월~금 09:00~18:00</p></div>
<ul><li><a href="index.html#shelf">전체 제품</a></li><li><a href="index.html#gift">기프트</a></li><li><a href="brand.html">브랜드 스토리</a></li><li><a href="index.html#bukchon">북촌 플래그십 스토어</a></li></ul>
<ul>${['회사소개', '서비스이용약관', '개인정보처리방침', '영상정보처리방침', '위조품 방지'].map(dead).join('')}</ul>
<ul>${['Instagram', 'YouTube', 'Facebook', 'Kakao'].map(dead).join('')}</ul></div>
<img class="word" src="${IMG}logo.svg" alt="" width="896" height="188"><p class="copy"><b>비공식 시안</b> · 박지안의 개인 포트폴리오로, 설화수 공식 사이트가 아닙니다. 주문·결제·로그인은 동작하지 않습니다.<br>브랜드명·로고·제품 이미지의 권리는 아모레퍼시픽과 각 권리자에게 있습니다.</p></footer>`) + `
<dialog class="drawer menu" id="menu" aria-label="메뉴"><div class="dh"><span></span><button class="ic" data-close aria-label="닫기">${I.x}</button></div>
${NAV.map(n => `<a class="m" href="${n[1]}">${n[0]}</a>`).join('')}<a class="m" href="login.html">로그인</a></dialog>
<dialog class="drawer" id="cart" aria-label="장바구니"><div class="dh">장바구니<button class="ic" data-close aria-label="닫기">${I.x}</button></div><div id="lines"></div>
<div class="tot"><span>합계</span><b id="sum"></b></div><button class="btn" data-soon="주문">주문하기 ${AR}</button></dialog>
<dialog class="find" id="find" aria-label="제품 검색"><div class="dh"><label for="q">제품 검색</label><button class="ic" data-close aria-label="닫기">${I.x}</button></div>
<input id="q" type="search" placeholder="크림, 윤조, 마스크" autocomplete="off"><div class="res" id="res"></div></dialog><div class="toast" role="status"></div>`);

/* cart */
let bag = {};
try { bag = JSON.parse(localStorage.getItem('sws-bag')) || {} } catch (e) { }
for (const k in bag) if (!byId(k) || !(bag[k] > 0)) delete bag[k];
function drawBag() {
  const ids = Object.keys(bag);
  $('.cnt').textContent = ids.reduce((a, k) => a + bag[k], 0);
  $('#lines').innerHTML = ids.map(k => { const x = byId(k); return `<div class="ln"><img src="${pic(k)}" alt=""><div><b>${x.n}</b>${won(x.p * bag[k])}</div><div class="qty"><button data-q="${k}" data-d="-1" aria-label="${x.n} 수량 줄이기">−</button><output>${bag[k]}</output><button data-q="${k}" data-d="1" aria-label="${x.n} 수량 늘리기">+</button></div></div>` }).join('') || '<p class="lead">아직 담은 제품이 없습니다. 마음에 드는 제품의 + 버튼을 눌러 담아 보세요.</p>';
  $('#sum').textContent = won(ids.reduce((a, k) => a + byId(k).p * bag[k], 0));
  $('#cart .btn').disabled = !ids.length;
  try { localStorage.setItem('sws-bag', JSON.stringify(bag)) } catch (e) { }
}
function add(id, n = 1) { bag[id] = (bag[id] || 0) + n; drawBag(); toast(byId(id).n + ' 제품을 장바구니에 담았습니다') }
let tt; function toast(m) { const t = $('.toast'), d = $('dialog[open]'); (d || document.body).append(t); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400) }
function find() {
  const q = $('#q').value.trim().toLowerCase().replace(/\s/g, '');
  const r = q ? P.filter(x => (x.n + x.en + x.t.join('')).toLowerCase().replace(/\s/g, '').includes(q)) : P.slice(0, 5);
  $('#res').innerHTML = r.map(x => `<a href="${link(x.id)}"><img src="${pic(x.id)}" alt=""><span>${x.n}</span></a>`).join('') || '<p>검색 결과가 없습니다.</p>';
}
$('#q').addEventListener('input', find);
document.addEventListener('click', e => {
  const b = e.target.closest('button,a,dialog'); if (!b) return; const d = b.dataset;
  if (d.add) add(d.add);
  else if (d.open) { if (d.open === 'find') find(); $('#' + d.open).showModal() }
  else if ('close' in d) b.closest('dialog').close();
  else if (d.q) { bag[d.q] += +d.d; if (bag[d.q] < 1) delete bag[d.q]; drawBag() }
  else if ('soon' in d) toast((d.soon || b.textContent.trim()) + ' 기능은 시안에서 연결되지 않았습니다');
  else if (b.tagName === 'DIALOG' && e.target === b) b.close();
  else if (b.matches('.menu a')) b.closest('dialog').close();
});
drawBag();

/* 포트폴리오 안내 팝업 · 오늘 하루 보지 않기 (자정까지) */
(() => {
  const KEY = 'sws-notice-hide';
  try {
    if (+localStorage.getItem(KEY) > Date.now() || sessionStorage.getItem('sws-notice-seen')) return;
    sessionStorage.setItem('sws-notice-seen', '1'); // 사이트에 처음 들어올 때만: 같은 탭에서 페이지를 옮기면 다시 뜨지 않음
  } catch (e) { }
  document.body.insertAdjacentHTML('beforeend', `<dialog class="notice" id="notice" aria-labelledby="notice-t">
<p class="tag">Portfolio</p><h2 class="mid" id="notice-t">포트폴리오용 리뉴얼 페이지입니다</h2>
<p class="lead">이 사이트는 설화수 공식 사이트가 아닌, 개인 포트폴리오 목적으로 제작한 리뉴얼 시안입니다. 주문·결제·로그인 등 실제 기능은 동작하지 않습니다.</p>
<div class="nf"><label><input type="checkbox" id="notice-day"> 오늘 하루 보지 않기</label><button class="btn" data-close>확인</button></div></dialog>`);
  const d = $('#notice');
  d.addEventListener('close', () => {
    if (!$('#notice-day').checked) return;
    const t = new Date(); t.setHours(24, 0, 0, 0);
    try { localStorage.setItem(KEY, t.getTime()) } catch (e) { }
  });
  d.showModal();
})();

/* horizontal shelf with progress line */
function shelf(el, list) {
  const ul = $('.shelf', el), bar = $('.bar b', el), [l, r] = $$('.prog .rnd', el);
  const up = () => { const m = ul.scrollWidth - ul.clientWidth, w = Math.min(1, ul.clientWidth / ul.scrollWidth); bar.style.width = w * 100 + '%'; bar.style.left = (m > 1 ? ul.scrollLeft / m : 0) * (1 - w) * 100 + '%'; l.disabled = ul.scrollLeft < 2; r.disabled = ul.scrollLeft > m - 2 };
  const set = a => { ul.innerHTML = a.map(card).join(''); ul.scrollLeft = 0; up() };
  l.onclick = () => ul.scrollBy({ left: -ul.clientWidth * .7, behavior: 'smooth' }); r.onclick = () => ul.scrollBy({ left: ul.clientWidth * .7, behavior: 'smooth' });
  ul.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); set(list); return set;
}
const PROG = `<div class="prog"><div class="bar"><b></b></div><button class="rnd" aria-label="이전 제품">${I.l}</button><button class="rnd" aria-label="다음 제품">${I.r}</button></div>`;

/* fluted glass: each rib shows a squeezed slice of the picture behind it */
function flute(box, img, rib = 46) {
  const draw = () => {
    const F = box.parentElement, W = F.clientWidth, H = F.clientHeight, iw = img.naturalWidth, ih = img.naturalHeight; if (!iw || !W) return;
    const s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s, [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const ox = (W - w) * px, oy = (H - h) * py, bw = box.clientWidth, n = Math.max(6, Math.round(bw / rib)), r = bw / n, k = .3;
    box.innerHTML = Array.from({ length: n }, (_, i) => { const c = (i + .5) * r - ox; return `<i style="background-image:url('${img.currentSrc || img.src}');background-size:${w * k}px ${h}px;background-position:${r / 2 - c * k}px ${oy}px"></i>` }).join('');
  };
  img.complete ? draw() : img.addEventListener('load', draw); new ResizeObserver(draw).observe(box.parentElement);
}
