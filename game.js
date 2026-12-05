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
