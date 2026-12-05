KUNG FU WARRIOR - RISE OF THE DRAGON (Browser prototype)

FILES
- index.html : game page
- style.css  : interface and mobile controls
- game.js    : 3D game logic (Three.js)

RUN LOCALLY
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Use the Live Server extension and open index.html.
   (Because game.js imports Three.js as an ES module, use a local web server; do not double-click index.html.)

PUBLISH WITH GITHUB PAGES
1. Create a new PUBLIC GitHub repository, e.g. kung-fu-warrior-game.
2. Upload index.html, style.css, game.js and this README.txt to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment choose Deploy from a branch.
5. Choose branch main and folder /(root), then Save.
6. Wait for GitHub Pages to publish. Open the Pages URL shown there in Chrome.

IMPORTANT
- The game loads Three.js from jsDelivr CDN, so internet access is required when playing.
- This is an early playable prototype with original placeholder-style 3D characters, not official movie assets.
- This is a single-player game. It has five boss stages and touch + keyboard controls.
- For a public release, use original characters/artwork or obtain rights to any copyrighted Kung Fu Panda names, characters, music and assets.
