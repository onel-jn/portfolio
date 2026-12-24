/* 상품목록 : ?brand=jsm|begins|salon|kids  &cat=ALL|BEST|NEW|BASE... */
const CATS = { ALL: 'ALL', BEST: 'BEST SELLER', NEW: 'NEW ARRIVAL', BASE: 'BASE', LIP: 'LIP', EYE: 'EYE', SKINCARE: 'SKINCARE', 'TOOL&ACC': 'TOOL&ACC', MEN: 'MEN', HAIR: 'HAIR' };
const PAGE = 20;
const st = { brand: BRANDS[param('brand')] ? param('brand') : '', cat: CATS[param('cat')] ? param('cat') : 'ALL', sort: 'new', n: PAGE };
if (!st.brand && !param('cat')) st.brand = 'jsm';
const inCat = (p, c) => c === 'ALL' || (c === 'BEST' ? p.best : c === 'NEW' ? p.isNew : p.c === c);
const SORT = { new: () => 0, rev: (a, b) => b.r - a.r, best: (a, b) => (b.best || 0) - (a.best || 0) || b.r - a.r, low: (a, b) => (a.p ?? 1e9) - (b.p ?? 1e9), high: (a, b) => (b.p ?? 0) - (a.p ?? 0) };
slider($('#lh'), { auto: 5000 });

function draw() {
  const pool = PRODUCTS.filter(p => !st.brand || p.b === st.brand);
  $('#lbr').innerHTML = Object.entries(BRANDS).map(([k, b]) => { const n = PRODUCTS.filter(p => p.b === k).length;
    return `<a href="?brand=${k}" data-b="${k}"${k === st.brand ? ' aria-current="page"' : ''}>${b.n}${n ? `<sup>${n}</sup>` : ''}</a>`; }).join('');
  $('#lcat').innerHTML = Object.entries(CATS).filter(([c]) => c === 'ALL' || c === st.cat || pool.some(p => inCat(p, c)))
    .map(([c, t]) => `<button data-c="${c}" aria-pressed="${c === st.cat}">${t}</button>`).join('');
  const l = pool.filter(p => inCat(p, st.cat)).sort(SORT[st.sort]);
  $('#ln').innerHTML = `전체 <b>${l.length}개</b>`;
  /* 10개마다 큰 카드 하나, 좌우 번갈아 배치 */
  const big = i => l.length >= 5 && i % 10 === 0 && l.length - i >= 5;
  $('#lg').innerHTML = l.slice(0, st.n).map((p, i) => card(p, big(i) ? 'xl' + (i % 20 === 10 ? ' rt' : '') : '')).join('')
    || `<div class="l-none"><img src="${IMG}${BRANDS[st.brand || 'jsm'].img}" alt=""><div><h3>${BRANDS[st.brand || 'jsm'].t}</h3><p>${BRANDS[st.brand || 'jsm'].d}</p><a class="more" href="${OFFICIAL}/shop/shopbrand.html?xcode=006&type=Y" target="_blank" rel="noopener">공식몰에서 제품 보기${ICON.arrow}</a></div></div>`;
  $('#lm').parentNode.hidden = l.length <= st.n;
  $('#lm').textContent = `더보기 (${Math.min(st.n, l.length)}/${l.length})`;
}
const push = () => { const q = new URLSearchParams(); if (st.brand) q.set('brand', st.brand); if (st.cat !== 'ALL') q.set('cat', st.cat); try { history.replaceState(0, '', '?' + q); } catch {} };
$('#lbr').onclick = e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); Object.assign(st, { brand: a.dataset.b, cat: 'ALL', n: PAGE }); push(); draw(); $(`[data-b="${st.brand}"]`).focus({ preventScroll: true }); };
$('#lcat').onclick = e => { const b = e.target.closest('button'); if (!b) return; Object.assign(st, { cat: b.dataset.c, n: PAGE }); push(); draw(); $(`[data-c="${CSS.escape(st.cat)}"]`).focus({ preventScroll: true }); };
$('#ls').onchange = e => { st.sort = e.target.value; st.n = PAGE; draw(); };
$('#lm').onclick = () => { st.n += PAGE; draw(); };
draw();
