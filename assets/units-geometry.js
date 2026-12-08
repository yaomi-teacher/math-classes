/* 幾何周長與面積 2 個單元（中年級：圖形探險島、高年級：面積大師 Level 2） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  /* =====================================================================
     周長&面積＿中年級：圖形探險島（多長還是多大？）
     ===================================================================== */
  'geo-mid-1': {
    id: 'geo-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '周長與面積',
    order: 6,
    icon: '🏝️',
    title: '周長 & 面積＿中年級｜圖形探險島',
    coverTitle: '圖形探險島！',
    coverDesc: '多長還是多大呢？\n一起探索圖形的「邊邊有多長（周長）」與「面有多大（面積）」！',
    badgeIcon: '🏝️',
    badgeName: '圖形探險島勳章',
    summary: '互動切換外圍周長與內部面積、正長方形計算、反推邊長與 L 型面積',
    missions: [
      {
        id: 'gm1_1',
        chapter: '認識周長',
        prompt: '點點「📏 看外圍周長」按鈕！這個長 5 公分、寬 3 公分的長方形，周長是幾公分？',
        hint: '周長是外圍四條紅線加起來：(5 + 3) × 2 ＝ 16 公分！',
        visual: { kind: 'grid_geo', w: 5, h: 3, defaultView: 'perimeter' },
        inputType: 'number',
        unit: '公分',
        answer: 16,
        answerText: '16 公分'
      },
      {
        id: 'gm1_2',
        chapter: '認識面積',
        prompt: '再點點「🟩 看內部面積」！同一個長 5 公分、寬 3 公分的長方形，面積是多少平方公分？',
        hint: '面積是裡面總共有幾個綠色小方格：5 × 3 ＝ 15 平方公分！',
        visual: { kind: 'grid_geo', w: 5, h: 3, defaultView: 'area' },
        inputType: 'number',
        unit: '平方公分',
        answer: 15,
        answerText: '15 平方公分'
      },
      {
        id: 'gm1_3',
        chapter: '正方形周長與面積',
        prompt: '一個邊長 4 公分的正方形，它的「周長」和「面積」的數字剛好都是多少？',
        hint: '周長 ＝ 4 × 4 ＝ 16 公分；面積 ＝ 4 × 4 ＝ 16 平方公分！（數字剛好都是 16，但單位不同喔！）',
        visual: { kind: 'grid_geo', w: 4, h: 4, defaultView: 'both' },
        inputType: 'number',
        answer: 16,
        answerText: '16（周長 16 公分、面積 16 平方公分）'
      },
      {
        id: 'gm1_4',
        chapter: '面積相同，周長不同？',
        prompt: '這個長 6 公分、寬 2 公分的長方形（面積 12），它的周長是幾公分？',
        hint: '把四條邊加起來：6 + 2 + 6 + 2 ＝ (6 + 2) × 2 ＝ 16 公分！',
        visual: { kind: 'grid_geo', w: 6, h: 2, defaultView: 'perimeter' },
        inputType: 'number',
        unit: '公分',
        answer: 16,
        answerText: '16 公分'
      },
      {
        id: 'gm1_5',
        chapter: '已知周長反推邊長',
        prompt: '可可用 24 公分長的繩子圍成一個「正方形」，請問這個正方形的面積是多少平方公分？',
        hint: '先算邊長：24 ÷ 4 ＝ 6 公分！再算面積：6 × 6 ＝ 36 平方公分！',
        visual: { kind: 'grid_geo', w: 6, h: 6, defaultView: 'both', bottomLabel: '邊長 = ？', leftLabel: '？' },
        inputType: 'number',
        unit: '平方公分',
        answer: 36,
        answerText: '36 平方公分（邊長 6 公分）'
      },
      {
        id: 'gm1_6',
        chapter: 'L 型複合面積',
        prompt: '這塊 L 型草地原本是 5×4 的大長方形，右上角缺了一塊 2×2 的小正方形。請問綠色草地的面積是多少平方公分？',
        hint: '用大長方形減掉缺口：5 × 4 − 2 × 2 ＝ 20 − 4 ＝ 16 平方公分！（也可以直接數綠色格子！）',
        visual: { kind: 'grid_geo', w: 5, h: 4, cutW: 2, cutH: 2, defaultView: 'area' },
        inputType: 'number',
        unit: '平方公分',
        answer: 16,
        answerText: '16 平方公分'
      },
      {
        id: 'gm1_7',
        chapter: '文字素養｜靠牆菜園圍籬笆',
        prompt: '農夫有一塊長 8 公尺、寬 5 公尺的長方形菜園，其中一面 8 公尺長的邊靠著牆壁不用圍籬笆，其餘三面要圍木頭籬笆，最少需要幾公尺？',
        hint: '靠牆那邊不用圍！只要把另外三面加起來：寬 5 ＋ 長 8 ＋ 寬 5 ＝ 18 公尺（也可以列成 5 × 2 ＋ 8）！',
        visual: { kind: 'expr_builder', scene: 'wall_garden', nums: ['8', '5', '2'], ops: ['＋', '−', '×', '(', ')'], targetVal: 18 },
        inputType: 'number',
        unit: '公尺',
        answer: 18,
        answerText: '18 公尺（5 ＋ 8 ＋ 5 ＝ 18）'
      }
    ]
  },

  /* =====================================================================
     面積＿高年級：面積大師 Level 2（三角形、平行四邊形、梯形）
     ===================================================================== */
  'geo-high-1': {
    id: 'geo-high-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '周長與面積',
    order: 6,
    icon: '📐',
    title: '面積＿高年級｜面積大師 Level 2',
    coverTitle: '面積大師 Level 2！',
    coverDesc: '矩形之外的面積怎麼算呢？\n動手操作三角形、平行四邊形與梯形的割補實驗，拿下面積大師勳章！',
    badgeIcon: '📐',
    badgeName: '面積大師 Level 2 勳章',
    summary: '互動割補實驗：三角形、平行四邊形（破解斜邊陷阱）、梯形與反推高',
    missions: [
      {
        id: 'gh1_1',
        chapter: '🔺 三角形面積',
        prompt: '點點看「✨ 補成長方形看看」！這個底 10 cm、高 6 cm 的三角形，面積是多少平方公分？',
        hint: '三角形面積是等底等高長方形的一半：底 × 高 ÷ 2 ＝ 10 × 6 ÷ 2 ＝ 30！',
        visual: { kind: 'shape_area', shape: 'triangle', base: 10, height: 6, apexRatio: 0.38, rectW: 170, rectH: 92 },
        inputType: 'number',
        unit: '平方公分',
        answer: 30,
        answerText: '30 平方公分'
      },
      {
        id: 'gh1_2',
        chapter: '🔺 鈍角三角形與斜邊陷阱',
        prompt: '這個鈍角三角形的底是 8 cm、外面垂直的高是 5 cm、斜邊是 7 cm。請問面積是多少平方公分？',
        hint: '鈍角三角形的高會落在底邊延長線外！算面積要用垂直的高（5 cm），不要用到斜邊（7 cm）喔：8 × 5 ÷ 2 ＝ 20！',
        visual: { kind: 'shape_area', shape: 'triangle', triType: 'obtuse', base: 8, height: 5, slant: 7 },
        inputType: 'number',
        unit: '平方公分',
        answer: 20,
        answerText: '20 平方公分'
      },
      {
        id: 'gh1_3',
        chapter: '▱ 平行四邊形面積',
        prompt: '按一下「✂️ 剪下左邊移到右邊」！這個底 12 cm、高 5 cm 的平行四邊形，面積是多少平方公分？',
        hint: '剪貼後會變成一個長 12、寬 5 的完整長方形！面積 ＝ 底 × 高 ＝ 12 × 5 ＝ 60！',
        visual: { kind: 'shape_area', shape: 'parallelogram', base: 12, height: 5, slant: 6 },
        inputType: 'number',
        unit: '平方公分',
        answer: 60,
        answerText: '60 平方公分'
      },
      {
        id: 'gh1_4',
        chapter: '⏢ 梯形面積',
        prompt: '按「✨ 倒拼成大平行四邊形」觀察！上底 6 cm、下底 10 cm、高 5 cm 的梯形，面積是多少平方公分？',
        hint: '梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2 ＝ (6 + 10) × 5 ÷ 2 ＝ 16 × 5 ÷ 2 ＝ 40！',
        visual: { kind: 'shape_area', shape: 'trapezoid', top: 6, bottom: 10, height: 5 },
        inputType: 'number',
        unit: '平方公分',
        answer: 40,
        answerText: '40 平方公分'
      },
      {
        id: 'gh1_5',
        chapter: '反推直角三角形的高',
        prompt: '一個直角三角形的底是 12 cm，面積是 42 平方公分，請問它的「高」是多少公分？',
        hint: '先補成長方形（42 × 2 ＝ 84 平方公分），再除以底 12：84 ÷ 12 ＝ 7 公分！',
        visual: { kind: 'shape_area', shape: 'triangle', triType: 'right', base: 12, height: '？' },
        inputType: 'number',
        unit: '公分',
        answer: 7,
        answerText: '7 公分'
      },
      {
        id: 'gh1_6',
        chapter: '梯形進階挑戰',
        prompt: '一塊梯形花圃上底 8 公尺、下底 14 公尺、高 6 公尺，面積是多少平方公尺？',
        hint: '(8 + 14) × 6 ÷ 2 ＝ 22 × 6 ÷ 2 ＝ 66 平方公尺！',
        visual: { kind: 'shape_area', shape: 'trapezoid', top: 8, bottom: 14, height: 6 },
        inputType: 'number',
        unit: '平方公尺',
        answer: 66,
        answerText: '66 平方公尺'
      },
      {
        id: 'gh1_7',
        chapter: '文字素養｜公園步道與草地',
        prompt: '公園有一塊底 16 公尺、高 10 公尺的平行四邊形草地，中間開了一條寬 2 公尺、高 10 公尺的筆直石頭步道。剩下的草地面積是多少平方公尺？',
        hint: '把步道扣掉，可以列成 (16 − 2) × 10 ＝ 140，也可以列成 16 × 10 − 2 × 10 ＝ 140 平方公尺！',
        visual: { kind: 'expr_builder', scene: 'park_path', nums: ['16', '10', '2'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 140 },
        inputType: 'number',
        unit: '平方公尺',
        answer: 140,
        answerText: '140 平方公尺（(16 − 2) × 10 ＝ 140）'
      }
    ]
  }
});
