# BOOX Learning Hub v0.1.0
Independent bilingual offline-first E Ink learning PWA. Not affiliated with ONYX BOOX.

Run `python3 -m http.server 8000` and open http://localhost:8000. Open online once before offline use. Data is stored locally in browser localStorage, unencrypted; export backups regularly. No analytics, accounts or external runtime dependencies. Hosting may log requests.

Tests: `node --test tests/*.test.mjs` and `node --check app.mjs && node --check sw.js`.

Pages: Settings > Pages > Source > GitHub Actions. Run CI and Pages. Release only after checks pass. Hardware and offline browser tests remain required.

Roadmap: v0.2 graded reader, licensed offline dictionary, grammar; v0.3 library and knowledge base; v0.4 optional AI and speech. MIT license.
