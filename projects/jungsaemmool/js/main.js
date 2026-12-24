/* 메인 */
$$('.more').forEach(a => a.insertAdjacentHTML('beforeend', ICON.arrow));
const hero = $('#hero');
slider(hero, { auto: 6000, onChange: (i, s) => { const d = s.classList.contains('sale'); hero.classList.toggle('inv', d); document.body.classList.toggle('dark-hero', d); } });
slider($('#newV'), { auto: 5000 });
slider($('#ev'), { auto: 5000, onChange: i => $('#ev').classList.toggle('d', i === 1) });

$('#newL').innerHTML = [2266789, 2265905, 2263015, 2263017, 2263016, 2263018].map(id => card(byId(id))).join('');
$('#md').insertAdjacentHTML('beforeend', PRODUCTS.filter(p => p.md).map((p, i) => card(i ? p : { ...p, img: 'new_02.jpg' })).join(''));

/* BEST : 공식몰 7개 탭 */
const TABS = [
  ['BASE', [36, 2213610, 2185977, 2176668]], ['LIP', [2252963, 2232953, 2232952, 2220175]],
  ['EYE', [2265907, 2215576, 2152173]], ['SKINCARE', [2263016, 2261354, 2257187, 2257185]],
  ['BEGINS', [2259904], 'begins'], ['KIDS', [], 'kids'], ['SALON.ZIP', [2266789, 2201016], 'salon']
];
const ROWS = [[0, 1], [2, 3], [4, 5], [6]];
$('#idx').innerHTML = ROWS.map(r => `<div role="presentation">${r.map(i => { const [t, ids, b] = TABS[i]; const p = ids[0] && byId(ids[0]);
  return `<button role="tab" data-i="${i}" aria-controls="best">${t}<img class="idx-img" src="${IMG}${p ? p.img : BRANDS[b].img}" alt="">${ids.length ? `<sup><i></i>${ids.length}<i></i></sup>` : ''}</button>`; }).join('')}</div>`).join('');
function best(i) {
  const [, ids, b] = TABS[i], n = ids.length;
  $$('#idx button').forEach(x => { const on = +x.dataset.i === i; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
  $('#best').innerHTML = ids.map((id, k) => card(byId(id), !b && n === 3 && !k ? 'w2' : '')).join('')
    + (b ? `<a class="best-b w${4 - n}" href="list.html?brand=${b}"><img src="${IMG}${BRANDS[b].img}" alt=""><span>${BRANDS[b].ko} 전체 보기</span></a>` : '');
}
$('#idx').onclick = e => { const b = e.target.closest('button'); if (b) best(+b.dataset.i); };
const arrows = (root, sel, run) => root.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
  const l = $$(sel, root), i = (l.indexOf(document.activeElement) + d + l.length) % l.length; run(i); l[i].focus();
});
arrows($('#idx'), 'button', best); best(0);

/* BRAND */
const BK = Object.keys(BRANDS);
$('.br-n').innerHTML = BK.map((k, i) => `<button role="tab" data-i="${i}">${BRANDS[k].n}</button>`).join('');
$('.br-v').innerHTML = BK.map(k => `<img src="${IMG}${BRANDS[k].img}" alt="${BRANDS[k].ko}" loading="lazy">`).join('');
function brand(i) {
  const b = BRANDS[BK[i]];
  $$('.br-n button').forEach((x, k) => { x.setAttribute('aria-selected', k === i); x.tabIndex = k === i ? 0 : -1; });
  $$('.br-v img').forEach((x, k) => x.classList.toggle('on', k === i));
  $('.br-t').innerHTML = `<h3><small>${b.sub}</small>${b.t}</h3><div><p>${b.d}</p><a class="more" href="${b.href}">브랜드 보기${ICON.arrow}</a></div>`;
}
$('.br-n').onclick = e => { const b = e.target.closest('button'); if (b) brand(+b.dataset.i); };
arrows($('.br-n'), 'button', brand); brand(0);
fit();
