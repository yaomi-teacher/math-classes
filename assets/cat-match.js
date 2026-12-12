(() => {
  const params = new URLSearchParams(location.search);
  const wildId = params.get('wild') || '';
  const wildMode = params.get('mode') || '';
  if (params.get('embed') === '1') {
    document.documentElement.classList.add('is-embed');
  }
  const width = 8;
  const targetScore = wildId ? (wildMode === 'hard' ? 260 : 120) : 300;
  const reward = document.querySelector('#reward');
  const restart = document.querySelector('#restart');
  document.querySelector('#koko').innerHTML = MathKit.bearSVG('cheer', 110);
  const colors = ['#ffdfaa', '#ffc6cc', '#d0eac0', '#c5e4fa', '#e2d1f0', '#fff0af'];
  const board = document.querySelector('#cats');
  const status = document.querySelector('#message');
  let tiles = [], selected = -1, score = 0, busy = false;
  let drag = null;

  const randomCat = () => Math.floor(Math.random() * gameKittens.length);
  const cells = Array.from({ length: 64 }, (_, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.dataset.idx = String(i);
    // 支援鍵盤無障礙與點擊備援
    cell.addEventListener('click', (e) => {
      if (e.detail === 0) choose(i);
    });
    board.append(cell);
    return cell;
  });

  function matches() {
    const found = new Set();
    for (let i = 0; i < 64; i++) {
      for (const step of [1, width]) {
        if (step === 1 && i % width > 5) continue;
        if (tiles[i] === tiles[i + step] && tiles[i] === tiles[i + 2 * step]) {
          [i, i + step, i + 2 * step].forEach(index => found.add(index));
        }
      }
    }
    return found;
  }

  function swap(a, b) {
    [tiles[a], tiles[b]] = [tiles[b], tiles[a]];
  }

  function playable() {
    for (let i = 0; i < 64; i++) {
      for (const j of [i % width < 7 ? i + 1 : 64, i + width]) {
        if (j >= 64) continue;
        swap(i, j);
        const ok = matches().size > 0;
        swap(i, j);
        if (ok) return true;
      }
    }
    return false;
  }

  function deal() {
    do {
      tiles = [];
      for (let i = 0; i < 64; i++) {
        let cat;
        do { cat = randomCat(); } while (
          (i % width >= 2 && tiles[i - 1] === cat && tiles[i - 2] === cat) ||
          (i >= 16 && tiles[i - width] === cat && tiles[i - 16] === cat)
        );
        tiles.push(cat);
      }
    } while (!playable());
  }

  function render(removed = new Set()) {
    cells.forEach((cell, i) => {
      const kind = tiles[i];
      cell.innerHTML = `<img src="${gameKittens[kind].src}" alt="" draggable="false">`;
      cell.style.backgroundColor = colors[kind];
      cell.style.transform = '';
      cell.classList.remove('dragging');
      cell.setAttribute('aria-label', `第 ${Math.floor(i / width) + 1} 列第 ${i % width + 1} 格，${gameKittens[kind].name}`);
      cell.setAttribute('aria-pressed', selected === i);
      cell.classList.toggle('matched', removed.has(i));
    });
    document.querySelector('#score').textContent = '得分 ' + score + ' ／ 目標 ' + targetScore + ' 分';
  }

  function clearDragVisual() {
    if (!drag) return;
    const cell = cells[drag.index];
    if (cell) {
      cell.style.transform = '';
      cell.classList.remove('dragging');
    }
    drag = null;
  }

  async function trySwap(a, b) {
    if (busy || score >= targetScore) return;
    if (a < 0 || b < 0 || a >= 64 || b >= 64) return;
    if (Math.abs((a % width) - (b % width)) + Math.abs(Math.floor(a / width) - Math.floor(b / width)) !== 1) return;

    selected = -1;
    swap(a, b);
    let removed = matches();
    if (!removed.size) {
      swap(a, b);
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
      status.textContent = '沒有連成三隻，往別的方向拖拖看！';
      render();
      cells[a].classList.remove('swap-invalid');
      cells[b].classList.remove('swap-invalid');
      void cells[a].offsetWidth;
      cells[a].classList.add('swap-invalid');
      cells[b].classList.add('swap-invalid');
      return;
    }

    busy = true;
    restart.disabled = true;
    let chain = 0;
    while (removed.size) {
      chain++;
      score += removed.size * 10;
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.pop(Math.min(6, 2 + chain));
      render(removed);
      status.textContent = `消除 ${removed.size} 隻貓咪！${chain > 1 ? '連鎖 ×' + chain : ''}`;
      await new Promise(resolve => setTimeout(resolve, 240));
      for (let col = 0; col < width; col++) {
        let write = 56 + col;
        for (let read = write; read >= 0; read -= width) {
          if (!removed.has(read)) {
            tiles[write] = tiles[read];
            write -= width;
          }
        }
        for (; write >= 0; write -= width) tiles[write] = randomCat();
      }
      removed = matches();
    }

    if (score >= targetScore) {
      reward.hidden = false;
      cells.forEach(cell => { cell.disabled = true; });
      restart.textContent = '再玩一局';
      status.textContent = `通關了！這一局得到 ${score} 分，可可為你比讚！`;
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.victory();
      if (wildId && window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'yaomi-wild-win', animalId: wildId }, '*'); } catch (_) {}
      }
    } else if (!playable()) {
      deal();
      status.textContent = '沒有可交換的組合了，已重新排列。';
    }
    render();
    busy = false;
    restart.disabled = false;
  }

  async function choose(i) {
    if (busy || score >= targetScore) return;
    if (selected === i) { selected = -1; render(); return; }
    if (selected < 0 || Math.abs(i % width - selected % width) + Math.abs(Math.floor(i / width) - Math.floor(selected / width)) !== 1) {
      selected = i;
      render();
      return;
    }
    await trySwap(selected, i);
  }

  // 直接拖動／滑動交換（手機、iPad 觸控與滑鼠皆順暢零捲動干擾）
  board.addEventListener('pointerdown', (e) => {
    if (busy || score >= targetScore) return;
    if (e.button !== undefined && e.button !== 0) return;
    const btn = e.target.closest('button[data-idx]');
    if (!btn) return;
    e.preventDefault();
    const index = Number(btn.dataset.idx);
    const rect = btn.getBoundingClientRect();
    drag = {
      index,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      cellSize: Math.max(28, rect.width),
      swapped: false
    };
    try { board.setPointerCapture(e.pointerId); } catch (_) {}
    btn.classList.add('dragging');
  });

  board.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointerId || drag.swapped) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const absX = Math.abs(dx), absY = Math.abs(dy);
    const cell = cells[drag.index];
    const maxShift = drag.cellSize * 0.42;

    if (cell) {
      if (absX >= absY) {
        const tx = Math.max(-maxShift, Math.min(maxShift, dx));
        cell.style.transform = `translate(${tx}px, 0) scale(1.06)`;
      } else {
        const ty = Math.max(-maxShift, Math.min(maxShift, dy));
        cell.style.transform = `translate(0, ${ty}px) scale(1.06)`;
      }
    }

    const threshold = Math.max(16, Math.min(28, drag.cellSize * 0.34));
    if (Math.max(absX, absY) < threshold) return;

    const r = Math.floor(drag.index / width);
    const c = drag.index % width;
    let nr = r, nc = c;
    if (absX >= absY) nc += dx > 0 ? 1 : -1;
    else nr += dy > 0 ? 1 : -1;

    const fromIdx = drag.index;
    drag.swapped = true;
    try { board.releasePointerCapture(e.pointerId); } catch (_) {}
    clearDragVisual();

    if (nr >= 0 && nr < width && nc >= 0 && nc < width) {
      trySwap(fromIdx, nr * width + nc);
    }
  });

  function onPointerEnd(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const d = drag;
    try { board.releasePointerCapture(e.pointerId); } catch (_) {}
    clearDragVisual();
    if (!d.swapped) {
      const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
      if (moved < 12) choose(d.index);
    }
  }
  board.addEventListener('pointerup', onPointerEnd);
  board.addEventListener('pointercancel', () => clearDragVisual());

  function start() {
    clearDragVisual();
    reward.hidden = true;
    restart.textContent = '重新開始';
    cells.forEach(cell => { cell.disabled = false; });
    score = 0;
    selected = -1;
    deal();
    render();
    status.textContent = '按住貓咪往上下左右拖動，跟旁邊的交換！';
  }
  document.querySelector('#restart').onclick = start;
  start();
})();
