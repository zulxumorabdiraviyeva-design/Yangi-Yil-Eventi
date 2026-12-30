
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { makeXmasTree, snowTexture } from "./world";

import {
  makeCar,
  makeBus,
  makeTrainCar,
  makeClockTower,
  makeHouseKind,
  makeRoad,
} from "./extras";

import {
  makeLivingAnimal,
  animateAnimal,
  makePerson,
  animatePerson,
} from "./life";

import {
  makeRealPine,
  makeRealMountain,
  makeSnowGround,
} from "./nature";

import { makeRealSleigh, makeGiftBox } from "./finale";

const TOTAL = 15;
const TIME = 150;

export default function Game() {
  const wrapRef = useRef(null);
  const mountRef = useRef(null);
  const api = useRef({});

  const [status, setStatus] = useState("idle");
  const [delivered, setDelivered] = useState(0);
  const [time, setTime] = useState(TIME);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(
    Number(localStorage.getItem("best2") || 0)
  );

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1d3a);
    scene.fog = new THREE.Fog(0x0b1d3a, 100, 300);

    const camera = new THREE.PerspectiveCamera(
      55,
      el.clientWidth / el.clientHeight,
      0.1,
      600
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    // CAMERA CONTROLS
    camera.position.set(0, 38, 85);

    const controls = new OrbitControls(
      camera,
      renderer.domElement
    );

    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.enablePan = false;

    controls.minDistance = 12;
    controls.maxDistance = 160;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI / 2.05;

    controls.target.set(0, 6, 0);

    controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
    controls.update();

    // LIGHTS
    scene.add(
      new THREE.HemisphereLight(
        0xdbe8ff,
        0x8899bb,
        1.2
      )
    );

    const sun = new THREE.DirectionalLight(0xffffff, 0.8);
    sun.position.set(-30, 60, 40);
    scene.add(sun);

    // SNOW GROUND
    scene.add(makeSnowGround());

    // MOON
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(10, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfffbe0,
      })
    );

    moon.position.set(-90, 100, -190);
    scene.add(moon);

    // MOUNTAINS
    for (let i = 0; i < 14; i++) {
      const a =
        (i / 14) * Math.PI * 2 + Math.random() * 0.2;

      const r = 150 + Math.random() * 30;

      const m = makeRealMountain(
        25 + Math.random() * 15,
        50 + Math.random() * 40
      );

      m.position.set(
        Math.cos(a) * r,
        0,
        Math.sin(a) * r
      );

      scene.add(m);
    }

    // TREES
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 72 + Math.random() * 55;

      const t = makeRealPine(
        0.8 + Math.random() * 0.8
      );

      t.position.set(
        Math.cos(a) * r,
        0,
        Math.sin(a) * r
      );

      scene.add(t);
    }

    const xmas = makeXmasTree();
    scene.add(xmas);

    scene.add(makeRoad());

    // PEDESTRIAN PATHS
    const makePedestrianPath = (radius) => {
      const path = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.55, 8, 160),
        new THREE.MeshStandardMaterial({
          color: 0xb8c4d0,
          roughness: 0.95,
          metalness: 0,
        })
      );

      path.rotation.x = Math.PI / 2;
      path.position.y = 0.08;

      scene.add(path);
      return path;
    };

    // CLOCK TOWER
    const tower = makeClockTower();

    tower.position.set(
      Math.cos(Math.PI / 4) * 11,
      0,
      Math.sin(Math.PI / 4) * 11
    );

    scene.add(tower);

    // VEHICLES
    const vehicles = [];

    const addVeh = (mesh, ang, speed, r, dir, rad) => {
      scene.add(mesh);

      vehicles.push({
        mesh,
        ang,
        speed,
        r,
        dir,
        rad,
      });
    };

    const carColors = [
      0xd62828,
      0x2a6fdb,
      0x2bb673,
      0xf77f00,
      0x9b5de5,
      0xffffff,
      0x222222,
      0x00b4d8,
    ];

    for (let i = 0; i < 8; i++) {
      const bus1 = i % 4 === 2;
      const bus2 = i % 4 === 0;

      addVeh(
        bus1 ? makeBus() : makeCar(carColors[i]),
        (i / 8) * Math.PI * 2,
        8,
        48.2,
        1,
        bus1 ? 3.8 : 2.2
      );

      addVeh(
        bus2
          ? makeBus()
          : makeCar(carColors[(i + 3) % 8]),
        ((i + 0.5) / 8) * Math.PI * 2,
        9,
        51.8,
        -1,
        bus2 ? 3.8 : 2.2
      );
    }

    for (let i = 0; i < 6; i++) {
      addVeh(
        makeCar(carColors[(i + 1) % 8]),
        (i / 6) * Math.PI * 2,
        7,
        27.7,
        1,
        2.2
      );

      addVeh(
        i === 3
          ? makeBus()
          : makeCar(carColors[(i + 5) % 8]),
        ((i + 0.5) / 6) * Math.PI * 2,
        7,
        30.3,
        -1,
        i === 3 ? 3.8 : 2.2
      );
    }

    for (let k = 0; k < 6; k++) {
      addVeh(
        makeTrainCar(
          k === 0 ? 0xc0392b : 0x2c6fbb,
          k === 0
        ),
        -k * 0.115,
        10,
        58,
        1,
        3.2
      );
    }

    // HOUSES
    const houses = [];

    const walls = [
      0xe9c9a0,
      0xc97b5a,
      0xd9d4c5,
      0xa9c4d9,
      0xb8d8b0,
      0xe8b4b8,
    ];

    const addHouse = (kind, r, deg, color) => {
      const a = (deg * Math.PI) / 180;
      const h = makeHouseKind(kind, color);

      h.group.position.set(
        Math.cos(a) * r,
        0,
        Math.sin(a) * r
      );

      h.group.lookAt(0, 0, 0);
      scene.add(h.group);
      h.group.updateMatrixWorld(true);

      const entry = h.group.localToWorld(
        h.doorLocal.clone().add(
          new THREE.Vector3(0, 0, -0.7)
        )
      );

      const front = h.group.localToWorld(
        h.doorLocal.clone().add(
          new THREE.Vector3(0, 0, 1.6)
        )
      );

      houses.push({
        pos: h.group.position,
        spot: front,
        front,
        entry,
        door: h.door,
        porch: h.porch,
        wins: h.wins,
        height: h.height,
        radius: h.radius,
        done: false,
        active: false,
        doorOpen: false,
      });
    };

    for (let i = 0; i < 8; i++) {
      addHouse(
        i % 2 ? "two" : "cottage",
        22,
        22.5 + i * 45,
        walls[i % 6]
      );
    }

    const kindsB = [
      "block",
      "three",
      "two",
      "three",
      "cottage",
      "block",
    ];

    for (let i = 0; i < 12; i++) {
      addHouse(
        kindsB[i % 6],
        39,
        15 + i * 30,
        walls[(i + 2) % 6]
      );
    }

    const okSpot = (x, z) => {
      const d = Math.hypot(x, z);

      if (d > 60 || d < 8.5) return false;

      if (
        Math.hypot(
          x - tower.position.x,
          z - tower.position.z
        ) < 7.2
      ) {
        return false;
      }

      return houses.every(
        (h) =>
          Math.hypot(
            x - h.pos.x,
            z - h.pos.z
          ) >= 5 + h.radius
      );
    };

    houses.forEach((h) => {
      const base = Math.atan2(-h.pos.z, -h.pos.x);
      let found = null;

      for (const d of [
        h.radius + 5.5,
        h.radius + 8,
        h.radius + 11,
      ]) {
        for (const k of [
          0,
          0.5,
          -0.5,
          1,
          -1,
          1.6,
          -1.6,
          2.4,
          -2.4,
          Math.PI,
        ]) {
          if (found) break;

          const x =
            h.pos.x + Math.cos(base + k) * d;

          const z =
            h.pos.z + Math.sin(base + k) * d;

          if (okSpot(x, z)) {
            found = new THREE.Vector3(x, 0, z);
          }
        }
      }

      h.spot =
        found ||
        new THREE.Vector3(
          h.pos.x + Math.cos(base) * (h.radius + 5.5),
          0,
          h.pos.z + Math.sin(base) * (h.radius + 5.5)
        );
    });

    // ANIMALS
    const types = [
      "deer",
      "rabbit",
      "penguin",
      "bear",
    ];

    const animals = [];

    for (let i = 0; i < 12; i++) {
      const mesh = makeLivingAnimal(types[i % 4]);

      const a = Math.random() * Math.PI * 2;
      const r = 9 + Math.random() * 5;

      mesh.position.set(
        Math.cos(a) * r,
        0,
        Math.sin(a) * r
      );

      scene.add(mesh);

      animals.push({
        mesh,
        ang: Math.random() * 6.28,
        speed: 1 + Math.random() * 2,
        timer: Math.random() * 3,
      });
    }

    // PEOPLE
    const people = [];

    const coats = [
      0xd62828,
      0x2a6fdb,
      0x2bb673,
      0xf77f00,
      0x9b5de5,
      0x444444,
      0xf0f0f0,
    ];

    for (let i = 0; i < 18; i++) {
      const r = i % 2 ? 32 : 46;
      const dir = i % 4 < 2 ? 1 : -1;

      const mesh = makePerson(
        coats[i % 7],
        0x2b2f3a,
        [0xffd9b3, 0xe0ac82, 0xc68642][i % 3],
        coats[(i + 3) % 7]
      );

      scene.add(mesh);

      people.push({
        mesh,
        ang: (i / 18) * Math.PI * 2,
        r,
        dir,
        speed: 1.2 + (i % 3) * 0.4,
      });
    }

    // SNOW PARTICLES
    const N = 500;
    const sp = new Float32Array(N * 3);

    for (let i = 0; i < N; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 180;
      sp[i * 3 + 1] = Math.random() * 60;
      sp[i * 3 + 2] = (Math.random() - 0.5) * 180;
    }

    const sg = new THREE.BufferGeometry();

    sg.setAttribute(
      "position",
      new THREE.BufferAttribute(sp, 3)
    );

    scene.add(
      new THREE.Points(
        sg,
        new THREE.PointsMaterial({
          map: snowTexture(),
          size: 1.2,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        })
      )
    );

    // SANTA
    const santa = makeRealSleigh();

    santa.position.set(0, 6, 10);
    scene.add(santa);

    let lastSanta = santa.position.clone();

    // SHADOW
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 24),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.3,
      })
    );

    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);

    // GAME STATE
    const g = {
      playing: false,
      paused: false,
      t: 0,
      delivered: 0,
      score: 0,
      spawned: 0,
      active: [],
      target: null,
      lastSec: TIME,
      alt: 6,
      land: false,
      left: TIME,
    };

    const gifts = [];
    const carriers = [];
    const falling = [];
    const keys = {};

    const carrierCoats = [
      0xd62828,
      0x2a6fdb,
      0x2bb673,
      0xf77f00,
      0x9b5de5,
    ];

    // SPAWN GIFTS
    const spawn = () => {
      while (
        g.active.length < 3 &&
        g.spawned < TOTAL
      ) {
        const free = houses.filter(
          (h) => !h.done && !h.active
        );

        if (!free.length) break;

        const h =
          free[Math.floor(Math.random() * free.length)];

        h.active = true;

        const marker = new THREE.Group();

        const disc = new THREE.Mesh(
          new THREE.CircleGeometry(2.4, 40),
          new THREE.MeshBasicMaterial({
            color: 0xffd400,
            transparent: true,
            opacity: 0.85,
          })
        );

        disc.rotation.x = -Math.PI / 2;
        disc.position.y = 0.2;

        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(
            2.2,
            2.2,
            9,
            24,
            1,
            true
          ),
          new THREE.MeshBasicMaterial({
            color: 0xffe066,
            transparent: true,
            opacity: 0.2,
            side: THREE.DoubleSide,
          })
        );

        beam.position.y = 4.5;

        marker.add(disc, beam);
        marker.position.copy(h.spot);

        scene.add(marker);

        g.active.push({
          h,
          marker,
        });

        g.spawned++;
      }
    };

    // FINISH GAME
    const finish = (win) => {
      g.playing = false;

      if (win) {
        g.score += 50;
      }

      setScore(g.score);

      const b = Math.max(
        g.score,
        Number(localStorage.getItem("best2") || 0)
      );

      localStorage.setItem("best2", b);
      setBest(b);

      setStatus(win ? "win" : "lose");
    };

    // START CARRIER
    const startCarrier = (h, gift) => {
      const mesh = makePerson(
        carrierCoats[
          Math.floor(Math.random() * carrierCoats.length)
        ],
        0x2b2f3a,
        0xe0ac82,
        0x444444
      );

      mesh.position.copy(h.entry);
      scene.add(mesh);

      h.doorOpen = true;

      carriers.push({
        h,
        gift,
        mesh,
        state: "out",
        wait: 0.9,
      });
    };

    // DELIVER GIFT
    const deliver = (a, gift) => {
      scene.remove(a.marker);

      a.h.done = true;
      a.h.active = false;

      a.h.wins.forEach((w) => {
        w.color.set(0xffdd66);
      });

      a.h.porch.color.set(0xfff0b0);

      g.active.splice(g.active.indexOf(a), 1);

      g.delivered++;
      g.score += 20 + Math.ceil(g.left / 5);

      setDelivered(g.delivered);
      setScore(g.score);

      startCarrier(a.h, gift);
      spawn();
    };

    // DROP GIFT
    api.current.drop = () => {
      if (!g.playing || g.paused) return;

      const over = g.active.some(
        (a) =>
          Math.hypot(
            santa.position.x - a.h.spot.x,
            santa.position.z - a.h.spot.z
          ) < 3.4
      );

      if (!over) return;

      const gift = makeGiftBox();

      gift.position.set(
        santa.position.x,
        santa.position.y + 1,
        santa.position.z
      );

      gift.rotation.y = Math.random() * 6.28;
      gift.userData = {
        age: 5,
        vy: 0,
      };

      scene.add(gift);
      gifts.push(gift);
      falling.push(gift);
    };

    // START GAME
    api.current.start = () => {
      carriers.forEach((c) => {
        scene.remove(c.mesh);
      });

      carriers.length = 0;

      g.active.forEach((a) => {
        scene.remove(a.marker);
      });

      g.active.length = 0;

      gifts.forEach((m) => {
        scene.remove(m);
      });

      gifts.length = 0;
      falling.length = 0;

      houses.forEach((h) => {
        h.porch.color.set(0x6b6b5a);
        h.doorOpen = false;
        h.door.rotation.y = 0;
        h.done = false;
        h.active = false;

        h.wins.forEach((w) => {
          w.color.set(0x44566e);
        });
      });

      Object.assign(g, {
        playing: true,
        paused: false,
        t: 0,
        delivered: 0,
        score: 0,
        spawned: 0,
        active: [],
        target: null,
        lastSec: TIME,
        alt: 6,
        land: false,
        left: TIME,
      });

      Object.keys(keys).forEach((k) => {
        keys[k] = false;
      });

      mouseDown = false;
      g.target = null;

      santa.position.set(0, 6, 10);
      santa.rotation.set(0, 0, 0);

      lastSanta.copy(santa.position);

      camera.position.set(
        santa.position.x,
        26,
        santa.position.z + 38
      );

      controls.target.set(
        santa.position.x,
        3,
        santa.position.z
      );

      controls.update();

      setDelivered(0);
      setScore(0);
      setTime(TIME);
      setStatus("play");

      spawn();
    };

    // PAUSE / RESUME
    api.current.toggle = () => {
      if (!g.playing) return;

      g.paused = !g.paused;

      Object.keys(keys).forEach((k) => {
        keys[k] = false;
      });

      mouseDown = false;
      g.target = null;

      setStatus(g.paused ? "pause" : "play");
    };

    // MOUSE CONTROLS
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const groundPlane = new THREE.Plane(
      new THREE.Vector3(0, 1, 0),
      0
    );

    const hitPoint = new THREE.Vector3();

    let mouseDown = false;

    const aimSanta = (e) => {
      if (!g.playing || g.paused) return;

      const rect = renderer.domElement.getBoundingClientRect();

      mouse.x =
        ((e.clientX - rect.left) / rect.width) * 2 - 1;

      mouse.y =
        -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      if (
        raycaster.ray.intersectPlane(
          groundPlane,
          hitPoint
        )
      ) {
        g.target = hitPoint.clone();
      }
    };

    const pointerDown = (e) => {
      if (e.button !== 0) return;
      if (!g.playing || g.paused) return;

      mouseDown = true;
      aimSanta(e);
    };

    const pointerMove = (e) => {
      if (!mouseDown) return;
      aimSanta(e);
    };

    const pointerUp = () => {
      mouseDown = false;
      g.target = null;
    };

    renderer.domElement.addEventListener(
      "pointerdown",
      pointerDown
    );

    renderer.domElement.addEventListener(
      "pointermove",
      pointerMove
    );

    window.addEventListener("pointerup", pointerUp);
    window.addEventListener("pointercancel", pointerUp);

    // KEYBOARD
    const kd = (e) => {
      if (
        e.key === "Escape" ||
        e.key === "p" ||
        e.key === "P"
      ) {
        if (!e.repeat) {
          api.current.toggle();
        }

        return;
      }

      const k = e.key.toLowerCase();
      keys[k] = true;

      if (k === "f") {
        g.land = true;
      }

      if (k === "g" && !e.repeat) {
        api.current.drop();
      }

      if (e.key.startsWith("Arrow")) {
        e.preventDefault();
      }
    };

    const ku = (e) => {
      keys[e.key.toLowerCase()] = false;
    };

    addEventListener("keydown", kd);
    addEventListener("keyup", ku);

    const onBlur = () => {
      mouseDown = false;
      g.target = null;

      Object.keys(keys).forEach((k) => {
        keys[k] = false;
      });
    };

    window.addEventListener("blur", onBlur);

    const onFs = () => {
      if (
        !document.fullscreenElement &&
        g.playing &&
        !g.paused
      ) {
        api.current.toggle();
      }
    };

    document.addEventListener(
      "fullscreenchange",
      onFs
    );

    // RESIZE
    const onResize = () => {
      if (!el.clientWidth || !el.clientHeight) return;

      camera.aspect =
        el.clientWidth / el.clientHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        el.clientWidth,
        el.clientHeight
      );
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    // COLLISION
    const collide = (ox, oz, rad) => {
      const fx = Math.sin(santa.rotation.y);
      const fz = Math.cos(santa.rotation.y);

      for (const off of [
        -1.5,
        0.5,
        2.5,
        4.5,
        6.5,
      ]) {
        const cx = santa.position.x + fx * off;
        const cz = santa.position.z + fz * off;

        const dx = cx - ox;
        const dz = cz - oz;
        const d = Math.hypot(dx, dz);
        const min = 1.8 + rad;

        if (d < min && d > 0.001) {
          santa.position.x += (dx / d) * (min - d);
          santa.position.z += (dz / d) * (min - d);
        }
      }
    };

    // ANIMATION LOOP
    const clock = new THREE.Clock();

    let id;
    let lastClock = -1;

    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const now = clock.elapsedTime;

      // SNOW
      const p = sg.attributes.position.array;

      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] -= 1.6 * dt;

        if (p[i * 3 + 1] < 0) {
          p[i * 3 + 1] = 60;
        }
      }

      sg.attributes.position.needsUpdate = true;

      // CHRISTMAS TREE DECORATION
      xmas.children.forEach((c) => {
        if (c.geometry?.type === "OctahedronGeometry") {
          c.rotation.y += dt * 2;
        }
      });

      // CLOCK
      const sec = Math.floor(now);

      if (sec !== lastClock) {
        lastClock = sec;

        if (tower.userData.update) {
          tower.userData.update();
        }
      }

      // VEHICLES
      vehicles.forEach((v) => {
        v.ang += (v.dir * v.speed * dt) / v.r;

        v.mesh.position.set(
          Math.cos(v.ang) * v.r,
          0.1,
          Math.sin(v.ang) * v.r
        );

        v.mesh.rotation.y =
          v.dir > 0
            ? -v.ang
            : Math.PI - v.ang;
      });

      // ANIMALS
      animals.forEach((a) => {
        a.timer -= dt;

        if (a.timer < 0) {
          a.ang += (Math.random() - 0.5) * 3;
          a.timer = 1 + Math.random() * 3;

          a.speed =
            Math.random() < 0.3
              ? 0
              : 1 + Math.random() * 2;
        }

        const m = a.mesh;

        const sx = m.position.x - santa.position.x;
        const sz = m.position.z - santa.position.z;

        if (
          g.playing &&
          g.alt < 5 &&
          Math.hypot(sx, sz) < 9
        ) {
          a.ang = Math.atan2(sz, sx);
          a.speed = 2.5;
          a.timer = 1;
        }

        const tx = m.position.x - tower.position.x;
        const tz = m.position.z - tower.position.z;

        if (Math.hypot(tx, tz) < 4) {
          a.ang = Math.atan2(tz, tx);
          a.speed = 2;
          a.timer = 1;
        }

        m.position.x += Math.cos(a.ang) * a.speed * dt;
        m.position.z += Math.sin(a.ang) * a.speed * dt;

        const d = Math.hypot(
          m.position.x,
          m.position.z
        );

        if (d > 16 || d < 8) {
          a.ang =
            Math.atan2(-m.position.z, -m.position.x) +
            (d < 8 ? Math.PI : 0);
        }

        m.rotation.y = -a.ang;

        animateAnimal(m, now, a.speed);
      });

      // PEOPLE
      people.forEach((p) => {
        p.ang += (p.dir * p.speed * dt) / p.r;

        p.mesh.position.set(
          Math.cos(p.ang) * p.r,
          0,
          Math.sin(p.ang) * p.r
        );

        p.mesh.rotation.y =
          p.dir > 0
            ? -(p.ang + Math.PI / 2)
            : -(p.ang - Math.PI / 2);

        animatePerson(
          p.mesh,
          now + p.speed * 3,
          true
        );
      });

      // HOUSE DOORS
      houses.forEach((h) => {
        const target = h.doorOpen ? -1.4 : 0;

        h.door.rotation.y +=
          (target - h.door.rotation.y) * 0.1;
      });

      // CARRIERS
      for (let i = carriers.length - 1; i >= 0; i--) {
        const c = carriers[i];
        const m = c.mesh;

        if (c.wait > 0) {
          c.wait -= dt;
          animatePerson(m, now, false);
          continue;
        }

        const tg =
          c.state === "out"
            ? c.gift.position
            : c.h.entry;

        const vx = tg.x - m.position.x;
        const vz = tg.z - m.position.z;
        const dist = Math.hypot(vx, vz);

        if (dist > 0.7) {
          m.position.x += (vx / dist) * 2.6 * dt;
          m.position.z += (vz / dist) * 2.6 * dt;

          m.rotation.y = Math.atan2(-vz, vx);

          animatePerson(m, now, true);
        } else if (c.state === "out") {
          const gi = gifts.indexOf(c.gift);

          if (gi >= 0) {
            gifts.splice(gi, 1);
          }

          scene.remove(c.gift);

          c.gift.position.set(0.55, 1.25, 0.1);
          c.gift.rotation.set(0, 0, 0);
          c.gift.scale.setScalar(0.55);

          m.add(c.gift);
          c.state = "back";
        } else {
          scene.remove(m);
          c.h.doorOpen = false;

          carriers.splice(i, 1);
        }
      }

      // GIFTS
      gifts.forEach((gf) => {
        gf.userData.age += dt;

        gf.scale.setScalar(
          Math.min(1, gf.userData.age * 3)
        );
      });

      // GAME PLAY
      if (g.playing && !g.paused) {
        g.t += dt;

        const left = Math.max(0, TIME - g.t);
        const s2 = Math.ceil(left);

        g.left = left;

        if (s2 !== g.lastSec) {
          g.lastSec = s2;
          setTime(s2);
        }

        // ALTITUDE
        if (keys.e) {
          g.land = false;
          g.alt += 8 * dt;
        }

        if (keys.q) {
          g.land = false;
          g.alt -= 8 * dt;
        }

        if (g.land) {
          g.alt -= 12 * dt;
        }

        g.alt = Math.max(0, Math.min(22, g.alt));

        // MOVEMENT
        let dx = 0;
        let dz = 0;

        if (keys.arrowleft || keys.a) dx -= 1;
        if (keys.arrowright || keys.d) dx += 1;
        if (keys.arrowup || keys.w) dz -= 1;
        if (keys.arrowdown || keys.s) dz += 1;

        // Mouse movement
        if (g.target) {
          const mx = g.target.x - santa.position.x;
          const mz = g.target.z - santa.position.z;

          const distance = Math.hypot(mx, mz);

          if (distance > 0.8) {
            dx += mx / distance;
            dz += mz / distance;
          } else {
            g.target = null;
          }
        }

        const len = Math.hypot(dx, dz);
        const moving = len > 0;

        if (moving) {
          const speed = g.alt > 0.3 ? 11 : 6;

          santa.position.x += (dx / len) * speed * dt;
          santa.position.z += (dz / len) * speed * dt;

          santa.rotation.y = Math.atan2(dx, dz);
        }

        santa.position.y =
          g.alt +
          (g.alt > 0.3
            ? Math.sin(now * 3) * 0.25
            : 0);

        santa.userData.deer.forEach((d, i) => {
          animateAnimal(
            d,
            now + i * 0.35,
            moving ? 3.2 : 0
          );

          if (g.alt > 0.3) {
            d.position.y +=
              Math.sin(now * 3 + i) * 0.1;
          }
        });

        // COLLISIONS
        if (g.alt < 17) {
          collide(0, 0, 3);
        }

        if (g.alt < 19) {
          collide(tower.position.x, tower.position.z, 2.2);
        }

        houses.forEach((h) => {
          if (g.alt < h.height + 2) {
            collide(h.pos.x, h.pos.z, h.radius);
          }
        });

        animals.forEach((a) => {
          if (g.alt < 3.5) {
            collide(
              a.mesh.position.x,
              a.mesh.position.z,
              1.2
            );
          }
        });

        vehicles.forEach((v) => {
          if (g.alt < 4.5) {
            collide(
              v.mesh.position.x,
              v.mesh.position.z,
              v.rad
            );
          }
        });

        // WORLD BOUNDARY
        const sp2 = santa.position;
        const d0 = Math.hypot(sp2.x, sp2.z);

        if (d0 > 140) {
          sp2.x *= 140 / d0;
          sp2.z *= 140 / d0;
        }

        // MARKER ANIMATION
        g.active.forEach((a) => {
          a.marker.children[0].scale.setScalar(
            1 + 0.1 * Math.sin(now * 5)
          );
        });

        // FALLING GIFTS
        for (let i = falling.length - 1; i >= 0; i--) {
          const f = falling[i];

          f.userData.vy -= 22 * dt;
          f.position.y += f.userData.vy * dt;

          if (f.position.y <= 0) {
            f.position.y = 0;
            falling.splice(i, 1);

            const hitA = g.active.find(
              (a) =>
                Math.hypot(
                  f.position.x - a.h.spot.x,
                  f.position.z - a.h.spot.z
                ) < 3.6
            );

            if (hitA) {
              deliver(hitA, f);
            }
          }
        }

        if (g.delivered >= TOTAL) {
          finish(true);
        } else if (left <= 0) {
          finish(false);
        }
      }

      // SHADOW
      shadow.position.set(
        santa.position.x,
        0.14,
        santa.position.z
      );

      shadow.scale.setScalar(
        Math.max(0.4, 1.3 - g.alt / 25)
      );

      // CAMERA FOLLOWS SANTA
      if (g.playing) {
        const movement = santa.position
          .clone()
          .sub(lastSanta);

        camera.position.add(movement);
        controls.target.add(movement);

        lastSanta.copy(santa.position);
      }

      controls.update();

      renderer.render(scene, camera);

      id = requestAnimationFrame(loop);
    };

    loop();

    // CLEANUP
    return () => {
      cancelAnimationFrame(id);

      controls.dispose();
      ro.disconnect();

      removeEventListener("keydown", kd);
      removeEventListener("keyup", ku);
      window.removeEventListener("blur", onBlur);

      renderer.domElement.removeEventListener(
        "pointerdown",
        pointerDown
      );

      renderer.domElement.removeEventListener(
        "pointermove",
        pointerMove
      );

      window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", pointerUp);

      document.removeEventListener(
        "fullscreenchange",
        onFs
      );

      renderer.dispose();

      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  // FULLSCREEN
  const goFull = () => {
    const w = wrapRef.current;

    if (
      w &&
      !document.fullscreenElement &&
      w.requestFullscreen
    ) {
      w.requestFullscreen().catch(() => {});
    }
  };

  const begin = () => {
    goFull();
    api.current.start();
  };

  const resume = () => {
    goFull();
    api.current.toggle();
  };

  const playing = status === "play";

  const title = {
    idle: "Qorbobo, yordam kerak!",
    win: "Hamma sovg'a topshirildi! 🎉",
    lose: "Vaqt tugadi 😢",
    pause: "Pauza",
  }[status];

  return (
    <div className="game-wrap" ref={wrapRef}>
      <div
        ref={mountRef}
        className="game-3d"
      />

      <div className="hud">
        <span>🎁 {delivered}/{TOTAL}</span>
        <span>⏱ {time} s</span>
        <span>⭐ {score}</span>
        <span>🏆 {best}</span>
      </div>

      {playing && (
        <div className="controls">
          <div>W A S D yoki strelkalar: uchish</div>
          <div>E: balandga, Q: pastga</div>
          <div>F: yerga qo'nish</div>
          <div>G: sovg'a tashlash</div>
          <div>Chap tugmani sudrash: Qorboboni yurgizish</div>
          <div>Sichqoncha g'ildiragi: yaqinlashtirish / uzoqlashtirish</div>
          <div>Esc yoki P: pauza</div>
        </div>
      )}

      {!playing && (
        <div className="overlay">
          <h3>{title}</h3>

          {(status === "win" || status === "lose") && (
            <p>Ball: {score}</p>
          )}

          <p>
            Sariq dumaloq paydo bo'lgan uyga uchib boring,
            pastroq tushing va sovg'a tarqating.
          </p>

          <p>
            Uchish: W A S D yoki strelkalar.
            E balandga, Q pastga, F qo'nish.
            Esc yoki P: pauza.
          </p>

          {status === "pause" ? (
            <>
              <button
                className="btn btn-success btn-lg mb-2"
                onClick={resume}
              >
                Davom etish
              </button>

              <button
                className="btn btn-outline-light"
                onClick={begin}
              >
                Qaytadan boshlash
              </button>
            </>
          ) : (
            <button
              className="btn btn-danger btn-lg"
              onClick={begin}
            >
              {status === "idle"
                ? "Boshlash"
                : "Qayta o'ynash"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
