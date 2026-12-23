/* 家長 10 題小診斷｜一～六年級分年級題庫（各 10 題，共 60 題）
   - 依台灣 108 課綱分年級出題：低年級（一、二年級）作答畫面自動啟用教育部標準右側直排注音。
   - 每題恰有一個正確選項（correct: true），每個錯誤選項以 mis 對應一個錯誤觀念。
   - unit.id 均對應站上既有的 35 個互動單元。
   - 題目與錯誤觀念上線或修改前須由姚老師審題；修改題目時請同步更新 PR／README 審題清單。
   - 分數一律寫成「2/7」「2 又 1/4」，畫面由 MathKit.formatFractions 轉成上下式。 */
(function (global) {
  'use strict';

  const SETS = {
    /* =====================================================================
       一年級（低年級，作答畫面自動加注音）
       ===================================================================== */
    '1': {
      id: 'diag-g1-v1',
      grade: 1,
      gradeLabel: '一年級',
      zhuyin: true,
      title: '一年級 10 題數學小診斷',
      scope: '20 以內加減、排隊順序、比長短、整點半點與形狀',
      topics: ['數與加減', '時間與圖形'],
      misconceptions: {
        g1_ordinal: {
          topic: '數與加減',
          name: '「第幾個」和「前面有幾個」容易搞混',
          think: '看到「排在第 3 個」，就直接把 3 當成前面有 3 隻，沒把自己扣掉。',
          practice: '拿 5 個玩偶排成一排，指出第 3 個，再用手指點點看「它前面」有幾個，區分「第幾個」和「有幾個」。',
          unit: { id: 'early-low-1', label: '順序與多少' }
        },
        g1_add10: {
          topic: '數與加減',
          name: '10 以內往上數加法容易差 1',
          think: '算 6 ＋ 4 時，把起點 6 也當成第 1 步去數（6、7、8、9），或數過頭多 1。',
          practice: '記住「心裡默念大數 6，再伸出 4 根手指往後數 7、8、9、10」，每天玩 1 分鐘「湊十遊戲」。',
          unit: { id: 'early-low-3', label: '10 以內的加減' }
        },
        g1_sub10: {
          topic: '數與加減',
          name: '10 以內減法倒數時容易少減或多減 1',
          think: '算 9 − 3 時，倒數把 9 也算成第 1 個，結果變成 7；或手指數錯差 1。',
          practice: '擺出 9 顆積木，真的拿走 3 顆再數剩下幾顆，熟了再練「3 再加多少變 9」。',
          unit: { id: 'early-low-3', label: '10 以內的加減' }
        },
        g1_op_mix: {
          topic: '數與加減',
          name: '還沒把情境或符號對應到「加」或「減」',
          think: '看到數字就急著相加（或相減），沒先想東西是「變多」還是「變少」。',
          practice: '先不看數字，讓孩子用自己的話說一遍「東西變多了還是變少了？」，再決定用 ＋ 還是 −。',
          unit: { id: 'early-low-3', label: '10 以內的加減' }
        },
        g1_carry20: {
          topic: '數與加減',
          name: '20 以內進位加法（湊十）還不熟',
          think: '8 ＋ 7 用手指一根一根數，超過 10 根手指就不夠用而數錯。',
          practice: '練「湊十法」：問孩子「8 還差多少變 10？差 2！從 7 借 2 湊成 10，剩 5，合起來 15」。',
          unit: { id: 'early-low-4', label: '30 以內的加減' }
        },
        g1_borrow20: {
          topic: '數與加減',
          name: '20 以內退位減法會倒過來減或忘記合回',
          think: '算 15 − 8 時，個位 5 不夠減 8，直接算 8 − 5 ＝ 3 拼成 13，或借 10 後忘了加回 5。',
          practice: '練「破十法」：把 15 拆成 10 和 5，先算 10 − 8 ＝ 2，再把 2 和 5 合起來變 7。',
          unit: { id: 'early-low-4', label: '30 以內的加減' }
        },
        g1_length_align: {
          topic: '時間與圖形',
          name: '比長短忘記先把起點對齊',
          think: '只看哪一支凸出來比較多，或把粗細、大小當成長短。',
          practice: '拿兩支不同顏色的筆故意錯開擺放，請孩子動手「屁股對齊桌子邊」再比誰比較長。',
          unit: { id: 'early-low-2', label: '比長短觀察課' }
        },
        g1_clock_hands: {
          topic: '時間與圖形',
          name: '時鐘的長針（分針）和短針（時針）容易看反',
          think: '看到長針指在 12 或 6，就把長針當成「幾點」讀出來。',
          practice: '記口訣「短針胖胖走得慢，指著幾就是幾點；長針瘦瘦指 12 是整點、指 6 是半點」。',
          unit: { id: 'early-low-5', label: '認識時間與一天' }
        },
        g1_clock_half: {
          topic: '時間與圖形',
          name: '半點時短針在兩數中間，容易讀成較大的數字',
          think: '短針在 7 和 8 中間，以為快到 8 就是 8 點半，沒想到還沒走到 8。',
          practice: '帶孩子看家中時鐘說：「短針走過 7 了，還沒到 8，所以還是 7 點多，就是 7 點半！」',
          unit: { id: 'early-low-5', label: '認識時間與一天' }
        },
        g1_shape2d: {
          topic: '時間與圖形',
          name: '平面圖形的邊數與角的特徵還沒分清',
          think: '靠直覺猜形狀名稱，沒有實際去數有幾條直直的邊、幾個尖尖的角。',
          practice: '拿色紙折出三角形、正方形和圓形，讓孩子用手指沿著邊摸一圈，邊摸邊數幾條邊。',
          unit: { id: 'geo-low-1', label: '平面圖形小畫家' }
        },
        g1_shape3d: {
          topic: '時間與圖形',
          name: '還沒從「平的面／圓的面」分辨立體形體',
          think: '把平常看到的玩具或盒子混在一起，沒聯想到「圓圓的面才會往四面八方滾」。',
          practice: '在桌面放一顆球和一塊積木輕推看看，讓孩子觀察哪一個會到處滾、哪一個能穩穩疊起來。',
          unit: { id: 'geo-low-2', label: '立體形體積木屋' }
        }
      },
      questions: [
        {
          id: 'g1_1', topic: '數與加減', level: 1, skill: '序數（第幾個與前面幾個）',
          prompt: '5 隻小貓排隊，可可排在第 3 個，可可前面有幾隻小貓？',
          choices: [
            { value: '2', label: '2 隻', correct: true },
            { value: '3', label: '3 隻', mis: 'g1_ordinal', note: '把「第 3 個」直接當成前面有 3 隻' },
            { value: '4', label: '4 隻', mis: 'g1_ordinal', note: '搞混全部與前面' },
            { value: '1', label: '1 隻', mis: 'g1_ordinal', note: '少數 1 隻' }
          ]
        },
        {
          id: 'g1_2', topic: '數與加減', level: 1, skill: '10 以內加法',
          prompt: '盤子裡有 6 顆草莓，再放進 4 顆，一共有幾顆草莓？',
          choices: [
            { value: '9', label: '9 顆', mis: 'g1_add10', note: '往上數時少數 1 顆' },
            { value: '10', label: '10 顆', correct: true },
            { value: '11', label: '11 顆', mis: 'g1_add10', note: '往上數多數 1 顆' },
            { value: '2', label: '2 顆', mis: 'g1_op_mix', note: '加法做成減法' }
          ]
        },
        {
          id: 'g1_3', topic: '數與加減', level: 1, skill: '10 以內減法',
          prompt: '樹上有 9 隻小鳥，飛走了 3 隻，樹上還剩幾隻小鳥？',
          choices: [
            { value: '5', label: '5 隻', mis: 'g1_sub10', note: '倒數多減 1' },
            { value: '6', label: '6 隻', correct: true },
            { value: '7', label: '7 隻', mis: 'g1_sub10', note: '倒數把 9 也算進去少減 1' },
            { value: '12', label: '12 隻', mis: 'g1_op_mix', note: '飛走仍用加法' }
          ]
        },
        {
          id: 'g1_4', topic: '數與加減', level: 1, skill: '20 以內進位加法',
          prompt: '8 ＋ 7 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '14', label: '14', mis: 'g1_carry20', note: '湊十少 1' },
            { value: '15', label: '15', correct: true },
            { value: '16', label: '16', mis: 'g1_carry20', note: '湊十多 1' },
            { value: '1', label: '1', mis: 'g1_op_mix', note: '加號看成減號' }
          ]
        },
        {
          id: 'g1_5', topic: '數與加減', level: 1, skill: '20 以內退位減法',
          prompt: '15 − 8 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '7', label: '7', correct: true },
            { value: '8', label: '8', mis: 'g1_borrow20', note: '破十後多算 1' },
            { value: '13', label: '13', mis: 'g1_borrow20', note: '用 8 − 5 ＝ 3 拼成 13' },
            { value: '6', label: '6', mis: 'g1_borrow20', note: '退位倒數少 1' }
          ]
        },
        {
          id: 'g1_6', topic: '時間與圖形', level: 1, skill: '比長短（起點對齊）',
          prompt: '要比兩支鉛筆哪一支比較長，要先怎麼放才準？',
          choices: [
            { value: 'align', label: '把一端對齊再比', correct: true },
            { value: 'right', label: '隨便放著看最右邊', mis: 'g1_length_align', note: '沒對齊起點' },
            { value: 'thick', label: '看哪一支比較粗', mis: 'g1_length_align', note: '把粗細當長短' }
          ]
        },
        {
          id: 'g1_7', topic: '時間與圖形', level: 1, skill: '認識整點',
          prompt: '時鐘的短針指在 4，長針指在 12，現在是幾點？',
          clock: { h: 4, m: 0 },
          choices: [
            { value: '4:00', label: '4 點', correct: true },
            { value: '12:00', label: '12 點', mis: 'g1_clock_hands', note: '看成長針指的 12' },
            { value: '4:30', label: '4 點半', mis: 'g1_clock_half', note: '整點和半點混淆' }
          ]
        },
        {
          id: 'g1_8', topic: '時間與圖形', level: 1, skill: '認識半點',
          prompt: '時鐘的短針在 7 和 8 中間，長針指在 6，現在是幾點半？',
          clock: { h: 7, m: 30 },
          choices: [
            { value: '7:30', label: '7 點半', correct: true },
            { value: '8:30', label: '8 點半', mis: 'g1_clock_half', note: '短針在中間誤看成較大的 8' },
            { value: '6:30', label: '6 點半', mis: 'g1_clock_hands', note: '把長針指的 6 當成點數' }
          ]
        },
        {
          id: 'g1_9', topic: '時間與圖形', level: 1, skill: '辨認平面圖形',
          prompt: '哪一種圖形有 3 條直直的邊和 3 個尖尖的角？',
          choices: [
            { value: 'tri', label: '三角形', correct: true },
            { value: 'sq', label: '正方形', mis: 'g1_shape2d', note: '邊與角數量混淆' },
            { value: 'cir', label: '圓形', mis: 'g1_shape2d', note: '分不清直邊和圓邊' }
          ]
        },
        {
          id: 'g1_10', topic: '時間與圖形', level: 1, skill: '辨認立體形體',
          prompt: '下面哪一種東西最容易往四面八方滾動？',
          choices: [
            { value: 'ball', label: '皮球', correct: true },
            { value: 'cube', label: '積木方塊', mis: 'g1_shape3d', note: '平平的面不能往四面八方滾' },
            { value: 'box', label: '鉛筆盒', mis: 'g1_shape3d', note: '平平的面只能滑動不易滾動' }
          ]
        }
      ]
    },

    /* =====================================================================
       二年級（低年級，作答畫面自動加注音）
       ===================================================================== */
    '2': {
      id: 'diag-g2-v1',
      grade: 2,
      gradeLabel: '二年級',
      zhuyin: true,
      title: '二年級 10 題數學小診斷',
      scope: '200 以內進退位加減、九九乘法、平分分數、鐘面與正方體',
      topics: ['加減與乘法', '分數與幾何'],
      misconceptions: {
        g2_add_carry: {
          topic: '加減與乘法',
          name: '二位數進位加法忘了進位或直接並排寫',
          think: '算 38 ＋ 25 時，8 ＋ 5 ＝ 13 寫下 3 卻忘了把 1 進到十位（變 53），或把 5 和 13 並排寫成 513。',
          practice: '用 10 元和 1 元硬幣擺出 38 元加 25 元，滿 10 個 1 元就真的換成 1 個 10 元放進十位。',
          unit: { id: 'early-low-6', label: '50 以內的加減' }
        },
        g2_sub_borrow: {
          topic: '加減與乘法',
          name: '退位減法個位不夠減時會倒過來減',
          think: '算 52 − 17 時，2 不夠減 7 就倒過來算 7 − 2 ＝ 5（變成 45），或借了 1 卻忘了把十位 5 改成 4。',
          practice: '寫直式時養成習慣：借位就在十位數字上劃一槓、把剩下的數寫在上方，再用 10 元換 1 元演練。',
          unit: { id: 'early-low-7', label: '200 以內的加減' }
        },
        g2_place_align: {
          topic: '加減與乘法',
          name: '三位數加二位數沒有把「個位對個位」對齊',
          think: '把 45 靠左對齊到 120 的百位和十位，算成 570；或直接把數字接起來。',
          practice: '在格子紙上標出「百、十、個」三欄，讓孩子先對齊最右邊的「個位」再相加。',
          unit: { id: 'early-low-7', label: '200 以內的加減' }
        },
        g2_mul_add: {
          topic: '加減與乘法',
          name: '把乘法情境當成加法來算',
          think: '看到 4 和 5 就直接算 4 ＋ 5 ＝ 9，沒想到「每盒 4 顆、共 5 盒」是 5 個 4 連加。',
          practice: '畫出 5 個小圓圈當盒子，每個盒子裡面畫 4 顆蘋果，讓孩子先說「5 個 4」，再寫成 4 × 5。',
          unit: { id: 'mul-low-1', label: '九九乘法①（2～5）' }
        },
        g2_mul_table: {
          topic: '加減與乘法',
          name: '九九乘法表（特別是 6～9）容易記混',
          think: '把 7 × 8 和 6 × 9（54）記混，或少加／多加了一倍。',
          practice: '不用從頭背整張表，挑出常錯的 3 句（像 7×8＝56）做成小卡，搭配「7×7＝49 再多 1 個 7」推算。',
          unit: { id: 'mul-low-2', label: '九九乘法②（6～9）' }
        },
        g2_mul_zero: {
          topic: '分數與幾何',
          name: '0 的乘法容易和「加 0」或「乘以 1」混淆',
          think: '以為 0 × 6 等於 6（跟 0 ＋ 6 搞混）或等於 1。',
          practice: '用故事記：「桌上有 6 個空盤子，每個盤子都是 0 顆糖果，合起來還是 0 顆！」',
          unit: { id: 'mul-low-3', label: '九九乘法③（0、1、10）' }
        },
        g2_frac_equal: {
          topic: '分數與幾何',
          name: '分數「要先平分」和「全部幾份」還不穩',
          think: '看到切 4 塊塗 1 塊就選，沒注意到每一塊不一樣大；或沒數清楚全部是幾份。',
          practice: '拿紙條一起對折再對折，確認每一格一樣大，再說「平分成 4 份裡的 1 份就是 1/4」。',
          unit: { id: 'frac-low-1', label: '分數探險樂園' }
        },
        g2_frac_size: {
          topic: '分數與幾何',
          name: '以為分母數字越大，分數就越大',
          think: '4 比 2 大，所以以為 1/4 個蛋糕比 1/2 個大。',
          practice: '拿兩張一樣大的圓紙，一張對折 2 份、一張折 4 份，各拿 1 片疊起來比：切越多份，每一片越小。',
          unit: { id: 'frac-low-1', label: '分數探險樂園' }
        },
        g2_cube_parts: {
          topic: '分數與幾何',
          name: '正方體的面、邊、頂點數量容易混淆',
          think: '把正方形的 4 條邊、正方體的 8 個頂點或 12 條邊，當成「有幾個面」。',
          practice: '拿一顆骰子或正方體紙盒，每摸一面就貼一張貼紙並報數「上下左右前後，一共 6 個面」。',
          unit: { id: 'geo-low-3', label: '正方體與長方體大揭密' }
        },
        g2_clock_min: {
          topic: '分數與幾何',
          name: '看分針（長針）忘記「一大格是 5 分鐘」',
          think: '長針指在 4 就直接讀成「4 分」，沒有用 5、10、15、20 五個一數。',
          practice: '指著鐘面 1、2、3、4 一起用 5 的乘法數「5、10、15、20 分」，每天出門前讓孩子報一次時間。',
          unit: { id: 'early-low-5', label: '認識時間與一天' }
        }
      },
      questions: [
        {
          id: 'g2_1', topic: '加減與乘法', level: 2, skill: '二位數進位加法',
          prompt: '38 ＋ 25 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '53', label: '53', mis: 'g2_add_carry', note: '個位滿 10 忘了進位' },
            { value: '63', label: '63', correct: true },
            { value: '513', label: '513', mis: 'g2_add_carry', note: '把 5 和 13 直接並排' },
            { value: '62', label: '62', mis: 'g2_add_carry', note: '個位 8 ＋ 5 算錯' }
          ]
        },
        {
          id: 'g2_2', topic: '加減與乘法', level: 2, skill: '二位數退位減法',
          prompt: '52 − 17 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '45', label: '45', mis: 'g2_sub_borrow', note: '倒過來算 7 − 2 ＝ 5，十位沒借位' },
            { value: '35', label: '35', correct: true },
            { value: '43', label: '43', mis: 'g2_sub_borrow', note: '借位後十位忘了減 1' },
            { value: '37', label: '37', mis: 'g2_sub_borrow', note: '個位借 10 計算錯' }
          ]
        },
        {
          id: 'g2_3', topic: '加減與乘法', level: 2, skill: '三位數加減位值對齊',
          prompt: '120 ＋ 45 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '165', label: '165', correct: true },
            { value: '570', label: '570', mis: 'g2_place_align', note: '45 靠左對齊到百位和十位' },
            { value: '1245', label: '1245', mis: 'g2_place_align', note: '把兩個數字直接接起來' },
            { value: '155', label: '155', mis: 'g2_add_carry', note: '十位計算錯' }
          ]
        },
        {
          id: 'g2_4', topic: '加減與乘法', level: 2, skill: '乘法意義（幾個幾）',
          prompt: '1 盒有 4 顆蘋果，買 5 盒一共有幾顆蘋果？',
          layout: 'grid',
          choices: [
            { value: '9', label: '9 顆', mis: 'g2_mul_add', note: '算成加法 4 ＋ 5' },
            { value: '20', label: '20 顆', correct: true },
            { value: '16', label: '16 顆', mis: 'g2_mul_table', note: '少算 1 盒' },
            { value: '24', label: '24 顆', mis: 'g2_mul_table', note: '多算 1 盒' }
          ]
        },
        {
          id: 'g2_5', topic: '加減與乘法', level: 2, skill: '6～9 九九乘法',
          prompt: '7 × 8 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '54', label: '54', mis: 'g2_mul_table', note: '跟 6 × 9 ＝ 54 記混' },
            { value: '56', label: '56', correct: true },
            { value: '48', label: '48', mis: 'g2_mul_table', note: '少加 1 個 8' },
            { value: '15', label: '15', mis: 'g2_mul_add', note: '乘法做成加法 7 ＋ 8' }
          ]
        },
        {
          id: 'g2_6', topic: '分數與幾何', level: 2, skill: '0 的乘法概念',
          prompt: '0 × 6 ＝ ？',
          choices: [
            { value: '0', label: '0', correct: true },
            { value: '6', label: '6', mis: 'g2_mul_zero', note: '和 0 ＋ 6 或 1 × 6 搞混' },
            { value: '1', label: '1', mis: 'g2_mul_zero', note: '混淆 0 和 1 的乘法規則' }
          ]
        },
        {
          id: 'g2_7', topic: '分數與幾何', level: 2, skill: '認識單位分數（平分）',
          prompt: '哪一個圖的塗色部分是 1/4？',
          layout: 'grid',
          choices: [
            { value: 'a', label: '①', bar: { parts: [1.6, 0.6, 1, 0.8], shaded: [1] }, mis: 'g2_frac_equal', note: '切 4 塊但沒有平分' },
            { value: 'b', label: '②', bar: { parts: [1, 1, 1, 1], shaded: [0] }, correct: true },
            { value: 'c', label: '③', bar: { parts: [1, 1, 1, 1, 1], shaded: [0] }, mis: 'g2_frac_equal', note: '平分成 5 份塗 1 份' },
            { value: 'd', label: '④', bar: { parts: [1, 1, 1, 1], shaded: [0, 1, 2] }, mis: 'g2_frac_equal', note: '平分成 4 份塗 3 份' }
          ]
        },
        {
          id: 'g2_8', topic: '分數與幾何', level: 2, skill: '單位分數比大小',
          prompt: '同樣大的蛋糕，1/2 個和 1/4 個，哪一個比較大？',
          choices: [
            { value: '1/2', label: '1/2 個', correct: true },
            { value: '1/4', label: '1/4 個', mis: 'g2_frac_size', note: '以為分母 4 比 2 大就比較大' },
            { value: 'same', label: '一樣大', mis: 'g2_frac_size', note: '還沒體會切越多份越小塊' }
          ]
        },
        {
          id: 'g2_9', topic: '分數與幾何', level: 2, skill: '正方體的面數',
          prompt: '一個正方體的每一面都是正方形，一共有幾個面？',
          layout: 'grid',
          choices: [
            { value: '4', label: '4 個面', mis: 'g2_cube_parts', note: '只數四周或混淆邊數' },
            { value: '6', label: '6 個面', correct: true },
            { value: '8', label: '8 個面', mis: 'g2_cube_parts', note: '把 8 個頂點當成面數' },
            { value: '12', label: '12 個面', mis: 'g2_cube_parts', note: '把 12 條邊當成面數' }
          ]
        },
        {
          id: 'g2_10', topic: '分數與幾何', level: 2, skill: '鐘面讀幾點幾分',
          prompt: '時鐘的短針剛過 3，長針指在 4，現在是幾點幾分？',
          clock: { h: 3, m: 20 },
          choices: [
            { value: '3:04', label: '3 點 4 分', mis: 'g2_clock_min', note: '長針直接讀數字 4，沒用 5 個一數' },
            { value: '3:20', label: '3 點 20 分', correct: true },
            { value: '4:15', label: '4 點 15 分', mis: 'g2_clock_min', note: '長短針看反' }
          ]
        }
      ]
    },

    /* =====================================================================
       三年級（中年級，保留原三年級已審分數／小數題＋三年級乘除／周長／圓）
       ===================================================================== */
    '3': {
      id: 'diag-g3-v1',
      grade: 3,
      gradeLabel: '三年級',
      zhuyin: false,
      title: '三年級 10 題數學小診斷',
      scope: '分數平分與同分母加減、一位小數、二位數乘除、周長與圓',
      topics: ['分數與小數', '整數與幾何'],
      misconceptions: {
        frac_equal_parts: {
          topic: '分數與小數',
          name: '還沒抓到分數要先「平分」',
          think: '只要切成 4 塊、拿 1 塊就是 1/4，沒注意每一塊要一樣大。',
          practice: '拿紙條或吐司一起「對折再對折」，先比比看每一份是不是一樣大，再說出拿到的是幾分之幾。',
          unit: { id: 'frac-low-1', label: '分數探險樂園' }
        },
        frac_part_whole: {
          topic: '分數與小數',
          name: '搞混「拿走的部分」和「全部」',
          think: '把塗色的和沒塗色的拿來比（像 1 塊比 4 塊），或沒數清楚全部平分成幾份。',
          practice: '先問「全部平分成幾份？」寫在下面（分母），再問「拿了幾份？」寫在上面（分子）。',
          unit: { id: 'frac-low-1', label: '分數探險樂園' }
        },
        frac_unit_size: {
          topic: '分數與小數',
          name: '以為分母越大，分數就越大',
          think: '5 比 3 大，所以 1/5 個披薩比 1/3 個多。',
          practice: '拿兩張一樣大的紙，一張折成 3 份、一張折成 5 份，各撕 1 份比大小：切越多份，每一份越小。',
          unit: { id: 'frac-low-1', label: '分數探險樂園' }
        },
        frac_add_den: {
          topic: '分數與小數',
          name: '分數加法連分母也一起算',
          think: '把上面加上面、下面也加下面（或乘下面），2/7 ＋ 3/7 就變成 5/14。',
          practice: '用「一盒 7 片餅乾」說故事：拿 2 片再拿 3 片是 5 片，一盒還是 7 片，所以分母不變。',
          unit: { id: 'frac-mid-2', label: '同分母加減與等值分數' }
        },
        dec_place: {
          topic: '分數與小數',
          name: '小數 0.1 的位值概念還不穩',
          think: '0.1 和 0.01 分不清，或把 3 個 0.1 當成整數 3。',
          practice: '拿直尺看 1 公分裡的 10 小格：1 毫米是 0.1 公分，數 3 小格就是 0.3 公分。',
          unit: { id: 'dec-low-1', label: '可可量尺與一位小數' }
        },
        g3_dec_carry: {
          topic: '分數與小數',
          name: '一位小數相加滿 10 個 0.1 不會進位到個位',
          think: '算 0.8 ＋ 0.5 時，把 8 ＋ 5 ＝ 13 直接寫在小數點後面變成 0.13。',
          practice: '邊算邊說「8 個 0.1 加 5 個 0.1 是 13 個 0.1，每 10 個 0.1 換成 1，所以是 1.3」。',
          unit: { id: 'dec-low-1', label: '可可量尺與一位小數' }
        },
        g3_frac_one: {
          topic: '整數與幾何',
          name: '「1 減去分數」忘記先把 1 換成同分母分數',
          think: '不會把 1 整個披薩看成 6/6，直接拿 2 − 1 或把分母也一起減掉。',
          practice: '畫 1 個切 6 片的圓，先確認「1 整個 ＝ 6/6」，劃掉 2 片再數剩幾片（4/6）。',
          unit: { id: 'frac-low-2', label: '可可烘焙屋開張！' }
        },
        g3_mul_carry: {
          topic: '整數與幾何',
          name: '直式乘法忘了把進位加到十位',
          think: '算 24 × 3 時，4 × 3 ＝ 12 寫下 2，算 2 × 3 ＝ 6 後忘了加上進位的 1（變成 62）。',
          practice: '把 24 拆成「20 和 4」先分開乘（20×3＝60、4×3＝12）再合起來，對照直式的進位記號。',
          unit: { id: 'ops-mid-1', label: '整數四則運算大挑戰' }
        },
        g3_div_basic: {
          topic: '整數與幾何',
          name: '二位數除以一位數的位值拆分還不熟',
          think: '不習慣先把 48 拆成 40 和 8 分別平分，或把平分做成減法。',
          practice: '用 4 張 10 元和 8 個 1 元真的平分給 4 人：每人先拿 1 張 10 元，再拿 2 個 1 元，共 12 元。',
          unit: { id: 'ops-mid-1', label: '整數四則運算大挑戰' }
        },
        g3_perim_area: {
          topic: '整數與幾何',
          name: '正方形「周長」容易漏算邊數或算成面積',
          think: '把周長算成 6 × 6 ＝ 36（面積），或只算了 2 條邊、3 條邊。',
          practice: '請孩子用手指沿著書本或卡片「繞外圍走一整圈」，每走一邊報一次長度：6＋6＋6＋6＝24。',
          unit: { id: 'geo-mid-1', label: '圖形探險島（周長與面積）' }
        },
        g3_circle_rd: {
          topic: '整數與幾何',
          name: '圓的「半徑」和「直徑」關係容易搞反',
          think: '以為半徑和直徑一樣長，或看到半徑 5 反而除以 2。',
          practice: '拿圓形色紙對折，指出折痕是「直徑」，對折一半從圓心到邊是「半徑」：直徑是半徑的 2 倍。',
          unit: { id: 'circle-mid-1', label: '圓的認識與性質' }
        }
      },
      questions: [
        {
          id: 'g3_1', topic: '分數與小數', level: 3, skill: '分數的意義（平分）',
          prompt: '哪一個圖的塗色部分是 1/4？',
          layout: 'grid',
          choices: [
            { value: 'a', label: '①', bar: { parts: [1.6, 0.6, 1, 0.8], shaded: [1] }, mis: 'frac_equal_parts', note: '切成 4 塊但沒有平分' },
            { value: 'b', label: '②', bar: { parts: [1, 1, 1, 1], shaded: [0] }, correct: true },
            { value: 'c', label: '③', bar: { parts: [1, 1, 1, 1, 1], shaded: [0] }, mis: 'frac_part_whole', note: '平分成 5 份塗 1 份' },
            { value: 'd', label: '④', bar: { parts: [1, 1, 1, 1], shaded: [0, 1, 2] }, mis: 'frac_part_whole', note: '平分成 4 份塗 3 份' }
          ]
        },
        {
          id: 'g3_2', topic: '分數與小數', level: 3, skill: '單位分數比大小',
          prompt: '同樣大的兩個披薩，可可吃了 1/3 個，小兔吃了 1/5 個。誰吃得比較多？',
          choices: [
            { value: 'koko', label: '可可', correct: true },
            { value: 'rabbit', label: '小兔', mis: 'frac_unit_size' },
            { value: 'same', label: '一樣多', mis: 'frac_unit_size' }
          ]
        },
        {
          id: 'g3_3', topic: '分數與小數', level: 3, skill: '同分母分數加法',
          prompt: '2/7 ＋ 3/7 ＝ ？',
          choices: [
            { value: '5/14', label: '5/14', mis: 'frac_add_den', note: '分子加分子、分母加分母' },
            { value: '5/7', label: '5/7', correct: true },
            { value: '5/49', label: '5/49', mis: 'frac_add_den', note: '分子相加、分母相乘' }
          ]
        },
        {
          id: 'g3_4', topic: '分數與小數', level: 3, skill: '認識 0.1',
          prompt: '3 個 0.1 合起來是多少？',
          choices: [
            { value: '0.03', label: '0.03', mis: 'dec_place', note: '0.1 和 0.01 分不清' },
            { value: '0.3', label: '0.3', correct: true },
            { value: '3', label: '3', mis: 'dec_place', note: '把 0.1 當成 1' }
          ]
        },
        {
          id: 'g3_5', topic: '分數與小數', level: 3, skill: '一位小數進位加法',
          prompt: '0.8 ＋ 0.5 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '0.13', label: '0.13', mis: 'g3_dec_carry', note: '8＋5＝13 直接寫在小數點後' },
            { value: '1.3', label: '1.3', correct: true },
            { value: '13', label: '13', mis: 'g3_dec_carry', note: '忘記點小數點' },
            { value: '1.2', label: '1.2', mis: 'g3_dec_carry', note: '進位加法計算錯' }
          ]
        },
        {
          id: 'g3_6', topic: '整數與幾何', level: 3, skill: '1 減同分母分數',
          prompt: '1 個披薩平分成 6 片，吃了 2/6 個，還剩幾個披薩？',
          layout: 'grid',
          choices: [
            { value: '4/6', label: '4/6 個', correct: true },
            { value: '1/6', label: '1/6 個', mis: 'g3_frac_one', note: '用 2 − 1 當分子' },
            { value: '3/6', label: '3/6 個', mis: 'g3_frac_one', note: '沒把 1 換成 6/6' },
            { value: '4/5', label: '4/5 個', mis: 'g3_frac_one', note: '分母跟著減 1' }
          ]
        },
        {
          id: 'g3_7', topic: '整數與幾何', level: 3, skill: '二位數乘以一位數',
          prompt: '24 × 3 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '62', label: '62', mis: 'g3_mul_carry', note: '忘了把個位進位 1 加到十位' },
            { value: '72', label: '72', correct: true },
            { value: '612', label: '612', mis: 'g3_mul_carry', note: '把 6 和 12 直接並排' },
            { value: '27', label: '27', mis: 'g3_mul_carry', note: '乘法做成加法' }
          ]
        },
        {
          id: 'g3_8', topic: '整數與幾何', level: 3, skill: '平分與除法',
          prompt: '把 48 顆糖果平分給 4 個小朋友，每人分到幾顆？',
          layout: 'grid',
          choices: [
            { value: '12', label: '12 顆', correct: true },
            { value: '11', label: '11 顆', mis: 'g3_div_basic', note: '個位 8 ÷ 4 算錯' },
            { value: '14', label: '14 顆', mis: 'g3_div_basic', note: '把除數 4 直接寫在個位' },
            { value: '44', label: '44 顆', mis: 'g3_div_basic', note: '平分算成減法 48 − 4' }
          ]
        },
        {
          id: 'g3_9', topic: '整數與幾何', level: 3, skill: '正方形周長',
          prompt: '邊長 6 公分的正方形卡片，周長是幾公分？',
          layout: 'grid',
          choices: [
            { value: '12', label: '12 公分', mis: 'g3_perim_area', note: '只算 2 條邊' },
            { value: '24', label: '24 公分', correct: true },
            { value: '36', label: '36 公分', mis: 'g3_perim_area', note: '把周長算成面積 6 × 6' },
            { value: '18', label: '18 公分', mis: 'g3_perim_area', note: '只算 3 條邊' }
          ]
        },
        {
          id: 'g3_10', topic: '整數與幾何', level: 3, skill: '圓的半徑與直徑',
          prompt: '一個圓的半徑是 5 公分，這個圓的直徑是幾公分？',
          layout: 'grid',
          choices: [
            { value: '5', label: '5 公分', mis: 'g3_circle_rd', note: '以為半徑和直徑一樣長' },
            { value: '10', label: '10 公分', correct: true },
            { value: '2.5', label: '2.5 公分', mis: 'g3_circle_rd', note: '把半徑除以 2' },
            { value: '25', label: '25 公分', mis: 'g3_circle_rd', note: '算成半徑 × 半徑' }
          ]
        }
      ]
    },

    /* =====================================================================
       四年級（中年級，完整保留已審四年級 6 題分數／小數＋四則／面積／角度）
       ===================================================================== */
    '4': {
      id: 'diag-g4-v1',
      grade: 4,
      gradeLabel: '四年級',
      zhuyin: false,
      title: '四年級 10 題數學小診斷',
      scope: '帶分數與等值分數、二位小數加減、四則運算、面積與角度',
      topics: ['分數與小數', '四則與幾何'],
      misconceptions: {
        frac_mixed: {
          topic: '分數與小數',
          name: '帶分數和假分數換不過來',
          think: '把 2 又 1/4 的數字直接湊在一起（像 3/4、21/4），沒想到 2 個整體裡各有 4 份。',
          practice: '畫 3 個圓、每個切 4 塊，塗出 2 又 1/4，再數數一共塗了幾個 1/4。',
          unit: { id: 'frac-mid-1', label: '假分數與帶分數變身' }
        },
        frac_equiv: {
          topic: '分數與小數',
          name: '等值分數用「加」，不是「乘」',
          think: '分母從 2 變 6 加了 4，分子也加 4；或以為分子不用跟著變。',
          practice: '把紙條對折成 2 份塗 1 份，再把每份切成 3 小份，數數看是 6 份裡的幾份。分子分母要乘同一個數。',
          unit: { id: 'frac-mid-2', label: '同分母加減與等值分數' }
        },
        dec_longer: {
          topic: '分數與小數',
          name: '以為小數位數越多就越大',
          think: '29 比 3 大，所以 0.29 比 0.3 大。',
          practice: '先把位數補齊再比：0.3 寫成 0.30，再和 0.29 比。也可以在 100 格方格紙上塗塗看。',
          unit: { id: 'dec-mid-1', label: '二位小數與百格板' }
        },
        dec_place: {
          topic: '分數與小數',
          name: '小數的位值還不穩（十分位、百分位）',
          think: '0.1 和 0.01 分不清，或忘了用 0 佔位，像把 2 個 1 和 7 個 0.01 寫成 2.7。',
          practice: '拿捲尺量家人身高，說「1 公尺 7 公分」再寫成 1.07 公尺：1 公分是 0.01 公尺，十分位沒有就寫 0。',
          unit: { id: 'dec-mid-1', label: '二位小數與百格板' }
        },
        dec_align: {
          topic: '分數與小數',
          name: '小數加減沒有對齊小數點',
          think: '像整數一樣把最後一位對齊，2.6 和 1.35 就對錯位置了。',
          practice: '直式先把小數點對齊，位數不夠就在後面補 0（2.6 寫成 2.60）再算。',
          unit: { id: 'dec-mid-2', label: '小數加減法與生活應用' }
        },
        dec_borrow: {
          topic: '分數與小數',
          name: '整數減小數不會補 0 借位',
          think: '5 − 1.25 只算 5 − 1 ＝ 4，後面 .25 直接照抄；或借了位卻忘記減掉。',
          practice: '把 5 寫成 5.00 再減，邊借邊說「借 1 個 1，變成 10 個 0.1」。用「5 公升水倒出 1.25 公升」的情境練。',
          unit: { id: 'dec-mid-2', label: '小數加減法與生活應用' }
        },
        g4_order_ops: {
          topic: '四則與幾何',
          name: '四則運算忘記「先乘除後加減」',
          think: '習慣從左算到右，看到 12 ＋ 8 × 5 就先算 12 ＋ 8 ＝ 20 再乘 5。',
          practice: '看到算式先拿色筆把「× 或 ÷ 那一組」圈起來先算，再用購物情境說：「12 元飲料加 5 支 8 元鉛筆」。',
          unit: { id: 'ops-mid-1', label: '整數四則運算大挑戰' }
        },
        g4_paren_ops: {
          topic: '四則與幾何',
          name: '忘記「有括號要先算括號裡面」',
          think: '只記得先乘除後加減，忽略括號 (36 − 12)，反而先算 12 ÷ 4。',
          practice: '記住順序「括號是最大王牌，看到 ( ) 就先解開，再先乘除、後加減」。',
          unit: { id: 'ops-mid-1', label: '整數四則運算大挑戰' }
        },
        g4_rect_area: {
          topic: '四則與幾何',
          name: '長方形的「面積」和「周長」公式容易搞混',
          think: '求面積卻算成 (8 ＋ 5) × 2 ＝ 26（周長），或只把長跟寬相加。',
          practice: '拿方格紙畫長 8 格、寬 5 格：外圍紅筆描一圈是「周長」，裡面一格一格塗滿（8×5＝40 格）才是「面積」。',
          unit: { id: 'geo-mid-1', label: '圖形探險島（周長與面積）' }
        },
        g4_angle_sum: {
          topic: '四則與幾何',
          name: '三角形內角和 180° 的觀念還不熟',
          think: '只把已知的兩個角相加（50 ＋ 60 ＝ 110）就當成第三個角，或以為內角和是 360 度。',
          practice: '剪一個紙三角形，把三個角撕下來拼在一條直線上，讓孩子親眼看到三個角剛好拼成 180° 平角。',
          unit: { id: 'geo-mid-2', label: '平面圖形大百科' }
        }
      },
      questions: [
        {
          id: 'g4_1', topic: '分數與小數', level: 4, skill: '帶分數換假分數',
          prompt: '把 2 又 1/4 換成假分數，是多少？',
          layout: 'grid',
          choices: [
            { value: '3/4', label: '3/4', mis: 'frac_mixed', note: '2 ＋ 1 當分子' },
            { value: '8/4', label: '8/4', mis: 'frac_mixed', note: '只算 2 × 4，漏加 1' },
            { value: '9/4', label: '9/4', correct: true },
            { value: '21/4', label: '21/4', mis: 'frac_mixed', note: '把 2 和 1 接成 21' }
          ]
        },
        {
          id: 'g4_2', topic: '分數與小數', level: 4, skill: '等值分數',
          prompt: '1/2 ＝ □/6，□ 裡要填多少？',
          layout: 'grid',
          choices: [
            { value: '1', label: '1', mis: 'frac_equiv', note: '以為分子不用變' },
            { value: '3', label: '3', correct: true },
            { value: '5', label: '5', mis: 'frac_equiv', note: '分母加 4，分子也加 4' },
            { value: '12', label: '12', mis: 'frac_equiv', note: '2 × 6' }
          ]
        },
        {
          id: 'g4_3', topic: '分數與小數', level: 4, skill: '二位小數比大小',
          prompt: '0.3 和 0.29，哪一個比較大？',
          choices: [
            { value: '0.3', label: '0.3 比較大', correct: true },
            { value: '0.29', label: '0.29 比較大', mis: 'dec_longer', note: '29 比 3 大' },
            { value: 'eq', label: '一樣大', mis: 'dec_longer' }
          ]
        },
        {
          id: 'g4_4', topic: '分數與小數', level: 4, skill: '小數的位值',
          prompt: '2 個 1、0 個 0.1 和 7 個 0.01，合起來是多少？',
          layout: 'grid',
          choices: [
            { value: '2.7', label: '2.7', mis: 'dec_place', note: '十分位沒用 0 佔位' },
            { value: '2.07', label: '2.07', correct: true },
            { value: '2.007', label: '2.007', mis: 'dec_place', note: '把百分位放到千分位' },
            { value: '207', label: '207', mis: 'dec_place', note: '忽略小數點' }
          ]
        },
        {
          id: 'g4_5', topic: '分數與小數', level: 4, skill: '小數加法（對齊小數點）',
          prompt: '2.6 ＋ 1.35 ＝ ？',
          choices: [
            { value: '3.41', label: '3.41', mis: 'dec_align', note: '把 2.6 當成 2.06' },
            { value: '3.95', label: '3.95', correct: true },
            { value: '1.61', label: '1.61', mis: 'dec_align', note: '末位對齊，像 26 ＋ 135' }
          ]
        },
        {
          id: 'g4_6', topic: '分數與小數', level: 4, skill: '整數減小數（補 0 借位）',
          prompt: '5 − 1.25 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '4.25', label: '4.25', mis: 'dec_borrow', note: '5 − 1 ＝ 4，.25 照抄' },
            { value: '3.75', label: '3.75', correct: true },
            { value: '4.75', label: '4.75', mis: 'dec_borrow', note: '借位後個位忘記減 1' },
            { value: '1.20', label: '1.20', mis: 'dec_align', note: '把 5 對到末位當成 0.05' }
          ]
        },
        {
          id: 'g4_7', topic: '四則與幾何', level: 4, skill: '先乘除後加減',
          prompt: '12 ＋ 8 × 5 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '100', label: '100', mis: 'g4_order_ops', note: '從左到右先算 12 ＋ 8' },
            { value: '52', label: '52', correct: true },
            { value: '48', label: '48', mis: 'g4_order_ops', note: '乘法或進位算錯' },
            { value: '25', label: '25', mis: 'g4_order_ops', note: '乘號看成加號' }
          ]
        },
        {
          id: 'g4_8', topic: '四則與幾何', level: 4, skill: '括號優先計算',
          prompt: '(36 − 12) ÷ 4 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '33', label: '33', mis: 'g4_paren_ops', note: '忽略括號先算 12 ÷ 4' },
            { value: '6', label: '6', correct: true },
            { value: '9', label: '9', mis: 'g4_paren_ops', note: '只算 36 ÷ 4 或除法錯' },
            { value: '20', label: '20', mis: 'g4_paren_ops', note: '除號做成減法' }
          ]
        },
        {
          id: 'g4_9', topic: '四則與幾何', level: 4, skill: '長方形面積',
          prompt: '長 8 公分、寬 5 公分的長方形，面積是多少平方公分？',
          layout: 'grid',
          choices: [
            { value: '26', label: '26 平方公分', mis: 'g4_rect_area', note: '算成周長 (8＋5)×2' },
            { value: '13', label: '13 平方公分', mis: 'g4_rect_area', note: '只把長和寬相加' },
            { value: '40', label: '40 平方公分', correct: true },
            { value: '64', label: '64 平方公分', mis: 'g4_rect_area', note: '算成 8 × 8' }
          ]
        },
        {
          id: 'g4_10', topic: '四則與幾何', level: 4, skill: '三角形內角和',
          prompt: '一個三角形的兩個角分別是 50 度和 60 度，第三個角是幾度？',
          layout: 'grid',
          choices: [
            { value: '70', label: '70 度', correct: true },
            { value: '110', label: '110 度', mis: 'g4_angle_sum', note: '只把 50 ＋ 60 就當答案' },
            { value: '80', label: '80 度', mis: 'g4_angle_sum', note: '180 − 110 計算錯' },
            { value: '250', label: '250 度', mis: 'g4_angle_sum', note: '以為內角和是 360 度' }
          ]
        }
      ]
    },

    /* =====================================================================
       五年級（高年級）
       ===================================================================== */
    '5': {
      id: 'diag-g5-v1',
      grade: 5,
      gradeLabel: '五年級',
      zhuyin: false,
      title: '五年級 10 題數學小診斷',
      scope: '約分與異分母加減、分數乘法、小數乘法、多邊形面積與最大公因數',
      topics: ['分數與小數', '面積與因數'],
      misconceptions: {
        g5_frac_reduce: {
          topic: '分數與小數',
          name: '約分沒約到最簡，或上下除的數不一樣',
          think: '12/18 除以 2 變 6/9 就停了，沒再檢查 6 和 9 還能一起除以 3。',
          practice: '每次約分後再問自己一次「分子和分母還有公因數（2、3、5…）嗎？」，直到互質才算最簡。',
          unit: { id: 'frac-high-1', label: '約分通分與異分母加減' }
        },
        g5_diff_den: {
          topic: '分數與小數',
          name: '異分母分數忘記通分，或通分時分子忘了跟著乘',
          think: '算 1/3 ＋ 1/6 時直接上下各自相加變 2/9，或分母變 6 了但 1/3 的分子忘記乘 2。',
          practice: '先問「兩塊蛋糕切的大小一樣嗎？」不一樣就先通分成同分母（1/3 ＝ 2/6），再把分子相加。',
          unit: { id: 'frac-high-1', label: '約分通分與異分母加減' }
        },
        g5_frac_mul: {
          topic: '分數與小數',
          name: '分數乘法把整數乘到分母，或搞混擴分與乘法',
          think: '算 2/7 × 3 時分子分母都乘 3 變成 6/21（那是擴分，數值沒變大），或把乘法做成加法。',
          practice: '記住「乘以整數 3 是變成 3 倍，每份大小（分母）不變、只有分子變 3 倍」；分數乘分數則是「分子乘分子、分母乘分母」。',
          unit: { id: 'frac-high-mul', label: '分數乘法特訓' }
        },
        g5_dec_shift: {
          topic: '分數與小數',
          name: '乘以 10、100 時小數點移動位數或方向錯',
          think: '看到 × 100 只移動 1 位，或直接補兩個 0 卻忘記原本有小數點。',
          practice: '看清「× 100 有 2 個 0，數字要變大所以小數點往右搬 2 格」，算完再用估算檢查合理性（0.35 的 100 倍約 35）。',
          unit: { id: 'dec-high-1', label: '多位小數與小數點搬家' }
        },
        g5_dec_mul: {
          topic: '分數與小數',
          name: '小數乘法算完後忘記數總小數位數',
          think: '算 2.4 × 0.5 時算出 24 × 5 ＝ 120，卻忘了兩數共有兩位小數要退 2 格變 1.20。',
          practice: '先算整數乘法，再把兩個乘數的小數位數加起來（1 位 ＋ 1 位 ＝ 2 位），從右邊數回來點小數點再消掉尾端 0。',
          unit: { id: 'dec-high-1-1', label: '小數乘法進階特訓' }
        },
        g5_tri_area: {
          topic: '面積與因數',
          name: '三角形面積忘記「除以 2」',
          think: '背成底 × 高就直接作答，忘了兩個全等三角形才能拼成一個平行四邊形。',
          practice: '拿兩張一樣的紙三角形拼成平行四邊形，讓孩子親眼看到「1 個三角形剛好是平行四邊形的一半，所以要 ÷ 2」。',
          unit: { id: 'geo-high-1', label: '面積大師 Level 2' }
        },
        g5_para_height: {
          topic: '面積與因數',
          name: '平行四邊形面積誤把「斜邊」當成「高」',
          think: '看到 8 和 6 就直接乘起來，沒找與底邊「垂直（90°）」的高。',
          practice: '記口訣「高要像站直量身高一樣，跟底邊成直角」，量出垂直高 5 再乘底 8。',
          unit: { id: 'geo-high-1', label: '面積大師 Level 2' }
        },
        g5_trap_area: {
          topic: '面積與因數',
          name: '梯形面積忘記「上底＋下底」或最後忘記「÷ 2」',
          think: '算完 (上底＋下底) × 高就停了，或把三條邊直接加起來。',
          practice: '把兩個一樣的梯形倒扣拼成大平行四邊形，底變成「上底＋下底」，最後取一半就是 ÷ 2。',
          unit: { id: 'geo-high-1', label: '面積大師 Level 2' }
        },
        g5_gcd: {
          topic: '面積與因數',
          name: '最大公因數停在較小公因數，或和最小公倍數搞混',
          think: '找到 2 或 3 就停手，沒找「最大」的 6；或反而算成公倍數 72。',
          practice: '分別列出 18 的因數（1,2,3,6,9,18）與 24 的因數（1,2,3,4,6,8,12,24），圈出共同的再挑最大那一個。',
          unit: { id: 'frac-high-1', label: '約分通分與異分母加減' }
        }
      },
      questions: [
        {
          id: 'g5_1', topic: '分數與小數', level: 5, skill: '約分找最簡分數',
          prompt: '把 12/18 約分成最簡分數，是多少？',
          layout: 'grid',
          choices: [
            { value: '6/9', label: '6/9', mis: 'g5_frac_reduce', note: '只除以 2 沒約到最簡' },
            { value: '2/3', label: '2/3', correct: true },
            { value: '1/6', label: '1/6', mis: 'g5_frac_reduce', note: '約分計算錯' },
            { value: '2/6', label: '2/6', mis: 'g5_frac_reduce', note: '上下除的數不同' }
          ]
        },
        {
          id: 'g5_2', topic: '分數與小數', level: 5, skill: '異分母分數加法',
          prompt: '1/3 ＋ 1/6 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '2/9', label: '2/9', mis: 'g5_diff_den', note: '沒通分，上下各自相加' },
            { value: '1/2', label: '1/2', correct: true },
            { value: '2/6', label: '2/6', mis: 'g5_diff_den', note: '通分時分子忘記乘 2' },
            { value: '1/9', label: '1/9', mis: 'g5_diff_den', note: '分母相加分子不變' }
          ]
        },
        {
          id: 'g5_3', topic: '分數與小數', level: 5, skill: '分數乘以整數',
          prompt: '2/7 × 3 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '6/21', label: '6/21', mis: 'g5_frac_mul', note: '分子分母都乘 3，變成擴分' },
            { value: '6/7', label: '6/7', correct: true },
            { value: '2/21', label: '2/21', mis: 'g5_frac_mul', note: '把整數乘到分母' },
            { value: '5/7', label: '5/7', mis: 'g5_frac_mul', note: '分子做成加法 2 ＋ 3' }
          ]
        },
        {
          id: 'g5_4', topic: '分數與小數', level: 5, skill: '分數乘以分數',
          prompt: '2/3 × 4/5 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '8/15', label: '8/15', correct: true },
            { value: '6/8', label: '6/8', mis: 'g5_frac_mul', note: '乘法做成上下相加' },
            { value: '10/12', label: '10/12', mis: 'g5_frac_mul', note: '交叉相乘' },
            { value: '8/8', label: '8/8', mis: 'g5_frac_mul', note: '分子相乘、分母相加' }
          ]
        },
        {
          id: 'g5_5', topic: '分數與小數', level: 5, skill: '小數點搬家（×100）',
          prompt: '0.35 × 100 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '3.5', label: '3.5', mis: 'g5_dec_shift', note: '小數點只右移 1 位' },
            { value: '35', label: '35', correct: true },
            { value: '350', label: '350', mis: 'g5_dec_shift', note: '多移了 1 位' },
            { value: '0.0035', label: '0.0035', mis: 'g5_dec_shift', note: '小數點往左移反方向' }
          ]
        },
        {
          id: 'g5_6', topic: '分數與小數', level: 5, skill: '小數乘以小數',
          prompt: '2.4 × 0.5 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '12', label: '12', mis: 'g5_dec_mul', note: '算完 24×5 後忘記點小數點' },
            { value: '1.2', label: '1.2', correct: true },
            { value: '0.12', label: '0.12', mis: 'g5_dec_mul', note: '小數位數多退 1 位' },
            { value: '2.9', label: '2.9', mis: 'g5_dec_mul', note: '乘法算成加法' }
          ]
        },
        {
          id: 'g5_7', topic: '面積與因數', level: 5, skill: '三角形面積',
          prompt: '底 10 公分、高 6 公分的三角形，面積是多少平方公分？',
          layout: 'grid',
          choices: [
            { value: '60', label: '60 平方公分', mis: 'g5_tri_area', note: '忘記除以 2' },
            { value: '30', label: '30 平方公分', correct: true },
            { value: '16', label: '16 平方公分', mis: 'g5_tri_area', note: '把底和高相加' },
            { value: '15', label: '15 平方公分', mis: 'g5_tri_area', note: '多除以一次 2' }
          ]
        },
        {
          id: 'g5_8', topic: '面積與因數', level: 5, skill: '平行四邊形面積（對應的高）',
          prompt: '一個平行四邊形的底是 8 公分、斜邊是 6 公分、對應的高是 5 公分，面積是多少平方公分？',
          layout: 'grid',
          choices: [
            { value: '48', label: '48 平方公分', mis: 'g5_para_height', note: '用底乘以斜邊 8 × 6' },
            { value: '40', label: '40 平方公分', correct: true },
            { value: '20', label: '20 平方公分', mis: 'g5_tri_area', note: '平行四邊形多除以 2' },
            { value: '28', label: '28 平方公分', mis: 'g5_para_height', note: '算成周長 (8＋6)×2' }
          ]
        },
        {
          id: 'g5_9', topic: '面積與因數', level: 5, skill: '梯形面積',
          prompt: '上底 6 公分、下底 10 公分、高 4 公分的梯形，面積是多少平方公分？',
          layout: 'grid',
          choices: [
            { value: '64', label: '64 平方公分', mis: 'g5_trap_area', note: '最後忘記除以 2' },
            { value: '32', label: '32 平方公分', correct: true },
            { value: '20', label: '20 平方公分', mis: 'g5_trap_area', note: '把三個數直接相加' },
            { value: '40', label: '40 平方公分', mis: 'g5_trap_area', note: '只算下底 × 高' }
          ]
        },
        {
          id: 'g5_10', topic: '面積與因數', level: 5, skill: '最大公因數',
          prompt: '18 和 24 的最大公因數是多少？',
          layout: 'grid',
          choices: [
            { value: '2', label: '2', mis: 'g5_gcd', note: '找到公因數但不是最大的' },
            { value: '3', label: '3', mis: 'g5_gcd', note: '找到公因數但不是最大的' },
            { value: '6', label: '6', correct: true },
            { value: '72', label: '72', mis: 'g5_gcd', note: '算成最小公倍數' }
          ]
        }
      ]
    },

    /* =====================================================================
       六年級（高年級）
       ===================================================================== */
    '6': {
      id: 'diag-g6-v1',
      grade: 6,
      gradeLabel: '六年級',
      zhuyin: false,
      title: '六年級 10 題數學小診斷',
      scope: '分數除法與倒數、小數除法餘數、圓周與圓面積、柱錐與速率',
      topics: ['分數與小數', '圓・立體・速率'],
      misconceptions: {
        g6_frac_div_int: {
          topic: '分數與小數',
          name: '分數除以整數時把分母除小或分子乘大',
          think: '算 3/4 ÷ 2 時，把分母 4 ÷ 2 變成 3/2，沒發現除完反而變大了。',
          practice: '用切巧克力想：「3/4 塊再平分給 2 人，每份變一半大，所以分母變 4×2＝8，等於 3/4 × 1/2 ＝ 3/8」。',
          unit: { id: 'frac-high-2', label: '分數除法與倒數大挑戰' }
        },
        g6_frac_div_flip: {
          topic: '分數與小數',
          name: '分數除法忘記翻轉除數，或翻轉錯邊',
          think: '看到 3/4 ÷ 3/8 直接相乘變 9/32，或把前面的 3/4 翻轉成 4/3。',
          practice: '牢記「前面不動，除號變乘號，後面的除數上下顛倒（倒數）」，算之前先交叉約分最不容易錯。',
          unit: { id: 'frac-high-2', label: '分數除法與倒數大挑戰' }
        },
        g6_frac_div_word: {
          topic: '分數與小數',
          name: '分數應用題分不清該用「乘法」還是「除法」',
          think: '看到分數就習慣相乘（2/3 × 1/6），沒想到「一共可以裝幾杯」是要看 2/3 裡有幾個 1/6。',
          practice: '先把分數換成簡單整數想：「6 公升果汁每 2 公升裝 1 杯，要算 6 ÷ 2」，再換回分數 2/3 ÷ 1/6。',
          unit: { id: 'frac-high-2', label: '分數除法與倒數大挑戰' }
        },
        g6_dec_div_scale: {
          topic: '分數與小數',
          name: '除以小於 1 的小數時，直覺以為商一定會變小',
          think: '把 6 ÷ 0.5 當成 6 × 0.5 ＝ 3，或直式把除數放大 10 倍時忘了把被除數也放大 10 倍。',
          practice: '用生活題想：「6 塊披薩每人分半塊（0.5 塊），可以分給 12 人！」除以小於 1 的數，結果會變大。',
          unit: { id: 'dec-high-2', label: '小數除法與餘數挑戰' }
        },
        g6_dec_rem: {
          topic: '分數與小數',
          name: '小數除法求餘數時，忘了對齊「原來的小數點」',
          think: '把 2.5 ÷ 0.6 放大成 25 ÷ 6 算出餘 1，就把餘數寫成 1 公升，忘了縮回成 0.1 公升。',
          practice: '算完一定要驗算：「0.6 × 4 ＝ 2.4，2.5 − 2.4 ＝ 0.1」，立刻看出餘數小數點要對回原本的位置。',
          unit: { id: 'dec-high-2', label: '小數除法與餘數挑戰' }
        },
        g6_circle_circ: {
          topic: '圓・立體・速率',
          name: '算圓周長時把「直徑」和「半徑」看反',
          think: '題目已給直徑 10，卻套用半徑 × 2 又多乘了一次 2，算出 62.8。',
          practice: '先圈出題目給的是「半徑」還是「直徑」，寫在算式旁邊：圓周長 ＝ 直徑 × 3.14。',
          unit: { id: 'circle-high-1', label: '圓周率、圓周長與圓面積' }
        },
        g6_circle_confuse: {
          topic: '圓・立體・速率',
          name: '圓周長和圓面積的公式互相搞混',
          think: '求面積卻算成直徑 × 3.14，或求周長卻算成半徑 × 半徑 × 3.14。',
          practice: '看單位幫忙記：周長是「一圈長度（公分）」，只有 1 個直徑乘 3.14；面積是「平方公分」，要半徑 × 半徑 × 3.14。',
          unit: { id: 'circle-high-1', label: '圓周率、圓周長與圓面積' }
        },
        g6_circle_area: {
          topic: '圓・立體・速率',
          name: '圓面積忘了「半徑 × 半徑」要乘兩次',
          think: '只算了 10 × 3.14 ＝ 31.4，或算成半徑 × 直徑 × 3.14。',
          practice: '把圓想像成包在邊長「半徑×2」正方形裡面，面積一定接近 3 個「半徑×半徑」小正方形，算完先估算大小。',
          unit: { id: 'circle-high-1', label: '圓周率、圓周長與圓面積' }
        },
        g6_prism_pyr: {
          topic: '圓・立體・速率',
          name: '角柱與角錐的底面和側面數量容易搞混',
          think: '把角柱（上下 2 個底面）跟角錐（只有 1 個底面）混在一起，或把頂點數當側面數。',
          practice: '拿飲料紙盒或六角鉛筆觀察：「柱子」上下平平有 2 個底面，「尖尖的錐體」只有 1 個底面；幾角柱就有幾個側面。',
          unit: { id: 'geo-high-2', label: '柱體與錐體大百科' }
        },
        g6_speed_formula: {
          topic: '圓・立體・速率',
          name: '速率、距離與時間的乘除關係還不熟',
          think: '把「時速 60、走 2.5 小時」做成除法，或不會處理 0.5 小時這半段距離。',
          practice: '口頭說一次「1 小時走 60 公里，2 小時走 120 公里，再加半小時 30 公里＝150 公里」，自然理解距離＝速率×時間。',
          unit: { id: 'speed-high-1', label: '速率大冒險' }
        },
        g6_speed_compare: {
          topic: '圓・立體・速率',
          name: '同距離比快慢時，以為「秒數越大就跑越快」',
          think: '20 比 16 大，就以為花 20 秒的小兔比較快，忘了花越少時間才是越快。',
          practice: '想像百米賽跑衝終點：「先衝線的碼錶停在 16 秒，還在後面跑的到 20 秒才到」，時間越短越快。',
          unit: { id: 'speed-high-1', label: '速率大冒險' }
        }
      },
      questions: [
        {
          id: 'g6_1', topic: '分數與小數', level: 6, skill: '分數除以整數',
          prompt: '3/4 ÷ 2 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '6/4', label: '6/4', mis: 'g6_frac_div_int', note: '把 ÷2 算成分子 ×2' },
            { value: '3/8', label: '3/8', correct: true },
            { value: '3/2', label: '3/2', mis: 'g6_frac_div_int', note: '把分母除以 2，反而變大' },
            { value: '1/4', label: '1/4', mis: 'g6_frac_div_int', note: '用分子減 2' }
          ]
        },
        {
          id: 'g6_2', topic: '分數與小數', level: 6, skill: '分數除以分數（乘以倒數）',
          prompt: '3/4 ÷ 3/8 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '9/32', label: '9/32', mis: 'g6_frac_div_flip', note: '沒翻轉倒數，直接相乘' },
            { value: '2', label: '2', correct: true },
            { value: '1/2', label: '1/2', mis: 'g6_frac_div_flip', note: '翻轉錯邊，翻成 4/3 × 3/8' },
            { value: '4', label: '4', mis: 'g6_frac_div_flip', note: '約分計算錯' }
          ]
        },
        {
          id: 'g6_3', topic: '分數與小數', level: 6, skill: '分數除法應用',
          prompt: '有 2/3 公升的果汁，每 1/6 公升裝成 1 杯，一共可以裝滿幾杯？',
          layout: 'grid',
          choices: [
            { value: '4', label: '4 杯', correct: true },
            { value: '1/9', label: '1/9 杯', mis: 'g6_frac_div_word', note: '誤做成乘法 2/3 × 1/6' },
            { value: '3', label: '3 杯', mis: 'g6_frac_div_word', note: '通分換算錯' },
            { value: '1/4', label: '1/4 杯', mis: 'g6_frac_div_flip', note: '被除數與除數寫反' }
          ]
        },
        {
          id: 'g6_4', topic: '分數與小數', level: 6, skill: '除以小數（商變大）',
          prompt: '6 ÷ 0.5 ＝ ？',
          layout: 'grid',
          choices: [
            { value: '3', label: '3', mis: 'g6_dec_div_scale', note: '當成 6 × 0.5，以為除出來一定變小' },
            { value: '12', label: '12', correct: true },
            { value: '1.2', label: '1.2', mis: 'g6_dec_div_scale', note: '被除數忘記同步放大 10 倍' },
            { value: '0.12', label: '0.12', mis: 'g6_dec_div_scale', note: '小數點位數錯' }
          ]
        },
        {
          id: 'g6_5', topic: '分數與小數', level: 6, skill: '小數除法餘數',
          prompt: '2.5 公升牛奶每 0.6 公升裝 1 瓶，裝滿 4 瓶後，還剩下幾公升？',
          layout: 'grid',
          choices: [
            { value: '1', label: '1 公升', mis: 'g6_dec_rem', note: '餘數忘了對回原來的小數點' },
            { value: '0.1', label: '0.1 公升', correct: true },
            { value: '0.01', label: '0.01 公升', mis: 'g6_dec_rem', note: '餘數小數點多退 1 位' },
            { value: '0.5', label: '0.5 公升', mis: 'g6_dec_rem', note: '4 瓶總量算錯' }
          ]
        },
        {
          id: 'g6_6', topic: '圓・立體・速率', level: 6, skill: '圓周長',
          prompt: '直徑 10 公分的圓（圓周率用 3.14），圓周長大約是幾公分？',
          layout: 'grid',
          choices: [
            { value: '31.4', label: '31.4 公分', correct: true },
            { value: '62.8', label: '62.8 公分', mis: 'g6_circle_circ', note: '把直徑當成半徑又多乘 2' },
            { value: '78.5', label: '78.5 公分', mis: 'g6_circle_confuse', note: '把圓周長算成圓面積' },
            { value: '15.7', label: '15.7 公分', mis: 'g6_circle_circ', note: '只算半圓周' }
          ]
        },
        {
          id: 'g6_7', topic: '圓・立體・速率', level: 6, skill: '圓面積',
          prompt: '半徑 10 公分的圓（圓周率用 3.14），面積大約是多少平方公分？',
          layout: 'grid',
          choices: [
            { value: '62.8', label: '62.8 平方公分', mis: 'g6_circle_confuse', note: '把圓面積算成圓周長' },
            { value: '314', label: '314 平方公分', correct: true },
            { value: '31.4', label: '31.4 平方公分', mis: 'g6_circle_area', note: '只乘一次半徑' },
            { value: '628', label: '628 平方公分', mis: 'g6_circle_area', note: '算成半徑 × 直徑 × 3.14' }
          ]
        },
        {
          id: 'g6_8', topic: '圓・立體・速率', level: 6, skill: '角柱的底面與側面',
          prompt: '五角柱有幾個底面、幾個側面？',
          choices: [
            { value: '2-5', label: '2 個底面、5 個側面', correct: true },
            { value: '1-5', label: '1 個底面、5 個側面', mis: 'g6_prism_pyr', note: '和五角錐的 1 個底面搞混' },
            { value: '2-10', label: '2 個底面、10 個側面', mis: 'g6_prism_pyr', note: '把頂點數當側面數' },
            { value: '5-2', label: '5 個底面、2 個側面', mis: 'g6_prism_pyr', note: '底面與側面說反' }
          ]
        },
        {
          id: 'g6_9', topic: '圓・立體・速率', level: 6, skill: '距離＝速率×時間',
          prompt: '小火車時速 60 公里，行駛 2.5 小時一共走了幾公里？',
          layout: 'grid',
          choices: [
            { value: '150', label: '150 公里', correct: true },
            { value: '120', label: '120 公里', mis: 'g6_speed_formula', note: '漏算 0.5 小時' },
            { value: '24', label: '24 公里', mis: 'g6_speed_formula', note: '誤做成除法 60 ÷ 2.5' },
            { value: '130', label: '130 公里', mis: 'g6_speed_formula', note: '把 0.5 小時當成 10 公里' }
          ]
        },
        {
          id: 'g6_10', topic: '圓・立體・速率', level: 6, skill: '同距離比速率',
          prompt: '同樣跑 100 公尺，可可用了 16 秒，小兔用了 20 秒。誰跑得比較快？',
          choices: [
            { value: 'koko', label: '可可', correct: true },
            { value: 'rabbit', label: '小兔', mis: 'g6_speed_compare', note: '以為秒數越大越快' },
            { value: 'same', label: '一樣快', mis: 'g6_speed_compare', note: '以為同距離就一樣快' }
          ]
        }
      ]
    }
  };

  global.YAOMI_DIAGNOSIS_BY_GRADE = SETS;
  global.YAOMI_DIAGNOSIS_GET = function (grade) {
    const key = String(grade || '4');
    return SETS[key] || SETS['4'];
  };
  // 向下相容舊引用
  global.YAOMI_DIAGNOSIS = SETS['4'];
})(window);
