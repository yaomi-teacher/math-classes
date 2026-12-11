(() => {
  const params = new URLSearchParams(location.search);
  const wildId = params.get('wild') || '';
  const wildMode = params.get('mode') || '';
  if (params.get('embed') === '1') {
    const hdr = document.querySelector('main > header');
    if (hdr) hdr.style.display = 'none';
  }
  // 每題含六個連通色區，依行回溯枚舉已確認只有一組解。
  const puzzles = [
    '000000001000000332043322444322444352',
    '000000011115020355000335004555005555',
    '300022333122331122333355433355333555',
    '110000110000000200402203422222455222',
    '110022110222000022333333333343533333',
  ];
  const solutions = [
    [0, 8, 17, 21, 25, 34],
    [0, 9, 13, 22, 26, 35],
    [1, 9, 17, 20, 24, 34],
    [4, 7, 15, 23, 24, 32],
    [3, 7, 17, 20, 28, 30],
  ];
  const colors = ['#ffa4be','#a7d8f2','#ffd06b','#b7d59a','#c5b9f1','#ffa989','#87d8c9','#efd9a3','#dfaed7'];
  const board = document.querySelector('#cat-grid');
  const reward = document.querySelector('#reward');
  document.querySelector('#koko').innerHTML = MathKit.bearSVG('cheer', 110);
  let celebrated = false;
  let hideReward;
  let timeLeft = wildId && wildMode === 'hard' ? 90 : 0;
  let timerId = null;
  let timedOut = false;
  const marks = Array(36).fill(0);
  let lockedClues = new Set();
  let puzzle = Math.floor(Math.random()*puzzles.length);

  function initMarks() {
    marks.fill(0);
    lockedClues = new Set();
    timedOut = false;
    if (wildId && wildMode === 'normal') {
      const sol = solutions[puzzle];
      [sol[0], sol[3]].forEach(idx => {
        marks[idx] = 2;
        lockedClues.add(idx);
      });
    }
    clearInterval(timerId);
    if (wildId && wildMode === 'hard') {
      timeLeft = 90;
      timerId = setInterval(() => {
        if (celebrated) { clearInterval(timerId); return; }
        timeLeft = Math.max(0, timeLeft - 1);
        if (timeLeft === 0) {
          timedOut = true;
          clearInterval(timerId);
        }
        render();
      }, 1000);
    }
  }

  const cells = marks.map((_, i) => {
    const cell = document.createElement('button');
    cell.onclick = () => {
      if (lockedClues.has(i) || timedOut || celebrated) return;
      marks[i] = (marks[i]+1)%3;
      render();
    };
    board.append(cell);
    return cell;
  });
  function render() {
    const regions = puzzles[puzzle];
    const paws = marks.flatMap((mark,i) => mark===2 ? [i] : []);
    const conflicts = new Set();
    for (const a of paws) {
      for (const b of paws) {
        if (a>=b) continue;
        const rows = Math.abs(Math.floor(a/6)-Math.floor(b/6));
        const cols = Math.abs(a%6-b%6);
        if (!rows || !cols || regions[a]===regions[b] || (rows===1 && cols===1)) {
          conflicts.add(a); conflicts.add(b);
        }
      }
    }
    cells.forEach((cell,i)=>{
      const letter = 'ABCDEF'[regions[i]];
      cell.style.backgroundColor = colors[regions[i]];
      cell.innerHTML = '<sup>'+letter+'</sup>'+['','<img class="cross" src="assets/berry-cross.svg" alt="">','<img src="assets/cream-paw.svg?v=1.6.0" alt="">'][marks[i]];
      cell.classList.toggle('clash',conflicts.has(i));
      cell.style.boxShadow = lockedClues.has(i) ? 'inset 0 0 0 3px #B45309' : '';
      cell.setAttribute('aria-label',`第 ${Math.floor(i/6)+1} 行第 ${i%6+1} 列，${letter} 區，${['空白','排除','貓掌'][marks[i]]}${lockedClues.has(i)?'（提示）':''}${conflicts.has(i)?'，位置衝突':''}`);
    });
    const countLabel = wildId && wildMode === 'hard'
      ? `貓掌 ${paws.length} / 6・剩餘 ${timeLeft} 秒`
      : wildId && wildMode === 'normal'
        ? `再找 ${Math.max(0, 6 - paws.length)} 個肉球（共 ${paws.length} / 6）`
        : `貓掌 ${paws.length} / 6`;
    document.querySelector('#count').textContent = countLabel;
    if (!conflicts.size && paws.length === 6 && !celebrated) {
      celebrated = true;
      clearInterval(timerId);
      reward.hidden = false;
      hideReward = setTimeout(() => { reward.hidden = true; }, 2600);
      if (wildId && window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'yaomi-wild-win', animalId: wildId }, '*'); } catch (_) {}
      }
    } else if (conflicts.size || paws.length !== 6) {
      reward.hidden = true;
    }
    document.querySelector('#message').textContent = timedOut
      ? '時間到囉！按「換一題」重新計時再挑戰！'
      : conflicts.size ? '紅框裡的貓掌位置有衝突，請再看看。' :
      paws.length===6 ? '完成了！六個肉球都找到了。' : '';
  }
  document.querySelector('#next').onclick = () => {
    puzzle = (puzzle+1)%puzzles.length;
    clearTimeout(hideReward);
    celebrated = false;
    initMarks();
    render();
  };
  initMarks();
  render();
})();
