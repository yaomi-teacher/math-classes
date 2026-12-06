/* 小熊數學探險學院｜共用工具套件（小熊吉祥物、音效、彩帶、全站進度紀錄） */
(function (global) {
  'use strict';

  /* 1. 可愛向量小熊角色 */
  function bearSVG(mood = 'happy', size = 96) {
    const crown = mood === 'crown' ? `
      <path d="M36 22 L43 8 L50 18 L57 8 L64 22 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="43" cy="7" r="2.5" fill="#F43F5E"/>
      <circle cx="57" cy="7" r="2.5" fill="#38BDF8"/>
    ` : '';

    const eyes = mood === 'cheer' || mood === 'crown' ? `
      <path d="M33 48 Q38 42 43 48" fill="none" stroke="#2D1B12" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M57 48 Q62 42 67 48" fill="none" stroke="#2D1B12" stroke-width="3.8" stroke-linecap="round"/>
    ` : `
      <circle cx="38" cy="47" r="4.3" fill="#2D1B12"/>
      <circle cx="62" cy="47" r="4.3" fill="#2D1B12"/>
      <circle cx="36.6" cy="45.5" r="1.4" fill="#FFFFFF"/>
      <circle cx="60.6" cy="45.5" r="1.4" fill="#FFFFFF"/>
    `;

    const mouth = mood === 'think' ? `
      <circle cx="50" cy="64" r="3.4" fill="none" stroke="#2D1B12" stroke-width="3"/>
    ` : mood === 'cheer' || mood === 'crown' ? `
      <path d="M43 60 Q50 70 57 60 Z" fill="#E11D48" stroke="#2D1B12" stroke-width="2.5" stroke-linejoin="round"/>
    ` : `
      <path d="M43 61 Q50 68 57 61" fill="none" stroke="#2D1B12" stroke-width="3.2" stroke-linecap="round"/>
    `;

    const blush = mood === 'cheer' || mood === 'crown' ? `
      <ellipse cx="29" cy="56" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75"/>
      <ellipse cx="71" cy="56" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75"/>
    ` : `
      <ellipse cx="30" cy="56" rx="4.5" ry="2.6" fill="#FDBA74" opacity="0.45"/>
      <ellipse cx="70" cy="56" rx="4.5" ry="2.6" fill="#FDBA74" opacity="0.45"/>
    `;

    const thinkBubble = mood === 'think' ? `
      <circle cx="85" cy="24" r="9" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="85" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#B45309">?</text>
    ` : '';

    const sparkles = mood === 'cheer' || mood === 'crown' ? `
      <text x="10" y="24" font-size="14">✨</text>
      <text x="80" y="24" font-size="14">✨</text>
    ` : '';

    return `
      <svg viewBox="0 0 100 94" width="${size}" height="${Math.round(size * 0.94)}" class="mx-auto overflow-visible select-none">
        ${crown}
        <circle cx="25" cy="29" r="13.5" fill="#7D5A4F"/>
        <circle cx="25" cy="29" r="7" fill="#D4A373"/>
        <circle cx="75" cy="29" r="13.5" fill="#7D5A4F"/>
        <circle cx="75" cy="29" r="7" fill="#D4A373"/>
        <ellipse cx="50" cy="52" rx="35" ry="31" fill="#8C6253"/>
        <ellipse cx="50" cy="59" rx="15.5" ry="12" fill="#F4C77B"/>
        <ellipse cx="50" cy="54.5" rx="6" ry="4.4" fill="#2D1B12"/>
        ${eyes}
        ${blush}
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

  global.MathKit = {
    bearSVG,
    SoundFX,
    createConfetti,
    floatToast,
    ProgressStore,
    parseMathAnswer,
    checkMathMatch,
    gcd
  };
})(window);
