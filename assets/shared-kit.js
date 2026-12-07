/* 可可數學探險學院｜共用工具套件（三花貓吉祥物、音效、彩帶、全站進度紀錄） */
(function (global) {
  'use strict';

  /* 1. 可愛向量三花貓角色（款式 D｜日系呆萌八字瀏海胖臉三花貓） */
  let _catSvgSeq = 0;
  function bearSVG(mood = 'happy', size = 96) {
    const uid = `catD_${++_catSvgSeq}`;
    const crown = mood === 'crown' ? `
      <g transform="translate(0, -1)">
        <path d="M36 22 L43 8 L50 18 L57 8 L64 22 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="43" cy="7" r="2.4" fill="#F43F5E"/>
        <circle cx="57" cy="7" r="2.4" fill="#38BDF8"/>
      </g>
    ` : '';

    const eyes = mood === 'cheer' || mood === 'crown' ? `
      <path d="M30 57 Q35 50 40 57" fill="none" stroke="#2D1B12" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M60 57 Q65 50 70 57" fill="none" stroke="#2D1B12" stroke-width="3.6" stroke-linecap="round"/>
    ` : `
      <circle cx="35" cy="56" r="3.8" fill="#2D1B12"/>
      <circle cx="65" cy="56" r="3.8" fill="#2D1B12"/>
      <circle cx="33.7" cy="54.6" r="1.4" fill="#FFFFFF"/>
      <circle cx="63.7" cy="54.6" r="1.4" fill="#FFFFFF"/>
    `;

    const mouth = mood === 'think' ? `
      <circle cx="50" cy="65" r="3.2" fill="none" stroke="#3B2314" stroke-width="2.6"/>
    ` : mood === 'cheer' || mood === 'crown' ? `
      <path d="M43 63 Q46.5 67 50 63 Q53.5 67 57 63" fill="none" stroke="#3B2314" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M46 65 Q50 73 54 65 Z" fill="#FB7185" stroke="#3B2314" stroke-width="2" stroke-linejoin="round"/>
    ` : `
      <path d="M43 63 Q46.5 68 50 63.5 Q53.5 68 57 63" fill="none" stroke="#3B2314" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    `;

    const thinkBubble = mood === 'think' ? `
      <circle cx="88" cy="22" r="9" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="88" y="26.5" text-anchor="middle" font-size="12" font-weight="900" fill="#B45309">?</text>
    ` : '';

    const sparkles = mood === 'cheer' || mood === 'crown' ? `
      <text x="4" y="22" font-size="13">✨</text>
      <text x="82" y="22" font-size="13">✨</text>
    ` : '';

    return `
      <svg viewBox="0 0 100 94" width="${size}" height="${Math.round(size * 0.94)}" class="mx-auto overflow-visible select-none">
        <defs>
          <clipPath id="${uid}">
            <rect x="13" y="27" width="74" height="58" rx="31"/>
          </clipPath>
        </defs>
        ${crown}
        <path d="M22 42 L24 20 Q26 16 31 19 L43 31 Z" fill="#EE8B28" stroke="#6B3A14" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M78 42 L76 20 Q74 16 69 19 L57 31 Z" fill="#462C20" stroke="#6B3A14" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="13" y="27" width="74" height="58" rx="31" fill="#FFFDF8"/>
        <g clip-path="url(#${uid})">
          <path d="M10 24 L50 24 Q46 43 10 47 Z" fill="#EE8B28"/>
          <path d="M90 24 L50 24 Q54 43 90 47 Z" fill="#462C20"/>
          <ellipse cx="18" cy="74" rx="10" ry="8" fill="#EE8B28" opacity="0.85"/>
        </g>
        <rect x="13" y="27" width="74" height="58" rx="31" fill="none" stroke="#6B3A14" stroke-width="2.8"/>
        <ellipse cx="26" cy="62" rx="5.8" ry="3.4" fill="#FDA4AF" opacity="0.72"/>
        <ellipse cx="74" cy="62" rx="5.8" ry="3.4" fill="#FDA4AF" opacity="0.72"/>
        ${eyes}
        <g stroke="#6B3A14" stroke-width="2" stroke-linecap="round">
          <line x1="9" y1="57" x2="17" y2="58"/>
          <line x1="9" y1="63" x2="17" y2="62.5"/>
          <line x1="91" y1="57" x2="83" y2="58"/>
          <line x1="91" y1="63" x2="83" y2="62.5"/>
        </g>
        <ellipse cx="50" cy="59.5" rx="2.8" ry="2" fill="#F472B6"/>
        ${mouth}
        ${thinkBubble}
        ${sparkles}
      </svg>
    `;
  }

  /* 2. Web Audio 合成音效引擎 */
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    try {
      const saved = localStorage.getItem('math_classes_sound');
      if (saved === 'off') enabled = false;
    } catch (_) {}

    function getCtx() {
      if (!enabled) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, dur, type = 'sine', vol = 0.14, delay = 0) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    return {
      isEnabled: () => enabled,
      toggle() {
        enabled = !enabled;
        try { localStorage.setItem('math_classes_sound', enabled ? 'on' : 'off'); } catch (_) {}
        if (enabled) this.click();
        return enabled;
      },
      click() { tone(620, 0.055, 'triangle', 0.1); },
      start() { [523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.12, 'triangle', 0.13, i * 0.06)); },
      pop(step = 0) { tone(430 + (step % 8) * 38, 0.075, 'sine', 0.12); },
      hint() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.14, 'sine', 0.08, i * 0.05)); },
      wrong() {
        tone(270, 0.13, 'triangle', 0.12, 0);
        tone(215, 0.18, 'triangle', 0.12, 0.11);
      },
      correct(combo = 1) {
        const lift = Math.min(combo - 1, 5) * 18;
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f + lift, 0.15, 'triangle', 0.14, i * 0.07));
      },
      victory() {
        [
          { f: 523.25, t: 0, d: 0.13 },
          { f: 659.25, t: 0.11, d: 0.13 },
          { f: 783.99, t: 0.22, d: 0.13 },
          { f: 1046.5, t: 0.34, d: 0.2 },
          { f: 987.77, t: 0.52, d: 0.13 },
          { f: 1046.5, t: 0.65, d: 0.52 },
          { f: 1318.5, t: 0.65, d: 0.52 }
        ].forEach(n => tone(n.f, n.d, 'triangle', 0.14, n.t));
      }
    };
  })();

  /* 3. 彩帶特效引擎 */
  function createConfetti(canvasId = 'confetti-canvas') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return { launch() {} };
    const ctx = canvas.getContext('2d');
    let parts = [];
    let raf = null;
    const palette = ['#F59E0B', '#EA580C', '#10B981', '#06B6D4', '#F43F5E', '#FBBF24', '#3B82F6'];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(p => p.life > 0 && p.y < canvas.height + 30);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.life -= 0.011;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.circle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
        }
        ctx.restore();
      }
      raf = parts.length ? requestAnimationFrame(loop) : null;
    }

    return {
      launch(n = 60) {
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * Math.PI * 0.8 + Math.PI * 0.1;
          const spd = 5 + Math.random() * 8.5;
          parts.push({
            x: canvas.width * (0.25 + Math.random() * 0.5),
            y: canvas.height * 0.36,
            vx: Math.cos(ang) * spd * (Math.random() < 0.5 ? -1 : 1),
            vy: -Math.sin(ang) * spd - 2,
            size: 6 + Math.random() * 6,
            color: palette[i % palette.length],
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.25,
            life: 1,
            circle: Math.random() < 0.35
          });
        }
        if (!raf) loop();
      }
    };
  }

  function floatToast(text, anchorEl, color = '#059669') {
    const el = document.createElement('div');
    el.className = 'floating-score text-lg sm:text-xl';
    el.style.color = color;
    el.textContent = text;
    const r = anchorEl
      ? anchorEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    el.style.left = `${Math.min(window.innerWidth - 130, Math.max(20, r.left + r.width / 2 - 42))}px`;
    el.style.top = `${Math.max(40, r.top - 12)}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }

  /* 4. 全站學習進度儲存 (localStorage) */
  const STORAGE_KEY = 'yaomi_math_classes_progress_v1';
  const ProgressStore = {
    loadAll() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      } catch (_) {
        return {};
      }
    },
    getUnit(unitId) {
      const all = this.loadAll();
      return all[unitId] || { solvedIds: [], total: 0, completed: false, score: 0 };
    },
    saveUnit(unitId, data) {
      try {
        const all = this.loadAll();
        all[unitId] = {
          solvedIds: data.solvedIds || [],
          total: data.total || 0,
          completed: !!data.completed,
          score: data.score || 0,
          updatedAt: Date.now()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch (_) {}
    },
    clearAll() {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    }
  };

  /* 5. 數學分數與小數解析比對工具 */
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function parseMathAnswer(raw) {
    const s = String(raw || '').trim().replace(/\s+/g, '');
    if (!s) return null;
    if (s.includes('/')) {
      const parts = s.split('/');
      if (parts.length !== 2) return null;
      const n = Number(parts[0]), d = Number(parts[1]);
      if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
      return { kind: 'frac', n, d, value: n / d };
    }
    const num = Number(s);
    if (Number.isNaN(num)) return null;
    return { kind: 'num', value: num };
  }

  function checkMathMatch(raw, expected, options = {}) {
    const parsed = parseMathAnswer(raw);
    if (!parsed) return { ok: false, reason: 'empty' };

    if (typeof expected === 'string' && expected.includes('/')) {
      const [en, ed] = expected.split('/').map(Number);
      if (parsed.kind !== 'frac') {
        if (Math.abs(parsed.value - en / ed) < 1e-6 && !options.requireFraction) {
          return { ok: true };
        }
        return { ok: false, reason: 'format_frac' };
      }
      if (options.requireSimplified) {
        if (parsed.n * ed === en * parsed.d) {
          if (gcd(parsed.n, parsed.d) !== 1) {
            return { ok: false, reason: 'not_simplified' };
          }
          return { ok: true };
        }
        return { ok: false, reason: 'wrong' };
      }
      return { ok: parsed.n * ed === en * parsed.d, reason: 'wrong' };
    }

    const expNum = Number(expected);
    return { ok: Math.abs(parsed.value - expNum) < 1e-6, reason: 'wrong' };
  }

  /* 6. 國小標準上下式分數與帶分數格式化工具（不破壞既有 HTML 標籤） */
  function formatFractions(input) {
    if (input === null || input === undefined) return '';
    const str = String(input);
    if (!str.includes('/')) return str;
    return str.split(/(<[^>]+>)/g).map(part => {
      if (!part || part.startsWith('<')) return part;
      // 先處理帶分數：「2 又 1/4」或「□ 又 2/3」→ 整數位於上下式分數左側正中央
      let out = part.replace(/(\d+|□)\s*又\s*(\d+|□)\s*\/\s*(\d+|□)/g, (_, w, n, d) =>
        `<span class="math-mixed"><span class="math-mixed-whole">${w}</span><span class="math-frac"><span class="math-frac-num">${n}</span><span class="math-frac-den">${d}</span></span></span>`
      );
      // 再處理一般分數與假分數：「2/5」、「5 / 4」、「3/□」、「□/9」→ 分子在上、分母在下
      out = out.replace(/(\d+|□)\s*\/\s*(\d+|□)/g, (_, n, d) =>
        `<span class="math-frac"><span class="math-frac-num">${n}</span><span class="math-frac-den">${d}</span></span>`
      );
      return out;
    }).join('');
  }

  global.MathKit = {
    bearSVG,
    SoundFX,
    createConfetti,
    floatToast,
    ProgressStore,
    parseMathAnswer,
    checkMathMatch,
    gcd,
    formatFractions
  };
})(window);
