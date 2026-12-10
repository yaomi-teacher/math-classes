(() => {
  // 每題含九個連通色區，依行回溯枚舉已確認只有一組解。
  const puzzles = [
    '220000000122011000122221100111111103441111103744551333776658833777788333777888833',
    '442233011442233311422233311444433335444533335444555555444655577448555577448855577',
    '111111100111141100144444122444444355664645555666645555868847555888877555888875555',
    '322115550322115555332255554333375554333375544377775558367778888777788888777888888',
    '000000000100000000100032244118333344118833444118444445188864444118888774888888877',
  ];
  const colors = ['#ffa4be','#a7d8f2','#ffd06b','#b7d59a','#c5b9f1','#ffa989','#87d8c9','#efd9a3','#dfaed7'];
  const board = document.querySelector('#cat-grid');
  const marks = Array(81).fill(0);
  let puzzle = Math.floor(Math.random()*puzzles.length);
  const cells = marks.map((_, i) => {
    const cell = document.createElement('button');
    cell.onclick = () => {
      marks[i] = (marks[i]+1)%3;
      render();
    };
    board.append(cell);
    return cell;
  });
  function render() {
    const regions = puzzles[puzzle];
    const cats = marks.flatMap((mark,i) => mark===2 ? [i] : []);
    const conflicts = new Set();
    for (const a of cats) {
      for (const b of cats) {
        if (a>=b) continue;
        const rows = Math.abs(Math.floor(a/9)-Math.floor(b/9));
        const cols = Math.abs(a%9-b%9);
        if (!rows || !cols || regions[a]===regions[b] || (rows===1 && cols===1)) {
          conflicts.add(a); conflicts.add(b);
        }
      }
    }
    cells.forEach((cell,i)=>{
      const letter = 'ABCDEFGHI'[regions[i]];
      cell.style.backgroundColor = colors[regions[i]];
      cell.innerHTML = '<sup>'+letter+'</sup>'+['','×','🐱'][marks[i]];
      cell.classList.toggle('clash',conflicts.has(i));
      cell.setAttribute('aria-label',`第 ${Math.floor(i/9)+1} 行第 ${i%9+1} 列，${letter} 區，${['空白','排除','貓咪'][marks[i]]}${conflicts.has(i)?'，位置衝突':''}`);
    });
    document.querySelector('#count').textContent = `貓咪 ${cats.length} / 9`;
    document.querySelector('#message').textContent = conflicts.size ? '紅框裡的貓咪位置有衝突，請再看看。' :
      cats.length===9 ? '完成了！九隻貓咪都找到自己的位置了。' : '';
  }
  document.querySelector('#next').onclick = () => {
    puzzle = (puzzle+1)%puzzles.length;
    marks.fill(0);
    render();
  };
  render();
})();
