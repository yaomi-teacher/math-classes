/* 可可數學探險學院｜城外大原野動物夥伴圖鑑、收服進度與跟隨隊伍系統 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'yaomi_wild_companions_v1';
  const PROGRESS_KEY = 'yaomi_math_classes_progress_v1';
  const MAX_FOLLOWING = 5;

  const WILD_ANIMALS = [
    // --- 一般動物（4 隻：一出城即可收服，小遊戲約 30–60 秒） ---
    {
      id: 'rabbit',
      name: '小白兔',
      title: '花田跳跳兔',
      rarity: 'normal',
      reqSolved: 0,
      biome: '北・晨露花田',
      sprite: './assets/wilds/wild_rabbit.webp',
      game: './find-paws.html?wild=rabbit&mode=normal',
      gameName: '找找肉球・入門',
      gameRule: '棋盤已先幫你放好 2 個肉球線索，找出剩下的 4 個肉球就收服成功！',
      patrol: { x: 1470, y: 410, rx: 320, ry: 150 },
      speed: 3.9,
      alertR: 250,
      catchR: 54,
      scale: 0.25,
      say: '蹦蹦跳！想收服我，先在花田幫我找出剩下的 4 個肉球吧！',
      thanks: '耶！你眼神好厲害，我要跟著可可一起跳著探險！'
    },
    {
      id: 'deer',
      name: '梅花鹿',
      title: '果林點點鹿',
      rarity: 'normal',
      reqSolved: 0,
      biome: '南・竹影果林',
      sprite: './assets/wilds/wild_deer.webp',
      game: './cat-match.html?wild=deer&mode=normal',
      gameName: '貓咪消消樂・入門',
      gameRule: '在貓咪消消樂拿到 120 分就能收服梅花鹿！',
      patrol: { x: 1480, y: 1850, rx: 340, ry: 160 },
      speed: 4.1,
      alertR: 255,
      catchR: 56,
      scale: 0.28,
      say: '輕輕踏步～在貓咪消消樂拿到 120 分，我就跟你回村莊散步喔！',
      thanks: '太優雅了！以後我會陪可可在森林和果園一起散步！'
    },
    {
      id: 'fox',
      name: '赤狐',
      title: '微風機靈狐',
      rarity: 'normal',
      reqSolved: 0,
      biome: '西・微風森林',
      sprite: './assets/wilds/wild_fox.webp',
      game: './cat-snake.html?wild=fox&mode=normal',
      gameName: '貓咪貪食蛇・入門',
      gameRule: '控制貪食蛇抓到 6 隻小老鼠就能收服赤狐！',
      patrol: { x: 520, y: 780, rx: 250, ry: 220 },
      speed: 4.3,
      alertR: 265,
      catchR: 54,
      scale: 0.27,
      say: '嘿嘿抓到你了！貪食蛇吃到 6 隻小老鼠，我就當你的森林響導！',
      thanks: '好身手！以後我就是可可最機靈的探險夥伴！'
    },
    {
      id: 'bear',
      name: '森林黑熊',
      title: '深林大力熊',
      rarity: 'normal',
      reqSolved: 0,
      biome: '西南・深林營地',
      sprite: './assets/wilds/wild_bear.webp',
      game: './sudoku.html?wild=bear&mode=normal',
      gameName: '數獨樂園・4×4',
      gameRule: '解開一盤 4×4 入門數獨就能收服森林黑熊！',
      patrol: { x: 540, y: 1540, rx: 240, ry: 210 },
      speed: 3.6,
      alertR: 250,
      catchR: 60,
      scale: 0.30,
      say: '吼嗚～解開這盤 4×4 數獨，強壯的森林黑熊就跟著保護你！',
      thanks: '哈哈太聰明了！森林黑熊會一路保護可可去冒險喔！'
    },

    // --- 稀有動物（4 隻：需累積數學答對題數資格，難度較高；未達資格碰到只能逃跑！） ---
    {
      id: 'elephant',
      name: '草原大象',
      title: '星冠守護象',
      rarity: 'rare',
      reqSolved: 10,
      biome: '東南・溪畔原野',
      sprite: './assets/wilds/wild_elephant.webp',
      game: './find-paws.html?wild=elephant&mode=hard',
      gameName: '找找肉球・限時進階',
      gameRule: '限時 90 秒內完整找出全部 6 個肉球，收服稀有草原大象！',
      patrol: { x: 2440, y: 1750, rx: 290, ry: 180 },
      speed: 4.7,
      alertR: 295,
      catchR: 64,
      scale: 0.33,
      say: '叭嗚——！你有答對 10 題的實力，來挑戰限時找出 6 個肉球吧！',
      thanks: '叭嗚！可可真了不起，星冠大象願意當你的守護夥伴！'
    },
    {
      id: 'leopard',
      name: '花豹',
      title: '疾風星點豹',
      rarity: 'rare',
      reqSolved: 20,
      biome: '東・黃金草原',
      sprite: './assets/wilds/wild_leopard.webp',
      game: './cat-snake.html?wild=leopard&mode=hard',
      gameName: '貓咪貪食蛇・疾風進階',
      gameRule: '在較快速度的貪食蛇抓到 12 隻小老鼠，收服稀有花豹！',
      patrol: { x: 2680, y: 1240, rx: 270, ry: 210 },
      speed: 5.4,
      alertR: 315,
      catchR: 58,
      scale: 0.31,
      say: '嗖！想跟上疾風花豹的速度，先在高速貪食蛇抓到 12 隻小老鼠！',
      thanks: '竟然跟得上我的速度！從今天起我就是你的疾風夥伴！'
    },
    {
      id: 'tiger',
      name: '老虎',
      title: '赤金猛虎王',
      rarity: 'rare',
      reqSolved: 35,
      biome: '東北・岩丘密林',
      sprite: './assets/wilds/wild_tiger.webp',
      game: './cat-match.html?wild=tiger&mode=hard',
      gameName: '貓咪消消樂・猛虎進階',
      gameRule: '在貓咪消消樂奪下 260 分，收服稀有老虎！',
      patrol: { x: 2560, y: 540, rx: 290, ry: 190 },
      speed: 5.2,
      alertR: 310,
      catchR: 62,
      scale: 0.32,
      say: '嗷嗚！答對 35 題的勇者，在消消樂拿下 260 分我就服你！',
      thanks: '佩服佩服！猛虎夥伴正式加入可可探險隊！'
    },
    {
      id: 'lion',
      name: '獅子',
      title: '黃金王者獅',
      rarity: 'rare',
      reqSolved: 50,
      biome: '東・王者高台',
      sprite: './assets/wilds/wild_lion.webp',
      game: './sudoku.html?wild=lion&mode=hard',
      gameName: '數獨樂園・6×6 王者',
      gameRule: '解開一盤 6×6 進階數獨，收服最稀有的黃金獅子！',
      patrol: { x: 3040, y: 920, rx: 210, ry: 240 },
      speed: 5.3,
      alertR: 325,
      catchR: 64,
      scale: 0.33,
      say: '王者試煉！解開 6×6 進階數獨，黃金獅子就永遠追隨你！',
      thanks: '真正的數學王者！黃金獅子向可可致敬，一起去冒險吧！'
    }
  ];

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const captured = Array.isArray(raw.captured) ? [...new Set(raw.captured)] : [];
      const following = Array.isArray(raw.following)
        ? [...new Set(raw.following)].filter(id => captured.includes(id))
        : [];
      return { captured, following };
    } catch (_) {
      return { captured: [], following: [] };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        captured: [...new Set(st.captured || [])],
        following: [...new Set(st.following || [])].slice(0, MAX_FOLLOWING)
      }));
    } catch (_) {}
  }

  function getById(id) {
    return WILD_ANIMALS.find(a => a.id === id) || null;
  }

  function isCaptured(id) {
    return loadState().captured.includes(id);
  }

  function markCaptured(id) {
    const st = loadState();
    const isNew = !st.captured.includes(id);
    if (isNew) st.captured.push(id);
    if (!st.following.includes(id) && st.following.length < MAX_FOLLOWING) {
      st.following.push(id);
    }
    saveState(st);
    return isNew;
  }

  function toggleFollow(id) {
    const st = loadState();
    if (!st.captured.includes(id)) return { ok: false, following: false, reason: 'not_captured' };
    const idx = st.following.indexOf(id);
    if (idx >= 0) {
      st.following.splice(idx, 1);
      saveState(st);
      return { ok: true, following: false };
    }
    if (st.following.length >= MAX_FOLLOWING) {
      return { ok: false, following: false, reason: 'limit', max: MAX_FOLLOWING };
    }
    st.following.push(id);
    saveState(st);
    return { ok: true, following: true };
  }

  function getFollowingAnimals() {
    const st = loadState();
    return st.following.map(getById).filter(Boolean);
  }

  function getTotalMathSolved() {
    try {
      const all = (global.MathKit && global.MathKit.ProgressStore && global.MathKit.ProgressStore.loadAll)
        ? global.MathKit.ProgressStore.loadAll()
        : JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      let sum = 0;
      if (all && typeof all === 'object') {
        for (const u of Object.values(all)) {
          if (u && typeof u.solved === 'number') sum += u.solved;
          else if (u && u.solved && typeof u.solved === 'object') sum += Object.keys(u.solved).length;
        }
      }
      return sum;
    } catch (_) {
      return 0;
    }
  }

  function isQualified(animal) {
    if (!animal) return false;
    return getTotalMathSolved() >= (animal.reqSolved || 0);
  }

  function clearAll() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }

  // 共用：在背包內渲染「動物夥伴圖鑑」（支援跟隨開關＋再挑戰入口）
  function renderPokedexInto(container, opts) {
    if (!container) return;
    const onReplay = (opts && opts.onReplay) || (() => {});
    const onToggle = (opts && opts.onToggle) || (() => {});
    const st = loadState();
    const solved = getTotalMathSolved();

    container.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 bg-[#FFF8E6] border border-[#F0D5A3] rounded-2xl px-3.5 py-2.5 text-sm font-extrabold text-[#5C3310]">
          <span>已收服 ${st.captured.length} / ${WILD_ANIMALS.length} 隻</span>
          <span class="text-amber-700">跟隨中 ${st.following.length} / ${MAX_FOLLOWING}・已答對 ${solved} 題</span>
        </div>
        <div id="wild-dex-notice" class="hidden rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-center text-sm font-extrabold text-amber-900"></div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${WILD_ANIMALS.map(a => {
            const got = st.captured.includes(a.id);
            const following = st.following.includes(a.id);
            const qual = solved >= a.reqSolved;
            const rareBadge = a.rarity === 'rare'
              ? '<span class="px-2 py-0.5 rounded-full bg-amber-500 text-white text-xs font-black">★ 稀有</span>'
              : '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">一般</span>';
            return `
              <div class="rounded-2xl border-2 p-3 flex flex-col gap-2.5 ${
                got ? 'bg-white border-[#E5C690]' : 'bg-[#FAF5E8] border-[#E8D9BC]'
              }">
                <div class="flex items-center gap-3">
                  <div class="w-16 h-16 rounded-2xl shrink-0 flex items-center justify-center ${
                    got ? 'bg-[#FFF6DD] border border-[#EED29A]' : 'bg-[#EFE6D2] border border-[#DFCFAE]'
                  }">
                    <img src="${a.sprite}" alt="${a.name}" class="w-14 h-14 object-contain select-none ${got ? '' : 'opacity-45 grayscale'}" />
                  </div>
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-base font-black text-[#4A2002]">${a.name}</span>
                      ${rareBadge}
                    </div>
                    <div class="text-xs font-bold text-[#8A5A32]">${a.biome}・${a.gameName}</div>
                    ${got
                      ? `<div class="text-xs font-extrabold ${following ? 'text-emerald-700' : 'text-[#8A5A32]'}">${following ? '正跟著可可散步中' : '目前在村莊休息'}</div>`
                      : a.reqSolved > 0
                        ? `<div class="text-xs font-extrabold ${qual ? 'text-emerald-700' : 'text-rose-600'}">${qual ? `已達資格（需 ${a.reqSolved} 題）` : `需答對 ${a.reqSolved} 題（目前 ${solved} 題）`}</div>`
                        : '<div class="text-xs font-extrabold text-amber-700">出城遇見即可挑戰收服</div>'
                    }
                  </div>
                </div>
                ${got ? `
                  <div class="grid grid-cols-2 gap-2">
                    <button type="button" data-wild-follow="${a.id}"
                      class="${following ? 'btn-green-3d' : 'btn-cream'} py-2 px-3 rounded-full text-sm font-black cursor-pointer">
                      ${following ? '跟隨中' : '帶出門'}
                    </button>
                    <button type="button" data-wild-replay="${a.id}"
                      class="btn-honey py-2 px-3 rounded-full text-sm font-black cursor-pointer">
                      再挑戰
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const notice = container.querySelector('#wild-dex-notice');
    container.querySelectorAll('[data-wild-follow]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (global.MathKit && MathKit.SoundFX) MathKit.SoundFX.click();
        const res = toggleFollow(btn.dataset.wildFollow);
        if (!res.ok && res.reason === 'limit') {
          if (notice) {
            notice.textContent = `最多同時帶 ${MAX_FOLLOWING} 隻動物散步喔！先讓一隻休息再換牠出門吧。`;
            notice.classList.remove('hidden');
          }
          return;
        }
        renderPokedexInto(container, opts);
        onToggle();
      });
    });

    container.querySelectorAll('[data-wild-replay]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (global.MathKit && MathKit.SoundFX) MathKit.SoundFX.click();
        const animal = getById(btn.dataset.wildReplay);
        if (animal) onReplay(animal);
      });
    });
  }

  global.WildCompanions = {
    WILD_ANIMALS,
    MAX_FOLLOWING,
    loadState,
    getById,
    isCaptured,
    markCaptured,
    toggleFollow,
    getFollowingAnimals,
    getTotalMathSolved,
    isQualified,
    clearAll,
    renderPokedexInto
  };
})(window);
