/* 탑동교회 퀴즈: 페이지에 적힌 사실로 만든 다섯 문제 (실제로 작동, 저장·전송 없음) */
(() => {
  const Q = [
    { q: '1981년 4월 12일, 탑동교회의 첫 주일예배는 어디에서 드렸을까요?', a: ['당진교회 본당', '진리유치원 교실', '천막 예배당'], c: 1, e: '진리유치원 교실에서 남자 4명, 여자 19명, 어린이 9명이 첫 주일예배를 드렸습니다.' },
    { q: '탑동교회의 첫 교인은 당진교회 다섯 속회에서 나온 몇 가정이었을까요?', a: ['17가정', '40가정', '100가정'], c: 1, e: '탑동 1·2·3속, 채운속, 북창속의 40가정이 새 교회의 첫 교인이 되었습니다.' },
    { q: '탑동교회 새벽기도회는 매일 몇 시에 시작할까요?', a: ['오전 5:00', '오전 5:30', '오전 6:00'], c: 1, e: '매일 오전 5시 30분, 본당에서 드립니다.' },
    { q: '1993년에 시작해 지금까지 이어 오는 특별새벽기도회의 이름은?', a: ['호렙산 특별새벽기도회', '갈멜산 특별새벽기도회', '시온산 특별새벽기도회'], c: 0, e: '‘호렙산 특별새벽기도회’입니다. 2026년 전반기에도 3월 16일부터 4월 4일까지 열렸습니다.' },
    { q: '2031년 4월 6일은 탑동교회에 어떤 날일까요?', a: ['새 성전 입당', '설립 50주년', '제3대 담임 취임'], c: 1, e: '1981년 4월 6일 설립예배로부터 만 50년이 되는 날입니다.' }
  ];
  const box = document.getElementById('qzbox'), idx = document.getElementById('qzi');
  if (!box) return;
  let i = 0, score = 0;
  function render() {
    if (i >= Q.length) {
      idx.textContent = Q.length;
      box.innerHTML = `<p class="qz-q">${score} / ${Q.length} 문제를 맞혔습니다.</p><p class="qz-e">마흔다섯 해의 이야기를 아이들과 함께 기억해 주세요.</p><button class="qz-next" type="button">처음부터 다시</button>`;
      box.querySelector('.qz-next').onclick = () => { i = 0; score = 0; render(); };
      return;
    }
    const it = Q[i]; idx.textContent = i + 1;
    box.innerHTML = `<p class="qz-q">${it.q}</p><div class="qz-opts">${it.a.map((t, k) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div><p class="qz-e" hidden></p>`;
    box.querySelectorAll('.qz-opts button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ok = k === it.c; if (ok) score++;
      box.querySelectorAll('.qz-opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === it.c) x.classList.add('ok'); });
      if (!ok) b.classList.add('no');
      const e = box.querySelector('.qz-e'); e.hidden = false; e.textContent = (ok ? '맞습니다. ' : '아쉬워요. ') + it.e;
      const n = document.createElement('button'); n.type = 'button'; n.className = 'qz-next'; n.textContent = i < Q.length - 1 ? '다음 문제' : '결과 보기';
      n.onclick = () => { i++; render(); }; box.appendChild(n);
    });
  }
  render();
})();
