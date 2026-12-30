
import * as THREE from 'three';
import { part } from './world';

// ==========================================
// UMUMIY YORDAMCHI FUNKSIYALAR
// ==========================================

function limb(geo, color, x, y, z, len) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  pivot.add(part(geo, color, 0, -len / 2, 0));
  return pivot;
}

function sphere(parent, color, x, y, z, sx, sy, sz) {
  const mesh = part(
    new THREE.SphereGeometry(1, 24, 18),
    color, x, y, z
  );

  mesh.scale.set(sx, sy, sz);
  parent.add(mesh);
  return mesh;
}

function animalLeg(parent, legs, color, x, y, z, len, radius = 0.13) {
  const p = limb(
    new THREE.CylinderGeometry(radius * 0.75, radius, len, 12),
    color, x, y, z, len
  );

  parent.add(p);
  legs.push(p);
  return p;
}

// ==========================================
// KIYIK
// ==========================================

function makeDeer(g, legs) {
  const brown = 0x99602f;
  const dark = 0x51331d;
  const cream = 0xf0d8b2;

  sphere(g, brown, 0, 1.45, 0, 1, 0.48, 0.43);

  const neck = sphere(g, brown, 0.7, 1.9, 0, 0.32, 0.65, 0.3);
  neck.rotation.z = -0.35;

  sphere(g, brown, 1, 2.35, 0, 0.43, 0.4, 0.35);
  sphere(g, cream, 1.3, 2.18, 0, 0.27, 0.19, 0.24);
  sphere(g, 0x222222, 1.52, 2.22, 0, 0.08, 0.07, 0.09);

  [-1, 1].forEach(s => {
    sphere(g, 0xffffff, 1.12, 2.43, s * 0.29, 0.09, 0.09, 0.05);
    sphere(g, 0x111111, 1.15, 2.43, s * 0.32, 0.045, 0.05, 0.03);

    const ear = sphere(g, brown, 0.72, 2.62, s * 0.36, 0.13, 0.29, 0.11);
    ear.rotation.z = -0.5;

    const antler = new THREE.Group();
    antler.position.set(0.85, 2.65, s * 0.2);
    g.add(antler);

    const main = part(
      new THREE.CylinderGeometry(0.035, 0.055, 0.8, 8),
      dark, 0, 0.4, 0
    );
    main.rotation.z = -0.2;
    antler.add(main);

    const branch1 = part(
      new THREE.CylinderGeometry(0.025, 0.04, 0.42, 8),
      dark, 0.12, 0.55, 0
    );
    branch1.rotation.z = -0.9;
    antler.add(branch1);

    const branch2 = part(
      new THREE.CylinderGeometry(0.025, 0.04, 0.35, 8),
      dark, -0.08, 0.65, 0
    );
    branch2.rotation.z = 0.8;
    antler.add(branch2);
  });

  sphere(g, cream, -0.98, 1.65, 0, 0.2, 0.16, 0.17);

  animalLeg(g, legs, dark, 0.6, 1, 0.28, 1, 0.12);
  animalLeg(g, legs, dark, 0.6, 1, -0.28, 1, 0.12);
  animalLeg(g, legs, dark, -0.6, 1, 0.28, 1, 0.12);
  animalLeg(g, legs, dark, -0.6, 1, -0.28, 1, 0.12);
}

// ==========================================
// QUYON
// ==========================================

function makeRabbit(g, legs) {
  const white = 0xf4f1eb;
  const pink = 0xf3a6b5;

  sphere(g, white, -0.1, 0.7, 0, 0.65, 0.55, 0.48);
  sphere(g, white, 0.5, 1.1, 0, 0.42, 0.4, 0.38);
  sphere(g, white, 0.77, 0.9, 0, 0.22, 0.18, 0.24);
  sphere(g, 0xffffff, -0.72, 0.68, 0, 0.2, 0.2, 0.2);

  [-1, 1].forEach(s => {
    const ear = sphere(g, white, 0.4, 1.75, s * 0.2, 0.16, 0.62, 0.13);
    ear.rotation.z = -0.15;

    const inner = sphere(g, pink, 0.43, 1.75, s * 0.27, 0.08, 0.45, 0.04);
    inner.rotation.z = -0.15;

    sphere(g, 0x222222, 0.72, 1.18, s * 0.3, 0.06, 0.07, 0.045);
  });

  sphere(g, pink, 0.92, 1, 0, 0.09, 0.07, 0.09);

  animalLeg(g, legs, white, 0.35, 0.35, 0.25, 0.35, 0.16);
  animalLeg(g, legs, white, 0.35, 0.35, -0.25, 0.35, 0.16);
  animalLeg(g, legs, white, -0.35, 0.35, 0.25, 0.35, 0.16);
  animalLeg(g, legs, white, -0.35, 0.35, -0.25, 0.35, 0.16);

  g.userData.hop = true;
}

// ==========================================
// PINGVIN
// ==========================================

function makePenguin(g, legs) {
  const black = 0x20242c;
  const white = 0xffffff;
  const orange = 0xffa500;

  sphere(g, black, 0, 1.1, 0, 0.62, 1, 0.55);
  sphere(g, white, 0.2, 1, 0, 0.43, 0.85, 0.45);
  sphere(g, black, 0.05, 2, 0, 0.45, 0.43, 0.42);

  [-1, 1].forEach(s => {
    sphere(g, 0xffffff, 0.4, 2.1, s * 0.2, 0.1, 0.1, 0.08);
    sphere(g, 0x111111, 0.47, 2.1, s * 0.23, 0.05, 0.06, 0.04);

    const wing = sphere(g, black, -0.05, 1.15, s * 0.52, 0.16, 0.6, 0.2);
    wing.rotation.x = s * 0.2;
  });

  const beak = part(
    new THREE.ConeGeometry(0.13, 0.35, 12),
    orange, 0.52, 1.95, 0
  );
  beak.rotation.z = -Math.PI / 2;
  g.add(beak);

  animalLeg(g, legs, orange, 0, 0.3, 0.2, 0.3, 0.17);
  animalLeg(g, legs, orange, 0, 0.3, -0.2, 0.3, 0.17);
}

// ==========================================
// OQ AYIQ
// ==========================================

function makeBear(g, legs) {
  const white = 0xf0eee9;
  const dark = 0x222222;

  sphere(g, white, 0, 1.2, 0, 1, 0.75, 0.65);
  sphere(g, white, 0.85, 1.85, 0, 0.58, 0.58, 0.52);
  sphere(g, white, 1.3, 1.65, 0, 0.32, 0.27, 0.32);
  sphere(g, dark, 1.56, 1.75, 0, 0.12, 0.1, 0.14);

  [-1, 1].forEach(s => {
    sphere(g, dark, 1, 1.98, s * 0.35, 0.06, 0.07, 0.05);
    sphere(g, white, 0.58, 2.32, s * 0.38, 0.2, 0.2, 0.18);
    sphere(g, 0xd4b7a0, 0.62, 2.33, s * 0.43, 0.1, 0.1, 0.08);
  });

  animalLeg(g, legs, white, 0.65, 0.65, 0.4, 0.65, 0.3);
  animalLeg(g, legs, white, 0.65, 0.65, -0.4, 0.65, 0.3);
  animalLeg(g, legs, white, -0.65, 0.65, 0.4, 0.65, 0.3);
  animalLeg(g, legs, white, -0.65, 0.65, -0.4, 0.65, 0.3);
}

// ==========================================
// HAYVON YARATISH
// ==========================================

export function makeLivingAnimal(type) {
  const g = new THREE.Group();
  const legs = [];

  g.userData.type = type;

  switch (type) {
    case 'deer':
      makeDeer(g, legs);
      break;

    case 'rabbit':
      makeRabbit(g, legs);
      break;

    case 'penguin':
      makePenguin(g, legs);
      break;

    case 'bear':
      makeBear(g, legs);
      break;

    default:
      makeBear(g, legs);
  }

  g.userData.legs = legs;
  return g;
}

// ==========================================
// HAYVON ANIMATSIYASI
// ==========================================

export function animateAnimal(g, t, speed) {
  const moving = speed > 0.05;
  const ph = t * (5 + speed * 2.5);
  const amp = Math.min(speed, 3) * 0.3;

  g.userData.legs.forEach((l, i) => {
    const direction = i === 0 || i === 3 ? 1 : -1;
    const target = moving ? Math.sin(ph) * amp * direction : 0;

    l.rotation.z += (target - l.rotation.z) * 0.35;
  });

  if (g.userData.hop) {
    g.position.y = moving
      ? Math.abs(Math.sin(ph * 0.6)) * 0.35
      : 0;
  } else {
    g.position.y = moving
      ? Math.abs(Math.sin(ph)) * 0.05
      : 0;
  }

  if (g.userData.type === 'penguin') {
    g.rotation.x = moving ? Math.sin(ph) * 0.12 : 0;
  }
}

// ==========================================
// ODAM YARATISH
// ==========================================

export function makePerson(coat, pants, skin, hat) {
  const g = new THREE.Group();

  const arms = [];
  const legs = [];

  // TANA
  sphere(g, coat, 0, 1.42, 0, 0.38, 0.58, 0.34);
  sphere(g, coat, 0, 1.78, 0, 0.43, 0.22, 0.36);

  // Kiyim yoqasi
  sphere(g, coat, 0.03, 1.95, 0, 0.2, 0.12, 0.2);

  // Kiyim tugmalari
  for (let i = 0; i < 3; i++) {
    sphere(g, 0x222222, 0.37, 1.55 + i * 0.16, 0, 0.025, 0.025, 0.025);
  }

  // BO‘YIN
  sphere(g, skin, 0, 2, 0, 0.15, 0.2, 0.15);

  // BOSH
  sphere(g, skin, 0.02, 2.28, 0, 0.29, 0.34, 0.27);

  // SOCH
  sphere(g, 0x38251b, -0.02, 2.48, 0, 0.3, 0.2, 0.29);
  sphere(g, 0x38251b, 0.19, 2.43, 0, 0.12, 0.1, 0.23);

  // QULOQLAR
  [-1, 1].forEach(s => {
    sphere(g, skin, 0, 2.27, s * 0.28, 0.09, 0.12, 0.07);
  });

  // KO‘ZLAR
  [-1, 1].forEach(s => {
    sphere(g, 0xffffff, 0.25, 2.32, s * 0.12, 0.055, 0.065, 0.045);
    sphere(g, 0x222222, 0.29, 2.32, s * 0.12, 0.027, 0.04, 0.025);
  });

  // BURUN VA OG‘IZ
  sphere(g, skin, 0.32, 2.23, 0, 0.09, 0.1, 0.08);
  sphere(g, 0x8b4545, 0.27, 2.12, 0, 0.025, 0.025, 0.07);

  // SHAPKA
  g.add(part(
    new THREE.CylinderGeometry(0.3, 0.32, 0.13, 20),
    hat, 0, 2.55, 0
  ));

  const hatTop = part(
    new THREE.SphereGeometry(0.27, 20, 14),
    hat, 0, 2.68, 0
  );

  hatTop.scale.y = 0.65;
  g.add(hatTop);

  sphere(g, 0xffffff, 0, 2.86, 0, 0.09, 0.09, 0.09);

  // OYOQLAR
  [-0.18, 0.18].forEach(z => {
    const l = limb(
      new THREE.CylinderGeometry(0.11, 0.14, 0.95, 14),
      pants, 0, 0.95, z, 0.95
    );

    g.add(l);
    legs.push(l);

    // Oyoq kiyim
    const shoe = part(
      new THREE.SphereGeometry(1, 16, 12),
      0x292929, 0.12, -0.9, 0
    );

    shoe.scale.set(0.25, 0.12, 0.17);
    l.add(shoe);
  });

  // QO‘LLAR
  [-0.42, 0.42].forEach(z => {
    const a = limb(
      new THREE.CylinderGeometry(0.1, 0.13, 0.75, 14),
      coat, 0, 1.75, z, 0.75
    );

    g.add(a);
    arms.push(a);

    const hand = part(
      new THREE.SphereGeometry(0.14, 14, 12),
      skin, 0, -0.82, 0
    );

    a.add(hand);
  });

  g.userData.legs = legs;
  g.userData.arms = arms;

  return g;
}

// ==========================================
// ODAM YURISH ANIMATSIYASI
// ==========================================

export function animatePerson(g, t, walking) {
  const ph = t * 5.5;
  const s = walking ? Math.sin(ph) : 0;

  g.userData.legs[0].rotation.z = s * 0.55;
  g.userData.legs[1].rotation.z = -s * 0.55;

  g.userData.arms[0].rotation.z = -s * 0.4;
  g.userData.arms[1].rotation.z = s * 0.4;

  g.position.y = walking
    ? Math.abs(Math.cos(ph)) * 0.035
    : 0;

  g.rotation.z = walking
    ? Math.sin(ph) * 0.015
    : 0;
}
