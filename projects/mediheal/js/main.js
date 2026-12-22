// 제품 데이터: 이름·용량은 제품 라벨 기준, 가격(p)은 시안용 예시
const P = [
  {id:'pad-hyaluron', c:'pad', g:'hyaluron', n:'히알루론산 속보습 패드', d:'당기는 피부를 촉촉하게', v:'170ml, 100매', p:29000},
  {id:'mask-madeca', c:'mask', g:'madeca', n:'마데카소사이드 에센셜 마스크', d:'흔적과 붉은기가 신경 쓰일 때', v:'10매', p:20000},
  {id:'sun-madeca', c:'care', g:'madeca', n:'마데카소사이드 수분 선세럼', d:'가볍게 바르는 SPF50+ PA++++', v:'50ml', p:22000},
  {id:'pad-teatree', c:'pad', g:'teatree', n:'티트리 트러블 진정 패드', d:'예민하게 올라오는 피부에', v:'100매', p:29000},
  {id:'hyper-collagen', c:'mask', g:'collagen', n:'하이퍼 콜라겐 마스크', d:'투명해질 때까지 붙이는 겔 마스크', v:'겔 마스크', p:24000},
  {id:'cream-madeca', c:'care', g:'madeca', n:'마데카소사이드 더마 크림', d:'나이아신아마이드를 더한 흔적 케어', v:'50ml', p:27000},
  {id:'pad-pdrn', c:'pad', g:'pdrn', n:'피디알엔 리프팅 패드', d:'늘어진 모공과 탄력에', v:'170ml, 100매', p:31000},
  {id:'mask-pdrn', c:'mask', g:'pdrn', n:'로즈 피디알엔 에센셜 마스크', d:'생기 있어 보이는 피부로', v:'10매', p:20000},
  {id:'pad-collagen', c:'pad', g:'collagen', n:'콜라겐 퍼밍 패드', d:'탄력과 주름이 고민일 때', v:'170ml, 100매', p:29000},
  {id:'mask-teatree', c:'mask', g:'teatree', n:'티트리 에센셜 마스크', d:'뜨거워진 피부를 진정', v:'10매', p:20000},
  {id:'patch-vitac', c:'patch', g:'vitac', n:'비타민C 콜라겐 캡슐 패치', d:'칙칙한 부위에 톡톡 붙이기', v:'패치', p:26000},
  {id:'hyper-hyaluron', c:'mask', g:'hyaluron', n:'하이퍼 히알루론산 마스크', d:'수분을 오래 머금는 겔 마스크', v:'겔 마스크', p:24000},
  {id:'sun-pdrn', c:'care', g:'pdrn', n:'피디알엔 수분 톤업 선세럼', d:'피부 톤을 정돈하는 SPF50+ PA++++', v:'튜브형', p:24000},
  {id:'pad-enzyme', c:'pad', g:'enzyme', n:'피토엔자임 각질 패드', d:'거칠어진 결을 매끈하게', v:'210ml, 100매', p:29000},
  {id:'mask-ceramide', c:'mask', g:'ceramide', n:'세라마이드 에센셜 마스크', d:'건조하고 약해진 장벽에', v:'10매', p:20000},
  {id:'hyper-madeca', c:'mask', g:'madeca', n:'하이퍼 마데카소사이드 마스크', d:'흔적에 집중하는 겔 마스크', v:'겔 마스크', p:24000}
];
const G = {
  hyaluron:{n:'히알루론산', w:'Hyaluronate', t:'#BBD6F6', wc:'#8AB6EE', h:'세안하고 나면 속부터 당길 때', s:'물을 끌어당기는 성분입니다. 패드로 먼저 적시고 마스크로 마무리하세요.', m:['pad-hyaluron','hyper-hyaluron']},
  teatree:{n:'티트리', w:'Teatree', t:'#C6E5BE', wc:'#97CB8B', h:'트러블이 올라올 것 같을 때', s:'예민해진 피부를 산뜻하게 진정합니다. 번들거림 없이 쓰기 좋아요.', m:['mask-teatree','pad-teatree']},
  madeca:{n:'마데카소사이드', w:'Madecassoside', t:'#B5E3E2', wc:'#79C8C8', h:'지나간 흔적이 오래 남을 때', s:'병풀에서 얻는 성분입니다. 크림과 선세럼까지 같은 성분으로 이어 쓸 수 있어요.', m:['cream-madeca','mask-madeca','sun-madeca']},
  collagen:{n:'콜라겐', w:'Collagen', t:'#F6CFD5', wc:'#ECA2AF', h:'탄력이 예전 같지 않을 때', s:'작은 크기의 콜라겐을 담았습니다. 볼과 입가처럼 처지는 곳에 집중하세요.', m:['pad-collagen','hyper-collagen']},
  pdrn:{n:'피디알엔', w:'PDRN', t:'#D6CCF3', wc:'#B09FE8', h:'모공이 늘어져 보일 때', s:'탄력과 모공을 함께 관리하는 라인입니다.', m:['mask-pdrn','pad-pdrn','sun-pdrn']},
  ceramide:{n:'세라마이드', w:'Ceramide', t:'#F9DDA6', wc:'#EFBC60', h:'찬 바람에 금세 거칠어질 때', s:'피부 장벽을 이루는 성분으로 건조한 날의 피부를 감쌉니다.', m:['mask-ceramide']},
  vitac:{n:'비타민C', w:'Vitamin C', t:'#F6E9A6', wc:'#E3CC55', h:'안색이 칙칙해 보일 때', s:'신경 쓰이는 부위에만 붙이는 캡슐 패치로 관리하세요.', m:['patch-vitac']},
  enzyme:{n:'피토엔자임', w:'Enzyme', t:'#DDE3EC', wc:'#B4C0D1', h:'각질 때문에 화장이 들뜰 때', s:'파파야 유래 효소와 엠보싱 패드로 피부 결을 정돈합니다.', m:['pad-enzyme']}
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const by = id => P.find(x => x.id === id), won = n => n.toLocaleString('ko-KR') + '원';
const img = (id, cut) => `images/web/${id}${cut ? '-cut' : ''}.webp`;
const use = i => `<svg aria-hidden="true"><use href="#i-${i}"/></svg>`;
const addBtn = x => `<button class="round add" data-add="${x.id}" aria-label="${x.n} 장바구니에 담기">${use('bag')}</button>`;

/* 제품 목록 */
let cat = 'all', all = false;
function grid(){
  const l = P.filter(x => cat === 'all' || x.c === cat), show = cat === 'all' && !all ? l.slice(0, 8) : l;
  $('#grid').innerHTML = show.map(x => `<li class="card"><button class="pic" data-product="${x.id}" aria-label="${x.n} 자세히 보기"><img src="${img(x.id)}" alt="" loading="lazy"></button><h3>${x.n}</h3><p class="d">${x.d}</p><div class="buy"><p class="p">${won(x.p)}</p>${addBtn(x)}</div></li>`).join('');
  $('#more').hidden = show.length === l.length;
  $$('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
}
$('#more').onclick = () => { all = true; grid(); };

/* 히어로 */
const heroItems = ['pad-hyaluron', 'cream-madeca', 'hyper-madeca'], slides = $$('.slide');
let hi = 0;
function hero(n){
  hi = (n + slides.length) % slides.length;
  slides.forEach((s, i) => { s.classList.toggle('on', i === hi); s.inert = i !== hi; });
  const x = by(heroItems[hi]);
  $('#hnum').textContent = `${hi + 1} / ${slides.length}`;
  $('#hcard').innerHTML = `<div class="pic"><img src="${img(x.id)}" alt=""></div><h3>${x.n}</h3><div class="row"><span>${won(x.p)}</span><button class="round" data-product="${x.id}" aria-label="${x.n} 자세히 보기">${use('go')}</button></div>`;
}
$('#hprev').onclick = () => hero(hi - 1); $('#hnext').onclick = () => hero(hi + 1);

/* 성분 무대: 단어를 화면 너비에 맞춰 키운다 */
let ing = 'hyaluron';
function fit(){
  const w = $('#word'), s = w.firstElementChild;
  s.style.fontSize = '100px';
  const f = Math.min(100 * w.clientWidth * .985 / s.getBoundingClientRect().width, w.clientHeight * .62);
  s.style.fontSize = f + 'px';
  $('#stprod').style.setProperty('--top', f * .6 + 'px'); // 제품이 단어 아랫부분에 살짝 겹치도록
  const box = $('#stprod'), im = [...box.querySelectorAll('img')];
  if (!im.length || im.some(i => !i.naturalWidth)) return;
  box.style.setProperty('--fit', 1);
  const W = im.reduce((a, i) => a + i.getBoundingClientRect().width, 0), gap = parseFloat(getComputedStyle(box).columnGap) * (im.length - 1);
  box.style.setProperty('--fit', Math.min(1, (box.clientWidth - gap) / W));
}
function stage(k){
  ing = k; const g = G[k], x = by(g.m[0]);
  $('#ingredient').style.setProperty('--tone', g.t); $('#ingredient').style.setProperty('--word', g.wc);
  $$('#chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ing === k));
  $('#word').firstElementChild.textContent = g.w; fit();
  const H = id => id.startsWith('pad') || id.startsWith('patch') ? (g.m.length > 1 ? 66 : 82) : 100;
  $('#stprod').innerHTML = g.m.map(id => `<button style="--h:${H(id)}%" data-product="${id}" aria-label="${by(id).n} 자세히 보기"><img src="${img(id, 1)}" alt=""></button>`).join('');
  $$('#stprod img').forEach(i => i.onload = fit);
  $('#stmsg').innerHTML = `<h3>${g.h}</h3><p>${g.s}</p>`;
  $('#stcard').innerHTML = `<h4>${x.n}</h4><div class="row"><span>${won(x.p)}</span><button class="btn" data-add="${x.id}">담기</button></div>`;
}
$('#chips').innerHTML = Object.entries(G).map(([k, g]) => `<button data-ing="${k}">${g.n}</button>`).join('');
addEventListener('resize', fit); document.fonts.ready.then(fit);

/* 기획전: 카드를 앞뒤로 복제해 끝없이 이어지게 한다 */
const belt = $('#belt'), N = belt.children.length, cards = [...belt.children];
for (let k = 0; k < 2; k++) cards.forEach(x => belt.append(x.cloneNode(true)));
let ei = N;
function ev(n, still){
  ei = n; belt.classList.toggle('still', !!still);
  belt.style.setProperty('--i', n); belt.style.setProperty('--dx', '0px');
  [...belt.children].forEach((x, i) => { x.inert = i !== n; });
  if (still) belt.offsetWidth;
}
function go(d){ // 이동 전에 가운데 묶음으로 되돌려 양옆 카드가 비지 않게
  const m = N + ((ei % N) + N) % N;
  if (m !== ei) ev(m, true);
  ev(m + d);
}
$('#eprev').onclick = () => go(-1); $('#enext').onclick = () => go(1);
let sx = null, sd = 0;
const tk = $('#track');
tk.addEventListener('pointerdown', e => { if (!e.target.closest('.btn')) { sx = e.clientX; sd = 0; } });
addEventListener('pointermove', e => { if (sx === null) return; sd = e.clientX - sx; belt.classList.add('still'); belt.style.setProperty('--dx', sd + 'px'); });
const drop = e => {
  if (sx === null) return; sx = null; belt.classList.remove('still');
  const c = belt.children[ei].getBoundingClientRect();
  if (Math.abs(sd) > 50) { const d = sd < 0 ? 1 : -1; belt.style.setProperty('--dx', '0px'); go(d); }
  else if (e.type === 'pointerup' && e.clientX < c.left) go(-1);   // 옆 카드를 누르면 그 카드로
  else if (e.type === 'pointerup' && e.clientX > c.right) go(1);
  else belt.style.setProperty('--dx', '0px');
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
ev(N, true);

/* 하늘에 뜬 패드 */
const small = matchMedia('(max-width:760px)');
function pads(){
  const L = small.matches
    ? [['pad-hyaluron',29,55,42,-8,10,6],['pad-collagen',4,43,31,12,7,7],['pad-teatree',64,42,32,-14,8,8],['pad-pdrn',4,71,34,9,10,6.5],['pad-enzyme',62,72,34,14,9,7.5]]
    : [['pad-hyaluron',56,29,20,-9,22,6],['pad-collagen',43,10,12,14,10,7],['pad-teatree',80,9,13,-15,12,8],['pad-pdrn',39,54,14,10,18,6.5],['pad-enzyme',81,52,13,17,15,7.5]];
  $('#fl').innerHTML = L.map(([id,x,y,w,a,k,t]) => `<button data-product="${id}" aria-label="${by(id).n} 자세히 보기" style="--x:${x}%;--y:${y}%;--w:${w}%;--a:${a}deg;--k:${k};--t:${t}s"><img src="${img(id,1)}" alt="" loading="lazy"></button>`).join('');
}
small.addEventListener('change', pads);
$('#pad').addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const f = $('#fl').style; f.setProperty('--mx', (e.clientX / innerWidth - .5) * -2); f.setProperty('--my', (e.clientY / innerHeight - .5) * -2);
});

/* 아침·저녁 루틴 */
const R = {
  am: [['pad-hyaluron', '패드로 닦아내기', '밤사이 남은 유분을 가볍게 정돈합니다'], ['cream-madeca', '크림 바르기', '얇게 펴 발라 수분을 가둡니다'], ['sun-madeca', '선세럼 바르기', '집을 나서기 전 넉넉히 바릅니다']],
  pm: [['pad-teatree', '패드로 정돈하기', '세안 뒤 예민해진 피부를 진정합니다'], ['mask-madeca', '마스크 붙이기', '제품에 적힌 시간만큼 두었다 떼어냅니다'], ['cream-madeca', '크림으로 덮기', '남은 에센스 위에 크림을 바릅니다']]
};
function routine(t){
  $('#routine').dataset.time = t;
  $$('.rt-tg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.time === t));
  $('#steps').innerHTML = R[t].map(([id, n, d], i) => `<li><button class="arch" style="--t:${G[by(id).g].t};--mh:${id.startsWith('pad') ? '40%' : '72%'}" data-product="${id}" aria-label="${by(id).n} 자세히 보기"><img src="${img(id, 1)}" alt=""></button><b>${i + 1}. ${n}</b><span>${d}</span></li>`).join('');
}
$$('.rt-tg button').forEach(b => b.onclick = () => routine(b.dataset.time));
routine('am');

/* 장바구니 (이 페이지를 여는 동안만 유지) */
const cart = new Map();
function drawCart(){
  const n = [...cart.values()].reduce((a, b) => a + b, 0), sum = [...cart].reduce((a, [id, q]) => a + by(id).p * q, 0);
  $('#count').textContent = n; $('#count').hidden = !n;
  $('#clist').innerHTML = n ? [...cart].map(([id, q]) => { const x = by(id); return `<li><img src="${img(id)}" alt=""><div class="t"><b>${x.n}</b><small>${won(x.p * q)}</small></div><div class="qty"><button data-q="${id}" data-d="-1" aria-label="${x.n} 하나 빼기">−</button><span>${q}</span><button data-q="${id}" data-d="1" aria-label="${x.n} 하나 더하기">+</button></div></li>`; }).join('') : '<li class="empty">담은 제품이 없습니다. 제품 옆 가방 버튼을 누르면 여기에 담깁니다.</li>';
  $('#csum').innerHTML = n ? `<div><span>합계</span><span>${won(sum)}</span></div><p>시안이라 결제는 연결되어 있지 않습니다.</p>` : '';
}
let tt;
function toast(m){ const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2000); }

/* 상세, 검색 */
const cname = {mask:'마스크', pad:'토너 패드', care:'크림·선케어', patch:'패치'};
function detail(id){
  const x = by(id);
  $('#dt').innerHTML = `<img src="${img(id)}" alt="${x.n}"><div><h2 id="dt-h">${x.n}</h2><p class="d">${x.d}</p><dl><div><dt>종류</dt><dd>${cname[x.c]}</dd></div><div><dt>주요 성분</dt><dd>${G[x.g].n}</dd></div><div><dt>구성</dt><dd>${x.v}</dd></div></dl><p class="p">${won(x.p)}</p><button class="btn" data-add="${id}">장바구니에 담기</button></div>`;
  $$('dialog[open]').forEach(d => d.close()); $('#detail').showModal();
}
function find(){
  const q = $('#q').value.trim().replace(/\s/g, ''), r = P.filter(x => (x.n + G[x.g].n + G[x.g].w + cname[x.c]).replace(/\s/g, '').toLowerCase().includes(q.toLowerCase())).slice(0, q ? 16 : 5);
  $('#qres').innerHTML = r.map(x => `<li><img src="${img(x.id)}" alt=""><button class="t" data-product="${x.id}"><b>${x.n}</b><small>${x.d}</small></button></li>`).join('') || '<li class="empty">맞는 제품이 없습니다. ‘티트리’나 ‘패드’처럼 짧게 찾아보세요.</li>';
}
$('#q').oninput = find;

function menu(on){ $('#nav').classList.toggle('on', on); $('#menu').setAttribute('aria-expanded', on); }
$('#menu').onclick = () => menu(!$('#nav').classList.contains('on'));
$('#nav').onclick = () => menu(false);
addEventListener('keydown', e => e.key === 'Escape' && menu(false));

document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-product],[data-cat],[data-ing],[data-open],[data-close],[data-q]');
  if (e.target.matches('dialog')) return e.target.close();
  if (!t) return;
  const d = t.dataset;
  if (d.add) { cart.set(d.add, (cart.get(d.add) || 0) + 1); drawCart(); $('#detail').close(); toast('장바구니에 담았습니다'); }
  else if (d.product) detail(d.product);
  else if (d.cat) { cat = d.cat; all = false; grid(); }
  else if (d.ing) { stage(d.ing); if (!t.closest('#chips')) $('#ingredient').scrollIntoView(); }
  else if (d.open) { if (d.open === 'search') { $('#q').value = ''; find(); } $('#' + d.open).showModal(); }
  else if ('close' in d) t.closest('dialog').close();
  else if (d.q) { const n = cart.get(d.q) + +d.d; n ? cart.set(d.q, n) : cart.delete(d.q); drawCart(); }
});
grid(); hero(0); stage(ing); pads(); drawCart();

// 포트폴리오 안내 팝업: 처음 들어올 때만 (같은 탭 세션 1회) · 오늘 하루 보지 않기 (자정까지)
(() => {
  const KEY = 'mh-notice-hide', dlg = $('#pf-notice');
  try {
    if (+localStorage.getItem(KEY) > Date.now() || sessionStorage.getItem('mh-notice-seen')) return;
    sessionStorage.setItem('mh-notice-seen', '1');
  } catch (e) { }
  dlg.addEventListener('close', () => {
    if (!$('#pf-day').checked) return;
    const t = new Date(); t.setHours(24, 0, 0, 0);
    try { localStorage.setItem(KEY, t.getTime()) } catch (e) { }
  });
  dlg.showModal();
})();
