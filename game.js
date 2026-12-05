<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kung Fu Panda 3D Arena</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; }
    body { overflow: hidden; background: #1a2420; font-family: system-ui, sans-serif; color: #fff6df; }
    #world { display: block; width: 100vw; height: 100vh; }

    #hud {
      position: fixed; inset: 0; pointer-events: none;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 20px 28px;
    }
    .top-bar { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; }
    .fighter-box { width: 36%; max-width: 380px; }
    .fighter-box.boss { text-align: right; }
    .fighter-name { font-weight: 800; font-size: 15px; letter-spacing: 1px; text-shadow: 0 2px 6px rgba(0,0,0,0.8); margin-bottom: 6px; }
    .bar-bg {
      height: 16px; background: rgba(15, 22, 20, 0.8);
      border: 2px solid #d8a84f; border-radius: 999px; overflow: hidden;
    }
    .bar-fill { height: 100%; width: 100%; transition: width 0.15s ease-out; }
    #hero-hp { background: linear-gradient(90deg, #3da37a, #6ce0b0); }
    #boss-hp { background: linear-gradient(90deg, #e05348, #9f3435); float: right; }

    .energy-wrap { margin-top: 6px; height: 9px; background: rgba(15, 22, 20, 0.7); border: 1px solid #4db5a0; border-radius: 999px; overflow: hidden; }
    #hero-energy { height: 100%; width: 0%; background: linear-gradient(90deg, #2d9c88, #7efce2); transition: width 0.15s; }

    .round-center { text-align: center; text-shadow: 0 2px 10px rgba(0,0,0,0.8); }
    #round-title { font-size: 13px; color: #ffd98e; font-weight: 700; }
    #round-sub { font-size: 20px; font-weight: 900; }
    #combo-text { margin-top: 6px; font-size: 18px; font-weight: 900; color: #7efce2; opacity: 0; }

    .controls-hint {
      background: rgba(18, 26, 23, 0.78); border: 1px solid rgba(216, 168, 79, 0.5);
      padding: 10px 14px; border-radius: 10px; font-size: 13px; width: fit-content;
    }
    kbd {
      background: #2b3a34; border: 1px solid #d8a84f; border-radius: 4px;
      padding: 1px 6px; font-weight: 700; color: #ffe3b2;
    }
    #status-banner {
      position: fixed; top: 45%; left: 50%; transform: translate(-50%, -50%);
      text-align: center; pointer-events: auto;
      background: rgba(16, 24, 21, 0.92); border: 2px solid #d8a84f;
      padding: 24px 36px; border-radius: 16px; display: none;
    }
    #status-banner h1 { font-size: 30px; color: #ffd98e; margin-bottom: 8px; }
    #status-banner p { font-size: 15px; margin-bottom: 18px; }
    #restart-btn {
      background: #d8a84f; color: #171d20; border: none; padding: 10px 24px;
      font-size: 15px; font-weight: 800; border-radius: 8px; cursor: pointer;
    }
  </style>
</head>
<body>
  <canvas id="world"></canvas>

  <div id="hud">
    <div class="top-bar">
      <div class="fighter-box">
        <div class="fighter-name">DRAGON WARRIOR (PO)</div>
        <div class="bar-bg"><div id="hero-hp" class="bar-fill"></div></div>
        <div class="energy-wrap"><div id="hero-energy"></div></div>
      </div>

      <div class="round-center">
        <div id="round-title">ROUND 1 — THE SNOW LEOPARD</div>
        <div id="round-sub">TAI LUNG</div>
        <div id="combo-text">2 HIT COMBO!</div>
      </div>

      <div class="fighter-box boss">
        <div class="fighter-name" id="boss-label">TAI LUNG</div>
        <div class="bar-bg"><div id="boss-hp" class="bar-fill"></div></div>
      </div>
    </div>

    <div class="controls-hint">
      <kbd>J</kbd> / <kbd>Z</kbd> Punch (Mukka) &nbsp;|&nbsp;
      <kbd>K</kbd> / <kbd>X</kbd> Kick (Laat) &nbsp;|&nbsp;
      <kbd>L</kbd> / <kbd>Shift</kbd> Block (Bachav) &nbsp;|&nbsp;
      <kbd>Space</kbd> Chi Blast (100% Energy hone par)
    </div>
  </div>

  <div id="status-banner">
    <h1 id="banner-title">JEET GAYE!</h1>
    <p id="banner-desc">Aapne teeno dushmano ko hara diya!</p>
    <button id="restart-btn">PHIR SE KHELEIN</button>
  </div>

  <script type="module">
    // FIX 1: Sahi Three.js CDN link
    import * as THREE from 'https://jsdelivr.net';

    const canvas = document.querySelector('#world');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x91a99b);
    scene.fog = new THREE.FogExp2(0x91a99b, 0.012);

    const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 180);
    camera.position.set(0, 5.1, 10.8);
    camera.lookAt(0, 1.5, 0);

    scene.add(new THREE.HemisphereLight(0xe8f5ee, 0x5b493b, 2.0));
    const sun = new THREE.DirectionalLight(0xffe3b2, 3.1);
    sun.position.set(-7, 13, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -18;
    sun.shadow.camera.right = 18;
    sun.shadow.camera.top = 18;
    sun.shadow.camera.bottom = -18;
    sun.shadow.bias = -0.00025;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x9bd8d0, 1.25);
    fill.position.set(8, 6, -8);
    scene.add(fill);

    const mat = (color, rough = 0.78, metal = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

    const mats = {
      fur: mat(0xf3eee2),
      black: mat(0x171d20),
      dark: mat(0x222b2a),
      skin: mat(0x4a3027),
      cream: mat(0xffe9c8),
      cloth: mat(0x9b392d),
      gold: mat(0xd8a84f, 0.36, 0.55),
      jade: mat(0x4db5a0, 0.28, 0.25),
      wood: mat(0x64452e),
      stone: mat(0x78877d),
      leaf: mat(0x365d48),
      red: mat(0x9f3435),
    };

    // FIX 2: Default position [0,0,0] aur scale [1,1,1] ko sahi se define kiya
    function mesh(geo, material, parent, pos, scale) {
      const p = pos ||;
      const s = scale ||;
      const o = new THREE.Mesh(geo, material);
      o.position.set(p[0], p[1], p[2]);
      o.scale.set(s[0], s[1], s[2]);
      o.castShadow = true;
      o.receiveShadow = true;
      parent.add(o);
      return o;
    }

    function group(parent, pos) {
      const p = pos ||;
      const g = new THREE.Group();
      g.position.set(p[0], p[1], p[2]);
      parent.add(g);
      return g;
    }

    function sphere(parent, m, p, s) {
      return mesh(new THREE.SphereGeometry(1, 32, 24), m, parent, p, s);
    }

    function box(parent, m, p, s) {
      return mesh(new THREE.BoxGeometry(s[0], s[1], s[2]), m, parent, p);
    }

    function cylinder(parent, m, p, r1, r2, h) {
      return mesh(new THREE.CylinderGeometry(r1, r2, h, 24), m, parent, p);
    }

    function makeArena() {
      const floor = mesh(new THREE.CircleGeometry(15, 96), mat(0x827c69), scene, [0, -0.12, 0]);
      floor.rotation.x = -Math.PI / 2;
      const disk = mesh(new THREE.CircleGeometry(7.5, 96), mat(0xb9a47c), scene, [0, -0.095, 0]);
      disk.rotation.x = -Math.PI / 2;
      const ring = mesh(new THREE.RingGeometry(6.9, 7.12, 96), mats.gold, scene, [0, -0.075, 0]);
      ring.rotation.x = -Math.PI / 2;

      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const p = group(scene, [Math.cos(a) * 7.02, -0.05, Math.sin(a) * 7.02]);
        mesh(new THREE.BoxGeometry(0.11, 0.035, 0.11), mats.gold, p, [0, 0, 0]);
      }

      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI) / 12;
        const line = mesh(new THREE.BoxGeometry(0.035, 0.012, 14), mat(0x6b6d5f), scene, [0, -0.075, 0]);
        line.rotation.y = a;
      }

      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 5.2;
        const h = 5 + ((i * 7) % 5);
        const m = mesh(
          new THREE.ConeGeometry(4.5, h, 5),
          mat(i % 2 ? 0x526d65 : 0x62796c),
          scene,
          [x, h * 0.42, -23 - (i % 3) * 3]
        );
        m.rotation.y = i * 0.6;
      }

      const temple = group(scene, [0, 0, -13]);
      box(temple, mats.wood, [0, 2.1, 0], [13, 4.2, 1.2]);
      box(temple, mat(0x8e3d30), [0, 4.55, 0], [15, 0.32, 2]);
      const roof = mesh(new THREE.ConeGeometry(8.4, 2.2, 4), mat(0x293e3a), temple, [0, 5.65, 0]);
      roof.rotation.y = Math.PI / 4;
      roof.scale.z = 0.42;

      for (const x of [-5.4, -3.6, 3.6, 5.4]) {
        cylinder(temple, mat(0x4d3025), [x, 2.2, 0.7], 0.18, 0.18, 4.3);
        cylinder(temple, mats.gold, [x, 4.35, 0.7], 0.23, 0.23, 0.13);
      }

      for (const side of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const x = side * (9 + i * 0.9);
          const z = -4 - i * 4;
          cylinder(scene, mat(0x61764b), [x, 3, z], 0.09, 0.14, 6);
          for (let j = 0; j < 7; j++) {
            const leaf = sphere(
              scene,
              mats.leaf,
              [x + Math.sin(j * 3 + i) * 0.7, 4.2 + j * 0.32, z + Math.cos(j * 2) * 0.4],
              [0.16, 0.65, 0.12]
            );
            leaf.rotation.z = j % 2 ? -0.5 : 0.5;
          }
        }
      }

      for (const x of [-9, 9]) {
        cylinder(scene, mats.wood, [x, 2.1, -1], 0.09, 0.12, 4.2);
        const lamp = box(scene, mat(0xe4a84e, 0.3), [x, 3.65, -1], [0.65, 0.8, 0.65]);
        lamp.material.emissive = new THREE.Color(0x9b4815);
        lamp.material.emissiveIntensity = 0.35;
        mesh(new THREE.ConeGeometry(0.55, 0.35, 4), mats.dark, scene, [x, 4.22, -1]);
      }

      const dustGeo = new THREE.BufferGeometry();
      const pts = [];
      for (let i = 0; i < 240; i++) {
