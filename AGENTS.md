# mx-isr-neto 專案規則

此為獨立的 GitHub Pages Web App（`(A)` 類墨西哥硬法規／稅務試算工具，`data-region="MX"`）。先讀全域指示指定的共用庫 `../webapp-kit/NEW-APP-PLAYBOOK.md` 與 `../webapp-kit/languages.md`、`../webapp-kit/docs/KNOWLEDGE-CALC-FINANCE.md`。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先，用繁體中文溝通。

## 分類依據與專案特有規範

- **地區與分類**：`(A)` 類硬法規地區限定 App，ISO 3166-1 alpha-2 `data-region="MX"`（Mexico）。核心綁定墨西哥 SAT Anexo 8 RMF 11 級距月度 ISR（2025/2026）、UMA 連動 Subsidio para el Empleo 法令、CONASAMI 最低工資（General / ZLFN）與 IMSS LSS 勞工自付額（含 Art. 36 LSS ≤ 1 SMG 免扣與 25 UMA SBC 上限）。
- **語系政策（`R127`）**：Beta 期採雙語 `[es, en]`（首選不支援時回退 `en`），`#language` 收折進「？」彈窗頂端，不置於 `<header>`；轉正式版摘除 `Beta` 時須補齊全 18 語系 UI。
- **法規常數（`R130`）**：`calc.js` 導出標準 `LAW_META`（`region: 'MX'`、`taxYear: '2025-2026'`、`reviewDue: '2027-01-01'`），以 `Date.UTC()` 比對過期並於 `#lawReviewBanner` 顯示低調黃色警示條（維持開放試算）；結果區緊鄰處與「？」內齊備免責三要素。
- **精算口徑**：所有金額以整數分（centavos）計算，確保 `netCents + isrNetCents + imss.totalCents === grossCents` 零尾差守恆；CSV 匯出帶 `\uFEFF` BOM 與公式注入跳脫（`R190`）；A4 列印於 `@media print` 完整呈現明細與 11 級距表且不外洩 `[hidden]` 警示條。
- **交接與收尾**：開工順序依 `README.md` → `docs/HANDOFF.md` → `docs/KNOWLEDGE.md`（第一、二層不可擅改）→ `docs/RIGHTS.md`。收尾／提交前必跑 `prepare-preview.mjs`、`verify.mjs`、`stability-lint.mjs --strict`、`stability-smoke.mjs`；新版本發布須保留歷史歸檔並核對 `tools/directory-names.json` 18 語系名稱。
