let subs = store.get('subs', SUBS), cat = '전체';
const pf = $('#pf'); pf.value = new URLSearchParams(location.search).get('p') || '';
$('#cats').innerHTML = ['전체', '구독', ...Object.keys(PRESS)].map(c => `<button type="button" data-k="${c}">${c}${c === '구독' ? ' <b id="sc"></b>' : ''}</button>`).join('');
function drawPress() {
  const q = norm(pf.value), l = PRESSES.filter(p => (cat === '전체' || (cat === '구독' ? subs.includes(p.id) : p.cat === cat)) && (!q || hit(q, p.name)));
  $$('#cats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cat)); $('#sc').textContent = subs.length;
  $('#grid').innerHTML = l.map(p => `<li><button type="button" data-id="${p.id}" aria-pressed="${subs.includes(p.id)}">${pressLogo(p)}<span>${subs.includes(p.id) ? '구독 중' : '구독'}</span></button></li>`).join('') || '<li class="none">맞는 언론사가 없습니다</li>';
}
$('#cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.k; pf.value = ''; drawPress() } });
pf.addEventListener('input', () => { cat = '전체'; drawPress() });
$('#grid').addEventListener('click', e => {
  const b = e.target.closest('[data-id]'); if (!b) return;
  const id = b.dataset.id, on = !subs.includes(id), n = PRESSES.find(p => p.id === id).name;
  subs = on ? [...subs, id] : subs.filter(x => x !== id); store.set('subs', subs);
  b.setAttribute('aria-pressed', on); b.lastElementChild.textContent = on ? '구독 중' : '구독'; $('#sc').textContent = subs.length;
  toast(on ? `${n} 구독을 시작했습니다` : `${n} 구독을 취소했습니다`);
});
drawPress();
