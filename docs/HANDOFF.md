# mx-isr-neto 接手紀錄

## 專案定位與發布狀態

- **顯示名稱**：MX ISR & IMSS Net Salary（中文：墨西哥 ISR 與 IMSS 薪資實領）
- **地區分類**：`(A)` 類硬法規地區限定（`data-region="MX"`，Mexico）
- **版本狀態**：`v001 · Beta`（`version.js` = `v001`，頁首純文字 `v001 · Beta by TaiOne`）
- **遠端與發布狀態**：已完成乾淨本機 `git commit`、登記 Local `catalog.mjs` 與釋放鎖；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**（依 2026-12-27 單線解耦原則，未執行 `gh repo create` 或 `git push`）。

## 驗收與評審團 2.1 紀錄（2026-12-28）

- **評審團 2.1 最終分數**：**94 / 100**（第 1 輪 88 分抓出 3 項 P1 → 局部修繕後第 2 輪複驗 **94 / 100**，零 P0/P1，合規底線 R105/R110/R099/R053/R127/R130/R132/R161/R170/R190 全綠）。
- **自動化硬防線**：
  - `node tools/prepare-preview.mjs`：產生 `v001` 與同步 `offline.html`。
  - `node --test tools/verify.mjs`：**20 / 20 PASS**（含 `LAW_META`、`Date.UTC()` `reviewDue` 判定、2025/2026 11 級距 ISR、Subsidio para el Empleo、IMSS 5 分項、25 UMA 上限、Art. 36 LSS、整數分守恆、逆算求解、`R127`、`R190` CSV BOM、18 語 `directory-names.json`、SW 與離線白名單）。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs mx-isr-neto --strict`：**0 error(s), 0 warn(s)**。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs mx-isr-neto`：**8 / 8 gates PASS**。
- **雙端實機量測（無頭 Edge CDP）**：
  - 桌機 `1280×800`：`shRatio = 1.00`、`headerHeight = 44px`、無水平溢位、雙欄一屏收盡。
  - 手機 `390×844`：頂列 `48px`（`≤ 56px`）、計算頁 `shRatio = 1.00`、明細頁 `shRatio = 1.20`（`≤ 1.6`）、`Neto → Bruto` 置頂摘要正確顯示逆算稅前金額、列印 `@media print` 實測 `#lawReviewBanner[hidden]` 維持隱藏。

## 公開清單 18 語系一句話自然簡介草稿（R040）

- `en`: Calculate Mexico SAT monthly ISR (11 tiers), UMA-linked Subsidio para el Empleo, and IMSS employee net pay offline.
- `zh-TW`: 墨西哥專屬薪資試算：支援 2025–2026 SAT 11 級距 ISR、就業補貼與 IMSS 勞工自付額，離線精算實領月薪。
- `zh-CN`: 墨西哥专属薪资试算：支持 2025–2026 SAT 11 级距 ISR、就业补贴与 IMSS 员工扣款，离线精算实发工资。
- `ja`: メキシコ SAT 11段階 ISR・雇用補助金・IMSS 従業員負担をオフラインで試算し、手取り給与を算出します。
- `ko`: 멕시코 SAT 11단계 ISR·고용보조금·IMSS 근로자 부담금을 오프라인으로 계산해 실수령액을 확인하세요.
- `es`: Calcula en México tu sueldo neto con la tarifa ISR de 11 tramos del SAT, Subsidio al Empleo y cuota obrera IMSS sin conexión.
- `pt`: Calcule no México o salário líquido com a tabela ISR de 11 faixas do SAT, Subsídio ao Emprego e cota IMSS offline.
- `fr`: Calculez au Mexique votre salaire net avec le barème ISR à 11 tranches du SAT, la subvention UMA et la cotisation IMSS hors ligne.
- `de`: Berechnen Sie für Mexiko Nettolohn, 11-stufige SAT-ISR-Tabelle, Beschäftigungszuschuss und IMSS-Arbeitnehmerbeitrag offline.
- `it`: Calcola in Messico lo stipendio netto con tariffa ISR SAT a 11 scaglioni, sussidio all'impiego e quota IMSS offline.
- `ru`: Рассчитайте чистую зарплату в Мексике с 11-ступенчатым ISR SAT, субсидией UMA и взносами IMSS офлайн.
- `tr`: Meksika için 11 kademeli SAT ISR tarifesi, istihdam sübvansiyonu ve IMSS işçi kesintisi ile net maaşı çevrimdışı hesaplayın.
- `ar`: احسب صافي الراتب في المكسيك وفق جدول ISR ذي 11 شريحة من SAT ودعم التوظيف واشتراكات IMSS دون اتصال.
- `hi`: मेक्सिको के लिए 11-स्तरीय SAT ISR, रोजगार सब्सिडी और IMSS कर्मचारी कटौती के साथ शुद्ध वेतन ऑफ़लाइन गणना करें।
- `bn`: মেক্সিকোর জন্য ১১-স্তরের SAT ISR, কর্মসংস্থান ভর্তুকি ও IMSS কর্মী কর্তনসহ নিট বেতন অফলাইনে হিসাব করুন।
- `id`: Hitung gaji bersih Meksiko dengan tarif ISR 11 tingkat SAT, subsidi kerja UMA, dan iuran IMSS karyawan secara luring.
- `vi`: Tính lương thực nhận tại Mexico theo biểu thuế ISR 11 bậc của SAT, trợ cấp việc làm và khấu trừ IMSS ngoại tuyến.
- `th`: คำนวณเงินเดือนสุทธิเม็กซิโกตามตาราง ISR 11 ขั้นของ SAT เงินอุดหนุน UMA และประกันสังคม IMSS แบบออฟไลน์

## 後續待辦（摘除 Beta 轉正時）

- 補齊 `locales.js` 全部 18 語系 UI 文案（目前依 `(A)` 類 Beta 豁免雙語 `[es, en]`）。
- 每年 12 月底／1 月底追蹤 SAT Anexo 8 RMF、INEGI UMA（2 月生效）與 CONASAMI SMG 公告並更新 `calc.js` `YEAR_PARAMS` 與 `LAW_META.reviewDue`。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T01:10:41.268Z
- **GitHub 儲存庫**：https://github.com/peterkuo/mx-isr-neto（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/mx-isr-neto/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs mx-isr-neto --sync --queue` 投遞至 `webApps` 待合批收錄。

## v002 反推

超上限顯示當期最大實領並停用複製、CSV、列印。驗證見 tools/verify.mjs。預設 2026 月薪可達 65,013,054.89 MXN，高一分即停止。
