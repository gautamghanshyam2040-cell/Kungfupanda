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

function mesh(geo, material, parent, pos, scale) {
  const p = pos || new Array(0, 0, 0);
  const s = scale || new Array(1, 1, 1);
  const o = new THREE.Mesh(geo, material);
  o.position.set(p[0], p[1], p[2]);
  o.scale.set(s[0], s[1], s[2]);
  o.castShadow = true;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}

function group(parent, pos) {
  const p = pos || new Array(0, 0, 0);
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
  const pts = new Array();
  for (let i = 0; i < 240; i++) {
    pts.push((Math.random() - 0.5) * 35, Math.random() * 9, (Math.random() - 0.5) * 34);
  }
  dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: 0xffdf9c, size: 0.055, transparent: true, opacity: 0.55 })
  );
  scene.add(dust);

  return { dust };
}

function createPanda() {
  const root = group(scene, [0, 0, 3.0]);
  const rig = group(root);

  const legs = new Array();
  for (const x of [-0.34, 0.34]) {
    const leg = group(rig, [x, 0.48, 0]);
    sphere(leg, mats.black, [0, -0.17, 0], [0.27, 0.43, 0.3]);
    sphere(leg, mats.black, [0, -0.43, -0.17], [0.32, 0.18, 0.43]);
    legs.push(leg);
  }

  sphere(rig, mats.fur, [0, 1.15, 0], [0.72, 0.83, 0.53]);
  sphere(rig, mats.cream, [0, 1.08, -0.43], [0.49, 0.59, 0.16]);

  const sash = mesh(new THREE.TorusGeometry(0.55, 0.085, 12, 48), mats.cloth, rig, [0, 0.86, 0]);
  sash.rotation.x = Math.PI / 2;
  box(rig, mats.gold, [0, 0.88, -0.56], [0.24, 0.19, 0.08]);

  const arms = new Array();
  for (const x of [-0.73, 0.73]) {
    const arm = group(rig, [x, 1.55, 0]);
    const upper = sphere(arm, mats.black, [0, -0.24, 0], [0.24, 0.48, 0.26]);
    const fore = sphere(arm, mats.fur, [0, -0.65, -0.04], [0.22, 0.36, 0.23]);
    const fist = sphere(arm, mats.black, [0, -0.94, -0.12], [0.25, 0.22, 0.24]);
    const wrap = mesh(new THREE.TorusGeometry(0.22, 0.055, 8, 24), mats.gold, arm, [0, -0.69, -0.04]);
    wrap.rotation.x = Math.PI / 2;
    arms.push({ arm, upper, fore, fist, side: Math.sign(x) });
  }

  const head = group(rig, [0, 2.18, -0.02]);
  sphere(head, mats.fur, [0, 0, 0], [0.72, 0.68, 0.62]);

  for (const x of [-0.56, 0.56]) {
    sphere(head, mats.black, [x, 0.48, 0], [0.25, 0.27, 0.22]);
  }

  for (const x of [-0.29, 0.29]) {
    const patch = sphere(head, mats.black, [x, 0.08, -0.53], [0.24, 0.31, 0.12]);
    patch.rotation.z = x < 0 ? -0.35 : 0.35;
    sphere(head, mat(0xfff6df), [x, 0.11, -0.635], [0.105, 0.13, 0.035]);
    sphere(head, mats.black, [x, 0.105, -0.67], [0.052, 0.075, 0.025]);
  }

  sphere(head, mats.black, [0, -0.2, -0.59], [0.18, 0.12, 0.11]);
  const mouth = mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 24, Math.PI), mats.black, head, [0, -0.34, -0.55]);
  mouth.rotation.z = Math.PI;

  for (const x of [-0.3, 0.3]) {
    const brow = box(head, mats.black, [x, 0.32, -0.61], [0.23, 0.07, 0.06]);
    brow.rotation.z = x < 0 ? -0.2 : 0.2;
  }

  const tuft = mesh(new THREE.ConeGeometry(0.14, 0.36, 8), mats.fur, head, [0, 0.67, 0.05]);
  tuft.rotation.z = -0.2;

  return {
    root,
    rig,
    head,
    arms,
    legs,
    health: 100,
    energy: 0,
    attack: 0,
    attackTotal: 0,
    attackType: 'punch',
    block: false,
    hitFlash: 0,
  };
}

function createBoss() {
  const root = group(scene, [0, 0, -4.0]);
  const rig = group(root);
  const fur = mat(0x63707c);
  const armor = mat(0x252b35);
  const steel = mat(0x9ca6a9, 0.3, 0.65);
  const eye = mat(0xffd18b, 0.3);

  sphere(rig, fur, [0, 1.1, 0], [0.68, 0.85, 0.48]);
  sphere(rig, armor, [0, 0.65, -0.03], [0.72, 0.28, 0.53]);

  for (const x of [-0.33, 0.33]) {
    sphere(rig, fur, [x, 0.45, 0], [0.27, 0.42, 0.28]);
    sphere(rig, armor, [x, 0.19, -0.16], [0.3, 0.17, 0.4]);
  }

  const head = group(rig, [0, 2.12, 0]);
  sphere(head, fur, [0, 0, 0], [0.63, 0.58, 0.54]);

  for (const x of [-0.47, 0.47]) {
    const ear = mesh(head, new THREE.ConeGeometry(0.16, 0.7, 8), fur, [x, 0.48, 0]);
    ear.rotation.z = x < 0 ? 0.55 : -0.55;
  }

  for (const x of [-0.24, 0.24]) {
    sphere(head, armor, [x, 0.04, -0.48], [0.19, 0.25, 0.1]);
    sphere(head, eye, [x, 0.06, -0.56], [0.055, 0.07, 0.025]);
  }

  sphere(head, mat(0x20252b), [0, -0.22, -0.52], [0.17, 0.1, 0.08]);

  const arms = new Array();
  for (const x of [-0.75, 0.75]) {
    const a = group(rig, [x, 1.5, 0]);
    sphere(a, fur, [0, -0.28, 0], [0.25, 0.49, 0.27]);
    sphere(a, fur, [0, -0.7, -0.05], [0.25, 0.32, 0.24]);
    sphere(a, armor, [0, -0.93, -0.12], [0.27, 0.22, 0.25]);
    arms.push(a);
  }

  for (const x of [-0.35, 0.35]) {
    const spike = mesh(rig, new THREE.ConeGeometry(0.12, 0.6, 7), steel, [x, 1.8, 0.38]);
    spike.rotation.x = -0.5;
  }

  return {
    root,
    rig,
    head,
    arms,
    health: 100,
    attack: 0,
    hitFlash: 0,
    styleMaterials: { fur, armor, steel, eye },
    styleIndex: 0,
  };
}

const arena = makeArena();
const hero = createPanda();
let boss = createBoss();

boss.root.rotation.y = Math.PI;

let round = 0;
let paused = false;
let ended = false;
let heroHealth = 100;
let energy = 0;
let level = 1;
let comboCount = 0;
let comboTimer = 0;

const rounds = [
  { name: 'THE SNOW LEOPARD', boss: 'TAI LUNG', power: 'JADE FIST', desc: 'A master of ruthless pressure.' },
  { name: 'THE PEACOCK', boss: 'LORD SHEN', power: 'CHI DODGE', desc: 'A cunning enemy with swift strikes.' },
  { name: 'THE SPIRIT WARRIOR', boss: 'KAI', power: 'DRAGON CHI', desc: 'An ancient warlord of immense strength.' },
];

const loader = document.querySelector('#loader, .loader, #loading');
if (loader) loader.style.display = 'none';

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  if (!paused && !ended) {
    hero.rig.position.y = Math.sin(elapsed * 3) * 0.03;
    boss.rig.position.y = Math.sin(elapsed * 2.5 + 1) * 0.03;
    arena.dust.rotation.y = elapsed * 0.02;
  }

  renderer.render(scene, camera);
}

animate();
