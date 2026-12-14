# Hara Game

This branch keeps the latest game application as editable source files at the repository root. Vercel builds those files directly into `dist/`; the build no longer decodes the Base64 deployment archive or appends a second responsive stylesheet.

## Files

- `index.html` — current game interface and dialog markup
- `style.css` — component and visual styles
- `responsive.css` — mobile-first layout, breakpoints, safe-area and dialog rules
- `script.js` — existing game logic, questions, scoring and storage behavior
- `build.sh` — copies the source into `dist/` and checks the required assets

Run `bash build.sh` from the repository root to create a deployable `dist/` directory.

