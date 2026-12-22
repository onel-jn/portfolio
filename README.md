# Portfolio — Park Ji An

박지안의 웹 퍼블리싱 포트폴리오입니다.
브랜드 사이트를 직접 리뉴얼한 시안과, 각 작업으로 이동할 수 있는 포트폴리오 메인 페이지를 담고 있습니다.

> 모든 작업은 **개인 포트폴리오 목적의 리뉴얼 시안**이며, 각 브랜드의 공식 사이트가 아닙니다.
> 주문·결제·로그인 등 실제 기능은 동작하지 않습니다.

<br>

## Projects

| # | 프로젝트 | 분류 | 내용 | 경로 |
|---|---|---|---|---|
| 00 | **Portfolio Main** | Portfolio | 작업물로 이동하는 메인 홈. 폴더·TV·macOS 창 콘셉트의 모션 인터랙션 | [`/index.html`](index.html) |
| 01 | **IMOXION** | Corporate · Live Site · 2025 | 재직 중인 회사(아이모션)의 AI 메일 솔루션 공식 홈페이지 리뉴얼 — 실무 작업, 운영 중인 사이트 | [imoxion.com ↗](https://www.imoxion.com/) |
| 02 | **SARTU** | Fashion · Bag | 공식몰 구조(공지 바·메가 메뉴·홀리데이 진열·NEW IN/BEST·ABOUT)를 유지한 가방 브랜드 쇼핑몰 리뉴얼. 메인·SHOP·상품 상세·ABOUT 4페이지, 장바구니 | [`/projects/sartu`](projects/sartu) |
| 03 | **SULWHASOO** | Shopping Mall · Cosmetic | 헤리티지 무드를 유지하며 제품 탐색·장바구니 흐름을 다듬은 쇼핑몰 | [`/projects/sulwhasoo`](projects/sulwhasoo) |
| 04 | **MEDIHEAL** | Brand Renewal · Cosmetic | 성분 중심 탐색과 마스크 라인업을 재구성한 브랜드몰 | [`/projects/mediheal`](projects/mediheal) |
| 05 | **My Hero Academia** | Promotion · Animation | 시즌 연표와 캐릭터 카드로 작품 세계를 소개하는 프로모션 페이지 콘셉트 | [`/projects/my-hero-academia`](projects/my-hero-academia) |

<br>

## Portfolio Main 주요 인터랙션

- **Folder** — 첫 화면의 파란 폴더가 마우스 오버·스크롤에 열리며 작업 썸네일이 펼쳐짐
- **TV Channel** — 마우스 휠을 내리면 레트로 TV가 가로로 흘러가고 채널 번호가 바뀜 (세로 스크롤 → 가로 이동)
- **Page Transition** — TV를 누르면 브라운관이 꺼지는 연출 후 브랜드 컬러 원이 퍼지며 해당 사이트로 이동
- **macOS UI** — 실시간 시계가 있는 메뉴바, 근접 확대되는 Dock, 드래그로 옮기는 Finder 창
- **Glass & Motion** — 글라스모피즘 카드, 마우스 패럴랙스, 글자 드롭·흩어짐, 스크롤 속도에 반응하는 마키
- `prefers-reduced-motion` 설정 시 모션 최소화

## 공통 기능

- 반응형 (PC · 태블릿 · 모바일)
- 포트폴리오 안내 팝업 — 첫 진입 시 1회 노출, **오늘 하루 보지 않기** (자정까지)
- 시맨틱 마크업, 키보드 접근(포커스 표시·`dialog`), 스크린리더용 라벨

<br>

## Tech Stack

`HTML5` `CSS3` `JavaScript (Vanilla)` — 별도 라이브러리·빌드 도구 없이 작성했습니다.

<br>

## Folder Structure

```
portfolio/
├── index.html              # 포트폴리오 메인
├── assets/                 # 메인 페이지 전용
│   ├── style.css
│   ├── main.js
│   └── fonts/
└── projects/
    ├── sartu/              # index · shop · product · about, css/ js/ images/
    ├── sulwhasoo/          # index · product · brand · login.html · assets/
    ├── mediheal/           # index.html · css/ · js/ · images/ · fonts/
    └── my-hero-academia/   # index.html · style.css · script.js · images/
```

## 로컬에서 보기

`index.html`을 브라우저로 열면 됩니다.
일부 브라우저는 로컬 파일에서 스크립트·저장소 기능을 제한하므로, 아래처럼 간단한 로컬 서버로 여는 것을 권장합니다.

```bash
npx serve .
# 또는
python -m http.server
```

<br>

## Contact

- Email — onel.pkjn@gmail.com
- GitHub — [github.com/onel-jn](https://github.com/onel-jn)

<br>

---

<sub>사용된 브랜드명·로고·제품 이미지의 권리는 각 권리자에게 있으며, 본 저장소는 학습 및 포트폴리오 용도로만 사용됩니다.</sub>
