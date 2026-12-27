# BOOX Learning Hub v0.1.0
Independent bilingual offline-first E Ink PWA. Not affiliated with ONYX BOOX.

Run `python3 -m http.server 8000` and open http://localhost:8000. Open once online before offline use. Data stays in localStorage, unencrypted; export regularly. No analytics, accounts or external runtime dependencies. Hosting may log requests.

Tests: `node --test tests/*.test.mjs` and `node --check app.mjs && node --check sw.js`. Device and offline browser tests remain required.

Pages: Settings > Pages > Source > GitHub Actions. Then Actions > Deploy Pages > Run workflow (main). Pushes to main now trigger automatic deployment; manual dispatch remains available. CI is independent; skipped deployment is not a successful release. Release only after CI, deployment and device smoke tests pass.

Roadmap: v0.2 graded reader, licensed offline dictionary, grammar; v0.3 library and knowledge base; v0.4 optional AI and speech. MIT license.

## Release checklist
- CI passes on release commit; Pages deployment succeeds and URL serves the app.
- On BOOX/Android: load online, reload offline, create/review card, write journal, switch language, export/import backup and reload to verify persistence.
- Verify installability on target browser, readable contrast, touch targets and no unexpected network requests.
- Known limitations: unencrypted localStorage, no physical-button integration. GitHub Pages activation requires administrator configuration.

## Browser testing
Run python3 scripts/icons.py, npm install, npx playwright install chromium, npm run test:browser. Chromium tests cover offline reload, persistence, language, cards and backup. This is not physical BOOX testing. PNG icons are generated deterministically during CI and deployment. Playwright is dev-only; no runtime network dependency. Checkout/setup-node moved to v5; Pages actions retained pending compatibility review. Dependency lockfile not yet committed.

## CI compatibility and dependency audit
CI uses Ubuntu 24.04 explicitly after Ubuntu 26.04 failed with Playwright 1.51.1. Playwright updated to 1.56.1 as a compatibility/security baseline, not a claim of latest version. npm audit gates high/critical advisories; generated lockfile is uploaded for review and subsequent commit. Until committed, installs are not fully reproducible. Unit tests run before browser setup. Physical device testing remains required.
