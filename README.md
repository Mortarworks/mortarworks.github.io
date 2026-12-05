# mortarworks.github.io

The Mortarworks website: guides for Natop's WoW Forever addons and tools.

- Pages are Markdown in `src\` (one folder per project, menus in `src\nav.json`).
- `npm install`, then `node build.js` builds them into `docs\`, which GitHub Pages serves as it is.
- `node build.js --serve` builds, serves http://127.0.0.1:8795/ and rebuilds when `src\` changes. It also checks every local link and picture.
