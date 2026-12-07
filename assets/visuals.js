/* 可可數學探險學院｜8 大互動教學教具模組（平順原地更新、零干擾動畫） */
(function (global) {
  'use strict';

  function fmt(s) {
    return (global.MathKit && global.MathKit.formatFractions) ? global.MathKit.formatFractions(s) : String(s || '');
  }

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function slicePath(cx, cy, r, startDeg, endDeg) {
    const [x1, y1] = polar(cx, cy, r, startDeg);
    const [x2, y2] = polar(cx, cy, r, endDeg);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  }

  /* =====================================================================
     1. 互動切蛋糕／披薩圓餅教具 (pie)
     ===================================================================== */
  function renderPie(container, cfg, vState, onChange) {
    if (vState.den === undefined) vState.den = cfg.den || 4;
    if (vState.selected === undefined) {
      vState.selected = Array.from({ length: cfg.shaded || 0 }, (_, i) => i);
    }
    const den = vState.den;
    const baseShaded = typeof cfg.baseShaded === 'number' ? cfg.baseShaded : null;
    const removedCount = typeof cfg.removedCount === 'number' ? cfg.removedCount : 0;
    const selSet = new Set(vState.selected.filter(i => i < den));
    if (baseShaded !== null) {
      for (let i = 0; i < Math.min(baseShaded, den); i++) selSet.add(i);
    }
    const fillColor = cfg.fillColor || '#F59E0B';
    const addColor = cfg.addColor || '#F59E0B';
    const removedColor = cfg.removedColor || '#FDA4AF';
    const baseColor = cfg.baseColor || '#FEF3C7';
    const clickable = cfg.clickable !== false;
    const cx = 90, cy = 90, r = 74;

    let slices = '';
    if (den === 1) {
      const on = selSet.has(0);
      slices = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${on ? fillColor : baseColor}" stroke="#7A3B08" stroke-width="3" data-slice="0" class="${clickable ? 'cursor-pointer' : ''}"/>`;
    } else if (cfg.unequal) {
      // 示範「沒有平分」的蛋糕（故意切一塊特別小、一塊特別大）
      const cuts = [0, 70, 210, 360];
      for (let i = 0; i < 3; i++) {
        slices += `<path d="${slicePath(cx, cy, r, cuts[i], cuts[i + 1])}" fill="${i === 0 ? '#FB923C' : baseColor}" stroke="#7A3B08" stroke-width="3"/>`;
      }
    } else {
      const step = 360 / den;
      for (let i = 0; i < den; i++) {
        let col = baseColor;
        const isLockedBase = baseShaded !== null && i < baseShaded;
        if (removedCount > 0) {
          col = i < (den - removedCount) ? fillColor : removedColor;
        } else if (isLockedBase) {
          col = fillColor;
        } else if (selSet.has(i)) {
          col = baseShaded !== null ? addColor : fillColor;
        }
        const canClick = clickable && !isLockedBase;
        slices += `<path d="${slicePath(cx, cy, r, i * step, (i + 1) * step)}" fill="${col}" stroke="#7A3B08" stroke-width="2.8" ${canClick ? `data-slice="${i}"` : ''} class="${canClick ? 'cursor-pointer hover:opacity-90' : ''}"/>`;
      }
    }

    const cutButtons = Array.isArray(cfg.cutOptions) ? `
      <div class="flex flex-wrap items-center justify-center gap-1.5">
        <span class="text-xs font-bold text-[#8A5A32]">切份數：</span>
        ${cfg.cutOptions.map(c => `
          <button type="button" data-cut="${c}"
            class="px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border-2 ${
              den === c ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'
            }">${c === 1 ? '完整 1 個' : `平分成 ${c} 份`}</button>
        `).join('')}
      </div>
    ` : '';

    const addedCount = baseShaded !== null ? Math.max(0, selSet.size - baseShaded) : 0;
    const legendHtml = baseShaded !== null ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${fillColor}"></span>${fmt(cfg.baseLabel || `原本 ${baseShaded}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${addColor}"></span>${fmt(cfg.addLabel || '再放入')} ${addedCount > 0 ? fmt(`${addedCount}/${den}`) : '0 份'}</span>
      </div>
    ` : (removedCount > 0 ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${fillColor}"></span>${fmt(cfg.remainLabel || '剩下的部分')}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${removedColor}"></span>${fmt(cfg.removedLabel || `拿走 ${removedCount}/${den}`)}</span>
      </div>
    ` : '');

    container.innerHTML = `
      <div class="flex flex-col items-center gap-3">
        ${cutButtons}
        <svg viewBox="0 0 180 180" width="176" height="176" class="select-none">
          ${slices}
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#7A3B08"/>
        </svg>
        ${legendHtml}
        <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08] bg-white border-2 border-[#EEDAB6] rounded-full px-3.5 py-1.5 tabular-nums">
          ${cfg.unequal
            ? '⚠️ 仔細看看這 3 塊的大小一樣大嗎？'
            : cfg.hideReadout
              ? (baseShaded !== null
                  ? `已多放入 ${addedCount} 份（點擊空白蛋糕塊可增加或取消）`
                  : (clickable ? `已選取 ${selSet.size} 份（點擊蛋糕塊可選取或取消）` : fmt(cfg.caption || `平分成 ${den} 份`)))
              : `目前選取：<strong class="text-amber-600">${fmt(`${selSet.size}/${den}`)}</strong>（平分成 ${den} 份中的 ${selSet.size} 份）`}
        </div>
      </div>
    `;

    if (clickable && !cfg.unequal) {
      container.querySelectorAll('[data-slice]').forEach(el => {
        el.addEventListener('click', () => {
          MathKit.SoundFX.pop(Number(el.dataset.slice));
          const idx = Number(el.dataset.slice);
          if (baseShaded !== null && idx < baseShaded) return;
          if (selSet.has(idx)) selSet.delete(idx);
          else selSet.add(idx);
          vState.selected = Array.from(selSet).sort((a, b) => a - b);
          renderPie(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }

    container.querySelectorAll('[data-cut]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.den = Number(btn.dataset.cut);
        vState.selected = [];
        renderPie(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* =====================================================================
     2. 互動雞蛋盒／集合分數教具 (eggbox)
     ===================================================================== */
  function renderEggbox(container, cfg, vState, onChange) {
    const total = cfg.total || 6;
    const cols = cfg.cols || Math.min(total, 6);
    const icon = cfg.itemIcon || '🥚';
    const clickable = cfg.clickable !== false;
    if (vState.selected === undefined) {
      vState.selected = Array.from({ length: cfg.shaded || 0 }, (_, i) => i);
    }
    const selSet = new Set(vState.selected);

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="inline-grid gap-2 p-3 rounded-2xl bg-[#FFF4D6] border-2 border-[#D9B382]" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
          ${Array.from({ length: total }, (_, i) => {
            const on = selSet.has(i);
            return `
              <button type="button" data-egg="${i}" ${clickable ? '' : 'disabled'}
                class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center text-2xl transition-colors ${
                  on ? 'bg-amber-400 border-amber-600 shadow-sm' : 'bg-white border-[#E6C99E]'
                } ${clickable ? 'cursor-pointer hover:bg-amber-100' : ''}">
                ${on ? icon : `<span class="opacity-35">${icon}</span>`}
              </button>
            `;
          }).join('')}
        </div>
        <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">
          ${cfg.hideReadout
            ? `一盒共 ${total} 個，目前已點亮 <strong class="text-amber-600">${selSet.size}</strong> 個`
            : `已拿取：<strong class="text-amber-600">${fmt(`${selSet.size}/${total}`)}</strong> 盒（共 ${total} 個中的 ${selSet.size} 個）`}
        </div>
      </div>
    `;

    if (clickable) {
      container.querySelectorAll('[data-egg]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.egg);
          MathKit.SoundFX.pop(i);
          if (selSet.has(i)) selSet.delete(i);
          else selSet.add(i);
          vState.selected = Array.from(selSet).sort((a, b) => a - b);
          renderEggbox(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }
  }

  /* =====================================================================
     3. 互動分數條／等值分數與比大小教具 (bar_compare)
     ===================================================================== */
  function renderBarCompare(container, cfg, vState) {
    const bars = cfg.bars || [];
    if (vState.mult === undefined) vState.mult = 1;
    const multOptions = cfg.multOptions || null;
    const interactive = !!cfg.interactive;
    if (interactive && !vState.barCounts) {
      vState.barCounts = bars.map(b => (typeof b.shaded === 'number' ? b.shaded : 0));
    }

    container.innerHTML = `
      <div class="space-y-3 max-w-md mx-auto">
        ${cfg.caption ? `<div class="text-xs sm:text-sm font-bold text-[#8A5A32] text-center">${fmt(cfg.caption)}</div>` : ''}
        ${bars.map((b, bi) => {
          const mult = b.scalable ? vState.mult : 1;
          const d = b.den * mult;
          const targetN = b.num * mult;
          const n = interactive ? vState.barCounts[bi] : targetN;
          const matched = interactive && n === targetN;
          const col = b.color || (bi === 0 ? '#F59E0B' : '#0EA5E9');
          return `
            <div class="space-y-1.5 ${interactive ? `p-2.5 rounded-2xl border-2 transition-colors ${matched ? 'bg-emerald-50/75 border-emerald-400' : 'bg-[#FFFDF7] border-[#EEDAB6]'}` : ''}">
              <div class="flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold">
                <span>${fmt(b.label || `分數 ${bi + 1}`)}</span>
                <span class="flex items-center gap-1.5 tabular-nums" style="color:${col}">
                  ${interactive
                    ? `<span>已塗：${n > 0 ? fmt(`${n}/${d}`) : '0 格'}</span>${matched ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-black">✅ 塗好了</span>' : ''}`
                    : (b.hideLabel ? '？' : fmt(`${n}/${d}`))}
                </span>
              </div>
              <div class="flex w-full h-10 sm:h-9 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
                ${Array.from({ length: d }, (_, i) => `
                  <div ${interactive ? `data-bc-cell="${bi}:${i}"` : ''}
                    class="flex-1 border-r last:border-r-0 border-[#7A3B08]/40 transition-colors ${interactive ? 'cursor-pointer hover:opacity-85' : ''}"
                    style="background:${i < n ? col : '#FFFDF7'};"></div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
        ${multOptions ? `
          <div class="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span class="text-xs font-bold text-[#8A5A32]">等值細切觀察：</span>
            ${multOptions.map(m => `
              <button type="button" data-bm="${m}"
                class="px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border-2 ${
                  vState.mult === m ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'
                }">${m === 1 ? '原分數' : `各切細 ×${m}`}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    if (interactive) {
      container.querySelectorAll('[data-bc-cell]').forEach(el => {
        el.addEventListener('click', () => {
          const [biStr, ciStr] = el.dataset.bcCell.split(':');
          const bi = Number(biStr), ci = Number(ciStr);
          MathKit.SoundFX.pop(ci);
          vState.barCounts[bi] = (vState.barCounts[bi] === ci + 1) ? ci : (ci + 1);
          renderBarCompare(container, cfg, vState);
        });
      });
    }

    container.querySelectorAll('[data-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mult = Number(btn.dataset.bm);
        renderBarCompare(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     4. 帶分數與假分數圓餅教具 (mixed_pie)
     ===================================================================== */
  function renderMixedPie(container, cfg, vState) {
    const num = cfg.num || 7;
    const den = cfg.den || 4;
    const baseNum = typeof cfg.baseNum === 'number' ? cfg.baseNum : null;
    const removedNum = typeof cfg.removedNum === 'number' ? cfg.removedNum : 0;
    const totalNum = removedNum > 0 ? (cfg.totalNum || (num + removedNum)) : num;
    const wholes = Math.floor(num / den);
    const rem = num % den;
    const count = Math.ceil(totalNum / den);
    if (vState.mode === undefined) vState.mode = 'improper';

    const col1 = cfg.color1 || '#F59E0B';
    const col2 = cfg.color2 || '#0EA5E9';
    const removedCol = cfg.removedColor || '#FDA4AF';
    const remainCol = cfg.remainColor || '#10B981';

    function drawOne(pieIdx) {
      const cx = 44, cy = 44, r = 36;
      const step = 360 / den;
      let s = '';
      for (let i = 0; i < den; i++) {
        const gIdx = pieIdx * den + i;
        let fill = '#FEF3C7';
        if (removedNum > 0) {
          if (gIdx < removedNum) fill = removedCol;
          else if (gIdx < totalNum) fill = remainCol;
        } else if (baseNum !== null) {
          if (gIdx < baseNum) fill = col1;
          else if (gIdx < num) fill = col2;
        } else {
          if (gIdx < num) fill = col1;
        }
        s += `<path d="${slicePath(cx, cy, r, i * step, (i + 1) * step)}" fill="${fill}" stroke="#7A3B08" stroke-width="2.2"/>`;
      }
      return `<svg viewBox="0 0 88 88" width="84" height="84">${s}</svg>`;
    }

    const pies = [];
    for (let p = 0; p < count; p++) {
      pies.push(drawOne(p));
    }

    const legendHtml = baseNum !== null ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${col1}"></span>${fmt(cfg.legend1 || `原本 ${baseNum}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${col2}"></span>${fmt(cfg.legend2 || `再增加 ${num - baseNum}/${den}`)}</span>
      </div>
    ` : (removedNum > 0 ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${removedCol}"></span>${fmt(cfg.removedLabel || `用掉 ${removedNum}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${remainCol}"></span>${fmt(cfg.remainLabel || '剩下的部分')}</span>
      </div>
    ` : '');

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="flex flex-wrap items-center justify-center gap-3">${pies.join('')}</div>
        ${legendHtml}
        ${removedNum === 0 ? `
          <div class="flex flex-wrap items-center justify-center gap-2">
            <button type="button" data-mm="improper" class="px-3 py-1 rounded-full text-xs font-extrabold border-2 cursor-pointer ${vState.mode === 'improper' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">
              看全部小塊（假分數）
            </button>
            <button type="button" data-mm="mixed" class="px-3 py-1 rounded-full text-xs font-extrabold border-2 cursor-pointer ${vState.mode === 'mixed' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">
              看完整圓（帶分數）
            </button>
          </div>
        ` : ''}
        <div class="text-sm sm:text-base font-extrabold text-[#7A3B08]">
          ${cfg.caption
            ? fmt(cfg.caption)
            : (cfg.hideAnswer
                ? (vState.mode === 'improper' ? `每 1 個圓平分成 ${den} 塊，數數看塗色共有幾塊！` : `先數有幾個完整圓，再看最後一個圓塗了幾分之幾！`)
                : (vState.mode === 'improper'
                    ? fmt(`共有 ${num} 塊 1/${den} ＝ ${num}/${den}`)
                    : (rem ? fmt(`共有 ${wholes} 又 ${rem}/${den} 個圓`) : `共有 ${wholes} 個完整圓`)))}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-mm]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mode = btn.dataset.mm;
        renderMixedPie(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     4b. 互動式雙分數圓餅塗色比較教具 (mixed_pie_compare)
     讓孩子自行點擊圓餅扇形塗出兩個分數（如 9/4 與 2 又 3/4），上下對齊比較
     ===================================================================== */
  function renderMixedPieCompare(container, cfg, vState, onChange) {
    const items = cfg.items || [];
    if (!vState.pieCompareMasks) {
      vState.pieCompareMasks = items.map(it => {
        const total = (it.piesCount || 3) * (it.den || 4);
        const init = it.shaded || 0;
        return Array.from({ length: total }, (_, i) => i < init);
      });
    }

    function formatReadout(cnt, den, mode) {
      if (cnt === 0) return '還沒塗色';
      if (mode === 'mixed') {
        const w = Math.floor(cnt / den);
        const r = cnt % den;
        if (w === 0) return fmt(`${r}/${den}`);
        if (r === 0) return `${w} 個整圓`;
        return fmt(`${w} 又 ${r}/${den}`);
      }
      return fmt(`${cnt}/${den}`);
    }

    container.innerHTML = `
      <div class="space-y-3">
        ${cfg.caption ? `<div class="text-sm font-bold text-[#8A5A32] text-center">${fmt(cfg.caption)}</div>` : ''}
        <div class="space-y-2.5">
          ${items.map((it, idx) => {
            const den = it.den || 4;
            const piesCount = it.piesCount || 3;
            const total = piesCount * den;
            const mask = vState.pieCompareMasks[idx];
            const cnt = mask.filter(Boolean).length;
            const matched = typeof it.target === 'number' && cnt === it.target;
            const col = it.color || (idx === 0 ? '#F59E0B' : '#0EA5E9');
            const baseCol = it.baseColor || (idx === 0 ? '#FEF3C7' : '#E0F2FE');
            const step = 360 / den;

            const piesHtml = Array.from({ length: piesCount }, (_, p) => {
              let paths = '';
              for (let s = 0; s < den; s++) {
                const gIdx = p * den + s;
                const filled = mask[gIdx];
                paths += `<path d="${slicePath(40, 40, 33, s * step, (s + 1) * step)}"
                  fill="${filled ? col : baseCol}" stroke="#7A3B08" stroke-width="2.1"
                  data-mpc-slice="${idx}:${gIdx}" class="cursor-pointer transition-colors hover:opacity-85"/>`;
              }
              return `<svg viewBox="0 0 80 80" width="76" height="76" class="shrink-0 select-none">${paths}</svg>`;
            }).join('');

            return `
              <div class="rounded-2xl border-2 p-3 space-y-2.5 transition-colors ${
                matched ? 'bg-emerald-50/75 border-emerald-400' : 'bg-[#FFFDF7] border-[#EEDAB6]'
              }">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 text-base font-black text-[#7A3B08]">
                    <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${col}"></span>
                    <span>請塗出 ${fmt(it.label)}</span>
                  </div>
                  <div class="flex items-center gap-1.5 text-sm font-extrabold">
                    <span class="text-[#6E533B]">已塗：</span>
                    <span class="tabular-nums" style="color:${col}">${formatReadout(cnt, den, it.displayMode)}</span>
                    ${matched ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-xs font-black">✅ 塗好了</span>` : ''}
                  </div>
                </div>
                <div class="flex items-center justify-center gap-2.5 sm:gap-4 py-0.5">
                  ${piesHtml}
                </div>
                <div class="flex flex-wrap items-center justify-center gap-1.5">
                  <button type="button" data-mpc-step="${idx}:-1"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">－1 塊</button>
                  <button type="button" data-mpc-step="${idx}:1"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">＋1 塊</button>
                  <button type="button" data-mpc-step="${idx}:${den}"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">＋1 整圓</button>
                  <button type="button" data-mpc-clear="${idx}"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer text-[#8A5A32]">清空</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-mpc-slice]').forEach(el => {
      el.addEventListener('click', () => {
        const [idxStr, gIdxStr] = el.dataset.mpcSlice.split(':');
        const idx = Number(idxStr), gIdx = Number(gIdxStr);
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx][gIdx] = !vState.pieCompareMasks[idx][gIdx];
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-mpc-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.dataset.mpcStep.split(':');
        const idx = Number(idxStr), delta = Number(deltaStr);
        const mask = vState.pieCompareMasks[idx];
        const nextCnt = Math.max(0, Math.min(mask.length, mask.filter(Boolean).length + delta));
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx] = mask.map((_, i) => i < nextCnt);
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-mpc-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.mpcClear);
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx] = vState.pieCompareMasks[idx].map(() => false);
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* =====================================================================
     5. 互動十格條／百格板小數教具 (decimal_grid)
     ===================================================================== */
  function renderDecimalGrid(container, cfg, vState, onChange) {
    const mode = cfg.mode || 'tenths'; // 'tenths' | 'hundredths'
    const maxCount = mode === 'tenths' ? (cfg.barsCount || 1) * 10 : 100;
    const stepVal = mode === 'tenths' ? 0.1 : 0.01;
    const decimals = mode === 'tenths' ? 1 : 2;
    const clickable = cfg.clickable !== false;
    const baseShaded = typeof cfg.baseShaded === 'number' ? cfg.baseShaded : null;
    const minCount = baseShaded !== null ? baseShaded : 0;
    if (vState.count === undefined) vState.count = cfg.shaded !== undefined ? cfg.shaded : minCount;

    const valStr = (vState.count * stepVal).toFixed(decimals);
    const baseStr = baseShaded !== null ? (baseShaded * stepVal).toFixed(decimals) : '';
    const addedCount = baseShaded !== null ? Math.max(0, vState.count - baseShaded) : 0;
    const addedStr = (addedCount * stepVal).toFixed(decimals);

    let gridHTML = '';
    if (mode === 'tenths') {
      const bars = cfg.barsCount || 1;
      gridHTML = Array.from({ length: bars }, (_, bi) => `
        <div class="flex w-full max-w-md mx-auto h-12 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
          ${Array.from({ length: 10 }, (_, ci) => {
            const idx = bi * 10 + ci;
            const on = idx < vState.count;
            const isAdded = baseShaded !== null && idx >= baseShaded && on;
            const fillCls = !on ? 'bg-[#FFFDF7]' : (isAdded ? 'bg-teal-500' : 'bg-amber-400');
            const hoverCls = clickable ? (baseShaded !== null && idx < baseShaded ? 'cursor-default' : 'cursor-pointer hover:bg-teal-100') : '';
            return `<button type="button" data-dg="${idx}" ${clickable ? '' : 'disabled'}
              class="flex-1 border-r last:border-r-0 border-[#7A3B08]/35 transition-colors ${fillCls} ${hoverCls}"></button>`;
          }).join('')}
        </div>
      `).join('');
    } else {
      gridHTML = `
        <div class="grid grid-cols-10 gap-0.5 w-52 h-52 sm:w-56 sm:h-56 mx-auto p-1.5 rounded-2xl bg-[#FFF4D6] border-2 border-[#7A3B08]">
          ${Array.from({ length: 100 }, (_, i) => {
            const on = i < vState.count;
            const isAdded = baseShaded !== null && i >= baseShaded && on;
            const fillCls = !on ? 'bg-white' : (isAdded ? 'bg-amber-500' : 'bg-teal-500');
            return `<button type="button" data-dg="${i}" ${clickable ? '' : 'disabled'}
              class="rounded-[2px] border border-[#7A3B08]/20 ${fillCls} ${clickable ? 'cursor-pointer' : ''}"></button>`;
          }).join('')}
        </div>
      `;
    }

    const readoutHTML = baseShaded !== null
      ? `
        <div class="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#EEDAB6] tabular-nums text-xs sm:text-sm font-extrabold">
          <span class="inline-flex items-center gap-1 text-[#7A3B08]">
            <span class="w-3 h-3 rounded-sm bg-amber-400 border border-[#7A3B08]/50 inline-block"></span>
            原本 <strong class="text-amber-600">${baseStr}</strong>
          </span>
          <span class="text-[#8A5A32]">＋</span>
          <span class="inline-flex items-center gap-1 text-[#7A3B08]">
            <span class="w-3 h-3 rounded-sm bg-teal-500 border border-[#7A3B08]/50 inline-block"></span>
            再倒入 <strong class="text-teal-600">${addedStr}</strong>
          </span>
        </div>
      `
      : `
        <div class="inline-block px-3.5 py-1 rounded-full bg-white border-2 border-[#EEDAB6] tabular-nums text-xs sm:text-sm font-extrabold">
          ${cfg.hideReadout ? `已塗色 <strong class="text-amber-600">${vState.count}</strong> 格` : `目前小數：<strong class="text-amber-600">${valStr}</strong>`}
        </div>
      `;

    container.innerHTML = `
      <div class="space-y-3 text-center">
        ${gridHTML}
        ${clickable ? `
          <div class="space-y-2">
            ${readoutHTML}
            <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs font-extrabold">
              ${mode === 'hundredths' ? `<button type="button" data-dstep="-10" class="btn-cream min-h-[38px] px-3 py-1.5 rounded-full cursor-pointer">−0.1</button>` : ''}
              <button type="button" data-dstep="-1" class="btn-cream min-h-[38px] px-3.5 py-1.5 rounded-full cursor-pointer">−${stepVal}</button>
              <button type="button" data-dstep="1" class="btn-cream min-h-[38px] px-3.5 py-1.5 rounded-full cursor-pointer">+${stepVal}</button>
              ${mode === 'hundredths' ? `<button type="button" data-dstep="10" class="btn-cream min-h-[38px] px-3 py-1.5 rounded-full cursor-pointer">+0.1</button>` : ''}
            </div>
          </div>
        ` : `
          <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">
            ${fmt(cfg.caption || (cfg.hideReadout ? `數數看塗色了幾格！（1 格 ＝ ${stepVal}）` : `塗色代表：${valStr}`))}
          </div>
        `}
      </div>
    `;

    if (clickable) {
      container.querySelectorAll('[data-dg]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.dg);
          if (i < minCount) return;
          MathKit.SoundFX.click();
          const next = (i + 1 === vState.count) ? i : i + 1;
          vState.count = Math.max(minCount, next);
          renderDecimalGrid(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
      container.querySelectorAll('[data-dstep]').forEach(btn => {
        btn.addEventListener('click', () => {
          const d = Number(btn.dataset.dstep);
          MathKit.SoundFX.click();
          vState.count = Math.max(minCount, Math.min(maxCount, vState.count + d));
          renderDecimalGrid(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }
  }

  /* =====================================================================
     6. 位值表與小數點搬家機 (place_value — 手機直式獨立小數點欄不重疊、空白格不放黑點)
     ===================================================================== */
  function renderPlaceValue(container, cfg, vState) {
    const isBlank = !!cfg.blank;
    const hideLabels = !!cfg.hideLabels;
    const base = cfg.baseValue !== undefined ? cfg.baseValue : 3.45;
    const hasSecond = cfg.secondValue !== undefined;
    if (vState.shift === undefined) vState.shift = 0;

    function splitDigits(n) {
      const fixed = Number(n.toPrecision(10)).toFixed(3);
      const [intPart, rawDecPart] = fixed.split('.');
      const decPart = rawDecPart.replace(/0+$/, '');
      const padded = intPart.padStart(3, ' ');
      return {
        left: [
          padded[padded.length - 3].trim() || '',
          padded[padded.length - 2].trim() || '',
          padded[padded.length - 1]
        ],
        right: [
          decPart[0] || '',
          decPart[1] || '',
          decPart[2] || ''
        ]
      };
    }

    const val = Number((base * Math.pow(10, vState.shift)).toPrecision(10));
    const d1 = splitDigits(val);
    const d2 = hasSecond ? splitDigits(cfg.secondValue) : null;

    const leftMeta = [
      { label: '百', full: '百位' },
      { label: '十', full: '十位' },
      { label: '個', full: '個位' }
    ];
    const rightMeta = [
      { label: '十分', full: '十分位' },
      { label: '百分', full: '百分位' },
      { label: '千分', full: '千分位' }
    ];

    const colCard = (meta, val1, val2) => {
      const digit1 = isBlank ? '' : val1;
      const digit2 = hasSecond ? val2 : '';
      const isHighlight = !isBlank && !hasSecond && cfg.highlightDigit !== undefined && digit1 === String(cfg.highlightDigit);
      return `
        <div class="flex-1 min-w-0 ${isHighlight ? 'bg-amber-50 border-amber-400' : 'bg-white border-[#EEDAB6]'} border-2 rounded-xl py-2 px-0.5 sm:px-1.5">
          <div class="text-[11px] sm:text-xs font-bold ${isHighlight ? 'text-amber-700' : 'text-[#8A5A32]'} whitespace-nowrap">
            ${hideLabels
              ? (isHighlight ? '？位' : '&nbsp;')
              : `<span class="sm:hidden">${meta.label}</span><span class="hidden sm:inline">${meta.full}</span>`}
          </div>
          <div class="text-xl sm:text-2xl font-black tabular-nums ${isHighlight ? 'text-amber-700' : 'text-[#5C3310]'} mt-0.5 min-h-[1.75rem] sm:min-h-[2rem]">${digit1 === '' ? '&nbsp;' : digit1}</div>
          ${hasSecond ? `<div class="text-xl sm:text-2xl font-black tabular-nums text-sky-600 mt-1 pt-1 border-t border-dashed border-[#EEDAB6] min-h-[1.95rem] sm:min-h-[2.2rem]">${digit2 === '' ? '&nbsp;' : digit2}</div>` : ''}
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="flex items-stretch gap-1 sm:gap-1.5 max-w-lg mx-auto">
          ${hasSecond && cfg.operator ? `
            <div class="flex flex-col justify-end pb-2.5 w-6 sm:w-7 shrink-0 text-xl sm:text-2xl font-black text-sky-600 leading-none">${cfg.operator}</div>
          ` : ''}
          ${leftMeta.map((m, i) => colCard(m, d1.left[i], d2 ? d2.left[i] : '')).join('')}
          <div class="flex flex-col ${hasSecond ? 'justify-end gap-2 pb-2' : 'justify-end pb-1.5'} items-center w-3 sm:w-4 shrink-0 text-2xl sm:text-3xl font-black text-rose-500 leading-none">
            <span>.</span>
            ${hasSecond ? '<span>.</span>' : ''}
          </div>
          ${rightMeta.map((m, i) => colCard(m, d1.right[i], d2 ? d2.right[i] : '')).join('')}
        </div>
        ${cfg.caption ? `<p class="text-xs sm:text-sm font-bold text-[#8A5A32]">${fmt(cfg.caption)}</p>` : ''}
        ${!isBlank && !hasSecond && cfg.interactive !== false ? `
          <div class="grid grid-cols-3 gap-1.5 max-w-md mx-auto text-xs font-extrabold">
            <button type="button" data-pv="-1" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">÷ 10</button>
            <button type="button" data-pv="0" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">還原 ${base}</button>
            <button type="button" data-pv="1" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">× 10</button>
          </div>
          <div class="text-xs font-extrabold text-[#7A3B08] tabular-nums">
            目前數值：<strong class="text-amber-600 text-base">${val}</strong>
          </div>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-pv]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        const op = Number(btn.dataset.pv);
        if (op === 0) vState.shift = 0;
        else vState.shift = Math.max(-3, Math.min(3, vState.shift + op));
        renderPlaceValue(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     7. 互動方格周長與面積實驗板 (grid_geo — 圖形探險島)
     ===================================================================== */
  function renderGridGeo(container, cfg, vState) {
    const w = cfg.w || 4;
    const h = cfg.h || 3;
    const cutW = cfg.cutW || 0;
    const cutH = cfg.cutH || 0;
    if (vState.view === undefined) vState.view = cfg.defaultView || 'both'; // 'perimeter' | 'area' | 'both'

    const cell = 34, pad = 26;
    const svgW = w * cell + pad * 2;
    const svgH = h * cell + pad * 2;

    let cells = '';
    for (let r = 0; r < h; r++) {
      for (let c = 0; c < w; c++) {
        if (cutW > 0 && cutH > 0 && r < cutH && c >= w - cutW) continue;
        const x = pad + c * cell;
        const y = pad + r * cell;
        const fill = (vState.view === 'area' || vState.view === 'both') ? '#A7F3D0' : '#FFFFFF';
        cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" stroke="#94A3B8" stroke-width="1.2"/>`;
      }
    }

    // 外圍周長線
    let outlinePath = '';
    if (cutW > 0 && cutH > 0) {
      const x0 = pad, y0 = pad;
      const x1 = pad + (w - cutW) * cell;
      const y1 = pad + cutH * cell;
      const x2 = pad + w * cell;
      const y2 = pad + h * cell;
      outlinePath = `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x0} ${y2} Z`;
    } else {
      outlinePath = `M ${pad} ${pad} H ${pad + w * cell} V ${pad + h * cell} H ${pad} Z`;
    }
    const perimStroke = (vState.view === 'perimeter' || vState.view === 'both') ? '#E11D48' : '#7A3B08';
    const perimWidth = (vState.view === 'perimeter' || vState.view === 'both') ? 4.5 : 2.5;

    const unit = cfg.unit || '公分';

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <svg viewBox="0 0 ${svgW} ${svgH}" width="${Math.min(260, svgW)}" height="${Math.min(210, svgH)}" class="mx-auto">
          ${cells}
          <path d="${outlinePath}" fill="none" stroke="${perimStroke}" stroke-width="${perimWidth}" stroke-linejoin="round"/>
          <text x="${pad + (w * cell) / 2}" y="${pad + h * cell + 19}" text-anchor="middle" font-size="13" font-weight="800" fill="#7A3B08">${cfg.bottomLabel || `${w} ${unit}`}</text>
          <text x="${pad - 12}" y="${pad + (h * cell) / 2 + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#7A3B08">${cfg.leftLabel || `${h}`}</text>
        </svg>
        <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs font-extrabold">
          <button type="button" data-gv="perimeter" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'perimeter' ? 'bg-rose-500 text-white border-rose-600' : 'btn-cream'}">📏 看外圍周長（紅線）</button>
          <button type="button" data-gv="area" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'area' ? 'bg-emerald-500 text-white border-emerald-600' : 'btn-cream'}">🟩 看內部面積（綠格）</button>
          <button type="button" data-gv="both" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'both' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">👀 同時觀察</button>
        </div>
        <div class="text-xs font-bold text-[#8A5A32]">
          每一小格邊長都是 1 ${unit}（1 格面積 ＝ 1 平方${unit}）
        </div>
      </div>
    `;

    container.querySelectorAll('[data-gv]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.view = btn.dataset.gv;
        renderGridGeo(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     8. 高年級幾何面積割補實驗板 (shape_area — 面積大師 Level 2)
     ===================================================================== */
  function renderShapeArea(container, cfg, vState) {
    const shape = cfg.shape || 'triangle'; // 'triangle' | 'parallelogram' | 'trapezoid'
    if (vState.transformed === undefined) vState.transformed = false;

    let svgBody = '';
    let toggleText = '';
    let formulaTip = '';

    if (shape === 'triangle') {
      const b = cfg.base || 10, h = cfg.height || 6;
      toggleText = vState.transformed ? '↩ 還原成單一三角形' : '✨ 複製拼成長方形看看（為什麼要 ÷2？）';
      formulaTip = '三角形面積 ＝ 底 × 高 ÷ 2';
      svgBody = `
        <rect x="45" y="28" width="170" height="92" fill="${vState.transformed ? '#FEF3C7' : 'none'}" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>
        <polygon points="45,120 215,120 115,28" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
        ${vState.transformed ? `
          <polygon points="45,120 115,28 45,28" fill="#BFDBFE" fill-opacity="0.7" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="215,120 115,28 215,28" fill="#BFDBFE" fill-opacity="0.7" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
        ` : ''}
        <line x1="115" y1="28" x2="115" y2="120" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
        <rect x="115" y="108" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
        <text x="130" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#7A3B08">底 = ${b} cm</text>
        <text x="148" y="80" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
        ${cfg.slant ? `<text x="182" y="66" font-size="12" font-weight="700" fill="#64748B">斜邊 ${cfg.slant} cm</text>` : ''}
      `;
    } else if (shape === 'parallelogram') {
      const b = cfg.base || 12, h = cfg.height || 5;
      toggleText = vState.transformed ? '↩ 還原平行四邊形' : '✂️ 剪下左邊直角三角形移到右邊！';
      formulaTip = '平行四邊形面積 ＝ 底 × 高（不是乘斜邊喔！）';
      svgBody = vState.transformed ? `
        <rect x="70" y="30" width="145" height="90" fill="#A7F3D0" stroke="#059669" stroke-width="3"/>
        <polygon points="180,30 215,30 215,120" fill="#6EE7B7" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="70" y1="30" x2="70" y2="120" stroke="#E11D48" stroke-width="2.5"/>
        <text x="142" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#065F46">長（底）= ${b} cm</text>
        <text x="42" y="78" text-anchor="middle" font-size="13" font-weight="900" fill="#E11D48">高 = ${h}</text>
      ` : `
        <polygon points="70,30 215,30 180,120 35,120" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
        <line x1="70" y1="30" x2="70" y2="120" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
        <rect x="70" y="108" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
        <text x="108" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#7A3B08">底 = ${b} cm</text>
        <text x="104" y="80" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
        ${cfg.slant ? `<text x="206" y="80" font-size="12" font-weight="700" fill="#64748B">斜邊 ${cfg.slant}</text>` : ''}
      `;
    } else {
      const top = cfg.top || 6, bot = cfg.bottom || 10, h = cfg.height || 5;
      toggleText = vState.transformed ? '↩ 還原單一梯形' : '✨ 倒拼成大平行四邊形看看！';
      formulaTip = '梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2';
      svgBody = `
        <polygon points="55,32 135,32 165,120 35,120" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
        ${vState.transformed ? `
          <polygon points="135,32 265,32 245,120 165,120" fill="#BFDBFE" fill-opacity="0.75" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 3"/>
        ` : ''}
        <line x1="55" y1="32" x2="55" y2="120" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
        <rect x="55" y="108" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
        <text x="95" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="#0284C7">上底 = ${top} cm</text>
        <text x="100" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="#7A3B08">下底 = ${bot} cm</text>
        <text x="90" y="80" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
      `;
    }

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <svg viewBox="0 0 280 154" width="276" height="152" class="mx-auto overflow-visible">
          ${svgBody}
        </svg>
        <button type="button" data-stoggle="1" class="btn-cream px-4 py-1.5 rounded-full text-xs font-extrabold cursor-pointer">
          ${toggleText}
        </button>
        <div class="text-xs font-bold text-[#8A5A32]">💡 ${formulaTip}</div>
      </div>
    `;

    container.querySelector('[data-stoggle]').addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.transformed = !vState.transformed;
      renderShapeArea(container, cfg, vState);
    });
  }

  /* =====================================================================
     5b. 雙小數並排互動塗色對照板 (decimal_compare — 讓孩子自己分別塗出兩數再比大小)
     ===================================================================== */
  function renderDecimalCompare(container, cfg, vState, onChange) {
    const mode = cfg.mode || 'hundredths'; // 'hundredths' | 'tenths'
    const barsCount = cfg.barsCount || 2;
    const maxCount = mode === 'tenths' ? barsCount * 10 : 100;
    const stepVal = mode === 'tenths' ? 0.1 : 0.01;
    const leftCfg = cfg.left || { label: '0.3', color: 'teal' };
    const rightCfg = cfg.right || { label: '0.29', color: 'amber' };

    if (!vState.compareCounts) {
      vState.compareCounts = [leftCfg.shaded || 0, rightCfg.shaded || 0];
    }

    const palette = {
      teal:  { cell: 'bg-teal-500',  badge: 'bg-teal-600 text-white',  border: 'border-teal-300',  text: 'text-teal-700' },
      amber: { cell: 'bg-amber-500', badge: 'bg-amber-500 text-white', border: 'border-amber-300', text: 'text-amber-700' }
    };

    const buildBoard = (item, idx) => {
      const count = vState.compareCounts[idx];
      const pal = palette[item.color] || (idx === 0 ? palette.teal : palette.amber);

      if (mode === 'tenths') {
        const barsHTML = Array.from({ length: barsCount }, (_, bi) => `
          <div class="flex w-full h-9 sm:h-10 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
            ${Array.from({ length: 10 }, (_, ci) => {
              const cellIdx = bi * 10 + ci;
              const on = cellIdx < count;
              return `<button type="button" data-dc-cell="${idx}:${cellIdx}"
                class="flex-1 border-r last:border-r-0 border-[#7A3B08]/35 transition-colors cursor-pointer ${on ? pal.cell : 'bg-[#FFFDF7]'}"></button>`;
            }).join('')}
          </div>
        `).join('');

        return `
          <div class="bg-white border-2 ${pal.border} rounded-2xl p-2.5 sm:p-3 space-y-2">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-3 py-0.5 rounded-full text-xs sm:text-sm font-black ${pal.badge}">塗出 ${item.label}</span>
              <span class="text-xs sm:text-sm font-extrabold ${pal.text} tabular-nums">已塗 ${count} 格</span>
            </div>
            <div class="space-y-1.5">${barsHTML}</div>
            <div class="flex items-center justify-center gap-1.5 text-xs font-extrabold">
              <button type="button" data-dc-step="${idx}:-1" class="btn-cream min-h-[34px] px-3 py-1 rounded-full cursor-pointer">−0.1</button>
              <button type="button" data-dc-step="${idx}:1" class="btn-cream min-h-[34px] px-3 py-1 rounded-full cursor-pointer">+0.1</button>
              <button type="button" data-dc-clear="${idx}" class="btn-cream min-h-[34px] px-2.5 py-1 rounded-full cursor-pointer">清空</button>
            </div>
          </div>
        `;
      }

      // 並排雙百格板（手機直式 grid-cols-2 同排對照超直覺！）
      return `
        <div class="bg-white border-2 ${pal.border} rounded-2xl p-2 sm:p-3 space-y-2 flex flex-col items-center">
          <div class="flex items-center justify-between w-full gap-1">
            <span class="px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black ${pal.badge} whitespace-nowrap">塗出 ${item.label}</span>
            <span class="text-xs font-extrabold ${pal.text} tabular-nums whitespace-nowrap">${count} 格</span>
          </div>
          <div class="grid grid-cols-10 gap-[1.5px] w-full max-w-[164px] aspect-square p-1 rounded-xl bg-[#FFF4D6] border-2 border-[#7A3B08]">
            ${Array.from({ length: 100 }, (_, i) => {
              const on = i < count;
              return `<button type="button" data-dc-cell="${idx}:${i}"
                class="rounded-[1.5px] border border-[#7A3B08]/20 cursor-pointer ${on ? pal.cell : 'bg-white'}"></button>`;
            }).join('')}
          </div>
          <div class="grid grid-cols-2 gap-1 w-full max-w-[164px] text-xs font-extrabold">
            <button type="button" data-dc-step="${idx}:10" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">+0.1</button>
            <button type="button" data-dc-step="${idx}:1" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">+0.01</button>
            <button type="button" data-dc-step="${idx}:-10" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">−0.1</button>
            <button type="button" data-dc-step="${idx}:-1" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">−0.01</button>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div class="${mode === 'tenths' ? 'space-y-2.5 max-w-md mx-auto' : 'grid grid-cols-2 gap-2 sm:gap-3.5 max-w-md mx-auto'}">
          ${buildBoard(leftCfg, 0)}
          ${buildBoard(rightCfg, 1)}
        </div>
        ${cfg.caption ? `<p class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">${cfg.caption}</p>` : ''}
      </div>
    `;

    container.querySelectorAll('[data-dc-cell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, cellStr] = btn.dataset.dcCell.split(':');
        const idx = Number(idxStr), ci = Number(cellStr);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = (ci + 1 === vState.compareCounts[idx]) ? ci : ci + 1;
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-dc-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.dataset.dcStep.split(':');
        const idx = Number(idxStr), d = Number(deltaStr);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = Math.max(0, Math.min(maxCount, vState.compareCounts[idx] + d));
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-dc-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.dcClear);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = 0;
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* 分派入口 */
  function renderVisual(container, visualCfg, vState, onChange) {
    if (!visualCfg) { container.innerHTML = ''; return; }
    switch (visualCfg.kind) {
      case 'pie': return renderPie(container, visualCfg, vState, onChange);
      case 'eggbox': return renderEggbox(container, visualCfg, vState, onChange);
      case 'bar_compare': return renderBarCompare(container, visualCfg, vState);
      case 'mixed_pie': return renderMixedPie(container, visualCfg, vState);
      case 'mixed_pie_compare': return renderMixedPieCompare(container, visualCfg, vState, onChange);
      case 'decimal_grid': return renderDecimalGrid(container, visualCfg, vState, onChange);
      case 'decimal_compare': return renderDecimalCompare(container, visualCfg, vState, onChange);
      case 'place_value': return renderPlaceValue(container, visualCfg, vState);
      case 'grid_geo': return renderGridGeo(container, visualCfg, vState);
      case 'shape_area': return renderShapeArea(container, visualCfg, vState);
      default: container.innerHTML = '';
    }
  }

  global.MathVisuals = { renderVisual };
})(window);
