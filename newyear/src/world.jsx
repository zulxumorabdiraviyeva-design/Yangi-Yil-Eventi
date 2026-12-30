import * as THREE from 'three'

export const mat = (c) => new THREE.MeshStandardMaterial({ color: c })
export const part = (geo, color, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat(color))
  m.position.set(x, y, z)
  return m
}

export function makeSanta() {
  const g = new THREE.Group()
  g.add(part(new THREE.CylinderGeometry(0.8, 1.1, 2.2, 12), 0xd62828, 0, 1.1, 0))
  g.add(part(new THREE.CylinderGeometry(0.95, 0.95, 0.25, 12), 0x111111, 0, 1.2, 0))
  g.add(part(new THREE.SphereGeometry(0.6, 16, 16), 0xffd9b3, 0, 2.6, 0))
  g.add(part(new THREE.SphereGeometry(0.5, 12, 12), 0xffffff, 0, 2.3, 0.3))
  g.add(part(new THREE.ConeGeometry(0.6, 1.1, 12), 0xd62828, 0, 3.4, 0))
  g.add(part(new THREE.SphereGeometry(0.15, 8, 8), 0xffffff, 0, 4, 0))
  g.add(part(new THREE.SphereGeometry(0.8, 12, 12), 0x8b5a2b, 0, 1.7, -0.9))
  return g
}

export function makeAnimal(type) {
  const g = new THREE.Group()
  const legs = (color, w, l, h) =>
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) =>
      g.add(part(new THREE.BoxGeometry(0.25, h, 0.25), color, sx * l, h / 2, sz * w)))
  if (type === 'deer') {
    legs(0x6b4423, 0.3, 0.6, 1.1)
    g.add(part(new THREE.BoxGeometry(1.8, 0.9, 0.8), 0x8b5a2b, 0, 1.55, 0))
    g.add(part(new THREE.BoxGeometry(0.35, 0.9, 0.35), 0x8b5a2b, 1, 2.2, 0))
    g.add(part(new THREE.BoxGeometry(0.6, 0.4, 0.4), 0x8b5a2b, 1.25, 2.6, 0))
    g.add(part(new THREE.SphereGeometry(0.14, 8, 8), 0xff2020, 1.6, 2.6, 0))
    ;[-0.2, 0.2].forEach((z) => g.add(part(new THREE.CylinderGeometry(0.04, 0.04, 0.8), 0x4a3320, 1, 3.2, z)))
  } else if (type === 'rabbit') {
    g.add(part(new THREE.SphereGeometry(0.6, 12, 12), 0xffffff, 0, 0.6, 0))
    g.add(part(new THREE.SphereGeometry(0.35, 12, 12), 0xffffff, 0.6, 1, 0))
    ;[-0.15, 0.15].forEach((z) => g.add(part(new THREE.CylinderGeometry(0.07, 0.07, 0.7), 0xffffff, 0.55, 1.6, z)))
  } else if (type === 'penguin') {
    const b = part(new THREE.SphereGeometry(0.7, 12, 12), 0x111111, 0, 1.1, 0)
    b.scale.set(0.8, 1.3, 0.8)
    g.add(b)
    const belly = part(new THREE.SphereGeometry(0.55, 12, 12), 0xffffff, 0.2, 1, 0)
    belly.scale.set(0.6, 1.2, 0.7)
    g.add(belly)
    g.add(part(new THREE.SphereGeometry(0.35, 12, 12), 0x111111, 0, 2.2, 0))
    const beak = part(new THREE.ConeGeometry(0.12, 0.4, 8), 0xff9900, 0.4, 2.2, 0)
    beak.rotation.z = -Math.PI / 2
    g.add(beak)
  } else {
    legs(0xffffff, 0.4, 0.7, 0.9)
    g.add(part(new THREE.BoxGeometry(2, 1.2, 1.1), 0xffffff, 0, 1.5, 0))
    g.add(part(new THREE.SphereGeometry(0.55, 12, 12), 0xffffff, 1.2, 1.9, 0))
    g.add(part(new THREE.SphereGeometry(0.12, 8, 8), 0x111111, 1.7, 1.85, 0))
    ;[-0.35, 0.35].forEach((z) => g.add(part(new THREE.SphereGeometry(0.17, 8, 8), 0xffffff, 1.1, 2.4, z)))
  }
  return g
}

export function makePine(s = 1) {
  const g = new THREE.Group()
  g.add(part(new THREE.CylinderGeometry(0.4, 0.5, 2, 8), 0x5a3a1e, 0, 1, 0))
  ;[0, 1, 2].forEach((i) =>
    g.add(part(new THREE.ConeGeometry(3 - i * 0.8, 3.5, 10), 0x1b5e3a, 0, 3 + i * 2, 0)))
  g.scale.setScalar(s)
  return g
}

export function makeXmasTree() {
  const g = new THREE.Group()
  g.add(part(new THREE.CylinderGeometry(0.8, 1, 3, 8), 0x5a3a1e, 0, 1.5, 0))
  const colors = [0xff3b3b, 0xffd400, 0x3bb4ff, 0xff7bd5]
  ;[0, 1, 2, 3].forEach((i) => {
    const r = 4.5 - i * 1.0, y = 4 + i * 2.6
    g.add(part(new THREE.ConeGeometry(r, 4, 12), 0x0f7b3f, 0, y, 0))
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + i
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: colors[(k + i) % 4] }))
      ball.position.set(Math.cos(a) * r * 0.75, y - 1.2, Math.sin(a) * r * 0.75)
      g.add(ball)
    }
  })
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.8), new THREE.MeshBasicMaterial({ color: 0xffe066 }))
  star.position.y = 13.6
  g.add(star)
  const light = new THREE.PointLight(0xffd27a, 1.5, 45)
  light.position.y = 12
  g.add(light)
  return g
}

export function makeMountain(rad, h) {
  const g = new THREE.Group()
  g.add(part(new THREE.ConeGeometry(rad, h, 6), 0x5b6b8c, 0, h / 2, 0))
  g.add(part(new THREE.ConeGeometry(rad * 0.36, h * 0.36, 6), 0xffffff, 0, h - h * 0.18, 0))
  return g
}

export function makeHouse(wallColor) {
  const g = new THREE.Group()
  const wins = []
  g.add(part(new THREE.BoxGeometry(8, 5, 7), wallColor, 0, 2.5, 0))
  const roof = part(new THREE.ConeGeometry(6.6, 3.5, 4), 0x7a2e2e, 0, 6.7, 0)
  roof.rotation.y = Math.PI / 4
  g.add(roof)
  const snow = part(new THREE.ConeGeometry(2.8, 1.8, 4), 0xffffff, 0, 7.6, 0)
  snow.rotation.y = Math.PI / 4
  g.add(snow)
  g.add(part(new THREE.BoxGeometry(1.6, 3, 0.2), 0x5a3a1e, 0, 1.5, 3.55))
  g.add(part(new THREE.BoxGeometry(1, 2.2, 1), 0x6b4a3a, 2.5, 7.5, -1.5))
  ;[-2.4, 2.4].forEach((x) => {
    const m = new THREE.MeshBasicMaterial({ color: 0x44566e })
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 0.2), m)
    w.position.set(x, 3, 3.55)
    g.add(w)
    wins.push(m)
  })
  return { group: g, wins }
}
export function snowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const x = c.getContext('2d')
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.5, 'rgba(255,255,255,0.9)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

export function makeSleighSanta() {
  const g = new THREE.Group()
  g.add(part(new THREE.BoxGeometry(2.2, 0.8, 3.6), 0xb71c1c, 0, 1, 0))
  g.add(part(new THREE.BoxGeometry(2.2, 1.3, 0.4), 0x8e1515, 0, 1.6, -1.8))
  ;[-0.9, 0.9].forEach((x) => {
    g.add(part(new THREE.BoxGeometry(0.15, 0.15, 4.6), 0xffc107, x, 0.35, 0.1))
    g.add(part(new THREE.BoxGeometry(0.12, 0.6, 0.12), 0xffc107, x, 0.65, 1.2))
    g.add(part(new THREE.BoxGeometry(0.12, 0.6, 0.12), 0xffc107, x, 0.65, -1.2))
    g.add(part(new THREE.BoxGeometry(0.05, 0.05, 2.2), 0x3a2a1a, x * 0.5, 1.3, 2.9))
  })
  const santa = makeSanta()
  santa.position.set(0, 0.4, 0.5)
  santa.scale.setScalar(0.55)
  g.add(santa)
  const sack = part(new THREE.SphereGeometry(0.9, 14, 14), 0x9c6b3a, 0, 1.9, -1.1)
  sack.scale.set(1, 1.1, 0.9)
  g.add(sack)
  g.add(part(new THREE.CylinderGeometry(0.25, 0.4, 0.4, 10), 0x7a5230, 0, 2.9, -1.1))
  g.add(part(new THREE.BoxGeometry(0.6, 0.6, 0.6), 0x3bb4ff, 0.6, 1.7, -0.2))
  g.add(part(new THREE.BoxGeometry(0.5, 0.5, 0.5), 0xffd400, -0.6, 1.65, 0.1))
  g.userData.deer = []
  ;[-0.9, 0.9].forEach((x) => {
    const d = makeAnimal('deer')
    d.scale.setScalar(0.8)
    d.rotation.y = -Math.PI / 2
    d.position.set(x, 0, 4.4)
    g.add(d)
    g.userData.deer.push(d)
  })
  return g
}