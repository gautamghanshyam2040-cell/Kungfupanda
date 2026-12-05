DRAGON PANDA — RISE OF THE DRAGON (Web prototype)
=================================================

Files:
- index.html
- style.css
- game.js

Run locally:
1. Keep all three files in the same folder.
2. Use a local web server (recommended) because game.js uses JavaScript modules.
   With Python installed, open a terminal in this folder and run:
       python -m http.server 8000
3. Open http://localhost:8000 in Chrome.

Publish on GitHub Pages:
1. Create a public GitHub repository.
2. Upload index.html, style.css, game.js to the repository root.
3. Repository Settings > Pages > Deploy from a branch.
4. Select main and /(root), then Save.
5. Wait for the Pages URL to appear.

Controls:
PC: WASD / Arrow keys move, J punch, K kick, L block, Space Chi Blast, Esc pause.
Touch: on-screen directional pad and action buttons.

Notes:
- This is an original panda-warrior prototype with procedural 3D geometry.
- Three.js and Google Fonts load from CDNs, so an internet connection is required.
- The first version uses generated in-code character geometry, not film assets or captured animation.
- For public commercial release, use original characters and licensed assets.

PHASE 2 UPDATE:
- Added punch and kick pose animation with torso/limb motion.
- Added impact sparks and expanding shock ring effects.
- Added Chi Blast beam/orb visual effect.
- Added distinct color palettes for each boss round.
- Added enemy attack telegraph and hit impact particles.
