/* 可可數學探險學院｜社群分享彈窗與可儲存「可可探險成績卡」產生器 */
(function (global) {
  'use strict';

  const SITE_URL = 'https://yaomi-teacher.github.io/math-classes/';
  const PROGRESS_KEY = 'yaomi_math_classes_progress_v1';
  const WILD_KEY = 'yaomi_wild_companions_v1';
  const KITTEN_KEY = 'yaomi_campus_kittens_v1';

  const ANIMAL_META = [
    { id: 'rabbit',   name: '小白兔',   badge: '晨露兔兔之友', rare: false, sprite: './assets/wilds/wild_rabbit.svg?v=1.16.0' },
    { id: 'deer',     name: '梅花鹿',   badge: '竹影小鹿之友', rare: false, sprite: './assets/wilds/wild_deer.svg?v=1.16.0' },
    { id: 'fox',      name: '赤狐',     badge: '微風赤狐之友', rare: false, sprite: './assets/wilds/wild_fox.svg?v=1.16.0' },
    { id: 'bear',     name: '森林黑熊', badge: '深林黑熊之友', rare: false, sprite: './assets/wilds/wild_bear.svg?v=1.16.0' },
    { id: 'elephant', name: '草原大象', badge: '溪畔巨象夥伴', rare: true,  sprite: './assets/wilds/wild_elephant.svg?v=1.16.0' },
    { id: 'leopard',  name: '花豹',     badge: '疾風花豹夥伴', rare: true,  sprite: './assets/wilds/wild_leopard.svg?v=1.16.0' },
    { id: 'tiger',    name: '老虎',     badge: '岩丘猛虎夥伴', rare: true,  sprite: './assets/wilds/wild_tiger.svg?v=1.16.0' },
    { id: 'lion',     name: '獅子',     badge: '黃金獅王夥伴', rare: true,  sprite: './assets/wilds/wild_lion.svg?v=1.16.0' }
  ];

  function readStats() {
    let solved = 0;
    try {
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      if (all && typeof all === 'object') {
        for (const u of Object.values(all)) {
          if (u && typeof u.solved === 'number') solved += u.solved;
          else if (u && Array.isArray(u.solvedIds)) solved += u.solvedIds.length;
          else if (u && u.solved && typeof u.solved === 'object') solved += Object.keys(u.solved).length;
        }
      }
    } catch (_) {}

    let capturedIds = [];
    try {
      const w = JSON.parse(localStorage.getItem(WILD_KEY) || '{}');
      if (Array.isArray(w.captured)) capturedIds = [...new Set(w.captured)];
    } catch (_) {}

    let kittens = 0;
    try {
      const k = JSON.parse(localStorage.getItem(KITTEN_KEY) || '[]');
      if (Array.isArray(k)) kittens = k.length;
    } catch (_) {}

    const captured = ANIMAL_META.filter(a => capturedIds.includes(a.id));
    const normalCount = captured.filter(a => !a.rare).length;
    const rareCount = captured.filter(a => a.rare).length;

    let rankTitle = '可可數學探險家';
    let rankBadge = '探險啟程';
    if (captured.length === 8) { rankTitle = '王者馴獸師'; rankBadge = '全圖鑑制霸'; }
    else if (rareCount >= 1)   { rankTitle = '稀有邂逅者'; rankBadge = '稀有收服'; }
    else if (normalCount === 4){ rankTitle = '原野收服家'; rankBadge = '原野達人'; }
    else if (captured.length >= 1) { rankTitle = '原野初探者'; rankBadge = '首次收服'; }
    else if (solved >= 15)     { rankTitle = '數學解題小達人'; rankBadge = '解題高手'; }

    return { solved, captured, kittens, rankTitle, rankBadge };
  }

  function buildShareText(stats) {
    if (stats.captured.length > 0 || stats.solved > 0) {
      const parts = [];
      if (stats.solved > 0) parts.push(`累計答對 ${stats.solved} 題數學`);
      if (stats.captured.length > 0) parts.push(`收服 ${stats.captured.length} 隻城外野生動物`);
      return `我在「可可數學探險學院」獲得【${stats.rankTitle}】稱號！（${parts.join('、')}）免費又好玩的國小數學 RPG 遊戲，推薦給大家一起玩：${SITE_URL}`;
    }
    return `推薦一個免費的國小數學 RPG 遊戲「可可數學探險學院」！可以逛手繪校園解數學題、還能出城收服 8 隻可愛動物，孩子邊玩邊學超入迷：${SITE_URL}`;
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function renderShareCard(canvas, stats) {
    const W = 1080, H = 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 1. 奶油繪本底色與柔光
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#FFFDF6');
    bg.addColorStop(0.55, '#FFF6DE');
    bg.addColorStop(1, '#FDECC2');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 溫暖水彩光暈
    const glow = ctx.createRadialGradient(W * 0.5, 220, 40, W * 0.5, 220, 480);
    glow.addColorStop(0, 'rgba(255, 210, 90, 0.35)');
    glow.addColorStop(1, 'rgba(255, 210, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // 繪本雙層圓角外框
    ctx.fillStyle = '#FFFDF7';
    roundRectPath(ctx, 40, 40, W - 80, H - 80, 44);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#7A3B08';
    ctx.stroke();

    roundRectPath(ctx, 58, 58, W - 116, H - 116, 32);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#E8C589';
    ctx.stroke();

    // 2. 頂部標題與稱號
    roundRectPath(ctx, W / 2 - 220, 96, 440, 58, 29);
    ctx.fillStyle = '#FFD25A';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#7A3B08';
    ctx.stroke();

    ctx.fillStyle = '#3D1F05';
    ctx.font = '900 28px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('可可數學探險學院・探險成績卡', W / 2, 126);

    ctx.fillStyle = '#4A2002';
    ctx.font = '900 66px "Noto Sans TC", sans-serif';
    ctx.fillText(stats.rankTitle, W / 2, 224);

    ctx.fillStyle = '#8A5A32';
    ctx.font = '700 28px "Noto Sans TC", sans-serif';
    ctx.fillText('邊逛繪本校園、邊收服動物，快樂學數學！', W / 2, 286);

    // 3. 三張數據統計卡
    const cards = [
      { label: '累計答對數學題', val: `${stats.solved} 題`, accent: '#D97706' },
      { label: '收服野生動物',   val: `${stats.captured.length} / 8 隻`, accent: '#059669' },
      { label: '救援走失小貓',   val: `${stats.kittens} 隻`, accent: '#E11D48' }
    ];
    const cw = 282, ch = 136, gap = 24;
    const startX = (W - (cw * 3 + gap * 2)) / 2;
    cards.forEach((c, i) => {
      const cx = startX + i * (cw + gap), cy = 336;
      roundRectPath(ctx, cx, cy, cw, ch, 26);
      ctx.fillStyle = '#FFF8E6';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#E8C991';
      ctx.stroke();

      ctx.fillStyle = '#7A5534';
      ctx.font = '700 24px "Noto Sans TC", sans-serif';
      ctx.fillText(c.label, cx + cw / 2, cy + 42);

      ctx.fillStyle = c.accent;
      ctx.font = '900 44px "Noto Sans TC", sans-serif';
      ctx.fillText(c.val, cx + cw / 2, cy + 96);
    });

    // 4. 手繪野生動物夥伴展示區
    const hasCap = stats.captured.length > 0;
    const showcase = hasCap
      ? stats.captured
      : [ANIMAL_META[2], ANIMAL_META[0], ANIMAL_META[1], ANIMAL_META[7]];

    ctx.fillStyle = '#5C3310';
    ctx.font = '900 30px "Noto Sans TC", sans-serif';
    ctx.fillText(hasCap ? '已收服的動物夥伴與專屬勳章' : '城外大原野・8 隻手繪野生動物等你來收服', W / 2, 534);

    const imgs = await Promise.all(showcase.map(a => loadImage(a.sprite)));
    const qrImg = await loadImage('./assets/site-qr.png');

    const cols = showcase.length <= 4 ? showcase.length : 4;
    const rows = Math.ceil(showcase.length / cols);
    const boxW = cols <= 2 ? 320 : cols === 3 ? 270 : 212;
    const boxH = rows === 1 ? 360 : 210;
    const gX = 20, gY = 18;
    const gridTop = rows === 1 ? 610 : 576;

    showcase.forEach((a, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const rowCount = Math.min(cols, showcase.length - r * cols);
      const rowW = rowCount * boxW + (rowCount - 1) * gX;
      const rx = (W - rowW) / 2 + c * (boxW + gX);
      const ry = gridTop + r * (boxH + gY);

      roundRectPath(ctx, rx, ry, boxW, boxH, 24);
      ctx.fillStyle = a.rare ? '#FFF5CC' : '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = a.rare ? '#F59E0B' : '#E5C690';
      ctx.stroke();

      const img = imgs[idx];
      const imgSz = rows === 1 ? Math.min(boxW - 44, 210) : 118;
      if (img) {
        ctx.drawImage(img, rx + (boxW - imgSz) / 2, ry + (rows === 1 ? 26 : 14), imgSz, imgSz);
      }

      ctx.fillStyle = '#4A2002';
      ctx.font = rows === 1 ? '900 32px "Noto Sans TC", sans-serif' : '900 24px "Noto Sans TC", sans-serif';
      ctx.fillText((a.rare ? '★ ' : '') + a.name, rx + boxW / 2, ry + boxH - (rows === 1 ? 68 : 44));

      ctx.fillStyle = '#92400E';
      ctx.font = rows === 1 ? '700 22px "Noto Sans TC", sans-serif' : '700 18px "Noto Sans TC", sans-serif';
      ctx.fillText(hasCap ? a.badge : '挑戰小遊戲收服', rx + boxW / 2, ry + boxH - (rows === 1 ? 30 : 18));
    });

    // 5. 底部 QR Code 與網站資訊欄
    const fy = 1044, fh = 210;
    roundRectPath(ctx, 88, fy, W - 176, fh, 30);
    ctx.fillStyle = '#3B2314';
    ctx.fill();

    if (qrImg) {
      roundRectPath(ctx, W - 274, fy + 22, 166, 166, 18);
      ctx.fillStyle = '#FFFDF7';
      ctx.fill();
      ctx.drawImage(qrImg, W - 266, fy + 30, 150, 150);
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFD25A';
    ctx.font = '900 34px "Noto Sans TC", sans-serif';
    ctx.fillText('掃描 QR Code 免費開玩！', 124, fy + 64);

    ctx.fillStyle = '#FFFDF7';
    ctx.font = '700 25px "Noto Sans TC", sans-serif';
    ctx.fillText('國小 15 個互動數學單元・2.5D RPG 校園', 124, fy + 114);

    ctx.fillStyle = '#FDE68A';
    ctx.font = '700 22px "Noto Sans TC", sans-serif';
    ctx.fillText('yaomi-teacher.github.io/math-classes', 124, fy + 162);
  }

  let modalEl = null;
  let currentSource = '首頁';
  let currentStats = null;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'yaomi-share-modal';
    modalEl.className = 'fixed inset-0 z-[70] hidden items-center justify-center p-4 bg-[#141E28]/70 backdrop-blur-sm';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'yaomi-share-title');
    modalEl.innerHTML = `
      <div class="yaomi-modal-card w-full max-w-md max-h-[90dvh] flex flex-col overflow-hidden">
        <div class="yaomi-modal-bar shrink-0">
          <h2 id="yaomi-share-title" class="yaomi-modal-title">分享給朋友・探險戰績卡</h2>
          <button id="yaomi-share-close" type="button" class="yaomi-modal-x" aria-label="關閉">✕</button>
        </div>
        <div class="overflow-y-auto p-4 space-y-3.5">
          <div class="rounded-2xl bg-[#FFF8E6] border-2 border-[#EEDAB6] p-2.5 flex justify-center">
            <canvas id="yaomi-share-canvas" class="w-full max-w-[290px] h-auto rounded-xl shadow-md block"></canvas>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <button id="yaomi-btn-native-share" type="button"
              class="min-h-[48px] px-3 py-2.5 rounded-2xl bg-[#FFD25A] hover:bg-[#FFC93C] border-2 border-[#8A4A10] text-[#3D1F05] text-[15px] font-black cursor-pointer">
              一鍵分享圖卡
            </button>
            <a id="yaomi-btn-line-share" href="#" target="_blank" rel="noopener noreferrer"
              class="min-h-[48px] px-3 py-2.5 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] text-white text-[15px] font-black flex items-center justify-center text-center">
              LINE 轉傳好友
            </a>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <button id="yaomi-btn-download-card" type="button"
              class="btn-cream min-h-[46px] px-3 py-2 rounded-2xl text-sm font-black cursor-pointer">
              儲存成績圖卡
            </button>
            <button id="yaomi-btn-copy-share" type="button"
              class="btn-cream min-h-[46px] px-3 py-2 rounded-2xl text-sm font-black cursor-pointer">
              複製推薦語＋網址
            </button>
          </div>
          <p id="yaomi-share-status" class="text-xs font-bold text-[#8A5A32] text-center min-h-[18px]">
            歡迎存下成績卡或傳到家長群，一起快樂學數學！
          </p>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    const close = () => {
      modalEl.classList.add('hidden');
      modalEl.classList.remove('flex');
    };
    modalEl.querySelector('#yaomi-share-close').addEventListener('click', close);
    modalEl.addEventListener('click', (e) => { if (e.target === modalEl) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalEl.classList.contains('hidden')) close();
    });

    const setStatus = (msg) => {
      const el = modalEl.querySelector('#yaomi-share-status');
      if (el) el.textContent = msg;
    };

    modalEl.querySelector('#yaomi-btn-line-share').addEventListener('click', () => {
      if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-點擊分享', { 管道: 'LINE轉傳', 來源: currentSource });
    });

    modalEl.querySelector('#yaomi-btn-download-card').addEventListener('click', () => {
      const canvas = modalEl.querySelector('#yaomi-share-canvas');
      try {
        const a = document.createElement('a');
        a.download = '可可數學探險成績卡.png';
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        a.remove();
        setStatus('已下載成績圖卡！可直接傳到 LINE 群組或限動喔！');
        if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-點擊分享', { 管道: '下載戰績卡', 來源: currentSource });
      } catch (_) {
        setStatus('請長按上方圖片儲存成績卡。');
      }
    });

    modalEl.querySelector('#yaomi-btn-copy-share').addEventListener('click', async () => {
      const text = buildShareText(currentStats || readStats());
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        setStatus('✓ 已複製推薦語與網址，可以直接貼給朋友囉！');
        if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-點擊分享', { 管道: '複製連結', 來源: currentSource });
      } catch (_) {
        setStatus('複製失敗，請改用「LINE 轉傳好友」或「儲存成績圖卡」。');
      }
    });

    modalEl.querySelector('#yaomi-btn-native-share').addEventListener('click', async () => {
      const stats = currentStats || readStats();
      const text = buildShareText(stats);
      const canvas = modalEl.querySelector('#yaomi-share-canvas');
      if (navigator.share) {
        try {
          const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
          const file = blob ? new File([blob], '可可數學探險成績卡.png', { type: 'image/png' }) : null;
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: '可可數學探險學院', text, files: [file] });
            setStatus('感謝分享！已送出戰績圖卡。');
            if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-點擊分享', { 管道: '分享戰績卡', 來源: currentSource });
            return;
          }
          await navigator.share({ title: '可可數學探險學院', text, url: SITE_URL });
          setStatus('感謝分享給朋友！');
          if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-點擊分享', { 管道: '系統分享', 來源: currentSource });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      // 桌機或不支援 Web Share 時，直接複製推薦語＋提示可下載圖卡
      modalEl.querySelector('#yaomi-btn-copy-share').click();
    });

    return modalEl;
  }

  async function openModal(opts) {
    currentSource = (opts && opts.source) || '首頁';
    currentStats = readStats();
    const el = ensureModal();
    const shareText = buildShareText(currentStats);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    const lineHref = isMobile
      ? 'https://line.me/R/msg/text/?' + encodeURIComponent(shareText)
      : 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(SITE_URL) + '&text=' + encodeURIComponent(shareText);
    el.querySelector('#yaomi-btn-line-share').href = lineHref;
    el.querySelector('#yaomi-share-status').textContent = '歡迎存下成績卡或傳到家長群，一起快樂學數學！';

    el.classList.remove('hidden');
    el.classList.add('flex');
    if (global.YaomiAnalytics) global.YaomiAnalytics.track('分享-開啟分享視窗', { 來源: currentSource });
    await renderShareCard(el.querySelector('#yaomi-share-canvas'), currentStats);
  }

  global.YaomiShare = {
    SITE_URL,
    openModal,
    readStats
  };
})(window);
