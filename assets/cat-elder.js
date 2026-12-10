/* 貓長老・記憶寶盒：翻牌配對數學小遊戲（Mobile-First） */
(() => {
  'use strict';

  const PAIRS = 6;
  const META_KEY = 'yaomi_campus_meta_v1';
  const board = document.querySelector('#elder-board');
  const message = document.querySelector('#message');
  const progress = document.querySelector('#progress');
  const reward = document.querySelector('#reward');
  const restart = document.querySelector('#restart');
  const goCampus = document.querySelector('#go-campus');
  const isEmbed = !!(window.MathKit && MathKit.bindCampusEmbed && MathKit.bindCampusEmbed());

  document.querySelector('#koko').innerHTML = MathKit.bearSVG('cheer', 110);

  const SK = window.StrayKittens;
  const costumeKits = SK && SK.ELDER_COSTUME_KITTENS ? SK.ELDER_COSTUME_KITTENS : [];

  const CARD_FACES = [
    { id: 'half', label: '½', color: '#FFE4B5' },
    { id: 'two', label: '2', color: '#FFD6E7' },
    { id: 'three', label: '3', color: '#D8F3DC' },
    { id: 'plus', label: '＋', color: '#D0E8FF' },
    { id: 'ten', label: '10', color: '#E8D5FF' },
    { id: 'star', label: '★', color: '#FFF3A3' }
  ];

  let deck = [];
  let flipped = [];
  let matched = 0;
  let busy = false;
  let cleared = false;

  function loadMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY) || '{}'); } catch (_) { return {}; }
  }
  function saveMeta(m) {
    try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (_) {}
  }

  function grantCostumeKittens() {
    if (!SK || !costumeKits.length) return;
    costumeKits.forEach((kit) => SK.markRescued(kit.id));
    const meta = loadMeta();
    meta.elderTrialDone = true;
    saveMeta(meta);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderProgress() {
    progress.textContent = `配對 ${matched} ／ ${PAIRS}`;
  }

  function showCostumePreview(highlight) {
    const wrap = document.querySelector('#costume-preview');
    if (!wrap || !SK) return;
    wrap.innerHTML = costumeKits.map((kit) => `
      <div class="costume-card${highlight ? ' is-unlocked' : ''}">
        ${SK.kittenPortraitSVG(kit, 56)}
        <strong>${kit.name}</strong>
        <span>${kit.breed}</span>
      </div>
    `).join('');
  }

  function buildBoard() {
    board.innerHTML = '';
    flipped = [];
    matched = 0;
    busy = false;
    cleared = false;
    reward.hidden = true;
    restart.textContent = '重新開始';
    goCampus.hidden = true;

    deck = shuffle(CARD_FACES.flatMap((face) => [
      { ...face, key: face.id + '-a' },
      { ...face, key: face.id + '-b' }
    ]));

    deck.forEach((card, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'elder-card';
      btn.dataset.index = String(index);
      btn.setAttribute('aria-label', '未翻開的牌');
      btn.innerHTML = '<span class="elder-back">🐾</span><span class="elder-face" hidden></span>';
      btn.addEventListener('click', () => flipCard(index, btn));
      board.appendChild(btn);
    });
    renderProgress();
    message.textContent = '點兩張牌，找到相同的數字或符號！';
  }

  function setFace(btn, card, open) {
    const face = btn.querySelector('.elder-face');
    const back = btn.querySelector('.elder-back');
    if (open) {
      face.hidden = false;
      back.hidden = true;
      face.textContent = card.label;
      btn.style.background = card.color;
      btn.setAttribute('aria-label', `已翻開 ${card.label}`);
      btn.classList.add('is-open');
    } else {
      face.hidden = true;
      back.hidden = false;
      btn.style.background = '';
      btn.setAttribute('aria-label', '未翻開的牌');
      btn.classList.remove('is-open');
    }
  }

  async function flipCard(index, btn) {
    if (busy || cleared || btn.classList.contains('is-matched') || btn.classList.contains('is-open')) return;
    if (flipped.length >= 2) return;

    const card = deck[index];
    setFace(btn, card, true);
    if (window.MathKit) MathKit.SoundFX.click();
    flipped.push({ index, btn, card });

    if (flipped.length < 2) return;

    busy = true;
    const [a, b] = flipped;
    if (a.card.id === b.card.id) {
      a.btn.classList.add('is-matched');
      b.btn.classList.add('is-matched');
      a.btn.disabled = true;
      b.btn.disabled = true;
      matched += 1;
      renderProgress();
      if (window.MathKit) MathKit.SoundFX.pop(4);
      message.textContent = matched >= PAIRS ? '全部配對成功！' : '配對成功！繼續找下一組～';
      flipped = [];
      busy = false;
      if (matched >= PAIRS) finishGame();
      return;
    }

    if (window.MathKit) MathKit.SoundFX.wrong();
    message.textContent = '不一樣喔，再試一次！';
    await new Promise((r) => setTimeout(r, 650));
    setFace(a.btn, a.card, false);
    setFace(b.btn, b.card, false);
    flipped = [];
    busy = false;
  }

  function finishGame() {
    cleared = true;
    grantCostumeKittens();
    if (window.MathKit) MathKit.SoundFX.victory();
    reward.hidden = false;
    if (!isEmbed) goCampus.hidden = false;
    restart.textContent = '再玩一局';
    message.textContent = isEmbed
      ? '通關！點右上角 ✕ 就能帶小貓回村莊囉！'
      : '通關！貓長老送你三隻特殊裝扮小貓囉！';
    showCostumePreview(true);
  }

  restart.addEventListener('click', () => {
    if (window.MathKit) MathKit.SoundFX.click();
    buildBoard();
  });

  showCostumePreview(!!loadMeta().elderTrialDone);
  buildBoard();

  if (loadMeta().elderTrialDone) {
    message.textContent = isEmbed
      ? '你已經通過試煉啦！再玩一局複習，或點右上角 ✕ 回村莊。'
      : '你已經通過試煉啦！再玩一局複習，或帶回三隻小貓去村莊散步。';
    if (!isEmbed) goCampus.hidden = false;
  }
})();
