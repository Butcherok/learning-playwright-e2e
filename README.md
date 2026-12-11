# Learning project: Playwright E2E tests

Learning project, not client work. A small demo bakery page (`app/index.html`, plain HTML/JS) is tested with Playwright + TypeScript.

- 9 scenarios in `tests/order.spec.ts`, run on desktop Chrome and a mobile viewport (Pixel 7).
- CI: `.github/workflows/e2e.yml` (GitHub Actions, report uploaded as artifact).
- Report snapshot and demo: `docs/` (GitHub Pages).

## Run
```
npm install
npx playwright install chromium
npm test
npm run report
```
Not covered: Firefox/WebKit, visual regression, real backend, auth, payments.
