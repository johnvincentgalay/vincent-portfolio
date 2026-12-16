# Verification strategy

Run the commands in [README](../README.md) from a clean install. Use the production build for all browser checks. The Playwright server uses strict loopback port 4173. Its Vite preview runs independently of stale preview PID locks left by ephemeral Linux runners.

## M1 local results

Node 24.22.3, npm 11.19.1, Playwright 1.66.0 and system Chromium 156.0.8078.79 on Linux.

| Command | Observed result |
| --- | --- |
| `npm ci` and `npm audit` | Clean install, 0 known vulnerabilities reported |
| `npm run typecheck` and `npm run lint` | Passed |
| `npm test` | 5 passed covering unique item links and assets, categories, filter fallback, wraparound and invalid links |
| `npm run build` | Passed checks for types, bundle, known withheld terms and size budgets. Two bundler warnings about Lucide’s client directives in this client-only build. |
| `CHROMIUM_PATH=/usr/bin/chromium npm run test:browser` | 14 passed, including 7 viewport checks, touch emulation, dialogs, keyboard control, filter behavior, history and direct URLs |
| axe via Playwright | No violations reported across 7 routes at 390px and 1440px and both dialogs |

The first browser run had 11 passes and three failures. Accessible slot names omitted the printed number and dismissing a dialog could lose focus. Including the number in the button label and letting the native dialog close before unmounting fixed the issues. All three passed on targeted rerun, then the full suite passed.

Playwright saves full-page captures under `test-results/` at 320, 375, 390, 768, 1024, 1440 and 1920px. Inspect the results for clipping, selection clarity and content order, then retain only useful review images [outside the app](../design/prototypes/README.md). Additional manual checks must include real devices, screen readers, zoom and other browsers. No hosted CI run is claimed.

## Performance

The build caps gzip JavaScript at 120 KiB and gzip CSS at 20 KiB. It caps all WebP variants on disk at 500 KiB. M1 measured 77, 6 and 451 KiB respectively, rounded up. Investigate regressions before raising a budget.

Lighthouse 13.8.0 on the local production homepage using the default simulated mobile profile measured 98 performance, 100 accessibility and 66 SEO. The performance result rose from 88 after responsive image work. The final run reported 247 KiB transferred, 2.2s largest contentful paint, 80ms total blocking time and 0.027 layout shift. Scores vary with hardware. The SEO target of 95 remains unmet because the review build deliberately prevents indexing. Keep that protection until an approved release.

To repeat, run the local production preview and use Lighthouse with `--only-categories=performance,accessibility,seo` against its root URL. Record browser version and throttling. No score is a substitute for reviewing the content or interaction.
