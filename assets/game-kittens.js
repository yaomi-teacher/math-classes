// 共用校園救援小貓的名稱、毛色與肖像，棋盤和 Canvas 使用相同素材。
const gameKittens = StrayKittens.STRAY_KITTENS.map(kitten => {
  const svg = StrayKittens.kittenPortraitSVG(kitten, 100, { framed: false }).trim()
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return {name: kitten.name, src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)};
});
