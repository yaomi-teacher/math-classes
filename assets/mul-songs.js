/* 可可數學探險學院｜九九乘法點唱機曲目設定（擴充新歌只需在此陣列新增一筆） */
(function (global) {
  'use strict';

  global.MUL_SONGS = [
    {
      id: 'lion-pomegranate',
      title: '獅子吃石榴',
      badge: '4～6 諧音歌',
      emoji: '🦁',
      duration: '1:45',
      durationSec: 105,
      summary: '4、5、6 的乘法變搞笑諧音，一聽就記住！',
      src: './assets/audio/mul/lion-pomegranate.mp3',
      cover: './assets/audio/mul/lion-pomegranate.webp',
      coverAlt: '啃著紅石榴的小獅子封面插畫',
      accentBg: '#FFF4E0',
      accentBorder: '#F2B863',
      badgeClass: 'bg-orange-100 text-orange-800 border-orange-300',
      units: ['mul-low-1', 'mul-low-2'],
      sections: [
        {
          label: '前奏',
          tone: 'amber',
          lines: [
            { text: '四五六！', hook: true },
            { text: '扭一扭！', hook: true }
          ]
        },
        {
          label: '4 的乘法',
          tone: 'orange',
          lines: [
            { text: '四一得四' },
            { text: '四二得八' },
            { text: '四三十二' },
            { text: '獅子穿上小襪子！', hook: true },
            { text: '四四十六' },
            { text: '四五二十' },
            { text: '四六二十四' },
            { text: '獅子抱著石榴吃！', hook: true },
            { text: '四七二十八' },
            { text: '四八三十二' },
            { text: '四九三十六' },
            { text: '獅子吃完還不夠！', hook: true }
          ]
        },
        {
          label: '5 的乘法',
          tone: 'emerald',
          lines: [
            { text: '五一得五' },
            { text: '五二一十' },
            { text: '五三十五' },
            { text: '舞獅偷偷學跳舞！', hook: true },
            { text: '五四二十' },
            { text: '五五二十五' },
            { text: '五六三十' },
            { text: '五隻老虎跳街舞！', hook: true },
            { text: '五七三十五' },
            { text: '五八四十' },
            { text: '五九四十五' },
            { text: '舞步太快撞到樹！', hook: true },
            { text: '哎唷！', hook: true }
          ]
        },
        {
          label: '6 的乘法',
          tone: 'sky',
          lines: [
            { text: '六一得六' },
            { text: '六二十二' },
            { text: '六三十八' },
            { text: '溜滑梯要排隊啦！', hook: true },
            { text: '六四二十四' },
            { text: '六五三十' },
            { text: '六六三十六' },
            { text: '溜溜球滾進水溝！', hook: true },
            { text: '六七四十二' },
            { text: '六八四十八' },
            { text: '六九五十四' },
            { text: '溜到最後剩一隻！', hook: true }
          ]
        },
        {
          label: '副歌',
          tone: 'rose',
          lines: [
            { text: '四四十六！' },
            { text: '獅子吃石榴！', hook: true },
            { text: '五五二十五！' },
            { text: '嗚嗚嗚嗚嗚！', hook: true },
            { text: '六六三十六！' },
            { text: '溜溜球滾走！', hook: true }
          ]
        },
        {
          label: '尾聲',
          tone: 'amber',
          lines: [
            { text: '我的球呢？' },
            { text: '喵？', hook: true }
          ]
        }
      ]
    },
    {
      id: 'uncle-airplane',
      title: '九九八十一，舅舅開飛機',
      badge: '1～9 順口溜',
      emoji: '✈️',
      duration: '2:44',
      durationSec: 164,
      summary: '從一一得一唱到九九八十一，趣味順口溜一起喊！',
      src: './assets/audio/mul/uncle-airplane.mp3',
      cover: './assets/audio/mul/uncle-airplane.webp',
      coverAlt: '穿著黃色小雨衣開雙翼飛機的封面插畫',
      accentBg: '#EAF5FF',
      accentBorder: '#8BC0E8',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
      units: ['mul-low-1', 'mul-low-2', 'mul-low-3'],
      sections: [
        {
          label: '前奏',
          tone: 'amber',
          lines: [
            { text: '九九八十一！', hook: true },
            { text: '舅舅開飛機！', hook: true },
            { text: '準備好了嗎？' },
            { text: '喵！', hook: true }
          ]
        },
        {
          label: '1 的乘法',
          tone: 'emerald',
          lines: [
            { text: '一一得一' },
            { text: '一二得二' },
            { text: '一三得三' },
            { text: '一四得四' },
            { text: '一五得五' },
            { text: '一六得六' },
            { text: '一七得七' },
            { text: '一八得八' },
            { text: '一九得九' }
          ]
        },
        {
          label: '2 的乘法',
          tone: 'sky',
          lines: [
            { text: '二二得四' },
            { text: '二三得六' },
            { text: '二四得八' },
            { text: '二五一十' },
            { text: '二六十二' },
            { text: '二七十四' },
            { text: '二八十六' },
            { text: '二九十八' }
          ]
        },
        {
          label: '3 的乘法',
          tone: 'orange',
          lines: [
            { text: '三三得九' },
            { text: '三四十二' },
            { text: '三五十五' },
            { text: '三六十八' },
            { text: '三七二十一' },
            { text: '山雞穿雨衣！', hook: true },
            { text: '三八二十四' },
            { text: '三九二十七' }
          ]
        },
        {
          label: '副歌 ①',
          tone: 'rose',
          lines: [
            { text: '三七二十一！' },
            { text: '山雞穿雨衣！', hook: true },
            { text: '九九八十一！' },
            { text: '舅舅開飛機！', hook: true },
            { text: '拍拍手' },
            { text: '踏踏腳' },
            { text: '再來一次' },
            { text: '喵喵喵！', hook: true }
          ]
        },
        {
          label: '4 的乘法',
          tone: 'amber',
          lines: [
            { text: '四四十六' },
            { text: '四五二十' },
            { text: '四六二十四' },
            { text: '四七二十八' },
            { text: '四八三十二' },
            { text: '四九三十六' }
          ]
        },
        {
          label: '5 的乘法',
          tone: 'emerald',
          lines: [
            { text: '五五二十五' },
            { text: '五六三十' },
            { text: '五七三十五' },
            { text: '五八四十' },
            { text: '五九四十五' }
          ]
        },
        {
          label: '6 的乘法',
          tone: 'sky',
          lines: [
            { text: '六六三十六' },
            { text: '六七四十二' },
            { text: '六八四十八' },
            { text: '六九五十四' }
          ]
        },
        {
          label: '7 的乘法',
          tone: 'orange',
          lines: [
            { text: '七七四十九' },
            { text: '琪琪遛小狗！', hook: true },
            { text: '七八五十六' },
            { text: '七九六十三' }
          ]
        },
        {
          label: '8 的乘法',
          tone: 'amber',
          lines: [
            { text: '八八六十四' },
            { text: '爸爸吃吐司！', hook: true },
            { text: '八九七十二' }
          ]
        },
        {
          label: '9 的乘法',
          tone: 'rose',
          lines: [
            { text: '九九八十一' },
            { text: '舅舅開飛機！', hook: true }
          ]
        },
        {
          label: '副歌 ②',
          tone: 'rose',
          lines: [
            { text: '三七二十一' },
            { text: '山雞穿雨衣！', hook: true },
            { text: '七七四十九' },
            { text: '琪琪遛小狗！', hook: true },
            { text: '八八六十四' },
            { text: '爸爸吃吐司！', hook: true },
            { text: '九九八十一' },
            { text: '舅舅開飛機！', hook: true }
          ]
        },
        {
          label: '互動喊答',
          tone: 'violet',
          lines: [
            { text: '三七？' },
            { text: '二十一！', hook: true },
            { text: '七七？' },
            { text: '四十九！', hook: true },
            { text: '八八？' },
            { text: '六十四！', hook: true },
            { text: '九九？' },
            { text: '八十一！', hook: true }
          ]
        },
        {
          label: '尾聲',
          tone: 'sky',
          lines: [
            { text: '那舅舅呢？' },
            { text: '開飛機！', hook: true },
            { text: '咻～～～～', hook: true },
            { text: '喵！', hook: true }
          ]
        }
      ]
    }
  ];
})(window);
