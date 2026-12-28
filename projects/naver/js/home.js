/* ── 고정한 서비스 ── */
let pins = store.get('pins', PINS), draft = [];
const byId = id => SERVICES.find(s => s.id === id);
function drawPins() { $('#pins').innerHTML = pins.map(byId).filter(Boolean).map(s => `<li>${svcLink(s, 'pin')}</li>`).join('') + '<li><button type="button" class="pin" id="p-edit"><span class="tile"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span><span>바꾸기</span></button></li>' }
drawPins();
$('#pins').addEventListener('click', e => {
  if (!e.target.closest('#p-edit')) return;
  $('#pe-list').innerHTML = SORTED.map(s => `<label class="svc"><input type="checkbox" value="${s.id}" ${pins.includes(s.id) ? 'checked' : ''}>${svcIcon(s)}<span>${esc(s.name)}</span></label>`).join('');
  draft = [...pins]; limit(); $('#pin-dlg').showModal();
});
function limit() { const n = $$('#pe-list :checked').length; $('#pe-n').textContent = `${n}/10`; $$('#pe-list input').forEach(i => i.disabled = n >= 10 && !i.checked) }
$('#pe-list').addEventListener('change', e => {
  limit(); const id = e.target.value;
  draft = e.target.checked ? [...draft, id] : draft.filter(x => x !== id);
});
/* 저장을 눌러야 반영, Esc로 닫으면 그대로 */
$('#pin-dlg .btn').addEventListener('click', () => { pins = draft; store.set('pins', pins); drawPins(); toast('저장했습니다') });

/* ── 일정 저장소 ── */
const today = new Date(), T = ymd(today), tmr = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), M = ymd(tmr);
let plans = store.get('plans', { [T]: [{ t: '도서관 책 반납', d: 0 }, { t: '저녁 장보기', d: 0 }], [M]: [{ t: '치과 10시', d: 0 }] });

/* ── 날씨 · 증시 ── */
const curve = () => {
  const p = WEATHER.night, x = i => 24 + i * 73, y = t => 30 + (-1.9 - t) * 9, pts = p.map((v, i) => `${x(i)},${y(v[1])}`);
  return `<svg class="curve" viewBox="0 0 340 104" role="img" aria-label="밤사이 기온: ${p.map(v => v[0] + ' ' + v[1] + '도').join(', ')}"><polyline points="${pts.join(' ')}"/>${p.map((v, i) => `<circle cx="${x(i)}" cy="${y(v[1])}" r="3.5"/><text x="${x(i)}" y="${y(v[1]) - 10}">${minus(v[1])}°</text><text class="h" x="${x(i)}" y="99">${v[0]}</text>`).join('')}</svg>`;
};
$('#weather').innerHTML = `<div class="hrow"><h2>날씨</h2><span class="note">서울</span></div>
  <div class="wx"><img src="images/icon/weather.png" width="40" height="40" alt=""><strong>${minus(WEATHER.now)}°</strong><p><b>${WEATHER.sky}</b><br><span class="dn">최저 ${minus(WEATHER.lo)}°</span> <span class="up">최고 ${WEATHER.hi}°</span><br>미세먼지 보통</p></div>${curve()}`;
$('#stocks').innerHTML = `<div class="hrow"><h2>증시</h2><span class="note">12월 28일 22:20 기준</span></div>
  <div class="idx"><p>독일<strong>26,352.08</strong><span class="up">▲ 46.46 (0.18%)</span></p><img class="chart" src="images/stock-de.png" width="360" height="144" alt="독일 지수 당일 흐름"></div>
  <table>${STOCKS.map(s => `<tr><th scope="row">${s[0]}</th><td>${s[1]}</td><td class="${s[2] > 0 ? 'up' : 'dn'}">${s[2] > 0 ? '▲' : '▼'} ${Math.abs(s[2]).toFixed(2)}%</td></tr>`).join('')}</table>`;

/* ── 시간대별 추천: 네 탭 모두 대표 소식 1 + 바로가기 4 ── */
const DAY = {
  아침: { hour: '6–11시', img: 'warmer.jpg', w: 342, h: 228, t: '하트를 나눠요, 핫뜨하트 손난로', d: '온도가 오르면 색이 변해요', ad: 1,
    go: [['map', '버스와 지하철 도착 시간'], ['weather', '우산과 겉옷 챙기기'], ['mail', '밤사이 온 메일'], ['calendar', '오늘 약속 확인']] },
  낮: { hour: '11–17시', img: 'study.jpg', w: 770, h: 400, t: '내신부터 수능 대비까지', d: '고등 참고서를 과목별로 모았어요',
    go: [['booking', '점심 자리와 병원 예약'], ['pay', '결제와 송금'], ['stock', '장중 시세 보기'], ['papago', '문서와 대화 번역']] },
  저녁: { hour: '17–22시', img: 'kurly.png', w: 320, h: 200, t: '네이버에서 컬리를', d: '멤버십은 2만원 이상 무료배송',
    go: [['shopping', '저녁거리 장보기'], ['webtoon', '요일별 연재 보기'], ['chzzk', '생방송 보기'], ['sports', '저녁 경기 일정']] },
  밤: { hour: '22–6시', img: 'soundbook.webp', w: 770, h: 400, t: '잠들기 전 함께 읽는 사운드북', d: '어스본 사운드북 최대 50% 할인',
    go: [['series', '이어 읽는 웹소설'], ['vibe', '잠들기 좋은 음악'], ['blog', '이웃의 새 글'], ['memo', '내일 할 일 적어 두기']] }
};
const h = today.getHours(), NOW = h < 6 || h >= 22 ? '밤' : h < 11 ? '아침' : h < 17 ? '낮' : '저녁';
let part = NOW;
$('#dtabs').innerHTML = Object.entries(DAY).map(([k, v]) => `<button type="button" role="tab" id="dt-${k}" aria-controls="day" data-k="${k}">${k} <small>${k === NOW ? '지금' : v.hour}</small></button>`).join('');
const mark = (el, v) => $$('button', el).forEach(b => { const on = b.dataset.k === v; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1 });
function drawDay() {
  const v = DAY[part]; mark($('#dtabs'), part); $('#day').setAttribute('aria-labelledby', 'dt-' + part);
  $('#day').innerHTML = `<a class="feat" href="${byId('shopping').url}" target="_blank" rel="noopener"><span class="fimg"><img src="images/shop/${v.img}" width="${v.w}" height="${v.h}" alt=""></span><b>${v.t}</b><span class="fd">${v.d}${v.ad ? '<i>광고</i>' : ''}</span></a>
    <ul class="go4">${v.go.map(([id, t]) => { const s = byId(id); return `<li><a href="${s.url}" target="_blank" rel="noopener">${svcIcon(s)}<span><b>${s.name}</b>${t}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a></li>` }).join('')}</ul>`;
}
/* 탭 공통: 클릭 + 좌우 화살표 */
function tabs(el, pick) {
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.k) });
  el.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    const l = $$('button', el), n = l[(l.indexOf(document.activeElement) + d + l.length) % l.length]; e.preventDefault(); pick(n.dataset.k); n.focus();
  });
}
tabs($('#dtabs'), k => { part = k; drawDay() });
drawDay();

/* ── 뉴스: 전체는 분야별 두 개씩 ── */
let field = '전체';
$('#ntabs').innerHTML = ['전체', ...Object.keys(NEWS)].map(k => `<button type="button" role="tab" aria-controls="nlist" data-k="${k}">${k}</button>`).join('');
function drawNews() {
  mark($('#ntabs'), field);
  const l = field === '전체' ? Object.entries(NEWS).flatMap(([c, x]) => x.slice(0, 2).map(t => [c, t])) : NEWS[field].map(t => [field, t]);
  $('#nlist').innerHTML = l.map(([c, t]) => `<li><a href="${goURL(t)}"><i>${c}</i><span>${t}</span></a></li>`).join('');
}
tabs($('#ntabs'), k => { field = k; drawNews() }); drawNews();
const subs = store.get('subs', SUBS).map(id => PRESSES.find(p => p.id === id)).filter(Boolean);
$('#subs').innerHTML = subs.slice(0, 12).map(p => `<li><a href="newsstand.html?p=${encodeURIComponent(p.name)}">${pressLogo(p)}</a></li>`).join('') || '<li class="none">구독한 언론사가 없습니다</li>';
$('#subn').textContent = subs.length;

/* ── 쇼핑: 고른 상황만 또렷하게 ── */
const picks = SHOP.filter(p => p.id !== 'frame');
$('#shop').innerHTML = picks.map(shopCard).join('');
$('#uses').innerHTML = ['전체', ...new Set(picks.map(p => p.use))].map((k, i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${k}</button>`).join('');
$('#uses').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#uses button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('#shop li').forEach(li => li.classList.toggle('off', b.dataset.k !== '전체' && li.dataset.use !== b.dataset.k));
});

/* ── 내 일정 · 메모 ── */
let view = new Date(today.getFullYear(), today.getMonth(), 1), sel = T;
const holi = k => HOLI_Y[k] || HOLI[k.slice(5)] || '';
const goDay = k => { sel = k; const d = new Date(k + 'T00:00'); view = new Date(d.getFullYear(), d.getMonth(), 1); drawCal() };
/* 늘 여섯 줄(42칸)이라 달을 넘겨도 높이가 같다 */
function drawCal() {
  const y = view.getFullYear(), m = view.getMonth(), first = view.getDay();
  $('#cal-t').textContent = `${y}년 ${m + 1}월`;
  $('#cal-now').hidden = sel === T && y === today.getFullYear() && m === today.getMonth();
  $('#cal').innerHTML = [...'일월화수목금토'].map((d, i) => `<span class="${i ? i === 6 ? 'sat' : '' : 'sun'}">${d}</span>`).join('') + Array.from({ length: 42 }, (_, i) => {
    const d = new Date(y, m, i - first + 1), k = ymd(d), c = (plans[k] || []).length, w = d.getDay(), hd = holi(k);
    const cls = [d.getMonth() !== m && 'out', k === T && 'today', !w || hd ? 'sun' : w === 6 && 'sat'].filter(Boolean).join(' ');
    return `<button type="button" data-d="${k}" class="${cls}" tabindex="${k === sel ? 0 : -1}" aria-pressed="${k === sel}" aria-label="${d.getMonth() + 1}월 ${d.getDate()}일${k === T ? ', 오늘' : ''}${hd ? ', ' + hd : ''}${c ? `, 할 일 ${c}개` : ''}"${hd ? ` title="${hd}"` : ''}><b>${d.getDate()}</b>${c ? '<i></i>' : ''}</button>`;
  }).join('');
  if (!$('#cal [tabindex="0"]')) $('#cal button:not(.out)').tabIndex = 0;
  const l = plans[sel] || [], left = l.filter(p => !p.d).length, hd = holi(sel);
  $('#plan-t').innerHTML = new Date(sel + 'T00:00').toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }) + (hd ? ` <em>${hd}</em>` : '');
  $('#plan-n').textContent = !l.length ? '' : left ? `${left}개 남음` : '모두 끝냈어요';
  $('#plans').innerHTML = l.map((p, i) => `<li><label><input type="checkbox" data-plan="${sel}|${i}" ${p.d ? 'checked' : ''}><span>${esc(p.t)}</span></label><button type="button" data-del="${i}" aria-label="${esc(p.t)} 지우기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></li>`).join('') || '<li class="none">등록한 할 일이 없습니다</li>';
}
const savePlans = () => { store.set('plans', plans); drawCal(); drawBox() };
$('#cal').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { goDay(b.dataset.d); $(`[data-d="${sel}"]`).focus() } });
$('#cal').addEventListener('keydown', e => {
  const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('[data-d]'); if (!n || !b) return;
  e.preventDefault(); const d = new Date(b.dataset.d + 'T00:00'); d.setDate(d.getDate() + n); goDay(ymd(d)); $(`[data-d="${sel}"]`).focus();
});
$('#cal-now').onclick = () => { goDay(T); $(`[data-d="${T}"]`).focus() };
$$('[data-mv]').forEach(b => b.onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.mv, 1); drawCal() });
$('#plan-f').addEventListener('submit', e => { e.preventDefault(); const i = $('#plan-i'), v = i.value.trim(); if (!v) return i.focus(); (plans[sel] ||= []).push({ t: v, d: 0 }); i.value = ''; savePlans() });
$('#plans').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; plans[sel].splice(+b.dataset.del, 1); savePlans(); $('#plan-i').focus() });
document.addEventListener('change', e => {
  const c = e.target.dataset?.plan; if (!c) return;
  const [k, i] = c.split('|'); plans[k][i].d = +e.target.checked; savePlans(); $(`[data-plan="${c}"]`)?.focus({ preventScroll: true });
});

/* 메모: 저장하면 위에서부터 쌓이고, 누르면 다시 고칠 수 있다 */
let memos = store.get('memos', null), editing = -1;
if (!memos) { const old = store.get('memo', ''); memos = old ? [{ t: old, d: T }] : [{ t: '관리비 자동이체 날짜 바꾸기', d: T }, { t: '주말 전시 예매 확인, 2시 이후로', d: T }] }
const memoI = $('#memo');
function drawMemos() {
  $('#memo-n').textContent = memos.length ? `${memos.length}개` : '';
  $('#memo-s').textContent = editing < 0 ? '저장' : '수정'; $('#memo-x').hidden = editing < 0;
  $('#memo-l').innerHTML = memos.map((m, i) => { const [, mo, da] = m.d.split('-'); return `<li class="${i === editing ? 'on' : ''}"><button type="button" class="mt" data-m="${i}" title="눌러서 고치기"><span>${esc(m.t)}</span><time datetime="${esc(m.d)}">${m.d === T ? '오늘' : `${+mo}월 ${+da}일`}</time></button><button type="button" class="mx" data-mx="${i}" aria-label="메모 지우기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></li>` }).join('') || '<li class="none">저장한 메모가 없습니다</li>';
}
const fit = () => { memoI.style.height = 'auto'; memoI.style.height = Math.min(memoI.scrollHeight, 96) + 'px' };
function edit(i) { editing = i; memoI.value = i < 0 ? '' : memos[i].t; fit(); drawMemos(); memoI.focus({ preventScroll: true }) }
memoI.addEventListener('input', fit);
memoI.addEventListener('keydown', e => { if (e.isComposing) return; if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#memo-f').requestSubmit() } if (e.key === 'Escape' && editing >= 0) edit(-1) });
$('#memo-f').addEventListener('submit', e => {
  e.preventDefault(); const t = memoI.value.trim(); if (!t) return memoI.focus();
  toast(editing < 0 ? '메모를 저장했습니다' : '메모를 고쳤습니다');
  if (editing >= 0) memos.splice(editing, 1);
  memos.unshift({ t, d: T }); store.set('memos', memos); edit(-1); $('#memo-l').scrollTop = 0;
});
$('#memo-x').onclick = () => edit(-1);
$('#memo-l').addEventListener('click', e => {
  const x = e.target.closest('[data-mx]'), m = e.target.closest('[data-m]');
  if (m) edit(+m.dataset.m);
  if (x) { memos.splice(+x.dataset.mx, 1); store.set('memos', memos); edit(-1); toast('메모를 지웠습니다') }
});
drawMemos();
drawCal();

/* ── 로그인 칸: 숫자는 이 브라우저에 저장된 실제 값 ── */
const NID = 'https://nid.naver.com/';
function drawBox() {
  const ext = (p, t) => `<a href="${NID}${p}" target="_blank" rel="noopener">${t}</a>`;
  $('#login').innerHTML = logged
    ? `<div class="me"><span aria-hidden="true">예</span><p><b>예시 사용자</b>님<br><small>로그인한 화면의 예시입니다</small></p><button type="button" data-login="0">로그아웃</button></div>
      <ul class="cnt"><li><a href="#mine">남은 할 일<b>${(plans[T] || []).filter(p => !p.d).length}</b></a></li><li><a href="#shopping">찜<b>${likes.length}</b></a></li><li><a href="newsstand.html">구독<b>${subs.length}</b></a></li></ul>`
    : `<p>로그인하고 메일과 일정을 확인하세요</p><button type="button" class="lgn" data-login="1"><img src="images/icon/logo.png" width="147" height="31" alt="네이버"> 로그인</button>
      <div class="help">${ext('user2/help/idInquiry', '아이디 찾기')}${ext('user2/help/pwInquiry', '비밀번호 찾기')}${ext('nidregister.form', '회원가입')}</div>`;
}
$('#login').addEventListener('click', e => { const b = e.target.closest('[data-login]'); if (b) { setLogin(b.dataset.login === '1'); $('#login button').focus() } });
document.addEventListener('login', drawBox); drawBox();

/* ── 전체 서비스 ── */
$('#all').innerHTML = SORTED.map(s => `<li>${svcLink(s)}</li>`).join('');
