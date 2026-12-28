const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('nv-' + k)) ?? d } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem('nv-' + k, JSON.stringify(v)) } catch (e) { } }
};
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const minus = n => String(n).replace('-', '−');

/* ── 공통 조각 ── */
const svcIcon = s => `<span class="tile">${s.ic ? `<img src="images/icon/${s.id}.${s.id === 'whale' ? 'webp' : 'png'}" alt="">` : `<b>${{ 지식iN: 'iN', 지식백과: '백' }[s.name] || esc(s.name[0])}</b>`}</span>`;
const svcLink = (s, cls = 'svc') => `<a class="${cls}" href="${s.url}" target="_blank" rel="noopener">${svcIcon(s)}<span>${esc(s.name)}</span></a>`;
const pressLogo = p => `<img src="images/press/${p.id}.png" alt="${esc(p.name)}" loading="lazy">`;
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200) }

/* ── 상단: 초록창 ── */
$('#shell').outerHTML = `
<header class="gnb"><div class="in">
  <a class="logo" href="index.html" aria-label="네이버 홈"><img src="images/icon/logo.png" width="147" height="31" alt="NAVER"></a>
  <div class="find">
  <form class="slot" role="search" action="search.html">
    <input id="q" name="q" type="text" autocomplete="off" enterkeyhint="search" placeholder="검색어나 궁금한 것을 적어 보세요" role="combobox" aria-label="검색어" aria-expanded="false" aria-controls="sug" aria-autocomplete="list">
    <button type="button" class="clr" aria-label="검색어 지우기" hidden><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <button class="go" aria-label="검색"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/></svg></button>
  </form>
  <div id="sug" role="listbox" aria-label="검색 제안" hidden></div>
  </div>
</div></header>`;
document.body.insertAdjacentHTML('beforeend', `
<footer><div class="in">
  <p>이 페이지는 개인 포트폴리오로 만든 비공식 리뉴얼 시안이며 네이버와 관련이 없습니다. 상표와 이미지의 권리는 네이버와 각 권리자에게 있습니다.</p>
  <p>상품·날씨·증시는 2026년 12월 28일 네이버 메인 화면을 기준으로 옮겼습니다. 기사 제목과 환율은 예시입니다. 일정·메모·구독 설정은 이 브라우저에만 저장됩니다.</p>
</div></footer>
<div id="toast" role="status"></div>
<dialog id="pf-notice" class="dlg" aria-labelledby="pf-h">
  <h2 id="pf-h">포트폴리오용 리뉴얼 페이지입니다</h2>
  <p>이 사이트는 네이버 공식 홈페이지가 아닌, 개인 포트폴리오 목적으로 제작한 리뉴얼 시안입니다. 로그인은 예시 화면만 보여 주고 아이디와 비밀번호를 받지 않습니다. 결제 등 실제 기능은 동작하지 않으며, 서비스 아이콘은 실제 네이버 서비스로 연결됩니다.</p>
  <div class="dfoot"><label><input type="checkbox" id="pf-day"> 오늘 하루 보지 않기</label><button class="btn" data-close>확인</button></div>
</dialog>`);
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) e.target.closest('dialog').close() });

/* 로그인: 아이디·비밀번호를 받지 않고 로그인 전/후 화면만 보여 준다 */
let logged = store.get('logged', false);
function drawLogin() { document.dispatchEvent(new Event('login')) }
function setLogin(on) { logged = on; store.set('logged', on); drawLogin(); toast(on ? '예시 계정으로 로그인한 화면입니다' : '로그아웃했습니다') }

/* ── 검색 엔진 ── */
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const cho = s => [...s].map(c => { const n = c.charCodeAt(0) - 44032; return n >= 0 && n < 11172 ? CHO[n / 588 | 0] : c }).join('');
const norm = s => s.toLowerCase().replace(/\s+/g, '');
function hit(q, name, alias = '') {
  const n = norm(name);
  if (n === q) return 5;
  if (n.startsWith(q)) return 4;
  if (/^[ㄱ-ㅎ]+$/.test(q)) return cho(n).startsWith(q) ? 3 : 0;
  if (n.includes(q)) return 3;
  const words = alias.toLowerCase().split(' ').filter(Boolean);
  if (words.some(w => w.startsWith(q))) return 2;
  return (n.length > 1 && q.includes(n)) || words.some(w => w.length > 1 && q.includes(w)) ? 1 : 0;
}
/* 사칙연산: eval 없이 직접 풀이 */
function calc(src) {
  const t = src.replace(/[×xX]/g, '*').replace(/÷/g, '/').replace(/,/g, '').match(/\d+\.?\d*|[-+*/()]/g);
  if (!t) return NaN;
  let i = 0;
  const atom = () => { const c = t[i++]; if (c === '(') { const v = sum(); return t[i++] === ')' ? v : NaN } if (c === '-') return -atom(); return c === undefined ? NaN : +c };
  const mul = () => { let v = atom(); while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * atom() : v / atom(); return v };
  const sum = () => { let v = mul(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + mul() : v - mul(); return v };
  const v = sum();
  return i === t.length ? v : NaN;
}
const CITY = { 뉴욕: 'America/New_York', 런던: 'Europe/London', 파리: 'Europe/Paris', 도쿄: 'Asia/Tokyo', 시드니: 'Australia/Sydney', 방콕: 'Asia/Bangkok', 두바이: 'Asia/Dubai', LA: 'America/Los_Angeles', 서울: 'Asia/Seoul' };
const DAYS = { 크리스마스: [12, 25], 성탄절: [12, 25], 새해: [1, 1], 신정: [1, 1], 삼일절: [3, 1], 어린이날: [5, 5], 현충일: [6, 6], 광복절: [8, 15], 개천절: [10, 3], 한글날: [10, 9] };
const won = n => Math.round(n).toLocaleString('ko-KR');

function answer(raw) {
  const q = raw.trim(); let m;
  if (/^[\d\s.,+\-*/×÷xX()]+$/.test(q) && /\d\s*[-+*/×÷xX]\s*[\d(]/.test(q)) {
    const v = calc(q);
    if (isFinite(v)) return { k: '계산', big: (+v.toFixed(8)).toLocaleString('ko-KR', { maximumFractionDigits: 8 }), sub: `${q} =` };
  }
  if (m = q.match(/^([\d,.]+)?\s*(달러|엔|유로|위안)(?:\s*환율)?$/)) {
    const [w, per] = FX[m[2]], a = m[1] ? +m[1].replace(/,/g, '') : per;
    if (isFinite(a)) return { k: '환율', big: won(a * w / per) + '원', sub: `${a.toLocaleString()}${m[2]} · 예시 환율 ${per}${m[2]} ${won(w)}원` };
  }
  if (m = q.match(/^([\d,.]+)\s*(평|㎡|m2|제곱미터)$/i)) {
    const a = +m[1].replace(/,/g, ''), P = 400 / 121;
    if (isFinite(a)) return m[2] === '평' ? { k: '넓이', big: (a * P).toFixed(2) + '㎡', sub: `${a}평` } : { k: '넓이', big: (a / P).toFixed(2) + '평', sub: `${a}㎡` };
  }
  const city = Object.keys(CITY).find(c => q.toUpperCase().startsWith(c) && /(시간|시각|몇\s*시)/.test(q));
  if (city || /^(지금\s*)?(몇\s*시|현재\s*시간|시간)\??$/.test(q)) {
    const c = city || '서울', f = o => new Intl.DateTimeFormat('ko-KR', { timeZone: CITY[c], ...o }).format(new Date());
    return { k: `${c} 시각`, big: f({ hour: 'numeric', minute: '2-digit' }), sub: f({ month: 'long', day: 'numeric', weekday: 'long' }) };
  }
  const dn = Object.keys(DAYS).find(d => q.replace(/\s/g, '').includes(d));
  m = q.match(/^(\d{1,2})월\s*(\d{1,2})일/);
  if (dn || m) {
    const [mo, da] = dn ? DAYS[dn] : [+m[1], +m[2]], n = new Date(), t0 = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    let t = new Date(n.getFullYear(), mo - 1, da);
    if (t.getMonth() === mo - 1 && t.getDate() === da) {
      if (t < t0) t = new Date(n.getFullYear() + 1, mo - 1, da);
      const d = Math.round((t - t0) / 864e5);
      return { k: dn || `${mo}월 ${da}일`, big: d ? `${d}일 남음` : '오늘', sub: t.toLocaleDateString('ko-KR', { dateStyle: 'full' }) };
    }
  }
  if (/날씨|기온|몇\s*도|우산/.test(q)) return { k: '서울 날씨', big: `${minus(WEATHER.now)}°`, sub: `${WEATHER.sky} · 최저 ${minus(WEATHER.lo)}° 최고 ${WEATHER.hi}°` };
  const s = STOCKS.find(x => norm(q).includes(norm(x[0])));
  if (s) return { k: s[0], big: s[1] + '원', sub: `${s[2] > 0 ? '▲' : '▼'} ${Math.abs(s[2])}% · 12월 28일 기준` };
  return null;
}
function find(raw) {
  const q = norm(raw);
  if (!q) return { ans: null, svc: [], shop: [], news: [], press: [] };
  /* 또렷이 맞는 것이 있으면 느슨하게 걸린 것은 뺀다 */
  const rank = (l, f) => { const r = l.map(x => [f(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]); return r.filter(x => x[0] > 1 || r[0][0] === 1).map(x => x[1]) };
  return {
    ans: answer(raw),
    svc: rank(SERVICES, s => hit(q, s.name, s.alias)),
    shop: rank(SHOP, p => q.length > 1 ? hit(q, p.name, p.use.replace(' ', '') + (p.id === 'frame' ? ' 결혼 인테리어' : ' 육아 아기')) : 0),
    news: rank(Object.entries(NEWS).flatMap(([c, l]) => l.map(t => ({ c, t }))), n => q.length > 1 ? hit(q, n.t, n.c) : 0),
    press: rank(PRESSES, p => hit(q, p.name))
  };
}
const goURL = q => 'search.html?q=' + encodeURIComponent(q);

/* ── 제안 목록 ── */
const Q = $('#q'), sug = $('#sug'), clr = $('.clr');
const TRY = ['100달러', '30평', '뉴욕 시간', '크리스마스', '번역', '1200*12', '아기띠'];
let cur = -1;
const row = (href, inner, ext) => `<a role="option" tabindex="-1" aria-selected="false" class="sr" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
function draw() {
  const v = Q.value.trim(); cur = -1; Q.removeAttribute('aria-activedescendant'); clr.hidden = !Q.value;
  if (!v) {
    const rec = store.get('recent', []);
    sug.innerHTML = (rec.length ? `<div class="sh"><b>최근에 찾은 말</b><button type="button" id="rclr">모두 지우기</button></div>${rec.map(r => row(goURL(r), `<span class="st">${esc(r)}</span>`)).join('')}` : '')
      + `<div class="sh"><b>이렇게 적으면 바로 답해요</b></div><div class="try">${TRY.map(t => `<button type="button" data-try="${t}">${t}</button>`).join('')}</div>`;
  } else {
    const r = find(v);
    sug.innerHTML = (r.ans ? `<div class="ans"><span>${esc(r.ans.k)}</span><strong>${esc(r.ans.big)}</strong><em>${esc(r.ans.sub)}</em></div>` : '')
      + r.svc.slice(0, 4).map(s => row(s.url, `${svcIcon(s)}<span class="st">${esc(s.name)}</span><i>${s.verb}</i>`, 1)).join('')
      + r.shop.slice(0, 3).map(p => row(goURL(p.name), `<span class="tile"><img class="ph" src="images/shop/${p.id}.webp" alt=""></span><span class="st">${esc(p.name)}</span><i>쇼핑</i>`)).join('')
      + r.press.slice(0, 2).map(p => row('newsstand.html?p=' + encodeURIComponent(p.name), `<span class="st">${esc(p.name)}</span><i>언론사</i>`)).join('')
      + r.news.slice(0, 2).map(n => row(goURL(n.t), `<span class="st">${esc(n.t)}</span><i>뉴스 예시</i>`)).join('')
      + row(goURL(v), `<span class="st"><b>${esc(v)}</b> 검색 결과 모두 보기</span>`);
  }
  $$('.sr', sug).forEach((a, i) => a.id = 'sr' + i);
}
function open(on) { sug.hidden = !on; Q.setAttribute('aria-expanded', on); if (on) draw() }
function remember(v) { store.set('recent', [v, ...store.get('recent', []).filter(x => x !== v)].slice(0, 5)) }
Q.addEventListener('focus', () => open(true));
Q.addEventListener('click', () => sug.hidden && open(true));
Q.addEventListener('input', () => sug.hidden ? open(true) : draw());
Q.addEventListener('keydown', e => {
  if (e.isComposing) return;
  if (e.key === 'Escape') return open(false);
  const o = $$('.sr', sug);
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && o.length && !sug.hidden) {
    e.preventDefault(); o[cur]?.setAttribute('aria-selected', 'false');
    cur = e.key === 'ArrowDown' ? (cur + 1) % o.length : (cur <= 0 ? o.length : cur) - 1;
    o[cur].setAttribute('aria-selected', 'true'); o[cur].scrollIntoView({ block: 'nearest' }); Q.setAttribute('aria-activedescendant', o[cur].id);
  } else if (e.key === 'Enter' && cur >= 0 && !sug.hidden) { e.preventDefault(); o[cur].click() }
});
sug.addEventListener('mousedown', e => e.preventDefault());
sug.addEventListener('click', e => {
  const t = e.target.closest('[data-try]');
  if (t) { Q.value = t.dataset.try; draw() }
  if (e.target.id === 'rclr') { store.set('recent', []); draw() }
});
clr.onclick = () => { Q.value = ''; Q.focus(); open(true) };
$('.slot').addEventListener('submit', e => { const v = Q.value.trim(); if (!v) { e.preventDefault(); Q.focus() } else { Q.value = v; remember(v) } });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.gnb')) open(false) });
$('.gnb').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.gnb')) open(false) });
document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,dialog[open]')) { e.preventDefault(); Q.focus() } });

/* 상품 · 찜 */
let likes = store.get('likes', []);
const shopCard = p => `<li data-use="${p.use}"><div class="pic"><img src="images/shop/${p.id}.webp" alt="" loading="lazy">
  <button type="button" class="like" data-like="${p.id}" aria-pressed="${likes.includes(p.id)}" aria-label="${esc(p.name)} 찜"><svg viewBox="0 0 24 24"><path d="M12 20S4 15.2 4 9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.2 12 20 12 20Z"/></svg></button></div>
  <h3>${esc(p.name)}</h3><p>${p.star ? `별점 ${p.star.toFixed(2)} · 리뷰 ${p.rev}` : p.use}</p></li>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-like]'); if (!b) return;
  const id = b.dataset.like, on = !likes.includes(id);
  likes = on ? [...likes, id] : likes.filter(x => x !== id); store.set('likes', likes); drawLogin();
  b.setAttribute('aria-pressed', on); toast(on ? '찜했습니다' : '찜을 풀었습니다');
});

/* 안내 팝업 */
(() => {
  const dlg = $('#pf-notice');
  try {
    if (+localStorage.getItem('nv-notice-hide') > Date.now() || sessionStorage.getItem('nv-notice-seen')) return;
    sessionStorage.setItem('nv-notice-seen', '1');
  } catch (e) { }
  dlg.addEventListener('close', () => {
    if (!$('#pf-day').checked) return;
    const t = new Date(); t.setHours(24, 0, 0, 0);
    try { localStorage.setItem('nv-notice-hide', t.getTime()) } catch (e) { }
  });
  dlg.showModal();
})();
