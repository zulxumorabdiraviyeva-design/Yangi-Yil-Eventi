import * as THREE from 'three'
import { part, mat, makeSanta } from './world'
import { makeLivingAnimal } from './life'

const PALETTES = [
  [0xd62828, 0xffd400],
  [0x1f6fd1, 0xffffff],
  [0x2bb673, 0xd62828],
  [0x8e44ad, 0xffd400],
  [0xf39c12, 0x1f6fd1],
]

export function makeGiftBox() {
  const [c, r] = PALETTES[Math.floor(Math.random() * PALETTES.length)]
  const g = new THREE.Group()
  const s = 1.3, h = s * 0.8
  g.add(part(new THREE.BoxGeometry(s, h, s), c, 0, h / 2, 0))
  g.add(part(new THREE.BoxGeometry(s + 0.14, 0.24, s + 0.14), c, 0, h + 0.12, 0))
  g.add(part(new THREE.BoxGeometry(0.22, h + 0.02, s + 0.04), r, 0, h / 2, 0))
  g.add(part(new THREE.BoxGeometry(s + 0.04, h + 0.02, 0.22), r, 0, h / 2, 0))
  g.add(part(new THREE.BoxGeometry(0.22, 0.26, s + 0.16), r, 0, h + 0.12, 0))
  g.add(part(new THREE.BoxGeometry(s + 0.16, 0.26, 0.22), r, 0, h + 0.12, 0))
  ;[-1, 1].forEach((sd) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 16), mat(r))
    loop.position.set(sd * 0.24, h + 0.42, 0)
    loop.rotation.z = sd * 0.6
    g.add(loop)
  })
  g.add(part(new THREE.SphereGeometry(0.12, 10, 10), r, 0, h + 0.3, 0))
  g.add(part(new THREE.BoxGeometry(0.03, 0.2, 0.3), 0xffffff, s / 2 + 0.02, h * 0.55, 0.3))
  return g
}
const rein = (g, x1, y1, z1, x2, y2, z2) => {
  const a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2)
  const geo = new THREE.CylinderGeometry(0.025, 0.025, a.distanceTo(b), 5)
  geo.rotateX(Math.PI / 2)
  const m = new THREE.Mesh(geo, mat(0x3a2410))
  m.position.copy(a).add(b).multiplyScalar(0.5)
  m.lookAt(b)
  g.add(m)
}

export function makeRealSleigh() {
  const g = new THREE.Group()
  const sh = new THREE.Shape()
  sh.moveTo(-2, 0.7)
  sh.lineTo(1.9, 0.7)
  sh.quadraticCurveTo(2.7, 0.8, 2.8, 1.9)
  sh.quadraticCurveTo(2.4, 1.5, 1.9, 1.45)
  sh.lineTo(-1.6, 1.45)
  sh.quadraticCurveTo(-2.1, 1.6, -2.25, 2.4)
  sh.lineTo(-2, 2.4)
  sh.lineTo(-2, 0.7)
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 })
  geo.translate(0, 0, -0.85)
  geo.rotateY(-Math.PI / 2)
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xb71c1c, roughness: 0.5, metalness: 0.2 })))
  g.add(part(new THREE.BoxGeometry(1.5, 0.2, 2.6), 0x8e1515, 0, 1.55, -0.2))
  ;[-1, 1].forEach((s) => g.add(part(new THREE.BoxGeometry(0.04, 0.1, 3.6), 0xe0b020, s * 0.93, 1.1, 0)))

  const pts = [[-2.2, 0.28], [-1, 0.18], [1, 0.18], [2.3, 0.3], [3.0, 0.75], [3.15, 1.3]].map(([z, y]) => new THREE.Vector3(0, y, z))
  const curve = new THREE.CatmullRomCurve3(pts)
  ;[-0.95, 0.95].forEach((x) => {
    const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.6, roughness: 0.3 }))
    t.position.x = x
    g.add(t)
    ;[-1.5, 0.3, 1.9].forEach((z) => g.add(part(new THREE.BoxGeometry(0.1, 0.6, 0.12), 0xc9a227, x, 0.5, z)))
  })

  const santa = makeSanta()
  santa.position.set(0, 1.5, -0.4)
  santa.scale.setScalar(0.55)
  g.add(santa)
  const sack = part(new THREE.SphereGeometry(0.85, 16, 14), 0x9c6b3a, 0, 2.1, -1.4)
  sack.scale.set(1.1, 1.2, 0.95)
  g.add(sack)
  ;[[0.45, 3.0, -1.2], [-0.4, 3.05, -1.45], [0, 3.4, -1.3]].forEach(([x, y, z], i) => {
    const gb = makeGiftBox()
    gb.scale.setScalar(0.42)
    gb.position.set(x, y, z)
    gb.rotation.y = i * 1.3
    g.add(gb)
  })
  g.add(part(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), 0x333333, 0, 2.3, 2.7))
  g.add(part(new THREE.SphereGeometry(0.13, 10, 10), 0xffe066, 0, 2.7, 2.7))

  g.userData.deer = []
  ;[-0.9, 0.9].forEach((x) => {
    const d = makeLivingAnimal('deer')
    d.scale.setScalar(0.85)
    d.rotation.y = -Math.PI / 2
    d.position.set(x, 0, 5)
    d.add(part(new THREE.BoxGeometry(0.42, 0.18, 0.42), 0xc62828, 1, 1.95, 0))
    d.add(part(new THREE.SphereGeometry(0.1, 8, 8), 0xffd54a, 1.2, 1.88, 0))
    g.add(d)
    g.userData.deer.push(d)
    rein(g, x * 0.5, 1.9, 2.7, x, 1.7, 5.85)
  })
  return g
}