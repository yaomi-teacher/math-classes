/* 可可數學探險學院｜RPG 村莊流浪小貓救援與跟隨系統（6 隻造型各異的小貓分佈於三大區域） */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'yaomi_campus_kittens_v1';

  const STRAY_KITTENS = [
    // --- 低年級：陽光果園村（2 隻）---
    {
      id: 'kitten_orange',
      zone: 'low',
      zoneLabel: '🌱 低年級・陽光果園村',
      name: '小橘',
      breed: '暖橘虎斑小貓',
      x: 525,
      y: 520,
      coat: '#F59E0B',
      earInner: '#FBCFE8',
      pattern: 'tabby',
      patternColor: '#B45309',
      eyeColor: '#2B1808',
      accent: '#FDE68A',
      rewardIcon: '🐟',
      rewardName: '暖心魚乾勳章',
      cryText: '喵嗚…餓餓…',
      intro: '喵嗚…我太認真算魚乾題，結果跟家人走失了！可以幫我解題嗎？',
      question: '碗裡已經有 6 顆小魚乾，還要再找「幾顆」才會湊滿 10 顆呢？',
      hint: '想想看 10 的好朋友！6 再往上數 4 個（7、8、9、10）就滿 10 顆囉！',
      choices: [
        { label: '3 顆', value: '3' },
        { label: '4 顆', value: '4' },
        { label: '5 顆', value: '5' },
        { label: '6 顆', value: '6' }
      ],
      answer: '4',
      thanks: '喵～太好吃了！謝謝可可，從今以後我要一直跟著你散步！'
    },
    {
      id: 'kitten_milk',
      zone: 'low',
      zoneLabel: '🌱 低年級・陽光果園村',
      name: '小斑',
      breed: '乳牛黑白小貓',
      x: 515,
      y: 1275,
      coat: '#FFFDF7',
      earInner: '#FBCFE8',
      pattern: 'cow',
      patternColor: '#334155',
      eyeColor: '#1E293B',
      accent: '#E2E8F0',
      rewardIcon: '🥛',
      rewardName: '鮮奶小夥伴勳章',
      cryText: '喵…迷路了…',
      intro: '喵…剛剛邊走路邊想算數，一轉頭就迷路了…可可幫幫我！',
      question: '原本有 15 元，再加上 3 個 1 元，小斑現在一共有幾元呢？',
      hint: '1 個 10 元不變，5 個 1 元加 3 個 1 元是 8 個 1 元，合起來是 18 元！',
      choices: [
        { label: '16 元', value: '16' },
        { label: '17 元', value: '17' },
        { label: '18 元', value: '18' },
        { label: '19 元', value: '19' }
      ],
      answer: '18',
      thanks: '喵耶！剛好買到熱牛奶了，以後我也要跟在可可身後探險！'
    },

    // --- 中年級：鐘樓學院區（2 隻）---
    {
      id: 'kitten_tuxedo',
      zone: 'mid',
      zoneLabel: '🏛️ 中年級・鐘樓學院區',
      name: '小黑',
      breed: '賓士領結小貓',
      x: 1255,
      y: 545,
      coat: '#27272A',
      earInner: '#FDA4AF',
      pattern: 'tuxedo',
      patternColor: '#FFFFFF',
      eyeColor: '#FBBF24',
      accent: '#F43F5E',
      rewardIcon: '🎀',
      rewardName: '紳士小貓徽章',
      cryText: '喵！好孤單…',
      intro: '喵嗚…我在鐘樓旁想分數題想到忘記時間，跟家人走散了，幫我一下吧！',
      question: '1 整條起司蛋糕吃了 3/8 條，還剩下幾分之幾條可以分享給大家？',
      hint: '1 整條就是 8/8，減掉吃掉的 3/8，剩下 5/8 條喔！',
      choices: [
        { label: '3/8 條', value: '3/8' },
        { label: '4/8 條', value: '4/8' },
        { label: '5/8 條', value: '5/8' },
        { label: '6/8 條', value: '6/8' }
      ],
      answer: '5/8',
      thanks: '喵嗚～你算得真準！我戴好蝴蝶結，準備跟著可可巡邏全村囉！'
    },
    {
      id: 'kitten_silver',
      zone: 'mid',
      zoneLabel: '🏛️ 中年級・鐘樓學院區',
      name: '小銀',
      breed: '銀灰美短小貓',
      x: 1250,
      y: 1125,
      coat: '#CBD5E1',
      earInner: '#FBCFE8',
      pattern: 'tabby',
      patternColor: '#475569',
      eyeColor: '#10B981',
      accent: '#94A3B8',
      rewardIcon: '✨',
      rewardName: '銀星跳躍徽章',
      cryText: '喵嗚…不敢跳…',
      intro: '喵…我在池畔專心想小數題，不小心跟大家走失了，可以幫我嗎？',
      question: '0.7 公尺加上 0.5 公尺，小銀一共往前跳了幾公尺呢？',
      hint: '7 個 0.1 加 5 個 0.1 是 12 個 0.1，滿 10 個進 1，就是 1.2 公尺！',
      choices: [
        { label: '0.12 公尺', value: '0.12' },
        { label: '1.1 公尺', value: '1.1' },
        { label: '1.2 公尺', value: '1.2' },
        { label: '1.3 公尺', value: '1.3' }
      ],
      answer: '1.2',
      thanks: '喵！原來我跳了 1.2 公尺這麼遠！可可帶我一起去冒險吧！'
    },

    // --- 高年級：溪畔星空村（2 隻）---
    {
      id: 'kitten_siamese',
      zone: 'high',
      zoneLabel: '🌌 高年級・溪畔星空村',
      name: '小藍',
      breed: '暹羅藍眼小貓',
      x: 2150,
      y: 455,
      coat: '#F5E6CA',
      earInner: '#92400E',
      pattern: 'siamese',
      patternColor: '#5C3A21',
      eyeColor: '#38BDF8',
      accent: '#BAE6FD',
      rewardIcon: '💎',
      rewardName: '星空藍眼徽章',
      cryText: '喵…找不到家…',
      intro: '喵嗚…邊走邊想通分題，結果找不到家人在哪了…幫我解開這題吧！',
      question: '1/2 公里加上 1/3 公里，小藍一共走了幾分之幾公里呢？',
      hint: '先通分成分母 6：1/2 ＝ 3/6，1/3 ＝ 2/6，合起來是 5/6 公里！',
      choices: [
        { label: '2/5 公里', value: '2/5' },
        { label: '4/6 公里', value: '4/6' },
        { label: '5/6 公里', value: '5/6' },
        { label: '7/6 公里', value: '7/6' }
      ],
      answer: '5/6',
      thanks: '喵嗚！終於遇到會通分的可可了，以後我們一起看星空吧！'
    },
    {
      id: 'kitten_snow',
      zone: 'high',
      zoneLabel: '🌌 高年級・溪畔星空村',
      name: '小雪',
      breed: '櫻花白蓬鬆小貓',
      x: 2180,
      y: 1185,
      coat: '#FFFFFF',
      earInner: '#FDA4AF',
      pattern: 'sakura',
      patternColor: '#F472B6',
      eyeColor: '#F59E0B',
      accent: '#FBCFE8',
      rewardIcon: '🌸',
      rewardName: '櫻花守護徽章',
      cryText: '喵嗚…好冷…',
      intro: '喵…我太入迷算三角形面積，一回神就跟家人走散了，快幫幫我！',
      question: '底 6 公分、高 4 公分的三角形暖暖墊，面積是多少平方公分呢？',
      hint: '三角形面積 ＝ 底 × 高 ÷ 2 ＝ 6 × 4 ÷ 2 ＝ 12 平方公分！',
      choices: [
        { label: '10 平方公分', value: '10' },
        { label: '12 平方公分', value: '12' },
        { label: '20 平方公分', value: '20' },
        { label: '24 平方公分', value: '24' }
      ],
      answer: '12',
      thanks: '喵～可可的手好溫暖！我要當隊伍裡最蓬鬆的小跟班！'
    }
  ];

  // 貓長老試煉獎勵：三隻特殊裝扮小貓（通關記憶寶盒後加入跟隨隊伍）
  const ELDER_COSTUME_KITTENS = [
    {
      id: 'kitten_cape',
      zone: 'mid',
      zoneLabel: '🏛️ 中年級・鐘樓學院區',
      name: '披風俠',
      breed: '披風小騎士',
      x: 1320,
      y: 1020,
      coat: '#F4A261',
      earInner: '#FBCFE8',
      pattern: 'cape',
      patternColor: '#DC2626',
      eyeColor: '#1E3A5F',
      accent: '#FBBF24',
      rewardIcon: '🗡️',
      rewardName: '披風小騎士徽章',
      cryText: '喵！守護村莊！',
      intro: '喵～我是貓長老座下的披風小騎士！',
      question: '',
      hint: '',
      choices: [],
      answer: '',
      thanks: '喵嗚！披風飄飄，我要守護可可探險！',
      costumeReward: true
    },
    {
      id: 'kitten_crown',
      zone: 'mid',
      zoneLabel: '🏛️ 中年級・鐘樓學院區',
      name: '花冠兒',
      breed: '花冠小仙女',
      x: 1360,
      y: 1060,
      coat: '#FFF7ED',
      earInner: '#FDA4AF',
      pattern: 'crown',
      patternColor: '#F472B6',
      eyeColor: '#7C3AED',
      accent: '#F9A8D4',
      rewardIcon: '🌸',
      rewardName: '花冠小仙女徽章',
      cryText: '喵～好美呀…',
      intro: '喵～我戴著貓長老送的花冠！',
      question: '',
      hint: '',
      choices: [],
      answer: '',
      thanks: '喵～花瓣沙沙，我要跟可可一起散步！',
      costumeReward: true
    },
    {
      id: 'kitten_wizard',
      zone: 'mid',
      zoneLabel: '🏛️ 中年級・鐘樓學院區',
      name: '星帽帽',
      breed: '魔法帽小巫師',
      x: 1400,
      y: 1100,
      coat: '#C4B5FD',
      earInner: '#DDD6FE',
      pattern: 'wizard',
      patternColor: '#5B21B6',
      eyeColor: '#FBBF24',
      accent: '#A78BFA',
      rewardIcon: '🪄',
      rewardName: '魔法帽小巫師徽章',
      cryText: '喵～變變變！',
      intro: '喵～我的尖帽子會發光喔！',
      question: '',
      hint: '',
      choices: [],
      answer: '',
      thanks: '喵嗚！星光閃閃，我會用魔法幫可可加油！',
      costumeReward: true
    }
  ];

  function loadRescued() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveRescued(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(ids)]));
    } catch (_) {}
  }

  function isRescued(id) {
    return loadRescued().includes(id);
  }

  function markRescued(id) {
    const list = loadRescued();
    if (!list.includes(id)) {
      list.push(id);
      saveRescued(list);
      return true;
    }
    return false;
  }

  const PAUSED_KEY = 'yaomi_campus_kittens_paused_v1';

  function loadPaused() {
    try {
      const arr = JSON.parse(localStorage.getItem(PAUSED_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function savePaused(ids) {
    try {
      localStorage.setItem(PAUSED_KEY, JSON.stringify([...new Set(ids)]));
    } catch (_) {}
  }

  function isFollowing(id) {
    return isRescued(id) && !loadPaused().includes(id);
  }

  function toggleFollow(id) {
    if (!isRescued(id)) return false;
    const paused = loadPaused();
    const idx = paused.indexOf(id);
    if (idx >= 0) {
      paused.splice(idx, 1);
      savePaused(paused);
      return true;
    }
    paused.push(id);
    savePaused(paused);
    return false;
  }

  function clearRescued() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PAUSED_KEY);
    } catch (_) {}
  }

  // 每隻小貓專屬手繪風格 SVG 大頭像
  function kittenPortraitSVG(kit, size, { framed = true } = {}) {
    const s = size || 68;
    let extra = '';
    if (kit.pattern === 'tabby') {
      extra = `
        <path d="M44 26 L44 35 M50 24 L50 36 M56 26 L56 35" stroke="${kit.patternColor}" stroke-width="3.2" stroke-linecap="round"/>
      `;
    } else if (kit.pattern === 'cow') {
      extra = `
        <ellipse cx="34" cy="40" rx="11" ry="13" fill="${kit.patternColor}" opacity="0.9"/>
        <circle cx="67" cy="56" r="7" fill="${kit.patternColor}" opacity="0.88"/>
      `;
    } else if (kit.pattern === 'tuxedo') {
      extra = `
        <ellipse cx="50" cy="64" rx="13" ry="8" fill="#FFFFFF"/>
        <path d="M41 78 L50 73 L59 78 L59 86 L50 81 L41 86 Z" fill="${kit.accent}" stroke="#7A1D32" stroke-width="1.5"/>
        <circle cx="50" cy="79.5" r="3" fill="#FFE4E6"/>
      `;
    } else if (kit.pattern === 'siamese') {
      extra = `
        <ellipse cx="50" cy="54" rx="19" ry="13" fill="${kit.patternColor}" opacity="0.88"/>
      `;
    } else if (kit.pattern === 'sakura') {
      extra = `
        <g transform="translate(68 28)">
          <circle cx="0" cy="-5" r="4.2" fill="#F472B6"/>
          <circle cx="4.8" cy="-1.5" r="4.2" fill="#F9A8D4"/>
          <circle cx="3" cy="4" r="4.2" fill="#F472B6"/>
          <circle cx="-3" cy="4" r="4.2" fill="#F9A8D4"/>
          <circle cx="-4.8" cy="-1.5" r="4.2" fill="#F472B6"/>
          <circle cx="0" cy="0" r="2.6" fill="#FDE047"/>
        </g>
      `;
    } else if (kit.pattern === 'cape') {
      extra = `
        <path d="M28 48 Q18 62 26 78 Q38 70 48 72 Q58 70 70 78 Q78 62 68 48" fill="${kit.patternColor}" stroke="#7F1D1D" stroke-width="1.8"/>
        <circle cx="50" cy="42" r="4" fill="${kit.accent}" stroke="#92400E" stroke-width="1.4"/>
      `;
    } else if (kit.pattern === 'crown') {
      extra = `
        <g transform="translate(50 20)">
          <circle cx="-10" cy="0" r="3.6" fill="#F472B6"/>
          <circle cx="-5" cy="-4" r="3.6" fill="#F9A8D4"/>
          <circle cx="0" cy="-6" r="3.8" fill="#FDE047"/>
          <circle cx="5" cy="-4" r="3.6" fill="#F9A8D4"/>
          <circle cx="10" cy="0" r="3.6" fill="#F472B6"/>
        </g>
        <path d="M34 34 Q50 28 66 34" fill="none" stroke="${kit.patternColor}" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else if (kit.pattern === 'wizard') {
      extra = `
        <path d="M38 34 L50 8 L62 34 Z" fill="${kit.patternColor}" stroke="#3B0764" stroke-width="2"/>
        <ellipse cx="50" cy="34" rx="16" ry="4.5" fill="${kit.accent}" stroke="#3B0764" stroke-width="1.6"/>
        <circle cx="50" cy="18" r="2.2" fill="#FDE047"/>
        <circle cx="44" cy="26" r="1.5" fill="#FDE047"/>
        <circle cx="56" cy="24" r="1.5" fill="#FDE047"/>
      `;
    }
    const earFill = kit.pattern === 'siamese' ? kit.patternColor : kit.coat;
    const eyeFill = kit.eyeColor || '#2B1808';
    return `
      <svg viewBox="${framed ? '0 0 100 100' : '14 14 72 74'}" width="${s}" height="${s}" class="select-none shrink-0" aria-hidden="true">
        ${framed ? '<circle cx="50" cy="52" r="42" fill="#FFF7E2" stroke="#D9B077" stroke-width="3"/>' : ''}
        <polygon points="24,42 29,18 46,32" fill="${earFill}" stroke="#4E290D" stroke-width="${framed ? 3 : 4.3}" stroke-linejoin="round"/>
        <polygon points="76,42 71,18 54,32" fill="${earFill}" stroke="#4E290D" stroke-width="${framed ? 3 : 4.3}" stroke-linejoin="round"/>
        <polygon points="28,37 31,24 41,32" fill="${kit.earInner}"/>
        <polygon points="72,37 69,24 59,32" fill="${kit.earInner}"/>
        <ellipse cx="50" cy="54" rx="28" ry="23" fill="${kit.coat}" stroke="#4E290D" stroke-width="${framed ? 3 : 4.3}"/>
        ${extra}
        <circle cx="39" cy="52" r="4.3" fill="${eyeFill}"/>
        <circle cx="61" cy="52" r="4.3" fill="${eyeFill}"/>
        <circle cx="37.6" cy="50.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="59.6" cy="50.5" r="1.5" fill="#FFFFFF"/>
        <ellipse cx="32" cy="59" rx="4.2" ry="2.5" fill="#FDA4AF" opacity="0.65"/>
        <ellipse cx="68" cy="59" rx="4.2" ry="2.5" fill="#FDA4AF" opacity="0.65"/>
        <polygon points="47,57 53,57 50,60.5" fill="#F472B6"/>
        <path d="M44 62 Q47 65 50 61 Q53 65 56 62" fill="none" stroke="#4E290D" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  function ensureFawnStyles() {
    if (document.getElementById('kr-fawn-styles')) return;
    const style = document.createElement('style');
    style.id = 'kr-fawn-styles';
    style.textContent = `
      @keyframes krFawnBounce {
        0%, 100% { transform: translateY(0) rotate(-3deg) scale(1, 1); }
        25% { transform: translateY(-5px) rotate(3deg) scale(1.03, 0.97); }
        50% { transform: translateY(0) rotate(3.5deg) scale(0.98, 1.03); }
        75% { transform: translateY(-5px) rotate(-3.5deg) scale(1.03, 0.97); }
      }
      @keyframes krPawWaveL {
        0%, 100% { transform: translateY(0) rotate(-14deg); }
        50% { transform: translateY(-7px) rotate(16deg); }
      }
      @keyframes krPawWaveR {
        0%, 100% { transform: translateY(-7px) rotate(-16deg); }
        50% { transform: translateY(0) rotate(14deg); }
      }
      @keyframes krTailWag {
        0%, 100% { transform: rotate(-16deg); }
        50% { transform: rotate(18deg); }
      }
      @keyframes krHeartFloat {
        0% { transform: translateY(6px) scale(0.75); opacity: 0; }
        30% { opacity: 1; }
        100% { transform: translateY(-14px) scale(1.12); opacity: 0; }
      }
      @keyframes krSparklePop {
        0%, 100% { transform: scale(0.65) rotate(0deg); opacity: 0.45; }
        50% { transform: scale(1.2) rotate(22deg); opacity: 1; }
      }
      .kr-fawn-body { transform-origin: 60px 88px; animation: krFawnBounce 0.72s ease-in-out infinite; }
      .kr-paw-l { transform-origin: 36px 86px; animation: krPawWaveL 0.34s ease-in-out infinite; }
      .kr-paw-r { transform-origin: 84px 86px; animation: krPawWaveR 0.34s ease-in-out infinite; }
      .kr-tail { transform-origin: 84px 92px; animation: krTailWag 0.42s ease-in-out infinite; }
      .kr-heart-1 { transform-origin: 20px 30px; animation: krHeartFloat 1.35s ease-out infinite; }
      .kr-heart-2 { transform-origin: 100px 26px; animation: krHeartFloat 1.35s ease-out 0.55s infinite; }
      .kr-sparkle-1 { transform-origin: 18px 66px; animation: krSparklePop 0.9s ease-in-out infinite; }
      .kr-sparkle-2 { transform-origin: 103px 62px; animation: krSparklePop 0.9s ease-in-out 0.45s infinite; }
      @media (prefers-reduced-motion: reduce) {
        .kr-fawn-body, .kr-paw-l, .kr-paw-r, .kr-tail, .kr-heart-1, .kr-heart-2, .kr-sparkle-1, .kr-sparkle-2 {
          animation: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function kittenFawningSVG(kit, size) {
    ensureFawnStyles();
    const s = size || 132;
    const earFill = kit.pattern === 'siamese' ? kit.patternColor : kit.coat;
    const tailFill = kit.pattern === 'siamese' ? kit.patternColor : kit.coat;
    let faceExtra = '';
    if (kit.pattern === 'tabby') {
      faceExtra = `<path d="M54 32 L54 40 M60 30 L60 41 M66 32 L66 40" stroke="${kit.patternColor}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (kit.pattern === 'cow') {
      faceExtra = `<ellipse cx="45" cy="44" rx="10" ry="12" fill="${kit.patternColor}" opacity="0.9"/><circle cx="76" cy="59" r="6.5" fill="${kit.patternColor}" opacity="0.88"/>`;
    } else if (kit.pattern === 'tuxedo') {
      faceExtra = `
        <ellipse cx="60" cy="66" rx="12" ry="7.5" fill="#FFFFFF"/>
        <path d="M51 77 L60 72 L69 77 L69 84 L60 80 L51 84 Z" fill="${kit.accent}" stroke="#7A1D32" stroke-width="1.5"/>
        <circle cx="60" cy="78.5" r="2.8" fill="#FFE4E6"/>
      `;
    } else if (kit.pattern === 'siamese') {
      faceExtra = `<ellipse cx="60" cy="57" rx="18" ry="12" fill="${kit.patternColor}" opacity="0.88"/>`;
    } else if (kit.pattern === 'sakura') {
      faceExtra = `
        <g transform="translate(78 33)">
          <circle cx="0" cy="-4.5" r="4" fill="#F472B6"/><circle cx="4.5" cy="-1.4" r="4" fill="#F9A8D4"/>
          <circle cx="2.8" cy="3.8" r="4" fill="#F472B6"/><circle cx="-2.8" cy="3.8" r="4" fill="#F9A8D4"/>
          <circle cx="-4.5" cy="-1.4" r="4" fill="#F472B6"/><circle cx="0" cy="0" r="2.4" fill="#FDE047"/>
        </g>
      `;
    }
    return `
      <svg viewBox="0 0 120 116" width="${s}" height="${s}" class="select-none shrink-0 overflow-visible" aria-hidden="true">
        <circle cx="60" cy="60" r="48" fill="#FFF2C6" stroke="#E5B769" stroke-width="3"/>
        <!-- 飄起的小愛心與閃光 -->
        <g class="kr-heart-1">
          <path d="M20 34 C14 28 11 22 15 19 C17.5 17 20 19.5 20 21 C20 19.5 22.5 17 25 19 C29 22 26 28 20 34 Z" fill="#FB7185"/>
        </g>
        <g class="kr-heart-2">
          <path d="M100 30 C95 25 92 20 95.5 17.5 C97.6 16 100 18 100 19.5 C100 18 102.4 16 104.5 17.5 C108 20 105 25 100 30 Z" fill="#F43F5E"/>
        </g>
        <g class="kr-sparkle-1">
          <path d="M18 59 L20 64 L25 66 L20 68 L18 73 L16 68 L11 66 L16 64 Z" fill="#F59E0B"/>
        </g>
        <g class="kr-sparkle-2">
          <path d="M103 55 L105 60 L110 62 L105 64 L103 69 L101 64 L96 62 L101 60 Z" fill="#F59E0B"/>
        </g>

        <g class="kr-fawn-body">
          <!-- 瘋狂搖擺的尾巴 -->
          <g class="kr-tail">
            <path d="M84 92 Q103 86 101 69 Q99 63 94 67 Q95 79 82 84 Z" fill="${tailFill}" stroke="#4E290D" stroke-width="2.8" stroke-linejoin="round"/>
          </g>
          <!-- 小身軀 -->
          <ellipse cx="60" cy="88" rx="23" ry="16" fill="${kit.coat}" stroke="#4E290D" stroke-width="3"/>
          <ellipse cx="60" cy="91" rx="13" ry="9" fill="#FFFDF7" opacity="0.72"/>
          <!-- 耳朵 -->
          <polygon points="34,47 39,23 56,37" fill="${earFill}" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="86,47 81,23 64,37" fill="${earFill}" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="38,42 41,29 51,37" fill="${kit.earInner}"/>
          <polygon points="82,42 79,29 69,37" fill="${kit.earInner}"/>
          <!-- 胖臉 -->
          <ellipse cx="60" cy="57" rx="28" ry="23" fill="${kit.coat}" stroke="#4E290D" stroke-width="3"/>
          ${faceExtra}
          <!-- 超級開心瞇瞇笑眼 -->
          <path d="M43 56 Q49 48 55 56" fill="none" stroke="#4E290D" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M65 56 Q71 48 77 56" fill="none" stroke="#4E290D" stroke-width="3.2" stroke-linecap="round"/>
          <!-- 閃亮大腮紅 -->
          <ellipse cx="40" cy="62" rx="5.2" ry="3.2" fill="#FB7185" opacity="0.72"/>
          <ellipse cx="80" cy="62" rx="5.2" ry="3.2" fill="#FB7185" opacity="0.72"/>
          <!-- 鼻子與狗腿大笑嘴巴 -->
          <polygon points="57,60 63,60 60,63.5" fill="#F472B6"/>
          <path d="M52 65 Q56 71 60 66 Q64 71 68 65" fill="none" stroke="#4E290D" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M56 68 Q60 75 64 68 Z" fill="#FB7185" stroke="#4E290D" stroke-width="1.6"/>
          <!-- 兩隻熱烈揮舞拍手／狗腿比讚的粉紅小肉球手 -->
          <g class="kr-paw-l">
            <ellipse cx="34" cy="83" rx="9" ry="7" fill="${kit.coat}" stroke="#4E290D" stroke-width="2.8"/>
            <circle cx="34" cy="84" r="3" fill="#FDA4AF"/>
            <circle cx="30" cy="80" r="1.5" fill="#FDA4AF"/>
            <circle cx="34" cy="79" r="1.5" fill="#FDA4AF"/>
            <circle cx="38" cy="80" r="1.5" fill="#FDA4AF"/>
          </g>
          <g class="kr-paw-r">
            <ellipse cx="86" cy="83" rx="9" ry="7" fill="${kit.coat}" stroke="#4E290D" stroke-width="2.8"/>
            <circle cx="86" cy="84" r="3" fill="#FDA4AF"/>
            <circle cx="82" cy="80" r="1.5" fill="#FDA4AF"/>
            <circle cx="86" cy="79" r="1.5" fill="#FDA4AF"/>
            <circle cx="90" cy="80" r="1.5" fill="#FDA4AF"/>
          </g>
        </g>
      </svg>
    `;
  }

  function fmt(s) {
    return (global.MathKit && global.MathKit.formatFractions)
      ? global.MathKit.formatFractions(s)
      : String(s || '');
  }

  function launchRescueFireworks(overlay) {
    if (!overlay || (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      return () => {};
    }
    const canvas = document.createElement('canvas');
    canvas.className = 'fixed inset-0 w-full h-full pointer-events-none z-[60]';
    canvas.setAttribute('aria-hidden', 'true');
    overlay.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return () => {}; }

    const dpr = Math.min(2, global.devicePixelRatio || 1);
    let w = global.innerWidth || 390;
    let h = global.innerHeight || 844;
    const resize = () => {
      w = global.innerWidth || 390;
      h = global.innerHeight || 844;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    global.addEventListener('resize', resize);

    const palettes = [
      ['#FBBF24', '#FEF08A', '#F59E0B', '#FFFBEB'],
      ['#FB7185', '#FDA4AF', '#F43F5E', '#FFE4E6'],
      ['#38BDF8', '#7DD3FC', '#0EA5E9', '#E0F2FE'],
      ['#34D399', '#6EE7B7', '#10B981', '#D1FAE5'],
      ['#C084FC', '#E9D5FF', '#A855F7', '#F3E8FF']
    ];
    const particles = [];
    const burstSchedule = [
      { delay: 0,    rx: 0.24, ry: 0.24, palette: 0 },
      { delay: 160,  rx: 0.76, ry: 0.22, palette: 1 },
      { delay: 420,  rx: 0.50, ry: 0.17, palette: 2 },
      { delay: 720,  rx: 0.20, ry: 0.36, palette: 3 },
      { delay: 980,  rx: 0.80, ry: 0.34, palette: 4 },
      { delay: 1280, rx: 0.50, ry: 0.25, palette: 0 }
    ];

    function spawnBurst(rx, ry, paletteIdx) {
      const cx = w * rx;
      const cy = h * ry;
      const cols = palettes[paletteIdx % palettes.length];
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 2.4 + Math.random() * 4.4;
        particles.push({
          x: cx, y: cy,
          px: cx, py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          color: cols[i % cols.length],
          size: 2.2 + Math.random() * 2.4,
          life: 1,
          decay: 0.013 + Math.random() * 0.012
        });
      }
    }

    const timers = burstSchedule.map(b =>
      setTimeout(() => spawnBurst(b.rx, b.ry, b.palette), b.delay)
    );

    let rafId = 0;
    let stopped = false;
    const startAt = performance.now();

    function cleanup() {
      if (stopped) return;
      stopped = true;
      timers.forEach(clearTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      global.removeEventListener('resize', resize);
      if (canvas.parentNode) canvas.remove();
    }

    function tick(now) {
      if (stopped) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + 0.095;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 0.85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (particles.length === 0 && now - startAt > 1600) {
        cleanup();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return cleanup;
  }

  function openRescueModal(kit, opts) {
    const onClose = (opts && opts.onClose) || (() => {});
    const onRescued = (opts && opts.onRescued) || (() => {});

    let overlay = document.getElementById('kitten-rescue-modal');
    if (overlay) overlay.remove();

    overlay = document.createElement('div');
    overlay.id = 'kitten-rescue-modal';
    overlay.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#141E28]/65 backdrop-blur-sm';

    let solved = false;
    let showHint = false;
    let stopFireworks = () => {};

    const renderBody = (feedbackMsg, feedbackOk) => {
      overlay.innerHTML = `
        <div class="yaomi-modal-card w-full max-w-md relative z-10">
          <div class="yaomi-modal-bar">
            <div class="yaomi-modal-title">🐾 ${solved ? `${kit.name} 救援成功！` : `幫 ${kit.name} 解題・${kit.zoneLabel}`}</div>
            <button type="button" id="kr-close" class="yaomi-modal-x" aria-label="關閉">✕</button>
          </div>
          <div class="overflow-y-auto max-h-[min(86dvh,720px)] p-4 sm:p-5 space-y-3.5">
            ${solved ? `
              <!-- 答對後只顯示小貓狗腿動畫頭像與感謝語 -->
              <div class="flex flex-col items-center text-center gap-2.5 bg-[#FFF8E6] border-2 border-[#F0D5A3] rounded-2xl p-5">
                ${kittenFawningSVG(kit, 132)}
                <div class="flex items-center justify-center gap-1.5 flex-wrap">
                  <span class="text-lg font-black text-[#4A2002]">${kit.name}</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-sm font-extrabold">${kit.breed}</span>
                </div>
                <p class="text-xl sm:text-2xl font-black text-[#C2410C] tracking-wide">「你最棒了～～」</p>
                <p class="text-[15px] sm:text-base font-bold text-[#6E4420] leading-relaxed">${fmt(kit.thanks)}</p>
              </div>
              <button type="button" id="kr-done" class="btn-green-3d w-full py-3 rounded-full text-base font-black cursor-pointer">
                🐾 帶著 ${kit.name} 繼續探險！
              </button>
            ` : `
              <!-- 數學救援題目（零系統鍵盤：四選一大按鈕） -->
              <div class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-3.5 space-y-3">
                <p class="text-[15px] sm:text-base font-black text-[#4A2002] leading-relaxed">
                  🎯 ${fmt(kit.question)}
                </p>
                <div class="grid grid-cols-2 gap-2">
                  ${kit.choices.map(c => `
                    <button type="button" data-kr-choice="${c.value}"
                      class="key-tile min-h-[52px] px-3 py-2.5 rounded-xl text-base font-black cursor-pointer flex items-center justify-center">
                      ${fmt(c.label)}
                    </button>
                  `).join('')}
                </div>
              </div>

              ${showHint ? `
                <div class="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-[15px] font-bold text-amber-900 leading-relaxed">
                  💡 提示：${fmt(kit.hint)}
                </div>
              ` : ''}

              ${feedbackMsg ? `
                <div class="rounded-xl px-3.5 py-2 text-center text-[15px] font-extrabold ${
                  feedbackOk ? 'bg-emerald-50 text-emerald-700 border border-emerald-300' : 'bg-rose-50 text-rose-600 border border-rose-300'
                }">${fmt(feedbackMsg)}</div>
              ` : ''}

              <div class="flex items-center justify-between gap-2 pt-0.5">
                <button type="button" id="kr-later" class="btn-cream px-4 py-2.5 rounded-full text-sm font-extrabold cursor-pointer">
                  先逛逛
                </button>
                <button type="button" id="kr-hint" class="btn-cream px-4 py-2.5 rounded-full text-sm font-extrabold cursor-pointer">
                  💡 ${showHint ? '隱藏提示' : '看提示'}
                </button>
              </div>
            `}
          </div>
        </div>
      `;

      const closeFn = () => {
        stopFireworks();
        overlay.remove();
        onClose(solved);
      };

      const closeBtn = overlay.querySelector('#kr-close');
      if (closeBtn) closeBtn.addEventListener('click', () => { if (global.MathKit) MathKit.SoundFX.click(); closeFn(); });
      const laterBtn = overlay.querySelector('#kr-later');
      if (laterBtn) laterBtn.addEventListener('click', () => { if (global.MathKit) MathKit.SoundFX.click(); closeFn(); });
      const doneBtn = overlay.querySelector('#kr-done');
      if (doneBtn) doneBtn.addEventListener('click', () => { if (global.MathKit) MathKit.SoundFX.click(); closeFn(); });

      const hintBtn = overlay.querySelector('#kr-hint');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          if (global.MathKit) MathKit.SoundFX.hint();
          showHint = !showHint;
          if (showHint && global.YaomiAnalytics) {
            global.YaomiAnalytics.track('小貓-看提示', { 小貓: kit.name, 區域: kit.zoneLabel });
          }
          renderBody('', false);
        });
      }

      overlay.querySelectorAll('[data-kr-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.dataset.krChoice === kit.answer) {
            solved = true;
            markRescued(kit.id);
            if (global.MathKit) MathKit.SoundFX.victory();
            if (global.YaomiAnalytics) {
              global.YaomiAnalytics.track('小貓-救援成功', { 小貓: kit.name, 區域: kit.zoneLabel });
            }
            onRescued(kit);
            renderBody('', true);
            stopFireworks = launchRescueFireworks(overlay);
          } else {
            if (global.MathKit) MathKit.SoundFX.wrong();
            if (global.YaomiAnalytics) {
              global.YaomiAnalytics.track('小貓-答錯', { 小貓: kit.name, 區域: kit.zoneLabel });
            }
            renderBody('差一點點喔！可以按「💡 看提示」幫幫小貓！', false);
          }
        });
      });
    };

    document.body.appendChild(overlay);
    if (global.YaomiAnalytics) {
      global.YaomiAnalytics.track('小貓-開始救援', { 小貓: kit.name, 區域: kit.zoneLabel });
    }
    renderBody('', false);
  }

  function allKittens() {
    return STRAY_KITTENS.concat(ELDER_COSTUME_KITTENS);
  }

  global.StrayKittens = {
    STRAY_KITTENS,
    ELDER_COSTUME_KITTENS,
    allKittens,
    loadRescued,
    isRescued,
    markRescued,
    loadPaused,
    isFollowing,
    toggleFollow,
    clearRescued,
    kittenPortraitSVG,
    openRescueModal
  };
})(window);
