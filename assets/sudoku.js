(() => {
  // 此題有唯一解。數字置換及轉置保留九宮格結構與唯一解。
  const template = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
  const board = document.querySelector('#sudoku'), status = document.querySelector('#message');
  let clues, values, selected;
  const cells = Array.from({length:81}, (_, i) => {
    const cell = document.createElement('button');
    cell.onclick = () => { selected = i; render(); };
    board.append(cell);
    return cell;
  });
  function peers(i,j) {
    const r=Math.floor(i/9), s=Math.floor(j/9), c=i%9, d=j%9;
    return r===s || c===d || (Math.floor(r/3)===Math.floor(s/3) && Math.floor(c/3)===Math.floor(d/3));
  }
  function render() {
    let invalid = false;
    cells.forEach((cell,i) => {
      const value = values[i];
      const clash = value && values.some((other,j)=>j!==i && value===other && peers(i,j));
      if (clash) invalid=true;
      cell.textContent=value || '';
      cell.className=[clues[i]?'given':'',clash?'conflict':''].join(' ');
      cell.setAttribute('aria-pressed',i===selected);
      cell.setAttribute('aria-label',`第 ${Math.floor(i/9)+1} 列第 ${i%9+1} 格，${clues[i]?'題目數字 ':''}${value || '空白'}`);
    });
    status.textContent=invalid?'有重複數字，請檢查有底線的格子。':values.every(Boolean)?'完成了！每一行、列和九宮格都正確。':clues[selected]?'這是題目數字，請選空格。':'選一格，再點數字或用鍵盤輸入。';
  }
  function fill(n) { if (!clues[selected]) { values[selected]=n; render(); } }
  function newGame() {
    const digits=[0,1,2,3,4,5,6,7,8,9];
    for(let i=9;i>1;i--) {
      const j=1+Math.floor(Math.random()*i);
      [digits[i],digits[j]]=[digits[j],digits[i]];
    }
    const transpose=Math.random()<0.5;
    clues=Array.from(template,(_,i)=>digits[template[transpose?(i%9)*9+Math.floor(i/9):i]]);
    values=clues.slice();selected=clues.indexOf(0);render();
  }
  for(let n=1;n<=9;n++) {
    const key=document.createElement('button');key.textContent=n;key.onclick=()=>fill(n);
    document.querySelector('#digits').append(key);
  }
  document.querySelector('#erase').onclick=()=>fill(0);
  document.querySelector('#new').onclick=newGame;
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[1-9]$/.test(e.key)) fill(Number(e.key));
    if(['Backspace','Delete','0'].includes(e.key)){e.preventDefault();fill(0);}
  });
  newGame();
})();
