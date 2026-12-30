import * as THREE from 'three'

const hash = (x, y, z) => {
  const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return v - Math.floor(v)
}
const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, flatShading: true, roughness: 1 })

export function makeRealMountain(rad, h) {
  const geo = new THREE.ConeGeometry(rad, h, 28, 10, true)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const rx = Math.round(x * 100), ry = Math.round(y * 100), rz = Math.round(z * 100)
    const t = (y + h / 2) / h
    if (t > 0.02 && t < 0.98) {
      x += (hash(rx, ry, rz) - 0.5) * rad * 0.18
      z += (hash(rx + 7, ry, rz) - 0.5) * rad * 0.18
      y += (hash(rx, ry + 3, rz) - 0.5) * h * 0.05
      pos.setXYZ(i, x, y, z)
    }
    const n = hash(rx + 11, ry + 5, rz + 2)
    if (t < 0.14) c.setHex(0x2f4a3a)
    else if (t < 0.42 + n * 0.08) c.setHex(0x5a5f6b)
    else if (t < 0.6 + n * 0.12) c.setHex(0x7d8597)
    else c.setHex(0xf4f8ff)
    c.multiplyScalar(0.88 + n * 0.22)
    colors.set([c.r, c.g, c.b], i * 3)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 }))
  mesh.position.y = h / 2
  mesh.rotation.y = Math.random() * 6.28
  const g = new THREE.Group()
  g.add(mesh)
  return g
}

export function makeRealPine(s = 1) {
  const g = new THREE.Group()
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 3, 8), new THREE.MeshStandardMaterial({ color: 0x4a2f1b, roughness: 1 }))
  trunk.position.y = 1.5
  g.add(trunk)
  const greens = [0x14442b, 0x185232, 0x1d5e39, 0x226b40]
  const layers = 5
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1)
    const r = 3.6 * (1 - t * 0.75)
    const hh = 2.7
    const y = 2.5 + i * 1.7
    const rot = i * 0.7 + Math.random() * 0.4
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, hh, 9), new THREE.MeshStandardMaterial({ color: greens[i % 4], flatShading: true, roughness: 1 }))
    cone.position.y = y
    cone.rotation.y = rot
    g.add(cone)
    const snow = new THREE.Mesh(new THREE.ConeGeometry(r * 0.44, hh * 0.4, 9), snowMat)
    snow.position.y = y + hh * 0.3
    snow.rotation.y = rot
    g.add(snow)
  }
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 8), snowMat)
  mound.scale.set(1, 0.22, 1)
  mound.position.y = 0.1
  g.add(mound)
  g.scale.setScalar(s * (0.85 + Math.random() * 0.3))
  g.rotation.y = Math.random() * 6.28
  return g
}

export function makeSnowGround() {
  const geo = new THREE.PlaneGeometry(520, 520, 130, 130)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i)
    const r = Math.hypot(x, z)
    const k = Math.min(1, Math.max(0, (r - 66) / 24))
    const n = Math.sin(x * 0.07) * Math.cos(z * 0.06) + 0.5 * Math.sin(x * 0.19 + z * 0.13) + 0.25 * Math.sin(x * 0.41 - z * 0.37)
    pos.setY(i, k * n * 1.2)
  }
  geo.computeVertexNormals()

  const c = document.createElement('canvas')
  c.width = c.height = 512
  const x = c.getContext('2d')
  x.fillStyle = '#f6f9ff'
  x.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 3500; i++) {
    x.fillStyle = Math.random() < 0.7 ? 'rgba(186,206,238,0.35)' : 'rgba(255,255,255,0.9)'
    const s = 1 + Math.random() * 3
    x.fillRect(Math.random() * 512, Math.random() * 512, s, s)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(45, 45)
  tex.anisotropy = 8
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, emissive: 0x9fb2d4, emissiveIntensity: 0.5, roughness: 0.95 }))
  return mesh
}