/* 整數四則運算單元（中年級：由左而右、先乘除後加減、括號先算、連減連除加括號變號、帶符號搬家） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  'ops-mid-1': {
    id: 'ops-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '四則運算',
    order: 2,
    icon: '🧮',
    title: '四則＿中年級｜整數四則運算大挑戰',
    coverTitle: '整數四則運算大挑戰！',
    coverDesc: '掌握由左而右、先乘除後加減、括號先算，\n再破解連減連除變號與帶符號搬家的祕訣！',
    badgeIcon: '🧮',
    badgeName: '四則運算達人勳章',
    summary: '由左而右、先乘除後加減、有括號先算、連減連除加括號變號與帶符號搬家',
    missions: [
      {
        id: 'om1_1',
        chapter: '規則 1：由左而右',
        prompt: '算式裡只有加和減時，要「由左而右」依序計算！請問 36 − 14 ＋ 8 等於多少？',
        hint: '千萬不能先算 14 ＋ 8 喔！要由左而右先算 36 − 14 ＝ 22，再算 22 ＋ 8 ＝ 30！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 1｜同級運算由左而右',
          tokens: [
            { text: '36', hi: true },
            { text: '−', op: true, hi: true },
            { text: '14', hi: true },
            { text: '＋', op: true },
            { text: '8' }
          ],
          stepLabel: '第一步先算左邊：36 − 14 ＝ 22，接著再算 22 ＋ 8！'
        },
        inputType: 'number',
        answer: 30,
        answerText: '30（36 − 14 ＝ 22，22 ＋ 8 ＝ 30）'
      },
      {
        id: 'om1_2',
        chapter: '規則 2：先乘除後加減',
        prompt: '算式裡同時有加和乘時，要「先乘除、後加減」！請問 24 ＋ 6 × 5 等於多少？',
        hint: '先算後面的乘法 6 × 5 ＝ 30，再算前面的加法 24 ＋ 30 ＝ 54！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 2｜先乘除、後加減',
          tokens: [
            { text: '24' },
            { text: '＋', op: true },
            { text: '6', hi: true },
            { text: '×', op: true, hi: true },
            { text: '5', hi: true }
          ],
          stepLabel: '第一步先算乘法：6 × 5 ＝ 30，接著再算 24 ＋ 30！'
        },
        inputType: 'number',
        answer: 54,
        answerText: '54（6 × 5 ＝ 30，24 ＋ 30 ＝ 54）'
      },
      {
        id: 'om1_3',
        chapter: '規則 3：有括號先算',
        prompt: '算式裡出現括號時，要「先算括號裡面」！請問 (45 − 17) ÷ 4 等於多少？',
        hint: '先算括號裡的減法 45 − 17 ＝ 28，再把結果除以 4：28 ÷ 4 ＝ 7！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 3｜括號裡最優先',
          tokens: [
            { text: '( 45 − 17 )', hi: true },
            { text: '÷', op: true },
            { text: '4' }
          ],
          stepLabel: '第一步先算括號裡：45 − 17 ＝ 28，接著再算 28 ÷ 4！'
        },
        inputType: 'number',
        answer: 7,
        answerText: '7（45 − 17 ＝ 28，28 ÷ 4 ＝ 7）'
      },
      {
        id: 'om1_4',
        chapter: '延伸 1：連減加括號',
        prompt: '可可有 80 元，買筆記本花 24 元，又買鉛筆花 16 元，原式是 80 − 24 − 16。把兩個減數括號起來先算「一共花多少」，會變成哪個算式？',
        hint: '連續扣掉 24 和 16，等於扣掉「24 和 16 的總和」！連減加括號時，括號裡面的減號要變成加號喔！',
        visual: {
          kind: 'order_ops',
          mode: 'compare_rule',
          ruleTag: '連減變形｜減數括起來，減號變加號',
          original: '80 − 24 − 16',
          groupPrompt: '先扣 24 元、再扣 16 元 ＝ 一共扣掉 ( 24 ？ 16 ) 元',
          revealNote: '把兩次花掉的錢「加起來」一次扣掉：減號會變成加號！'
        },
        inputType: 'choice',
        choices: [
          { label: '80 − (24 − 16)', value: 'a' },
          { label: '80 − (24 ＋ 16)', value: 'b' },
          { label: '80 ＋ (24 − 16)', value: 'c' },
          { label: '80 ＋ (24 ＋ 16)', value: 'd' }
        ],
        answer: 'b',
        answerText: '80 − (24 ＋ 16)（連減加括號，減號變加號）'
      },
      {
        id: 'om1_5',
        chapter: '延伸 2：連除加括號',
        prompt: '72 顆糖果先平分給 4 組，每組再平分給 3 人，原式是 72 ÷ 4 ÷ 3。把兩個除數括號起來先算「總人數」，會變成哪個算式？',
        hint: '先除以 4 再除以 3，等於平分給 4 × 3 ＝ 12 個人！連除加括號時，括號裡面的除號要變成乘號喔！',
        visual: {
          kind: 'order_ops',
          mode: 'compare_rule',
          ruleTag: '連除變形｜除數括起來，除號變乘號',
          original: '72 ÷ 4 ÷ 3',
          groupPrompt: '分給 4 組、每組 3 人 ＝ 一共平分給 ( 4 ？ 3 ) 人',
          revealNote: '總人數是 4 組 × 每組 3 人，所以連除加括號時，除號會變成乘號！'
        },
        inputType: 'choice',
        choices: [
          { label: '72 ÷ (4 ÷ 3)', value: 'a' },
          { label: '72 ÷ (4 ＋ 3)', value: 'b' },
          { label: '72 ÷ (4 × 3)', value: 'c' },
          { label: '72 × (4 ÷ 3)', value: 'd' }
        ],
        answer: 'c',
        answerText: '72 ÷ (4 × 3)（連除加括號，除號變乘號）'
      },
      {
        id: 'om1_6',
        chapter: '延伸 3：帶符號搬家',
        prompt: '想把 65 − 28 ＋ 35 裡的 35 移到前面和 65 先湊成 100！記住「運算符號要跟著數字一起移動」，搬家後哪個算式才是對的？',
        hint: '35 前面黏著「＋」，28 前面黏著「−」！整組一起搬家，就會變成 65 ＋ 35 − 28 ＝ 72 喔！',
        visual: {
          kind: 'order_ops',
          mode: 'carry_sign',
          ruleTag: '改變順序｜符號要黏著數字一起搬家',
          first: '65',
          carA: { sign: '−', num: '28' },
          carB: { sign: '＋', num: '35' }
        },
        inputType: 'choice',
        choices: [
          { label: '65 − 35 ＋ 28', value: 'a' },
          { label: '65 ＋ 35 − 28', value: 'b' },
          { label: '65 ＋ 28 − 35', value: 'c' },
          { label: '65 − 35 − 28', value: 'd' }
        ],
        answer: 'b',
        answerText: '65 ＋ 35 − 28（＋35 與 −28 帶著符號一起交換）'
      },
      {
        id: 'om1_7',
        chapter: '文字素養｜超市採買找零',
        prompt: '可可帶了 100 元去超市，買了 3 瓶每瓶 18 元的鮮奶和 1 個 26 元的麵包。請問老闆應該找回可可幾元？',
        hint: '列成算式是 100 − 18 × 3 − 26！先算乘法 18 × 3 ＝ 54，再由左而右算 100 − 54 ＝ 46，46 − 26 ＝ 20 元！',
        visual: { kind: 'expr_builder', nums: ['100', '18', '3', '26'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 20 },
        inputType: 'number',
        unit: '元',
        answer: 20,
        answerText: '20 元（100 − 18 × 3 − 26 ＝ 20）'
      }
    ]
  }
});
