# MX ISR & IMSS Net Salary

An offline-first Mexico payroll estimator (`data-region="MX"`, bilingual Spanish `es` / English `en`) that calculates SAT monthly ISR across the 11 progressive tiers (1.92%–35%), UMA-linked Subsidio para el Empleo, and IMSS employee quotas (Cuota Obrera) down to the exact centavo.

- **Public directory**: [TaiOne Web Apps](https://peterkuo.github.io/webApps/)
- **Release status**: `v001 · Beta`

## Features

- **2025 & 2026 SAT Anexo 8 RMF 11-tier ISR**: Supports monthly (30.4d), biweekly (15d), and weekly (7d) pay periods per LISR Art. 96.
- **Subsidio para el Empleo (UMA-linked)**: Applies the statutory credit (2026: 15.02% monthly UMA = $535.65 MXN up to $11,492.66/mo; 2025: 13.80% = $474.65 MXN up to $10,171.00/mo) capped at ISR due.
- **IMSS Employee Quota (5 branches)**: Computes Excedente > 3 UMA (0.40%), Prestaciones en dinero (0.25%), Gastos médicos pensionados (0.375%), Invalidez y vida (0.625%), and RCV (1.125%) on SBC (capped at 25 UMA), with Art. 36 LSS ≤ 1 SMG exemption and General / ZLFN minimum wage zones.
- **Bidirectional calculation**: Gross → Net and Net → Gross integer-centavo solver with zero rounding drift (`gross - isrNet - imss === net`).
- **Offline, export & A4 print**: 100% local execution, UTF-8 BOM formula-safe CSV export, copyable summary, and clean A4 print sheet.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/mx-isr-neto/`. The request uses a fixed title and a random cache buster, excluding URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy; use **? → Check for updates and install** to upgrade it. Both modes use their last complete copy offline.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a fixed standalone HTML copy.

For iPhone and iPad, use Safari's Share menu → **Add to Home Screen**. For Android, open Chrome's menu → **Install** or **Add to Home screen**.

Automatic mode uses the browser's primary language (`es` or `en`), falling back to `en` when unsupported. Only the language choice and calculator settings are stored locally.

## Version history

Open Help (?) and expand **Version history** while online to open or download archived fixed versions in isolated tabs.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
