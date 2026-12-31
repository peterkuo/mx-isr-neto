# mx-isr-neto 專案知識庫

> 最後壓縮日期：2026-12-28
> 本檔為 `mx-isr-neto` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 為墨西哥正式受僱勞工與人資／外派人員提供離線、零上傳、可一鍵反推稅前／稅後與列出 11 級距及 IMSS 5 分項的實領薪資試算工具，填補當地常見線上試算頁滿版廣告與缺乏細節拆解的痛點。

### 🏛️ 不可動憲法原則
- 屬 `(A)` 類墨西哥硬法規地區限定工具（`data-region="MX"`）：`calc.js` 必導出標準 `LAW_META` 並以 `Date.UTC()` 檢核 `reviewDue`，跨年度顯示低調黃條但保持開放試算。
- 所有金額以整數分（centavos）運算，嚴守 `netCents + isrNetCents + imss.totalCents === grossCents` 零尾差守恆。
- 雙導流與極簡頂列：`#language` 與 `#share` 均收進「？」彈窗頂端，`#moreApps` 只放「？」底部，手機頂列維持單行 ≤ 56px。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-27`：「真人比評審團更貴。減少真人的介入」——出廠前須先在 AI 內部完成「硬防線全綠 ⇄ 獨立唯讀評審團 2.1 雙端截圖打分（≥ 90 分且零 P0/P1）」閉環。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **2026-12-28｜Subsidio para el Empleo（2025/2026 新制）與 1 月過渡口徑｜** 自 2024 年 5 月起 Subsidio 改為「月度 UMA × 法定百分比」的固定抵減額度（2026 年 2–12 月為 15.02% × $3,566.22 = $535.65，適用月課稅所得 ≤ $11,492.66；2025 年為 13.80% × $3,439.46 = $474.65，上限 $10,171.00），且**不可退現**（`applied = Math.min(isrGross, subsidio)`）。因每年 1 月在 INEGI 新 UMA 公布前有單月過渡率，本工具採該年度正式穩定率（2–12 月）作為全年基準，並於「？」法規說明註明。
- **2026-12-28｜Neto → Bruto 逆算於 Subsidio 斷崖區的雙解現象｜** 因稅前 $11,492.66（2026）處 Subsidio 從 $535.65 直接歸零且 Art. 36 LSS 在 1 SMG 處亦為階躍免扣，逆算對應淨薪區間可能出現兩個合法稅前解；二分求解器會收斂至滿足目標淨薪的最小可行稅前解並維持 ±1 分誤差內守恆。
- **2026-12-28｜IMSS 勞工自付額 5 分項與 CEAV 費率｜** 2023–2030 年 IMSS RCV 漸進調升僅調整**雇主負擔**，勞工端 `1.125%` 維持不變；5 分項合計最高可涵蓋 SBC 上限 25 UMA，且符合 LSS Art. 36 時（≤ 1 SMG）勞工端自動歸零（由雇主全額負擔）。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- **2026-12-28｜雙欄桌機＋三分頁手機＋置頂即時摘要｜** 桌機 `1280×800` 左輸入右明細（右側可切「Desglose / Tabla ISR」）達成 `shRatio = 1.00`；手機 `390×844` 在輸入頁頂端放精簡 `.mobile-summary` 並同步切換正逆算標籤，讓使用者輸入當下即見實領或所需稅前金額。

### 踩坑與解法（防重踩）
- **2026-12-28｜CSS cascade 蓋掉 `.mobile-summary { display: none; }`｜** `@media (min-width: 920px)` 若早於 `.card { display: grid; }` 宣告且同為單類選擇器，會被後方 `.card` 蓋回 `grid`；改用 `#panelCalc .mobile-summary { display: none; }` 提升特異性即根治。
- **2026-12-28｜`R161` 限縮 `[hidden]` 至 `@media screen` 導致列印外洩 `[hidden]` 橫幅｜** `.law-banner { display: flex; }` 在 `@media print` 順位晚於 UA 預設 `[hidden]` 規則，會將未過期的黃色警語印出；須於 `@media print` 明確補回 `[hidden] { display: none !important; }`（同時保留強制顯露的報表面板樣式） `[promote:global]`。
- **2026-12-28｜`new.mjs` 嵌套鎖與 `WEBAPP_LOCK_TOKEN`｜** 已預先 `lock.mjs acquire` 後呼叫 `new.mjs` 會因重複搶鎖逾時，須設定環境變數 `$env:WEBAPP_LOCK_TOKEN` 傳遞外層鎖憑證。
- **2027-01-01｜`calculator-kit` 純 DAG 實作非單調分段逆算（Art. 36 / Subsidio 斷崖）｜** 舊版 `calc.js` 單純二分搜尋假設單調，會在 Art. 36 LSS 與 Subsidio 斷崖區跳過較小的合法稅前解（`940000` 誤回 `981827`、`1080000` 誤回 `1206174`）；於 `descriptor.json` 採「非重疊 `net` 分段表＋線性插值估計（全 120 組合最大誤差 ±4 分）＋11 候選並行窗（`±5` 分）平衡選取」，在 `451` 節點／深度 `32` 內純 BigInt 根治並維持 `R236` 單倉獨立。另外 `agg.sum` / `agg.min` 的 `args` 須傳平坦陣列而非巢狀陣列；`lookup.range` 回傳字串時須以 `math.add(x, { int: "0" })` 轉為 BigInt 整數輸出以通過 R230 嚴格 `deepStrictEqual` `[promote:global]`。
- **2027-01-01｜`LAW_META.reviewDue` UTC 比對不可改為 `America/Mexico_City`｜** `verify.mjs` 以 `Date.UTC(2027,0,1)` / `Date.UTC(2027,0,2)` 邊界檢核；若套用時區偏移會導致 `2027-01-02T00:00Z` 仍誤判未過期。`calc.js` 保留 `Date.UTC()` 檢核並維持 `reviewDue: '2027-01-01'` 不順延。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- **2026-12-28｜不實作雇主端成本與 Infonavit 企業端計算／不採 XML CFDI 解析｜** 聚焦勞工實領核心 80/20 場景與隱私零上傳底線，避免首頁塞滿企業人事欄位破壞手機單手體驗。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-28`：v001 · Beta 出廠完成並通過評審團 2.1 第 2 輪複驗（94 / 100），待 GH 發布員建倉上架。
- `2027-01-01`：v003 · Beta 完成 A 軌 `calculator-kit` 同位取代（451 節點、17 Oracles、960+1,000 對拍零回歸並修正 11 例斷崖最小稅前解、`verify-calc-app --require-law-spec --smoke` 全綠、評審團 2.1 自評 94/100）。

## v002 反推限制

每期毛薪搜尋上限為工具自訂的一億 MXN。沿用同年度、區域與薪期正推求上限。超出即停列金額與匯出，不改稅表。分位回代容許 1 centavo。金額接受小數點兩位及正確千分組，拒絕含糊逗號。

```knowledge-links
{"app":"mx-isr-neto","domain":"財務／稅務／法規試算","secondary":["薪資"],"families":["docs/KNOWLEDGE-CALC-FINANCE.md"],"links":[]}
```
