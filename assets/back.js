/* 작업물 공통: 포트폴리오 메인으로 돌아가는 링크 */
(() => {
  const bar = document.createElement('div');
  bar.className = 'pf-bar';
  bar.innerHTML = '<a href="../../index.html" aria-label="포트폴리오 메인으로 돌아가기">← Portfolio</a><span>개인 포트폴리오 · 비공식 시안</span>';
  const skip = document.querySelector('body > .skip');
  skip ? skip.after(bar) : document.body.prepend(bar);
  const upd = () => bar.classList.toggle('float', scrollY > innerHeight * .9);
  addEventListener('scroll', upd, { passive: true });
  upd();
})();
