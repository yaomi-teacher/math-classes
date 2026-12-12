(() => {
  const params = new URLSearchParams(location.search);
  const wildId = params.get('wild') || '';
  const wildMode = params.get('mode') || '';
  if (params.get('embed') === '1') {
    document.documentElement.classList.add('is-embed');
  }
  // 此題有唯一解。數字置換保留宮格結構與唯一解。
  const template6 = '123450450000031605500302000004000230';
  const advanced = '530070000600195000098000060800060003400803001700020006060000280000419005000080079';
  const board = document.querySelector('#sudoku'), status = document.querySelector('#message');
  const reward = document.querySelector('#reward');
  document.querySelector('#koko').innerHTML = MathKit.bearSVG('cheer', 110);
  let celebrated = false;
  let rewardTimer;
  let clues, values, selected;
  const level = document.querySelector('#level');
  const keypad = document.querySelector('#digits');
  let size, boxR, boxC, cells;
  function setLevel() {
    size = Number(level.value);
    boxR = size === 6 ? 2 : Math.sqrt(size);
    boxC = size === 6 ? 3 : Math.sqrt(size);
    const rows = board.tBodies[0];
    rows.replaceChildren();
    keypad.replaceChildren();
    keypad.style.setProperty('--size', size);
    keypad.style.setProperty('--pad-cols', size === 4 ? 2 : 3);
    document.querySelector('#rules').textContent =
      `每一橫列、每一直行和每個 ${boxR}×${boxC} 粗框裡，都要填入 1～${size} 各一次。`;
    cells = Array.from({length:size*size}, (_, i) => {
      const cell = document.createElement('button');
      const row = Math.floor(i/size), col = i%size;
      cell.classList.toggle('box-right', (col+1)%boxC===0 && col<size-1);
      cell.classList.toggle('box-bottom', (row+1)%boxR===0 && row<size-1);
      cell.onclick = () => { selected = i; render(); };
      if (col === 0) rows.insertRow();
      rows.rows[row].insertCell().append(cell);
      return cell;
    });
    for(let n=1;n<=size;n++) {
      const key=document.createElement('button');key.textContent=n;key.onclick=()=>fill(n);
      keypad.append(key);
    }
    newGame();
  }
  function peers(i,j) {
    const r=Math.floor(i/size), s=Math.floor(j/size), c=i%size, d=j%size;
    return r===s || c===d || (Math.floor(r/boxR)===Math.floor(s/boxR) && Math.floor(c/boxC)===Math.floor(d/boxC));
  }
  function render() {
    let invalid = false;
    cells.forEach((cell,i) => {
      const value = values[i];
      const clash = value && values.some((other,j)=>j!==i && value===other && peers(i,j));
      if (clash) invalid=true;
      cell.textContent=value || '';
      cell.classList.toggle('given', Boolean(clues[i]));
      cell.classList.toggle('conflict', Boolean(clash));
      cell.setAttribute('aria-pressed',i===selected);
      cell.setAttribute('aria-label',`第 ${Math.floor(i/size)+1} 列第 ${i%size+1} 格，${clues[i]?'題目數字 ':''}${value || '空白'}`);
    });
    const solved = !invalid && values.every(Boolean);
    if (solved && !celebrated) {
      celebrated = true;
      reward.hidden = false;
      rewardTimer = setTimeout(() => { reward.hidden = true; }, 2600);
      if (wildId && window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'yaomi-wild-win', animalId: wildId }, '*'); } catch (_) {}
      }
    } else if (!solved) {
      reward.hidden = true;
    }
    status.textContent=invalid?'有重複數字，請檢查有底線的格子。':solved?'完成了！可可說：你好棒！每一行、列和粗框都正確。':clues[selected]?'這是題目數字，請選空格。':'選一格，再點數字或用鍵盤輸入。';
  }
  function fill(n) { if (n <= size && !clues[selected]) { values[selected]=n; render(); } }
  function newGame() {
    clearTimeout(rewardTimer);
    celebrated = false;
    const template = size === 4 ? '1030340021404021' : size === 6 ? template6 : advanced;
    const digits=Array.from({length:size+1},(_,n)=>n);
    for(let i=size;i>1;i--) {
      const j=1+Math.floor(Math.random()*i);
      [digits[i],digits[j]]=[digits[j],digits[i]];
    }
    const transpose = size !== 6 && Math.random()<0.5;
    clues=Array.from(template,(_,i)=>digits[template[transpose?(i%size)*size+Math.floor(i/size):i]]);
    values=clues.slice();selected=clues.indexOf(0);render();
  }
  level.onchange=setLevel;
  document.querySelector('#erase').onclick=()=>fill(0);
  document.querySelector('#new').onclick=newGame;
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[1-9]$/.test(e.key)) fill(Number(e.key));
    if(['Backspace','Delete','0'].includes(e.key)){e.preventDefault();fill(0);}
  });
  if (wildId) {
    level.value = wildMode === 'hard' ? '6' : '4';
    const lbl = level.closest('label');
    if (lbl) lbl.style.display = 'none';
  } else {
    level.value = '4';
  }
  setLevel();
})();
