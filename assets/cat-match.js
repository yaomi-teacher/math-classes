(() => {
  const params = new URLSearchParams(location.search);
  const wildId = params.get('wild') || '';
  const wildMode = params.get('mode') || '';
  if (params.get('embed') === '1') {
    const hdr = document.querySelector('main > header');
    if (hdr) hdr.style.display = 'none';
  }
  const width=8;
  const targetScore = wildId ? (wildMode === 'hard' ? 260 : 120) : 300;
  const reward=document.querySelector('#reward');
  const restart=document.querySelector('#restart');
  document.querySelector('#koko').innerHTML=MathKit.bearSVG('cheer',110);
  const colors=['#ffdfaa','#ffc6cc','#d0eac0','#c5e4fa','#e2d1f0','#fff0af'];
  const board=document.querySelector('#cats'), status=document.querySelector('#message');
  let tiles=[], selected=-1, score=0, busy=false;
  const randomCat=()=>Math.floor(Math.random()*gameKittens.length);
  const cells=Array.from({length:64},(_,i)=>{
    const cell=document.createElement('button');
    cell.onclick=()=>choose(i);board.append(cell);return cell;
  });
  function matches() {
    const found=new Set();
    for(let i=0;i<64;i++) {
      for(const step of [1,width]) {
        if(step===1 && i%width>5)continue;
        if(tiles[i]===tiles[i+step] && tiles[i]===tiles[i+2*step])
          [i,i+step,i+2*step].forEach(index=>found.add(index));
      }
    }
    return found;
  }
  function swap(a,b){[tiles[a],tiles[b]]=[tiles[b],tiles[a]];}
  function playable() {
    for(let i=0;i<64;i++){
      for(const j of [i%width<7?i+1:64,i+width]){
        if(j>=64)continue;
        swap(i,j);const ok=matches().size>0;swap(i,j);
        if(ok)return true;
      }
    }
    return false;
  }
  function deal(){
    do {
      tiles=[];
      for(let i=0;i<64;i++){
        let cat;
        do {cat=randomCat();} while((i%width>=2 && tiles[i-1]===cat && tiles[i-2]===cat) ||
          (i>=16 && tiles[i-width]===cat && tiles[i-16]===cat));
        tiles.push(cat);
      }
    } while(!playable());
  }
  function render(removed=new Set()){
    cells.forEach((cell,i)=>{
      const kind=tiles[i];cell.innerHTML=`<img src="${gameKittens[kind].src}" alt="">`;cell.style.backgroundColor=colors[kind];
      cell.setAttribute('aria-label',`第 ${Math.floor(i/width)+1} 列第 ${i%width+1} 格，${gameKittens[kind].name}`);
      cell.setAttribute('aria-pressed',selected===i);cell.classList.toggle('matched',removed.has(i));
    });
    document.querySelector('#score').textContent='得分 '+score+' ／ 目標 '+targetScore+' 分';
  }
  async function choose(i){
    if(busy || score>=targetScore)return;
    if(selected===i){selected=-1;render();return;}
    if(selected<0 || Math.abs(i%width-selected%width)+Math.abs(Math.floor(i/width)-Math.floor(selected/width))!==1){
      selected=i;render();return;
    }
    const before=selected;selected=-1;swap(before,i);
    let removed=matches();
    if(!removed.size){swap(before,i);status.textContent='沒有連成三隻，試試其他位置。';render();return;}
    busy=true;restart.disabled=true;
    let chain=0;
    while(removed.size){
      chain++;score+=removed.size*10;render(removed);
      status.textContent=`消除 ${removed.size} 隻貓咪！${chain>1?'連鎖 ×'+chain:''}`;
      await new Promise(resolve=>setTimeout(resolve,240));
      for(let col=0;col<width;col++){
        let write=56+col;
        for(let read=write;read>=0;read-=width){
          if(!removed.has(read)){tiles[write]=tiles[read];write-=width;}
        }
        for(;write>=0;write-=width)tiles[write]=randomCat();
      }
      removed=matches();
    }
    if(score>=targetScore){
      reward.hidden=false;
      cells.forEach(cell=>{cell.disabled=true;});
      restart.textContent='再玩一局';
      status.textContent=`通關了！這一局得到 ${score} 分，可可為你比讚！`;
      if (wildId && window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'yaomi-wild-win', animalId: wildId }, '*'); } catch (_) {}
      }
    } else if(!playable()){deal();status.textContent='沒有可交換的組合了，已重新排列。';}
    render();busy=false;restart.disabled=false;
  }
  function start(){
    reward.hidden=true;
    restart.textContent='重新開始';
    cells.forEach(cell=>{cell.disabled=false;});
    score=0;selected=-1;deal();render();status.textContent='選一隻貓咪，再選旁邊的一隻。';}
  document.querySelector('#restart').onclick=start;
  start();
})();
