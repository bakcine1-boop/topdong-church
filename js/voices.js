/* 목소리·영상관: 목록을 누르면 위 화면에서 그 영상을 엽니다. 저장·전송 없음 */
(() => {
  const stage = document.getElementById('vrStage'); if (!stage) return;
  const tt = document.getElementById('vrTitle'), mm = document.getElementById('vrMeta');
  const btns = [...document.querySelectorAll('.vr-list button')];
  const play = id => {
    const f = document.createElement('iframe');
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.title = tt.textContent;
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    stage.classList.add('on'); stage.innerHTML = ''; stage.appendChild(f);
  };
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('on', x === b));
    stage.dataset.yt = b.dataset.yt; tt.textContent = b.dataset.t; mm.textContent = b.dataset.m;
    play(b.dataset.yt);
    if (stage.getBoundingClientRect().top < 60) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
})();
