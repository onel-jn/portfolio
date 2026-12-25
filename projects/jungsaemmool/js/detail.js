/* 상품상세 : ?id=상품번호 (없으면 에센셜 스킨 누더 쿠션) */
const P = byId(param('id')) || byId(36), B = BRANDS[P.b];
const sale = P.s ? 0 : P.p; let qty = 1, opt = '';
document.title = P.n + ' | 정샘물뷰티';
const isNuder = P.id === 36;
/* 상세페이지 첫 화면의 큰 글자 */
const WORD = { 36: 'nuder', 2265905: 'luminous', 2263015: 'volume', 2131017: 'mool', 2261630: 'mool mist', 2232952: 'classic', 2232953: 'classic', 2257185: 'prep pad' }[P.id]
  || { BASE: 'base', LIP: 'lip', EYE: 'eye', SKINCARE: 'skincare', 'TOOL&ACC': 'tool', MEN: 'men', HAIR: 'hair' }[P.c];
const CUT = { 36: 'cut/cushion.png', 2261630: 'cut/mist.png', 2232952: 'cut/lipstick.png', 2257185: 'cut/prep.webp' }[P.id];
const gal = [[P.img, P.pos], ...(P.g || []).map(x => x.split('|'))];
const rel = [...PRODUCTS.filter(p => p.id !== P.id && !p.s && (isNuder ? /쿠션/.test(p.n) && p.c === 'BASE' && !/리필용/.test(p.n) : p.c === P.c)), ...PRODUCTS.filter(p => p.best && p.id !== P.id && p.c !== P.c && !p.s)].slice(0, 4);

const SHIP = `<h2>배송안내</h2><h3>배송 관련 유의사항</h3><ul>
<li>배송 마감 시간은 영업일 기준 1차 9시, 2차 14시입니다.</li><li>발송 전 주문취소는 상품준비 중일 때만 가능합니다. (배송준비 중 상태일 때는 주문취소가 불가합니다.)</li>
<li>결제금액이 30,000원 이상인 경우 무료배송, 30,000원 미만인 경우 2,500원입니다.</li><li>이용 택배사 : 우체국택배, 한진택배</li>
<li>주소가 명확하지 않은 경우 연락 없이 반송될 수 있으니 정확한 주소를 기입해주세요.</li><li>발송 마감 시간 이전 주문 건은 1~2일 배송됩니다. (단, 택배사 및 기타 사정으로 2~5일 정도 늦어질 수 있습니다.)</li></ul>
<h3>교환 및 반품 관련 유의사항</h3><ul><li>단순 변심, 구매 착오에 따른 교환/반품 신청은 상품을 공급받은 날로부터 7일 이내 가능합니다. (배송비 고객 부담)</li>
<li>상품불량 및 오배송에 따른 교환/반품 신청은 상품을 공급받은 날로부터 7일 이내 가능합니다. (배송비 당사 부담)</li>
<li>공급받은 상품이 사이트 내 제품정보와 다르거나 계약내용과 다르게 이행된 경우에는 공급받은 날부터 3개월 이내 교환/반품 신청을 할 수 있습니다. (배송비 당사 부담)</li>
<li>교환/반품은 마이페이지 내 교환/반품 메뉴를 통해서 직접 신청이 가능합니다.</li><li>사은품/증정품 등이 제공된 경우에는 상품과 함께 보내주셔야 합니다.</li>
<li>반품 회수지 : (17895) 경기도 평택시 중앙로 63 (비전동, 평택우체국) 사서함 100호</li><li>환불은 상품 회수가 된 시점으로부터 영업일 7일 이내에 진행됩니다.</li>
<li>고객의 실수로 분실 또는 훼손되었거나, 사용했거나, 시간이 오래 지나 상품의 가치가 떨어진 경우에는 교환/반품이 되지 않습니다.</li></ul>
<h3>불만처리 및 분쟁해결</h3><ul><li>교환/반품/환불 문의는 1:1 문의 게시판 또는 고객센터(080-816-7671)로 문의 바랍니다. 평일 10:00~17:00, 점심시간 12:00~13:00, 토·일·공휴일 휴무</li>
<li>품질보증 및 피해 보상에 관한 사항은 관련법률 및 공정거래위원회 고시 [소비자분쟁해결기준]에 따릅니다.</li></ul>`;
const INFO = isNuder ? [['내용물의 용량 또는 중량', '14g 2개입 (정품 1개, 리필 1개)'], ['제품 주요 사양', '모든 피부용'], ['사용기한 또는 개봉 후 사용기간', '개봉 후 12개월 이내 사용 권장'], ['사용방법', '적당량을 취한 후, 얼굴에 얇게 펴 바르고 가볍게 두드려 펴 발라줍니다.'], ['화장품제조업자 / 책임판매업자', '코스맥스㈜ / ㈜정샘물뷰티'], ['제조국', '한국'], ['기능성 화장품', '미백, 주름개선, 자외선 차단 (SPF50+ / PA+++)'], ['소비자상담 전화번호', '080-816-7671']]
  : [['상품명', P.n], ['화장품책임판매업자', '㈜정샘물뷰티'], ['소비자상담 전화번호', '080-816-7671'], ['용량, 사용기한, 전성분', '쇼핑몰 연동 시 상품별 정보가 표시됩니다.']];

const TAB = [
  ['상세페이지', '', `
    <section class="s1${CUT ? '' : ' box'}"><p class="big" data-fit=".62" aria-hidden="true" style="margin:0;max-width:none;font-size:20vw;line-height:.86;letter-spacing:-.055em;font-weight:300"><span>${WORD}</span></p>
      <figure${CUT && !isNuder ? ' style="max-width:560px"' : ''}><img src="${IMG}${CUT || P.img}" alt="${P.n}"></figure>
      <p>${isNuder ? '타고난 피부처럼 맑은 윤광을 더해주는 내추럴 커버 쿠션' : P.d || short(P.n)}</p></section>
    ${isNuder ? `<section class="s2"><img src="${IMG}sub_top_jsm_01.jpg" alt="쿠션 위로 흐르는 파운데이션"><div class="wrap s3"><div><b>SPF50+</b><span>PA+++ 자외선 차단 기능성</span></div><div><b>14g × 2</b><span>정품 1개, 리필 1개 구성</span></div><div><b>9 Shades</b><span>페어부터 미디엄딥까지. 미백, 주름개선 기능성</span></div></div></section>` : ''}
    <section class="sec wrap"><div class="sec-hd"><h2 class="tt">${isNuder ? '쿠션 더 보기' : '함께 보면 좋은 제품'}</h2><a class="more" href="list.html?brand=${P.b}">전체 보기${ICON.arrow}</a></div><div class="rel">${rel.map(p => card(p)).join('')}</div></section>`],
  ['리뷰', P.r ? P.r.toLocaleString() : '', `<div class="pan"><h2>리뷰</h2>${P.r ? `<div class="rv"><b>${P.r.toLocaleString()}</b><span>개의 리뷰가 등록되어 있어요</span></div>` : ''}<div class="ph"><b>리뷰 목록 영역</b>쇼핑몰 연동 시 실제 구매 리뷰가 표시됩니다.</div></div>`],
  ['배송안내', '', `<div class="pan">${SHIP}</div>`],
  ['상품문의', isNuder ? '1,372' : '', `<div class="pan"><h2>상품문의</h2><p style="margin-bottom:24px;color:var(--sub)">상품에 관한 문의만 받고 있습니다. 그 외 문의는 1:1 게시판 혹은 고객센터로 문의 바랍니다.</p><div class="ph"><b>상품문의 목록 영역</b>쇼핑몰 연동 시 문의 내역이 표시됩니다.</div><p style="margin-top:20px"><button class="btn line-btn" data-soon="문의 작성은 쇼핑몰 연동 후 연결됩니다">문의 남기기</button></p></div>`],
  ['상품정보고시', '', `<div class="pan"><h2>상품정보고시</h2><dl>${INFO.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`]
];

$('#main').innerHTML = `
<div class="d-top">
  <div class="d-g">${gal.map(([s, pos], i) => `<img src="${IMG}${s}" alt="${i ? '' : P.n}"${pos ? ` style="object-position:${pos}"` : ''}>`).join('')}</div>
  <div class="d-info">
    <nav class="crumb" aria-label="위치"><a href="list.html?brand=${P.b}">${B.n}</a><i class="sl"></i><a href="list.html?brand=${P.b}&cat=${encodeURIComponent(P.c)}">${P.c}</a></nav>
    <h1>${P.n}</h1>${P.en ? `<p class="en">${P.en}</p>` : ''}
    <p class="ds">${isNuder ? '타고난 피부처럼 맑은 윤광을 더해주는 내추럴 커버 쿠션<br>미백, 주름개선, 자외선 차단(SPF50+ / PA+++) 기능성 화장품' : P.d}</p>
    <div class="d-pr">${price(P).replace(/<\/?b[^>]*>/g, '')}${P.s ? '' : '<small>2% 적립</small>'}</div>
    ${P.opt ? `<fieldset class="opt"><legend>컬러</legend><div>${P.opt.map(o => `<label><input type="radio" name="opt" value="${o}"><span>${o}</span></label>`).join('')}</div><p class="opt-msg" id="om" role="alert"></p></fieldset>` : ''}
    ${P.s ? `<div class="d-buy"><button class="btn" style="grid-column:1/3" disabled>품절된 상품입니다</button><button class="w" data-wish="${P.id}" aria-label="찜하기" aria-pressed="${store.get('jsm-wish', []).includes(P.id)}">${ICON.heart}</button></div>` : `
    <div class="d-sum"><span class="qty"><button id="qm" aria-label="수량 줄이기">−</button><b id="qn" aria-live="polite">1</b><button id="qp" aria-label="수량 늘리기">+</button></span><p>총 상품 금액<b id="qt">${won(sale)}</b></p></div>
    <div class="d-buy"><button class="btn line-btn" id="add">장바구니</button><button class="btn" id="buy">바로구매</button><button class="w" data-wish="${P.id}" aria-label="찜하기" aria-pressed="${store.get('jsm-wish', []).includes(P.id)}">${ICON.heart}</button></div>
    <div class="d-pay"><button data-soon="카카오 간편구매는 쇼핑몰 연동 후 연결됩니다">카카오 간편구매</button><button data-soon="네이버페이는 쇼핑몰 연동 후 연결됩니다">N pay 구매</button></div>
    <button class="btn line-btn" style="width:100%;margin-top:6px" data-soon="선물하기는 쇼핑몰 연동 후 연결됩니다">선물하기</button>`}
    <dl class="d-dl"><div><dt>배송비</dt><dd>2,500원 (30,000원 이상 무료배송)</dd></div><div><dt>배송기간</dt><dd>영업일 14시 이전 주문 시 1~2일</dd></div><div><dt>신규가입</dt><dd><a href="${LOGIN}" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">가입하고 최대 혜택 받기</a></dd></div></dl>
  </div>
</div>
<div class="d-tab" role="tablist" aria-label="상품 정보">${TAB.map(([t, n], i) => `<button role="tab" id="t${i}" aria-controls="dp">${t}${n ? `<small>${n}</small>` : ''}</button>`).join('')}</div>
<div id="dp" role="tabpanel"></div>`;

function tab(i, move) {
  $$('.d-tab button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  $('#dp').innerHTML = TAB[i][2]; $('#dp').setAttribute('aria-labelledby', 't' + i); fit();
  if (move) { const y = $('.d-top').getBoundingClientRect().bottom + scrollY; if (scrollY > y) scrollTo(0, y + 60); }
}
$('.d-tab').onclick = e => { const b = e.target.closest('button'); if (b) tab(+b.id.slice(1), 1); };
$('.d-tab').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const i = (+document.activeElement.id.slice(1) + d + 5) % 5; tab(i, 1); $('#t' + i).focus(); };
tab(0);

if (!P.s) {
  const q = n => { qty = Math.max(1, qty + n); $('#qn').textContent = qty; $('#qt').textContent = won(sale * qty); };
  $('#qm').onclick = () => q(-1); $('#qp').onclick = () => q(1);
  $$('[name=opt]').forEach(r => r.onchange = () => { opt = r.value; $('#om').textContent = ''; });
  const ok = () => { if (P.opt && !opt) { $('#om').textContent = '컬러를 선택해 주세요.'; $('[name=opt]').focus(); return false; } return true; };
  $('#add').onclick = () => { if (ok()) { addCart(P.id, opt, qty); toast('장바구니에 담았어요'); } };
  $('#buy').onclick = () => { if (ok()) { addCart(P.id, opt, qty); openLayer('cart'); } };
}
