/* 可可數學村莊｜分年級動腦通關小遊戲（4×4 果園數獨、3×3 星空魔方陣、高年級進階數獨） */
(function (global) {
  'use strict';

  const PUZZLES = {
    low_to_mid: {
      id: 'low_to_mid',
      kind: 'sudoku4',
      badge: '🌱 低年級 → 🌿 中年級 通關挑戰',
      title: '4×4 果園小數獨',
      rule: '每一橫排、每一直排、每個 2×2 粗框裡，都要填入 1、2、3、4，不能重複喔！',
      unlockText: '🎉 破關成功！中年級・鐘樓學院大門打開囉！',
      boards: [
        {
          given: [
            1, 0, 3, 4,
            3, 4, 0, 2,
            0, 1, 4, 0,
            4, 0, 2, 1
          ],
          solution: [
            1, 2, 3, 4,
            3, 4, 1, 2,
            2, 1, 4, 3,
            4, 3, 2, 1
          ]
        },
        {
          given: [
            2, 0, 4, 1,
            4, 1, 0, 3,
            0, 4, 3, 0,
            3, 2, 0, 4
          ],
          solution: [
            2, 3, 4, 1,
            4, 1, 2, 3,
            1, 4, 3, 2,
            3, 2, 1, 4
          ]
        }
      ]
    },
    mid_to_high: {
      id: 'mid_to_high',
      kind: 'magic3',
      badge: '🌿 中年級 → 🌳 高年級 通關挑戰',
      title: '3×3 星空魔方陣',
      rule: '把 1～9 填進格子裡（每個數字只用一次），讓每一橫排、每一直排、兩條斜線加起來都是 15！',
      unlockText: '🎉 破關成功！通往高年級・溪畔星空村的石橋開放囉！',
      boards: [
        {
          given: [
            8, 0, 6,
            0, 5, 0,
            4, 0, 2
          ],
          solution: [
            8, 1, 6,
            3, 5, 7,
            4, 9, 2
          ]
        },
        {
          given: [
            2, 0, 4,
            7, 5, 0,
            0, 1, 0
          ],
          solution: [
            2, 9, 4,
            7, 5, 3,
            6, 1, 8
          ]
        }
      ]
    },
    high_bonus: {
      id: 'high_bonus',
      kind: 'sudoku4',
      badge: '🌳 高年級動腦挑戰',
      title: '進階 4×4 星空數獨',
      rule: '提示變少了！運用排除法，讓每一橫排、每一直排、每個 2×2 粗框都有 1、2、3、4！',
      unlockText: '🌟 太強了！高年級進階數獨破關成功！',
      boards: [
        {
          given: [
            3, 0, 0, 2,
            0, 2, 0, 0,
            0, 0, 2, 0,
            2, 0, 0, 1
          ],
          solution: [
            3, 4, 1, 2,
            1, 2, 3, 4,
            4, 1, 2, 3,
            2, 3, 4, 1
          ]
        },
        {
          given: [
            0, 2, 0, 4,
            4, 0, 2, 0,
            0, 4, 0, 2,
            2, 0, 4, 0
          ],
          solution: [
            1, 2, 3, 4,
            4, 3, 2, 1,
            3, 4, 1, 2,
            2, 1, 4, 3
          ]
        }
      ]
    }
  };

  function getSudokuConflicts(grid) {
    const bad = new Set();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        const v = grid[idx];
        if (!v) continue;
        // Row
        for (let cc = 0; cc < 4; cc++) {
          if (cc !== c && grid[r * 4 + cc] === v) bad.add(idx);
        }
        // Col
        for (let rr = 0; rr < 4; rr++) {
          if (rr !== r && grid[rr * 4 + c] === v) bad.add(idx);
        }
        // 2x2 Box
        const br = Math.floor(r / 2) * 2;
        const bc = Math.floor(c / 2) * 2;
        for (let rr = br; rr < br + 2; rr++) {
          for (let cc = bc; cc < bc + 2; cc++) {
            const j = rr * 4 + cc;
            if (j !== idx && grid[j] === v) bad.add(idx);
          }
        }
      }
    }
    return bad;
  }

  function isSudokuSolved(grid) {
    if (grid.some(v => v < 1 || v > 4)) return false;
    return getSudokuConflicts(grid).size === 0;
  }

  function getMagicConflicts(grid) {
    const bad = new Set();
    const counts = {};
    grid.forEach(v => { if (v) counts[v] = (counts[v] || 0) + 1; });
    grid.forEach((v, i) => { if (v && counts[v] > 1) bad.add(i); });
    return bad;
  }

  function getMagicLineSums(grid) {
    const rows = [0, 1, 2].map(r => {
      const vals = [grid[r * 3], grid[r * 3 + 1], grid[r * 3 + 2]];
      return { sum: vals[0] + vals[1] + vals[2], full: vals.every(Boolean) };
    });
    const cols = [0, 1, 2].map(c => {
      const vals = [grid[c], grid[c + 3], grid[c + 6]];
      return { sum: vals[0] + vals[1] + vals[2], full: vals.every(Boolean) };
    });
    const d1Vals = [grid[0], grid[4], grid[8]];
    const d2Vals = [grid[2], grid[4], grid[6]];
    return {
      rows,
      cols,
      d1: { sum: d1Vals[0] + d1Vals[1] + d1Vals[2], full: d1Vals.every(Boolean) },
      d2: { sum: d2Vals[0] + d2Vals[1] + d2Vals[2], full: d2Vals.every(Boolean) }
    };
  }

  function isMagicSolved(grid) {
    if (grid.some(v => v < 1 || v > 9)) return false;
    if (getMagicConflicts(grid).size > 0) return false;
    const s = getMagicLineSums(grid);
    return (
      s.rows.every(r => r.sum === 15) &&
      s.cols.every(c => c.sum === 15) &&
      s.d1.sum === 15 &&
      s.d2.sum === 15
    );
  }

  function mountGatePuzzle(container, puzzleId, opts) {
    const cfg = PUZZLES[puzzleId];
    if (!cfg || !container) return;
    const onSolved = (opts && opts.onSolved) || function () {};
    const onClose = (opts && opts.onClose) || function () {};

    let boardIdx = (opts && typeof opts.boardIdx === 'number')
      ? opts.boardIdx % cfg.boards.length
      : Math.floor(Math.random() * cfg.boards.length);
    let board = cfg.boards[boardIdx];
    let grid = board.given.slice();
    let selected = grid.findIndex(v => v === 0);
    let solved = false;
    let statusMsg = '';

    function resetBoard(nextIdx) {
      boardIdx = nextIdx % cfg.boards.length;
      board = cfg.boards[boardIdx];
      grid = board.given.slice();
      selected = grid.findIndex(v => v === 0);
      solved = false;
      statusMsg = '';
      render();
    }

    function pickNextBlank(fromIdx) {
      for (let step = 1; step <= grid.length; step++) {
        const j = (fromIdx + step) % grid.length;
        if (board.given[j] === 0 && grid[j] === 0) return j;
      }
      return fromIdx;
    }

    function setCellValue(num) {
      if (solved || selected < 0 || board.given[selected] !== 0) return;
      grid[selected] = num;
      statusMsg = '';
      if (global.MathKit && global.MathKit.SoundFX) {
        if (num === 0) global.MathKit.SoundFX.click();
        else global.MathKit.SoundFX.pop(num % 6);
      }

      const ok = cfg.kind === 'sudoku4' ? isSudokuSolved(grid) : isMagicSolved(grid);
      if (ok) {
        solved = true;
        statusMsg = cfg.unlockText;
        if (global.MathKit && global.MathKit.SoundFX) global.MathKit.SoundFX.victory();
        render();
        onSolved(puzzleId);
        return;
      }

      if (num > 0) {
        const nextBlank = pickNextBlank(selected);
        if (nextBlank !== selected) selected = nextBlank;
      }
      render();
    }

    function giveHint() {
      if (solved) return;
      let target = (selected >= 0 && board.given[selected] === 0 && grid[selected] !== board.solution[selected])
        ? selected
        : grid.findIndex((v, i) => board.given[i] === 0 && v !== board.solution[i]);
      if (target < 0) return;
      selected = target;
      setCellValue(board.solution[target]);
      if (!solved) {
        statusMsg = '💡 已幫你填入一格提示，繼續加油！';
        render();
      }
    }

    function renderSudokuBoard() {
      const bad = getSudokuConflicts(grid);
      return `
        <div class="mx-auto w-fit p-2 rounded-2xl bg-[#6B3A18] shadow-inner">
          <div class="grid grid-cols-4 gap-1">
            ${grid.map((val, i) => {
              const r = Math.floor(i / 4), c = i % 4;
              const isGiven = board.given[i] !== 0;
              const isSel = !solved && selected === i;
              const isBad = bad.has(i);
              const extraMargin = `${c === 1 ? 'mr-1' : ''} ${r === 1 ? 'mb-1' : ''}`;
              const bgCls = isGiven
                ? 'bg-[#F5E6C8] text-[#4A2002] border-[#C9A875]'
                : isBad
                  ? 'bg-rose-100 text-rose-700 border-rose-500'
                  : isSel
                    ? 'bg-amber-100 text-amber-900 border-amber-500 ring-2 ring-amber-400'
                    : 'bg-white text-sky-700 border-[#DFC398] hover:bg-amber-50';
              return `
                <button type="button" data-pz-cell="${i}" ${isGiven || solved ? 'disabled' : ''}
                  class="${extraMargin} w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 text-2xl sm:text-3xl font-black tabular-nums flex items-center justify-center transition-all ${bgCls} ${isGiven || solved ? 'cursor-default' : 'cursor-pointer'}">
                  ${val || ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function renderMagicBoard() {
      const bad = getMagicConflicts(grid);
      const sums = getMagicLineSums(grid);
      const sumBadge = (info) => {
        const cls = info.full
          ? (info.sum === 15 ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-rose-100 text-rose-700 border-rose-400')
          : 'bg-[#FFF3D1] text-[#7A3B08] border-[#E5C590]';
        return `<div class="w-11 h-8 rounded-full border-2 text-xs font-black tabular-nums flex items-center justify-center ${cls}">${info.sum}${info.full && info.sum === 15 ? '✓' : ''}</div>`;
      };

      const rowsHtml = [0, 1, 2].map(r => `
        <div class="flex items-center justify-center gap-1.5">
          ${[0, 1, 2].map(c => {
            const i = r * 3 + c;
            const val = grid[i];
            const isGiven = board.given[i] !== 0;
            const isSel = !solved && selected === i;
            const isBad = bad.has(i);
            const bgCls = isGiven
              ? 'bg-[#F5E6C8] text-[#4A2002] border-[#C9A875]'
              : isBad
                ? 'bg-rose-100 text-rose-700 border-rose-500'
                : isSel
                  ? 'bg-amber-100 text-amber-900 border-amber-500 ring-2 ring-amber-400'
                  : 'bg-white text-sky-700 border-[#DFC398] hover:bg-amber-50';
            return `
              <button type="button" data-pz-cell="${i}" ${isGiven || solved ? 'disabled' : ''}
                class="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-xl border-2 text-2xl sm:text-3xl font-black tabular-nums flex items-center justify-center transition-all ${bgCls} ${isGiven || solved ? 'cursor-default' : 'cursor-pointer'}">
                ${val || ''}
              </button>
            `;
          }).join('')}
          <div class="pl-1">${sumBadge(sums.rows[r])}</div>
        </div>
      `).join('');

      return `
        <div class="space-y-1.5">
          <div class="flex items-center justify-center gap-3 text-xs font-extrabold text-[#7A5534]">
            <span>↘ 主斜線：${sums.d1.sum}${sums.d1.full && sums.d1.sum === 15 ? ' ✅' : ' / 15'}</span>
            <span>↙ 副斜線：${sums.d2.sum}${sums.d2.full && sums.d2.sum === 15 ? ' ✅' : ' / 15'}</span>
          </div>
          <div class="mx-auto w-fit p-2.5 rounded-2xl bg-[#6B3A18] space-y-1.5 shadow-inner">
            ${rowsHtml}
          </div>
          <div class="flex items-center justify-center gap-1.5 pr-12">
            ${sums.cols.map(c => `<div class="w-16 sm:w-[68px] flex justify-center">${sumBadge(c)}</div>`).join('')}
          </div>
        </div>
      `;
    }

    function renderKeypad() {
      if (solved) {
        return `
          <button type="button" data-pz-done="1"
            class="btn-honey w-full py-3 rounded-2xl text-lg font-black cursor-pointer">
            🚪 進入新區域探險！
          </button>
        `;
      }
      if (cfg.kind === 'sudoku4') {
        return `
          <div class="grid grid-cols-5 gap-2">
            ${[1, 2, 3, 4].map(n => `
              <button type="button" data-pz-num="${n}"
                class="key-tile h-12 rounded-xl text-xl font-black tabular-nums cursor-pointer flex items-center justify-center">${n}</button>
            `).join('')}
            <button type="button" data-pz-num="0"
              class="btn-cream h-12 rounded-xl text-base font-black cursor-pointer flex items-center justify-center">⌫</button>
          </div>
        `;
      }
      const usedSet = new Set(grid.filter(Boolean));
      return `
        <div class="grid grid-cols-5 gap-1.5">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => {
            const used = usedSet.has(n);
            return `
              <button type="button" data-pz-num="${n}"
                class="key-tile h-11 rounded-xl text-lg font-black tabular-nums cursor-pointer flex items-center justify-center ${used ? 'opacity-45' : ''}">${n}</button>
            `;
          }).join('')}
          <button type="button" data-pz-num="0"
            class="btn-cream h-11 rounded-xl text-base font-black cursor-pointer flex items-center justify-center">⌫</button>
        </div>
      `;
    }

    function render() {
      container.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-black">${cfg.badge}</div>
              <h3 class="text-xl font-black text-[#4A2002] mt-1">🧠 ${cfg.title}</h3>
            </div>
            <button type="button" data-pz-close="1"
              class="btn-cream w-9 h-9 rounded-full text-base font-black cursor-pointer shrink-0">✕</button>
          </div>
          <p class="text-sm font-bold text-[#6E533B] leading-snug">${cfg.rule}</p>

          ${cfg.kind === 'sudoku4' ? renderSudokuBoard() : renderMagicBoard()}

          ${statusMsg ? `
            <div class="rounded-xl px-3 py-2 text-center text-sm font-black ${
              solved ? 'bg-emerald-50 border-2 border-emerald-400 text-emerald-700' : 'bg-amber-50 border-2 border-amber-300 text-amber-800'
            }">${statusMsg}</div>
          ` : ''}

          ${renderKeypad()}

          ${!solved ? `
            <div class="flex items-center justify-between gap-2 pt-0.5">
              <button type="button" data-pz-hint="1"
                class="btn-cream px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer">💡 提示一格</button>
              <button type="button" data-pz-swap="1"
                class="btn-cream px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer">🔄 換一題</button>
            </div>
          ` : ''}
        </div>
      `;

      container.querySelectorAll('[data-pz-cell]').forEach(btn => {
        btn.addEventListener('click', () => {
          selected = Number(btn.dataset.pzCell);
          if (global.MathKit && global.MathKit.SoundFX) global.MathKit.SoundFX.click();
          render();
        });
      });
      container.querySelectorAll('[data-pz-num]').forEach(btn => {
        btn.addEventListener('click', () => setCellValue(Number(btn.dataset.pzNum)));
      });
      const hintBtn = container.querySelector('[data-pz-hint]');
      if (hintBtn) hintBtn.addEventListener('click', giveHint);
      const swapBtn = container.querySelector('[data-pz-swap]');
      if (swapBtn) swapBtn.addEventListener('click', () => {
        if (global.MathKit && global.MathKit.SoundFX) global.MathKit.SoundFX.click();
        resetBoard(boardIdx + 1);
      });
      const closeBtn = container.querySelector('[data-pz-close]');
      if (closeBtn) closeBtn.addEventListener('click', () => {
        if (global.MathKit && global.MathKit.SoundFX) global.MathKit.SoundFX.click();
        onClose();
      });
      const doneBtn = container.querySelector('[data-pz-done]');
      if (doneBtn) doneBtn.addEventListener('click', () => {
        if (global.MathKit && global.MathKit.SoundFX) global.MathKit.SoundFX.click();
        onClose();
      });
    }

    render();
  }

  global.GatePuzzles = {
    PUZZLES,
    isSudokuSolved,
    isMagicSolved,
    mountGatePuzzle
  };
})(window);
