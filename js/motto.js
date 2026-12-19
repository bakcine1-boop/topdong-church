/* 표어 이어 쓰기: 표어의 탑에서 꺼낸 여섯 줄의 빈칸 채우기 (저장·전송 없음) */
(() => {
  const box = document.getElementById('mg'); if (!box) return;
  const L = [
    { y: '1985', pre: '일어나라 ', ans: '빛을', post: ' 발하라!', v: '이사야 60:1', w: ['빛을', '힘을', '꿈을'] },
    { y: '1981', pre: '성장하는 ', ans: '처음', post: '교회', v: '사도행전 2:43-47', w: ['큰', '처음', '작은'] },
    { y: '2013', pre: '너희는 세상의 ', ans: '빛', post: '이다', v: '마태복음 5:14', w: ['소금', '빛', '등불'] },
    { y: '2009', pre: '하나님의 ', ans: '마음', post: '에 합한 교회', v: '사도행전 13:21', w: ['뜻', '마음', '말씀'] },
    { y: '2010', pre: '선교의 ', ans: '대로', post: '를 열어가는 교회', v: '이사야 62:10', w: ['대로', '문', '바다'] },
    { y: '2026', pre: '365일, 예수의 ', ans: '이름', post: '으로 일어서는 교회', v: '사도행전 3:6', w: ['사랑', '능력', '이름'] }
  ];
  const Y = document.getElementById('mgY'), T = document.getElementById('mgT'), V = document.getElementById('mgV'),
        W = document.getElementById('mgW'), D = document.getElementById('mgD'), M = document.getElementById('mgMsg'), N = document.getElementById('mgNext');
  let i = 0, hit = 0;
  D.innerHTML = L.map(() => '<li></li>').join('');
  const lightTower = y => {
    const b = document.querySelector(`.mt-bar[data-y="${y}"]`); if (!b) return;
    document.querySelectorAll('.mt-bar').forEach(x => x.classList.remove('sel'));
    b.click(); b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 2400);
  };
  const show = () => {
    if (i >= L.length) {
      Y.textContent = '1981 → 2026'; T.textContent = `여섯 줄 가운데 ${hit}줄을 한 번에 맞혔습니다.`; V.textContent = '위 표어의 탑에서 서른여덟 줄을 모두 읽어 볼 수 있습니다.';
      W.innerHTML = ''; M.textContent = ''; N.textContent = '처음부터'; N.disabled = false; return;
    }
    const l = L[i]; let first = true;
    Y.textContent = l.y; V.textContent = '';
    T.innerHTML = `${l.pre}<span class="blank">　　</span>${l.post}`;
    M.textContent = '빈칸에 들어갈 낱말을 고르세요.'; N.disabled = true; N.textContent = i === L.length - 1 ? '마치기' : '다음 줄';
    [...D.children].forEach((d, k) => d.className = k < i ? 'done' : (k === i ? 'now' : ''));
    W.innerHTML = '';
    l.w.forEach(t => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      b.addEventListener('click', () => {
        if (!N.disabled) return;
        if (t === l.ans) {
          if (first) hit++;
          b.classList.add('ok'); T.querySelector('.blank').textContent = t; T.querySelector('.blank').classList.add('on');
          V.textContent = `${l.y}년 표어 · 주제말씀 ${l.v}`; M.textContent = '맞습니다. 표어의 탑에서 그해의 칸이 켜졌습니다.';
          N.disabled = false; lightTower(l.y);
        } else {
          first = false; b.classList.add('no'); b.disabled = true; M.textContent = '그해의 표어가 아니에요. 다시 골라 보세요.';
        }
      });
      W.appendChild(b);
    });
  };
  N.addEventListener('click', () => { if (i >= L.length) { i = 0; hit = 0; } else i++; show(); });
  show();
})();
