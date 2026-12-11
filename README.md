# 可可數學探險學院｜國小分年級線上互動數學教材

這是一個純靜態網頁的國小數學線上教育教材總站，採用統一的「可可繪本風」設計，依 **低年級／中年級／高年級** 分類，全站共收錄 **15 個原生互動闖關單元**，內建 8 大互動視覺教具、Web Audio 合成音效、提示系統、全站進度儲存與專屬勳章獎勵。

維護者與 AI 工具請遵循 [AGENTS.md 的版本與自動發布準則](./AGENTS.md)。每次修改都要更新全站右下角版本號，驗證後推送至 main 並確認 GitHub Pages 部署成功。

## 線上體驗
- 🎮 遊戲平台入口首頁（含雙模式體驗與姚老師聯絡資訊）：https://yaomi-teacher.github.io/math-classes/
- 🏫 模式一｜可可校園 RPG 探險：https://yaomi-teacher.github.io/math-classes/campus.html
- 📚 模式二｜分年級闖關清單：https://yaomi-teacher.github.io/math-classes/list.html
- 🧭 開發方式與核心設計原則（採用 [LazyOS v4.2](https://github.com/seasu/lazyos)＋Mobile-First 直式優先規範）：詳見 [`AGENTS.md`](./AGENTS.md)
- ✉️ 聯絡老師：姚老師（`yaomi7301@gmail.com`）

## 年級與單元總覽（共 15 單元）

### 🌱 低年級（3 單元）
1. **分數＿低年級 1｜分數探險樂園**（平分概念、蛋糕平分、雞蛋農場、比大小）
2. **分數＿低年級 2｜可可烘焙屋開張！**（互動點擊烘焙分數訂單與湊滿 1 個蛋糕）
3. **小數＿低年級｜可可量尺與一位小數**（十格條認識 0.1、滿十進一與一位小數比大小）

### 🌿 中年級（6 單元）
4. **資優動腦＿中年級｜可可數學探險屋**（點點金字塔、數正方形、火柴棒三角形、箭頭規律、數列、兄弟時光機、三數密碼鎖）
5. **分數＿中年級 1｜假分數與帶分數變身**（真/假/帶分數辨認與互換）
6. **分數＿中年級 2｜同分母加減與等值分數**（同分母進退位加減、互動分數條等值探索）
7. **小數＿中年級 1｜二位小數與百格板**（百格板 0.01、百分位與破解 0.3 vs 0.29 陷阱）
8. **小數＿中年級 2｜小數加減法與生活應用**（小數點對齊、二位小數進退位加減與找錢）
9. **周長 & 面積＿中年級｜圖形探險島**（互動方格板切換外圍周長與內部面積、反推邊長與 L 型面積）

### 🌳 高年級（6 單元）
10. **分數＿高年級 1｜約分通分與異分母加減**（最簡分數約分、通分比大小、異分母加減）
11. **分數＿高年級 2｜分數乘除法大挑戰**（分數乘整數/分數、分數除法與應用題）
12. **小數＿高年級 1｜多位小數與小數點搬家**（千分位、互動 ×10/÷10 搬家機、單位換算與四捨五入）
13. **小數＿高年級 1-1｜小數乘法進階特訓**（小數乘小數定位、乘數與 1 大小關係判斷）
14. **小數＿高年級 2｜小數除法與餘數挑戰**（整數/小數除小數、分裝求商與餘數小數點陷阱）
15. **面積＿高年級｜面積大師 Level 2**（互動割補實驗：三角形、平行四邊形、梯形面積與反推高）

## 使用分析與行為追蹤

全站透過共用腳本 `assets/site-version.js` 整合以下兩套免費、免架後端的分析工具，並限定**僅在正式網域（`yaomi-teacher.github.io`）啟用**，本機預覽與測試流量不會污染報表；校園內嵌答題視窗會將事件轉交外層頁，避免重複計算瀏覽量：

- **Umami Cloud（流量與學習事件統計，無 Cookie、不蒐集個資）**：https://cloud.umami.is/
  - 網站設定：`yaomi-teacher.github.io`（`data-website-id: 62985d3d-5543-409e-beed-da5ba14181d7`）
  - 追蹤事件：首頁模式選擇（`home_enter_mode`、`home_open_teacher`）、清單點單元（`list_open_unit`）、校園互動（`campus_open_dialog`、`campus_open_unit`、`campus_open_gate_game`、`campus_gate_unlocked`）、走失小貓救援（`kitten_rescue_open`、`kitten_rescue_hint`、`kitten_rescue_wrong`、`kitten_rescued`）、各題作答與提示（`question_correct`、`question_wrong`、`question_hint`、`unit_complete`）。
- **Microsoft Clarity（點擊熱圖與匿名操作回放）**：https://clarity.microsoft.com/
  - 專案 ID：`zr8ty0jubm`（同步接收上述自訂事件名稱，可依事件篩選錄影片段）。

