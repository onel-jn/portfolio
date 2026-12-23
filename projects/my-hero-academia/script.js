/* ---------- 내용 ---------- */
const SEASONS = [
  ["1기", 13, "2016.04.03 – 2016.06.26", "올마이트와 만난 이즈쿠가 힘을 이어받고 유에이 고교에 입학합니다."],
  ["2기", 25, "2017.04.01 – 2017.09.30", "전국이 지켜보는 체육대회와 직장 체험. 토도로키가 자신의 불꽃과 마주합니다."],
  ["3기", 25, "2018.04.07 – 2018.09.29", "숲속 합숙이 습격당하고, 한 시대를 떠받치던 히어로가 마지막 힘을 씁니다."],
  ["4기", 25, "2019.10.12 – 2020.04.04", "인턴으로 나선 이즈쿠가 소녀 에리를 구하기 위해 야쿠자 조직에 맞섭니다."],
  ["5기", 25, "2021.03.27 – 2021.09.25", "A반과 B반의 합동 훈련. 이어받은 힘에 숨은 또 다른 개성이 깨어납니다."],
  ["6기", 25, "2022.10.01 – 2023.03.25", "히어로와 빌런의 전면전. 모두를 지키려던 이즈쿠는 홀로 학교를 떠납니다."],
  ["7기", 21, "2024.05.04 – 2024.10.12", "흩어진 전장에서 최종 결전이 시작됩니다."],
  ["FINAL", 11, "2025.10.04 – 2025.12.13", "마지막 싸움과 그 이후. 모두가 최고의 히어로가 되는 이야기가 끝을 맺습니다."],
];
const PEOPLE = [
  ["미도리야 이즈쿠", "원 포 올", "무개성으로 태어났지만 누구보다 히어로를 동경한 소년. 생각보다 몸이 먼저 움직이고, 노트에는 히어로 분석이 빼곡합니다.", "야마시타 다이키"],
  ["바쿠고 카츠키", "폭파", "이즈쿠의 소꿉친구이자 라이벌. 지는 것을 견디지 못하는 재능파로, 완전한 승리만을 바랍니다.", "오카모토 노부히코"],
  ["우라라카 오챠코", "무중력", "손끝으로 만진 것의 무게를 없앱니다. 밝고 소탈하며, 부모님을 돕고 싶어 히어로를 꿈꿉니다.", "사쿠라 아야네"],
  ["토도로키 쇼토", "반랭반열", "오른쪽으로 얼리고 왼쪽으로 태웁니다. 아버지에게 물려받은 불꽃을 자신의 것으로 받아들여 갑니다.", "카지 유키"],
  ["이이다 텐야", "엔진", "종아리의 엔진으로 달리는 A반의 원칙주의자. 히어로인 형을 존경하며 그 이름을 잇습니다.", "이시카와 카이토"],
  ["올마이트", "원 포 올", "존재만으로 범죄를 억누르던 평화의 상징. 이즈쿠에게 힘을 물려주고 스승이 됩니다.", "미야케 켄타"],
];
// trailer: 유튜브 영상 ID를 넣으면 패널을 꽉 채워 자동 재생됩니다 (포스터 대신 표시)
const MOVIES = [
  { year: "2018", title: "두 명의 히어로", trailer: "qWHWtUI8RbI", date: "2018년 8월 일본 개봉", by: "감독 나가사키 켄지", text: "과학자들의 인공섬에 초대받은 이즈쿠와 올마이트. 스승의 젊은 시절을 아는 사람들을 만나고, 섬을 점거한 빌런에 함께 맞섭니다.", bg: "#ffd21f", ln: "#e0202b", fg: "#13211b" },
  { year: "2019", title: "히어로즈 라이징", date: "2019년 12월 일본 개봉", by: "감독 나가사키 켄지", text: "프로 히어로가 없는 외딴섬을 A반이 지킵니다. 도움을 청할 수 없는 곳에서 강력한 빌런이 섬의 아이들을 노립니다.", bg: "#13211b", ln: "#e0202b", fg: "#ffffff" },
  { year: "2021", title: "월드 히어로즈 미션", trailer: "xgjRgC5jBEg", date: "2021년 8월 일본 개봉", by: "감독 나가사키 켄지", text: "개성을 없애려는 조직에 맞서 전 세계 히어로가 움직입니다. 누명을 쓴 이즈쿠는 낯선 나라에서 한 소년과 도망길에 오릅니다.", bg: "#cfddd4", ln: "#007a53", fg: "#13211b" },
  { year: "2024", title: "유어 넥스트", trailer: "eEH4lKpFZTQ", date: "2024년 8월 일본 개봉", by: "감독 오카무라 텐사이", text: "결전을 앞둔 황폐한 거리에 거대한 요새가 나타납니다. 스스로 새로운 상징이라 말하는 남자 앞에 A반이 섭니다.", bg: "#007a53", ln: "#4dbd92", fg: "#ffffff" },
  { year: "신작", title: "극장판 나의 히어로 아카데미아", date: "개봉일 미정", by: "감독 나가사키 켄지, 제작 총지휘 호리코시 코헤이", text: "만화에서도 TV에서도 다루지 않은 그 뒤의 유에이 생활. 이즈쿠에게서 물려받은 힘이 완전히 사라지는 순간을 그립니다.", bg: "#e0202b", ln: "#ffd21f", fg: "#ffffff" },
];

const TAU = Math.PI * 2, clamp = v => Math.max(0, Math.min(1, v));

/* ---------- 이미지: images 폴더에 넣고 아래 목록에 파일명을 추가하면 표시 ---------- */
const IMAGES = ["character-1.jpg", "character-2.jpg", "character-3.jpg", "character-4.jpg", "character-5.jpg", "character-6.jpg"];
function loadImage(name, alt, done) {
  const file = IMAGES.find(f => f.replace(/\.\w+$/, "") === name);
  if (!file) return;
  const im = new Image();
  im.alt = alt;
  im.onload = () => done(im);
  im.src = `images/${file}`;
}
const $ = (s, r = document) => r.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const key = $(".key");
loadImage(key.dataset.img, key.dataset.alt, im => { key.append(im); key.hidden = false; });

/* ---------- 시즌 ---------- */
let first = 1, picked = false;
const seasons = SEASONS.map((s, k) => {
  const from = first, to = first + s[1] - 1;
  first = to + 1;
  const b = document.createElement("button");
  b.style.setProperty("--n", s[1]);
  b.setAttribute("aria-label", `${s[0]}, ${s[1]}화`);
  b.innerHTML = `<span class="ticks">${Array.from({ length: s[1] }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span><b>${s[0]}</b>`;
  b.onclick = () => {
    if (pinned()) jump($(".seasons"), to / 170);
    else { picked = true; showEpisode(to); }
  };
  $(".strip").append(b);
  return { b, from, to, s };
});
const ticks = [...document.querySelectorAll(".strip i")];
let shownEp = -1, shownSeason = null;
function showEpisode(n) {
  if (n === shownEp) return;
  shownEp = n;
  ticks.forEach((t, i) => t.classList.toggle("on", i < n));
  $(".count b").textContent = n;
  const q = seasons.find(x => n <= x.to) || seasons[7];
  if (q === shownSeason) return;
  shownSeason = q;
  seasons.forEach(x => x.b.setAttribute("aria-pressed", x === q));
  $(".detail h3").textContent = q.s[0] === "FINAL" ? "FINAL SEASON" : `제${q.s[0]}`;
  $(".detail .desc").textContent = q.s[3];
  $(".detail .air").textContent = q.s[2];
  $(".detail .eps").textContent = `${q.from}화 – ${q.to}화, 총 ${q.s[1]}화`;
}

/* ---------- 개성 체험: 도형과 글자로 만든 세 가지 실험 ---------- */
const play = $(".play"), pc = $("canvas", play), g = pc.getContext("2d");
const act = $(".act", play), edge = $(".edge", play), range = $("input", edge);
const MODES = [
  { word: "폭파", tip: "아무 곳이나 눌러 보세요. 누른 자리에서 터집니다.", act: "가운데서 터뜨리기" },
  { word: "무중력", tip: "만지면 무게가 사라집니다. 하나씩 띄워 보세요.", act: "모두 내려놓기" },
  { word: "반랭반열", tip: "좌우로 움직여 보세요. 경계가 따라옵니다.", act: "" },
];
let mode = 0, PW = 0, PH = 0, playOn = false, playLast = 0, letters = [], shards = [], rings = [], bodies = [], split = .5, splitTo = .5, shake = 0, greeted = false;
const rnd = (a, b) => a + Math.random() * (b - a);
const wordSize = () => Math.min(PW / (MODES[mode].word.length * .98 + .3), PH * .46);

function setupPlay() {
  const d = Math.min(devicePixelRatio || 1, 2);
  PW = play.clientWidth; PH = play.clientHeight;
  pc.width = PW * d; pc.height = PH * d; g.setTransform(d, 0, 0, d, 0, 0);
  const w = MODES[mode].word, f = wordSize(), x0 = PW / 2 - (w.length - 1) * f * .49;
  letters = [...w].map((t, i) => ({ t, hx: x0 + i * f * .98, hy: PH * .5, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }));
  shards = []; rings = []; bodies = [];
  if (mode === 1) {
    const base = Math.min(PW * .13, PH * .15), add = (o, i) => bodies.push({ ...o, x: rnd(o.s, PW - o.s), y: calm.matches ? floor() - o.s : -80 - i * 90, vx: rnd(-40, 40), vy: 0, r: rnd(-.4, .4), vr: rnd(-1, 1), free: false });
    [...w].forEach((t, i) => add({ t, s: base * 1.05 }, i));
    ["#e0202b", "#007a53", "#ffd21f", "#13211b", "#ffffff", "#e0202b", "#007a53", "#ffd21f"].forEach((color, i) => add({ color, kind: i % 3, s: base * [.62, .5, .78, .42][i % 4] }, i + 3));
  }
}
const floor = () => PH - (PW > 800 ? 104 : 150);
function setMode(k) {
  mode = k; play.dataset.mode = k; greeted = k !== 0;
  document.querySelectorAll(".modes button").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
  $(".play-foot p").textContent = MODES[k].tip;
  act.textContent = MODES[k].act; act.hidden = !MODES[k].act; edge.hidden = k !== 2;
  setupPlay(); onScroll(); kick();
}
function blast(x, y) {
  const n = 90, F = Math.hypot(PW, PH);
  rings.push({ x, y, r: 0, a: 1 });
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU), v = rnd(200, 1500);
    shards.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, s: rnd(6, 34), r: a, vr: rnd(-9, 9), life: rnd(.5, 1.3), color: ["#ffd21f", "#e0202b", "#ffffff", "#ff8a1f"][i % 4] });
  }
  letters.forEach(l => {
    const dx = l.hx + l.x - x, dy = l.hy + l.y - y, d = Math.hypot(dx, dy) || 1, f = 2600 * Math.max(.15, 1 - d / F);
    l.vx += dx / d * f; l.vy += dy / d * f; l.vr += rnd(-7, 7);
  });
  shake = 1; kick();
}
function glyph(t, x, y, r, f, color) {
  g.save(); g.translate(x, y); g.rotate(r); g.font = `400 ${f}px Gasoek, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(t, 0, f * .04); g.restore();
}
const DRAW = [
  dt => {
    g.fillStyle = "#13211b"; g.fillRect(-40, -40, PW + 80, PH + 80);
    rings = rings.filter(o => o.a > 0);
    rings.forEach(o => { o.r += dt * 1500; o.a -= dt * 1.7; g.globalAlpha = Math.max(0, o.a); g.lineWidth = 60 * Math.max(0, o.a) + 2; g.strokeStyle = "#ffd21f"; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.stroke(); });
    g.globalAlpha = 1;
    letters.forEach(l => {
      l.vx += (-l.x * 90 - l.vx * 8) * dt; l.vy += (-l.y * 90 - l.vy * 8) * dt; l.vr += (-l.r * 90 - l.vr * 8) * dt;
      l.x += l.vx * dt; l.y += l.vy * dt; l.r += l.vr * dt;
      glyph(l.t, l.hx + l.x, l.hy + l.y, l.r, wordSize(), "#e0202b");
    });
    shards = shards.filter(o => o.life > 0);
    shards.forEach(o => {
      o.life -= dt; o.vy += 1100 * dt; o.vx *= 1 - dt * 1.2; o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt;
      const s = o.s * Math.min(1, o.life * 2.5);
      g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.fillStyle = o.color; g.beginPath(); g.moveTo(s, 0); g.lineTo(-s * .6, s * .5); g.lineTo(-s * .4, -s * .6); g.fill(); g.restore();
    });
  },
  (dt, t) => {
    g.fillStyle = "#cfddd4"; g.fillRect(0, 0, PW, PH);
    g.fillStyle = "#13211b"; g.fillRect(0, floor(), PW, 3);
    bodies.forEach((o, i) => {
      if (o.free) {
        o.vy += ((Math.sin(t * .7 + i * 2) * 46 - (o.y > PH * .55 ? 90 : o.y < PH * .28 ? -60 : 0)) - o.vy) * dt * 1.4;
        o.vx += (Math.cos(t * .5 + i) * 34 - o.vx) * dt; o.vr += (.35 * (i % 2 ? 1 : -1) - o.vr) * dt;
      } else o.vy += 1700 * dt;
      o.x += o.vx * dt; o.y += o.vy * dt; o.r += o.vr * dt;
      const m = o.s * .95;
      if (o.x < m) { o.x = m; o.vx = Math.abs(o.vx) * .6; } if (o.x > PW - m) { o.x = PW - m; o.vx = -Math.abs(o.vx) * .6; }
      if (o.y > floor() - m) { o.y = floor() - m; o.vy = o.vy > 90 ? -o.vy * .38 : 0; o.vx *= .9; o.vr *= .8; if (!o.free && !o.vy) o.r *= .9; }
      if (o.free && o.y < 150 + m) o.vy += 200 * dt;
    });
    // 서로 겹치지 않게 밀어냅니다
    for (let a = 0; a < bodies.length; a++) for (let b = a + 1; b < bodies.length; b++) {
      const A = bodies[a], B = bodies[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, over = (A.s + B.s) * .95 - d;
      if (over > 0 && A.y > 0 && B.y > 0) {
        const nx = dx / d, ny = dy / d, v = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
        A.x -= nx * over / 2; A.y -= ny * over / 2; B.x += nx * over / 2; B.y += ny * over / 2;
        if (v < 0) { const j = v * .65; A.vx += nx * j; A.vy += ny * j; B.vx -= nx * j; B.vy -= ny * j; }
      }
    }
    bodies.forEach(o => {
      if (o.t) return glyph(o.t, o.x, o.y, o.r, o.s * 2, "#13211b");
      g.save(); g.translate(o.x, o.y); g.rotate(o.r); g.fillStyle = o.color; g.beginPath();
      if (o.kind === 0) g.arc(0, 0, o.s, 0, TAU); else if (o.kind === 1) g.rect(-o.s * .85, -o.s * .85, o.s * 1.7, o.s * 1.7); else { g.moveTo(0, -o.s); g.lineTo(o.s * .95, o.s * .75); g.lineTo(-o.s * .95, o.s * .75); }
      g.fill(); g.restore();
    });
  },
  (dt, t) => {
    split += (splitTo - split) * Math.min(1, dt * 9);
    const x = PW * split, f = wordSize();
    g.save(); g.beginPath(); g.rect(0, 0, x, PH); g.clip();
    g.fillStyle = "#dff1f6"; g.fillRect(0, 0, PW, PH);
    // 아래에서 솟는 결정
    for (let i = 0; i < 26; i++) {
      const w = PW / 15, cxp = i * PW / 25, hh = PH * (.16 + .34 * Math.abs(Math.sin(i * 12.9))) * (.35 + .65 * split * 1.4), lean = Math.sin(i * 7.1) * w * .8;
      g.fillStyle = i % 2 ? "#a7d8e6" : "#c4e6ef"; g.beginPath(); g.moveTo(cxp - w / 2, PH); g.lineTo(cxp + lean, PH - hh); g.lineTo(cxp + w / 2, PH); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(cxp - w * .05, PH); g.lineTo(cxp + lean, PH - hh); g.lineTo(cxp + w * .14, PH); g.fill();
    }
    letters.forEach(l => glyph(l.t, l.hx, l.hy, 0, f, "#13211b"));
    g.restore();
    g.save(); g.beginPath(); g.rect(x, 0, PW - x, PH); g.clip();
    g.fillStyle = "#e0202b"; g.fillRect(0, 0, PW, PH);
    [["#ff6a1f", .46, 1.1], ["#ffd21f", .28, 1.7]].forEach(([color, top, sp2], k) => {
      g.fillStyle = color; g.beginPath(); g.moveTo(0, PH);
      const n = 22, w = PW / n;
      for (let i = 0; i <= n; i++) {
        const p = PH * top * (.5 + .5 * Math.sin(i * 2.4 + t * sp2 * 2 + k)) * (.35 + .65 * (1 - split) * 1.4);
        g.quadraticCurveTo(i * w - w * .1, PH - p * .35, i * w + Math.sin(t * 3 + i) * w * .25, PH - p - 30);
        g.quadraticCurveTo(i * w + w * .1, PH - p * .3, i * w + w * .5, PH - 26);
      }
      g.lineTo(PW, PH); g.fill();
    });
    letters.forEach((l, i) => glyph(l.t, l.hx, l.hy + (calm.matches ? 0 : Math.sin(t * 5 + i) * 4), 0, f, "#ffffff"));
    g.restore();
    g.fillStyle = "#13211b"; g.fillRect(x - 3, 0, 6, PH);
  },
];
let playRun = false;
function playFrame(now) {
  const dt = Math.max(0, Math.min((now - playLast) / 1000, .033)); playLast = now;
  g.save();
  if (shake > 0 && !calm.matches) { shake -= dt * 3; g.translate(rnd(-14, 14) * Math.max(0, shake), rnd(-14, 14) * Math.max(0, shake)); }
  DRAW[mode](dt, calm.matches ? 1 : now / 1000);
  g.restore();
  if (playOn) requestAnimationFrame(playFrame); else playRun = false;
}
function kick() { if (!playRun) { playRun = true; playLast = performance.now(); requestAnimationFrame(playFrame); } }
function touchPlay(e, down) {
  const o = pc.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top;
  if (mode === 0 && down) blast(x, y);
  if (mode === 1) bodies.forEach(b => { if (!b.free && Math.hypot(b.x - x, b.y - y) < b.s * 1.15) { b.free = true; b.vy = -260; b.vx += rnd(-60, 60); b.vr = rnd(-1.5, 1.5); } });
  if (mode === 2) { splitTo = clamp(x / PW); range.value = splitTo * 100; }
}
pc.addEventListener("pointerdown", e => touchPlay(e, true));
pc.addEventListener("pointermove", e => touchPlay(e, false));
act.onclick = () => { if (mode === 0) blast(PW / 2, PH * .5); else bodies.forEach(b => { b.free = false; }); };
range.oninput = () => { splitTo = range.value / 100; };
document.querySelectorAll(".modes button").forEach((b, i) => { b.onclick = () => setMode(i); });
new IntersectionObserver(([e]) => { playOn = e.isIntersecting; if (playOn) kick(); }).observe(play);
new IntersectionObserver(([e]) => { if (e.isIntersecting && !greeted && !calm.matches) { greeted = true; setTimeout(() => { if (mode === 0) blast(PW * .5, PH * .52); }, 250); } }, { threshold: .7 }).observe(play);

/* ---------- 인물 ---------- */
const cast = PEOPLE.map(([name, quirk, text, voice], k) => {
  const fig = document.createElement("figure"), b = document.createElement("button");
  fig.innerHTML = `<b aria-hidden="true">${quirk.replaceAll(" ", "<br>")}</b>`;
  loadImage(`character-${k + 1}`, name, im => fig.append(im));
  $(".portrait").append(fig);
  b.textContent = name;
  b.onclick = () => showPerson(k);
  $(".names").append(b);
  return { fig, b, quirk, text, voice };
});
let person = -1;
function showPerson(k) {
  if (k === person) return;
  cast.forEach((p, i) => {
    p.fig.classList.toggle("was", i === person);
    p.fig.classList.toggle("now", i === k);
    p.fig.setAttribute("aria-hidden", i !== k);
    p.b.setAttribute("aria-pressed", i === k);
  });
  person = k;
  $(".b-text").textContent = cast[k].text;
  $(".b-meta").textContent = `개성 ${cast[k].quirk}, 목소리 ${cast[k].voice}`;
}
showPerson(0);

/* ---------- 어디부터 볼까 (*는 극장판) ---------- */
const ROUTES = [
  ["처음이에요", ["1기", "2기", "*두 명의 히어로", "3기"], "1기는 13화로 짧아서 부담 없이 시작하기 좋습니다. 3기까지 보면 이 작품이 어떤 이야기인지 충분히 알 수 있습니다."],
  ["전부 볼래요", ["1기", "2기", "*두 명의 히어로", "3기", "4기", "*히어로즈 라이징", "5기", "*월드 히어로즈 미션", "6기", "7기", "*유어 넥스트", "FINAL"], "TV 시리즈 170화와 극장판 네 편을 공개 순서에 가깝게 이었습니다. 극장판은 본편 사이에 넣어 보면 흐름이 자연스럽습니다."],
  ["극장판만 볼래요", ["*두 명의 히어로", "*히어로즈 라이징", "*월드 히어로즈 미션", "*유어 넥스트"], "네 편 모두 극장판만의 이야기입니다. 다만 유어 넥스트는 본편의 마지막 결전 직전이 배경이라 마지막에 보는 편이 좋습니다."],
];
const picks = ROUTES.map(([label, list, note]) => {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = () => {
    picks.forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".route ol").innerHTML = list.map((t, i) => `<li style="--i:${i}"${t[0] === "*" ? ' class="film"' : ""}>${t.replace("*", "")}</li>`).join("");
    $(".route p").textContent = note;
  };
  $(".picks").append(b);
  return b;
});
picks[0].click();

/* ---------- 극장판: 누르면 펼쳐지는 패널, 작품마다 다른 추상 그래픽 ---------- */
// 각 함수는 (붓, 너비, 높이, 시간(초), 작품 정보, 펼침 정도 0~1)을 받습니다.
const SCENES = [
  // 서로를 도는 두 원
  (c, w, h, t, m, o) => {
    const R = h * (.2 + o * .08), d = R * (.55 + .4 * Math.sin(t * .7)), x = w * (.5 + o * .2), y = h * .4;
    const p = [[x + Math.cos(t * .5) * d, y + Math.sin(t * .5) * d], [x - Math.cos(t * .5) * d, y - Math.sin(t * .5) * d]];
    c.fillStyle = m.ln; c.beginPath(); c.arc(...p[0], R, 0, TAU); c.fill();
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(...p[1], R, 0, TAU); c.fill();
    c.save(); c.clip(); c.fillStyle = m.fg; c.beginPath(); c.arc(...p[0], R, 0, TAU); c.fill(); c.restore();
  },
  // 솟아오르는 기둥
  (c, w, h, t, m, o) => {
    const s = 34, n = Math.ceil(w / s) + 1;
    for (let i = 0; i < n; i++) {
      const v = .5 + .5 * Math.sin(i * .55 - t * 1.6), top = h * (.5 - v * .3 - (i / n) * .2 * o);
      const g = c.createLinearGradient(0, top, 0, top + h * .36);
      g.addColorStop(0, m.ln); g.addColorStop(1, m.bg);
      c.fillStyle = g; c.fillRect(i * s, top, s - 8, h * .5);
    }
  },
  // 점으로 된 구
  (c, w, h, t, m, o) => {
    const R = h * (.26 + o * .1), x = w * (.5 + o * .2), y = h * .4; c.fillStyle = m.ln;
    for (let la = -80; la <= 80; la += 10) {
      const f = la * Math.PI / 180, r = Math.cos(f), n = Math.max(4, Math.round(38 * r));
      for (let k = 0; k < n; k++) {
        const a = k / n * TAU + t * .35, z = Math.cos(a) * r;
        c.globalAlpha = z > 0 ? 1 : .22;
        c.beginPath(); c.arc(x + Math.sin(a) * r * R, y + Math.sin(f) * R, 1.6 + (z + 1) * 1.9, 0, TAU); c.fill();
      }
    }
    c.globalAlpha = 1;
  },
  // 다음, 또 다음으로 이어지는 틀
  (c, w, h, t, m, o) => {
    const x = w * (.5 + o * .2), y = h * .4; c.strokeStyle = m.ln;
    for (let i = 0; i < 11; i++) {
      const k = (i + t * .55) % 11 / 11, s = h * .95 * k * k + 6;
      c.save(); c.translate(x, y); c.rotate(k * 1.1 + t * .06); c.globalAlpha = Math.min(1, (1 - k) * 2.2); c.lineWidth = 2 + k * 20;
      c.strokeRect(-s / 2, -s / 2, s, s); c.restore();
    }
  },
  // 흩어지며 사라지는 불씨
  (c, w, h, t, m, o) => {
    const x = w * (.5 + o * .2), y = h * .5;
    for (let i = 0; i < 150; i++) {
      const q = i * 137.508 * Math.PI / 180, k = (Math.abs(Math.sin(i * 91.7) * 4375.5) + t * .09) % 1, d = k * h * .5;
      c.globalAlpha = 1 - k; c.fillStyle = i % 4 ? m.ln : m.fg;
      c.beginPath(); c.arc(x + Math.cos(q) * d * .8, y + Math.sin(q) * d - k * k * h * .22, 13 * (1 - k) + 1, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
  },
];
const panels = MOVIES.map((m, k) => {
  const li = document.createElement("li");
  li.className = "panel";
  li.style.cssText = `--bg:${m.bg};--fg:${m.fg}`;
  li.innerHTML = `<canvas aria-hidden="true"></canvas>
    <h3><button aria-controls="film-${k}"><span class="yr">${m.year}</span><span class="ttl">${m.title}</span></button></h3>
    <div class="info" id="film-${k}"><div class="in"><p>${m.text}</p><p class="meta">${m.date}<br>${m.by}</p></div></div>`;
  if (m.trailer) addTrailer(li, m);
  else loadImage(`movie-${k + 1}`, `${m.title} 포스터`, im => { im.className = "shot"; li.append(im); li.classList.add("has-shot"); });
  $(".reel").append(li);
  const p = { li, cv: $("canvas", li), m, scene: SCENES[k], o: 0, open: false };
  p.ctx = p.cv.getContext("2d");
  li.addEventListener("click", () => pickFilm(p));
  $("button", li).addEventListener("focus", e => { if (e.target.matches(":focus-visible")) pickFilm(p); });
  return p;
});
function addTrailer(li, m) {
  const box = document.createElement("div"), ui = document.createElement("div");
  box.className = "trailer"; ui.className = "trailer-ui";
  const local = location.protocol === "file:"; // 파일을 직접 열면 유튜브가 페이지 안 재생을 막습니다
  ui.innerHTML = `<button class="sound" hidden>소리 켜기</button>${local ? "<span>웹 서버로 열면 여기서 재생됩니다</span>" : ""}<a href="https://www.youtube.com/watch?v=${m.trailer}" target="_blank" rel="noopener">유튜브에서 예고편 보기</a>`;
  ui.addEventListener("click", e => e.stopPropagation());
  const sound = $(".sound", ui);
  let frame = null, timer = 0, muted = true, seen = false;
  const send = func => frame?.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "https://www.youtube.com");
  function play() {
    if (frame) return;
    // 브라우저는 소리 없는 영상만 자동 재생을 허용하므로 음소거로 시작합니다
    const q = new URLSearchParams({ autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: m.trailer, playsinline: 1, rel: 0, enablejsapi: 1, origin: location.origin });
    frame = document.createElement("iframe");
    frame.src = `https://www.youtube.com/embed/${m.trailer}?${q}`;
    frame.title = `${m.title} 예고편`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.tabIndex = -1;
    frame.onload = () => { li.classList.add("playing"); sound.textContent = "소리 켜기"; sound.hidden = false; };
    box.append(frame);
  }
  function stop() {
    clearTimeout(timer); timer = 0;
    frame?.remove(); frame = null; muted = true;
    sound.textContent = "소리 켜기"; sound.hidden = true;
    li.classList.remove("playing");
  }
  sound.onclick = () => {
    if (!frame) { play(); return; }
    muted = !muted;
    send(muted ? "mute" : "unMute");
    sound.textContent = muted ? "소리 켜기" : "소리 끄기";
  };
  // 패널이 펼쳐져 있고 화면에 보일 때만 재생합니다
  li.syncTrailer = () => {
    const on = seen && li.classList.contains("open");
    ui.inert = !li.classList.contains("open");
    if (!on) stop();
    else if (calm.matches && !local && !frame) { sound.textContent = "예고편 재생"; sound.hidden = false; }
    else if (!frame && !timer && !local && !calm.matches) timer = setTimeout(play, 400);
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; li.syncTrailer(); }, { threshold: .3 }).observe(li);
  $("canvas", li).after(box);
  li.append(ui);
}
function pickFilm(p) {
  if (pinned()) jump($(".movies"), (panels.indexOf(p) + .5) / panels.length); else openFilm(p);
}
function openFilm(p) {
  if (p.open) return;
  panels.forEach(q => {
    q.open = q === p;
    q.li.classList.toggle("open", q.open);
    $("button", q.li).setAttribute("aria-expanded", q.open);
    $(".info", q.li).inert = !q.open;
    q.li.syncTrailer?.();
  });
  if (calm.matches) requestAnimationFrame(drawFilms);
}
let filmsOn = false;
function drawFilms(now) {
  panels.forEach(p => {
    const w = p.li.clientWidth, h = p.li.clientHeight, d = Math.min(devicePixelRatio || 1, 1.5);
    if (p.cv.width !== Math.round(w * d) || p.cv.height !== Math.round(h * d)) { p.cv.width = Math.round(w * d); p.cv.height = Math.round(h * d); }
    const to = p.open && innerWidth > 800 ? 1 : 0;
    p.o = calm.matches ? to : p.o + (to - p.o) * .1;
    p.ctx.setTransform(d, 0, 0, d, 0, 0); p.ctx.clearRect(0, 0, w, h);
    const vh = Math.max(h, 360); // 접힌 모바일 패널에서도 그래픽이 작아지지 않게
    p.ctx.translate(0, (h - vh) * .4);
    p.scene(p.ctx, w, vh, calm.matches ? 2 : now / 1000, p.m, p.o);
  });
  if (filmsOn && !calm.matches) requestAnimationFrame(drawFilms);
}
new IntersectionObserver(([e]) => {
  const was = filmsOn; filmsOn = e.isIntersecting;
  if (filmsOn && !was) requestAnimationFrame(drawFilms);
}).observe($(".reel"));

/* ---------- 갤러리 ---------- */
for (let k = 1; k <= 6; k++) loadImage(`gallery-${k}`, `갤러리 이미지 ${k}`, im => {
  $(".grid").append(im); $(".gallery").hidden = false;
});

/* ---------- 메뉴 ---------- */
const bar = $(".bar"), menu = $("#menu"), menuBtn = $(".menu-btn");
const setMenu = o => { menu.classList.toggle("open", o); bar.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (e.target.closest("a")) setMenu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- 히어로: 힘을 모아 터뜨리기 ---------- */
const hero = $(".hero"), cv = $("canvas", hero), cx = cv.getContext("2d"), btn = $(".charge");
// 배경, 집중선, 글자
const THEMES = [["#007a53", "#12946a", "#ffffff"], ["#ffd21f", "#ffbd00", "#13211b"], ["#e0202b", "#f2474c", "#ffffff"]];
let sp = 0, theme = 0, W, H, focus = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, charge = 0, holding = false, wave = null, running = false, last = 0;

document.querySelectorAll(".line").forEach(l => {
  l.innerHTML = [...l.textContent].map(c => `<span class="ch">${c}</span>`).join("");
});
const chars = [...document.querySelectorAll(".ch")].map(el => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, hx: 0, hy: 0, hit: true }));
const rays = Array.from({ length: 120 }, (_, i) => ({ a: (i + Math.random() * .8) / 120 * Math.PI * 2, w: .004 + Math.random() * .014, s: Math.random() }));

function measure() {
  W = hero.clientWidth; H = hero.clientHeight;
  const d = Math.min(devicePixelRatio || 1, 2);
  cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  const o = hero.getBoundingClientRect();
  chars.forEach(c => {
    c.el.style.transform = "";
    const b = c.el.getBoundingClientRect();
    c.hx = b.left - o.left + b.width / 2; c.hy = b.top - o.top + b.height / 2;
  });
  aim = { x: W * .68, y: H * .4 }; focus = { ...aim };
  wake();
}
function drawRays(color, t) {
  const R = Math.hypot(W, H), pw = Math.max(charge, Math.min(1, sp * 1.8)), inner = Math.min(W, H) * (.62 - pw * .42);
  cx.fillStyle = color;
  cx.beginPath();
  rays.forEach((r, i) => {
    const shake = charge ? Math.sin(t / 28 + i * 9) * .1 * charge : 0;
    const n = inner * (.75 + r.s * .9 + shake), w = r.w * (1 + pw * 1.6);
    cx.moveTo(focus.x + Math.cos(r.a) * n, focus.y + Math.sin(r.a) * n);
    cx.lineTo(focus.x + Math.cos(r.a - w) * R, focus.y + Math.sin(r.a - w) * R);
    cx.lineTo(focus.x + Math.cos(r.a + w) * R, focus.y + Math.sin(r.a + w) * R);
  });
  cx.fill();
}
function frame(now) {
  const dt = Math.max(0, Math.min((now - last) / 1000, .033)); last = now;
  if (holding) charge = Math.min(1, charge + dt / .9); else charge = Math.max(0, charge - dt * 5);
  btn.style.setProperty("--c", holding ? charge : 0);
  focus.x += (aim.x - focus.x) * .14; focus.y += (aim.y - focus.y) * .14;

  const [bg, line] = THEMES[theme];
  cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  drawRays(line, now);
  if (wave) {
    wave.r += dt * (900 + wave.p * 2200);
    const nx = THEMES[wave.to];
    cx.save(); cx.beginPath(); cx.arc(wave.x, wave.y, wave.r, 0, 7); cx.clip();
    cx.fillStyle = nx[0]; cx.fillRect(0, 0, W, H); drawRays(nx[1], now); cx.restore();
    chars.forEach(c => {
      const dx = c.hx - wave.x, dy = c.hy - wave.y, d = Math.hypot(dx, dy) || 1;
      if (!c.hit && wave.r > d) {
        c.hit = true; c.el.style.color = nx[2];
        const f = wave.p * 2600 * Math.max(.3, 1 - d / Math.hypot(W, H));
        c.vx += dx / d * f; c.vy += dy / d * f; c.vr += (Math.random() - .5) * 700 * wave.p;
      }
    });
    if (wave.r > Math.hypot(W, H)) { theme = wave.to; wave = null; }
  }

  // 스크롤하면 종이색 원이 번지며 다음 구간으로 넘어갑니다
  const open = Math.max(0, Math.min(1, (sp - .24) / .3));
  if (open) { cx.fillStyle = "#ffd21f"; cx.beginPath(); cx.arc(W / 2, H / 2, open * Math.hypot(W, H) * .52, 0, TAU); cx.fill(); }

  let moving = false;
  const fling = sp * sp * 5;
  chars.forEach((c, i) => {
    const tx = holding ? (focus.x - c.hx) * .1 * charge : 0, ty = holding ? (focus.y - c.hy) * .1 * charge : 0;
    c.vx += ((tx - c.x) * 190 - c.vx * 15) * dt; c.vy += ((ty - c.y) * 190 - c.vy * 15) * dt;
    c.vr += (-c.r * 170 - c.vr * 13) * dt;
    c.x += c.vx * dt; c.y += c.vy * dt; c.r += c.vr * dt;
    if (Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.vr) + Math.abs(c.x) + Math.abs(c.y) > .6) moving = true;
    const ox = c.x + (c.hx - W * .45) * fling, oy = c.y + (c.hy - H * .5) * fling, rot = c.r + (i % 2 ? 1 : -1) * fling * 22;
    c.el.style.transform = `translate(${ox.toFixed(2)}px,${oy.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(1 + fling * .5).toFixed(3)})`;
  });
  const drift = Math.abs(aim.x - focus.x) + Math.abs(aim.y - focus.y) > .5;
  if (holding || charge || wave || moving || drift) requestAnimationFrame(frame); else running = false;
}
function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
function tint(n) { hero.dataset.theme = n; bar.style.setProperty("--bar", bar.classList.contains("solid") ? "" : THEMES[n][2]); }
function start(x, y) { if (wave) return; aim = { x, y }; holding = true; wake(); }
function release() {
  if (!holding) return;
  holding = false;
  const to = (theme + 1) % THEMES.length;
  if (calm.matches) { theme = to; chars.forEach(c => c.el.style.color = THEMES[to][2]); }
  else { wave = { x: focus.x, y: focus.y, r: 0, p: .25 + charge * .75, to }; chars.forEach(c => c.hit = false); }
  tint(to); wake();
}
const at = e => { const o = hero.getBoundingClientRect(); return [e.clientX - o.left, e.clientY - o.top]; };
hero.addEventListener("pointermove", e => {
  if (e.pointerType === "touch" || calm.matches) return;
  const [x, y] = at(e); aim = { x, y }; wake();
});
hero.addEventListener("pointerdown", e => {
  if (e.button) return;
  // 터치에서는 스크롤을 방해하지 않도록 버튼에서만 작동
  if (e.target.closest(".charge")) start(W * .6, H * .42);
  else if (e.pointerType !== "touch") start(...at(e));
});
addEventListener("pointerup", release);
addEventListener("pointercancel", release);
addEventListener("blur", release);
btn.addEventListener("contextmenu", e => e.preventDefault());
btn.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(W * .6, H * .42); } });
btn.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") release(); });

let size = "";
addEventListener("resize", () => { const s = innerWidth + "x" + hero.clientHeight; if (s !== size) { size = s; measure(); } });
document.fonts.ready.then(measure);
measure();

/* ---------- 스크롤 연출 ---------- */
const root = document.documentElement;
const pinned = () => root.classList.contains("pinned");
// 고정 구간 안에서 얼마나 내려왔는지 (0~1)
const through = el => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight));
function jump(el, q) {
  scrollTo({ top: el.getBoundingClientRect().top + scrollY + q * (el.offsetHeight - innerHeight), behavior: calm.matches ? "auto" : "smooth" });
}
const big = $(".story .big");
big.innerHTML = big.textContent.split(" ").map(w => `<span>${w}</span>`).join(" ");
const words = [...big.children], zones = [...document.querySelectorAll("main>section, footer")];

function onScroll() {
  const vh = innerHeight, still = calm.matches;
  bar.style.setProperty("--read", clamp(scrollY / (root.scrollHeight - vh)));

  const was = sp;
  sp = still ? 0 : clamp(scrollY / vh);
  $(".hero-foot").style.opacity = 1 - clamp(sp * 4);
  $(".hero-foot").style.visibility = sp > .25 ? "hidden" : "";
  $("h1", hero).style.opacity = 1 - clamp((sp - .4) / .2);
  if (sp !== was) wake();
  const solid = still ? scrollY > vh - 64 : sp > .44;
  if (solid !== bar.classList.contains("solid")) { bar.classList.toggle("solid", solid); tint(+hero.dataset.theme); }

  // 상단 바는 지금 지나는 섹션의 색을 따라갑니다
  const zone = zones.find(z => { const o = z.getBoundingClientRect(); return o.top <= 40 && o.bottom > 40; });
  if (zone) {
    const k = getComputedStyle(zone);
    bar.style.setProperty("--barbg", k.backgroundColor);
    bar.style.setProperty("--barfg", k.color);
  }

  // 작품 소개: 문장이 읽는 속도로 켜집니다
  if (!still) {
    const q = clamp((vh * .82 - big.getBoundingClientRect().top) / (vh * .5)) * words.length;
    words.forEach((w, i) => w.style.setProperty("--o", i < q ? 1 : .16));
  }

  // 시즌: 스크롤한 만큼 1화부터 170화까지 채워집니다
  if (pinned()) showEpisode(Math.max(1, Math.round(through($(".seasons")) * 170)));
  else if (still) { if (!picked) showEpisode(170); }
  else if (!picked) showEpisode(Math.max(1, Math.round(clamp((vh * .85 - $(".strip").getBoundingClientRect().top) / (vh * .7)) * 170)));

  // 인물: 이미지가 화면을 채우며 들어옵니다
  if (!still) {
    const po = $(".portrait");
    po.style.setProperty("--cut", `${(1 - clamp((vh - po.getBoundingClientRect().top) / (vh * .8))) * 22}%`);
  }

  // 극장판: 스크롤하면 다음 작품이 펼쳐집니다
  if (pinned()) openFilm(panels[Math.min(panels.length - 1, Math.floor(through($(".movies")) * panels.length))]);
}
function layout() {
  root.classList.toggle("motion", !calm.matches);
  root.classList.toggle("pinned", !calm.matches && innerWidth > 800 && innerHeight >= 640);
  if (!pinned() && !panels.some(p => p.open)) openFilm(panels[panels.length - 1]);
  onScroll();
}
let queued = false;
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } }, { passive: true });
addEventListener("resize", () => { layout(); if (calm.matches) requestAnimationFrame(drawFilms); });
layout();
setMode(0);
document.fonts.load("400 40px Gasoek", "폭파무중력반랭열").then(() => setupPlay());
let playSize = "";
addEventListener("resize", () => { const k = innerWidth + "x" + play.clientHeight; if (k !== playSize) { playSize = k; setupPlay(); kick(); } });
