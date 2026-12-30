# Dark 3-Step Gated Link Directory

A sleek dark-mode, mobile-first 3-step gated link directory template inspired by the single-column obsidian + crimson layout.

## Gate Flow (All 3 Steps Required — No Skip)
1. **01 — Confirm you're 18+**
2. **02 — Paste the X post link** from `@x2astall` (or lock to one specific post URL in `CONFIG.requiredPostUrl`)
3. **03 — Follow `@x2astall` on X** *(mandatory — Skip button removed)*

Until all 3 steps are completed (`3 of 3 complete`), every row in the directory stays `LOCKED` and URLs are not rendered into the DOM.

## Customize
Edit `CONFIG` and `SITES` at the top of `app.js`:
- `CONFIG.xHandle` / `CONFIG.xProfileUrl` — default `@x2astall` (`https://x.com/x2astall`).
- `CONFIG.requiredPostUrl` — paste an exact post URL to require that one post, or leave `""` to accept any post from `xHandle`.
- `SITES` — replace the 34 placeholder entries (`name` and `url`) with your own links and category labels.
