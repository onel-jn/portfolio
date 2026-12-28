const term = (new URLSearchParams(location.search).get('q') || '').trim(), out = $('#out');
Q.value = term; clr.hidden = !term;
document.title = (term ? term + ' 검색' : '검색') + ' · 네이버 리뉴얼 시안';
const r = find(term);
const parts = [
  ['서비스', r.svc, l => `<ul class="res-svc">${l.map(s => `<li>${svcLink(s)}<p>${s.verb}</p></li>`).join('')}</ul>`],
  ['쇼핑', r.shop, l => `<ul class="shop flat">${l.map(shopCard).join('')}</ul>`],
  ['뉴스 (예시 제목)', r.news, l => `<ul class="nlist">${l.map(n => `<li><span>${n.c}</span>${n.t}</li>`).join('')}</ul>`],
  ['언론사', r.press, l => `<ul class="logos">${l.map(p => `<li><a href="newsstand.html?p=${encodeURIComponent(p.name)}">${pressLogo(p)}</a></li>`).join('')}</ul>`]
].filter(p => p[1].length);
const chips = `<div class="try">${TRY.map(t => `<a href="${goURL(t)}">${t}</a>`).join('')}</div>`;
out.innerHTML = !term ? `<h1>찾을 말을 적어 주세요</h1>${chips}`
  : !r.ans && !parts.length ? `<img src="images/icon/bird.png" width="96" height="95" alt=""><h1>‘${esc(term)}’에 맞는 결과가 없습니다</h1><p>이 시안에는 정해진 자료만 들어 있습니다. 아래 검색어로 살펴보세요.</p>${chips}`
    : `<h1 class="vh">${esc(term)} 검색 결과</h1>${r.ans ? `<section class="big"><h2>${esc(r.ans.k)}</h2><strong>${esc(r.ans.big)}</strong><p>${esc(r.ans.sub)}</p></section>` : ''}`
      + parts.map(([t, l, f]) => `<section class="grp"><h2>${t}</h2>${f(l)}</section>`).join('');
