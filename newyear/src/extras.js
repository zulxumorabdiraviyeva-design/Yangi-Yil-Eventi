
import * as THREE from 'three'
import { part } from './world'
import { makePerson } from './life'

const glassMat = new THREE.MeshStandardMaterial({
  color: 0x9fc8e8,
  transparent: true,
  opacity: 0.78,
  roughness: 0.1,
  metalness: 0.3
})

const glassBox = (w, h, d, x, y, z) => {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    glassMat
  )
  m.position.set(x, y, z)
  return m
}

const lamp = (w, h, color, x, y, z) => {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, 0.12),
    new THREE.MeshBasicMaterial({ color })
  )
  m.position.set(x, y, z)
  return m
}

const wheelAt = (g, x, y, z, r, w = 0.3) => {
  const tire = part(
    new THREE.CylinderGeometry(r, r, w, 20),
    0x151515, x, y, z
  )
  tire.rotation.z = Math.PI / 2
  g.add(tire)

  const rim = part(
    new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.04, 12),
    0xc7ccd4, x, y, z
  )
  rim.rotation.z = Math.PI / 2
  g.add(rim)

  const hub = part(
    new THREE.CylinderGeometry(r * 0.2, r * 0.2, w + 0.08, 8),
    0x555a63, x, y, z
  )
  hub.rotation.z = Math.PI / 2
  g.add(hub)
}

const flat = (inner, outer, color, y) => {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(inner, outer, 96),
    new THREE.MeshStandardMaterial({ color })
  )
  m.rotation.x = -Math.PI / 2
  m.position.y = y
  return m
}

const strip = (from, to, width, color, y, deg) => {
  const grp = new THREE.Group()
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(to - from, width),
    new THREE.MeshStandardMaterial({ color })
  )
  m.rotation.x = -Math.PI / 2
  m.position.set((from + to) / 2, y, 0)
  grp.add(m)
  grp.rotation.y = -(deg * Math.PI) / 180
  return grp
}

export function makeRoad() {
  const g = new THREE.Group()

  g.add(flat(46.5, 53.5, 0x3a3f4a, 0.05))
  g.add(flat(49.9, 50.1, 0xffd400, 0.07))
  g.add(flat(26.5, 31.5, 0x3a3f4a, 0.05))
  g.add(flat(28.9, 29.1, 0xffffff, 0.07))

  ;[0, 90, 180, 270].forEach((d) => {
    g.add(strip(28, 50, 4, 0x3a3f4a, 0.06, d))
  })

  g.add(flat(56.5, 59.5, 0x5a4a3a, 0.04))
  g.add(flat(57.2, 57.45, 0xb0b8c4, 0.09))
  g.add(flat(58.55, 58.8, 0xb0b8c4, 0.09))

  return g
}

const MODELS = {
  nexia: {
    L: 4.1, W: 1.7, bh: 0.55, ch: 0.55,
    cl: 1.9, cz: -0.25, wr: 0.34, kind: 'sedan'
  },
  cobalt: {
    L: 4.4, W: 1.75, bh: 0.58, ch: 0.58,
    cl: 2.1, cz: -0.3, wr: 0.36, kind: 'sedan'
  },
  spark: {
    L: 3.6, W: 1.6, bh: 0.55, ch: 0.62,
    cl: 2.0, cz: -0.2, wr: 0.32, kind: 'hatch'
  },
  damas: {
    L: 3.7, W: 1.55, bh: 0.7, ch: 0.75,
    cl: 3.1, cz: -0.1, wr: 0.32, kind: 'van'
  },
}

const ORDER = [
  'nexia', 'cobalt', 'spark', 'damas',
  'nexia', 'cobalt', 'spark'
]

let carCounter = 0

export function makeCar(color, model) {
  const key = model || ORDER[carCounter++ % ORDER.length]
  const m = MODELS[key]
  const body = key === 'damas' ? 0xf4f4f4 : color

  const g = new THREE.Group()
  const y0 = m.wr * 0.9

  g.add(part(
    new THREE.BoxGeometry(m.W, m.bh, m.L),
    body, 0, y0 + m.bh / 2, 0
  ))

  g.add(part(
    new THREE.BoxGeometry(m.W * 0.86, m.ch, m.cl),
    body, 0, y0 + m.bh + m.ch / 2, m.cz
  ))

  const gy = y0 + m.bh + m.ch * 0.52
  const cw = m.W * 0.86

  g.add(glassBox(
    cw + 0.04, m.ch * 0.62, m.cl - 0.55,
    0, gy, m.cz
  ))

  g.add(glassBox(
    cw - 0.3, m.ch * 0.62, m.cl + 0.04,
    0, gy, m.cz
  ))

  if (m.kind === 'sedan') {
    g.add(part(
      new THREE.BoxGeometry(m.W * 0.9, 0.06, 0.9),
      0x000000, 0, y0 + m.bh + 0.01, m.L / 2 - 0.75
    ))

    g.add(part(
      new THREE.BoxGeometry(m.W * 0.9, 0.06, 0.7),
      0x000000, 0, y0 + m.bh + 0.01, -m.L / 2 + 0.55
    ))
  }

  ;[-1, 1].forEach((s) => {
    ;[0.3, -0.8].forEach((z) => {
      g.add(part(
        new THREE.BoxGeometry(0.03, m.bh * 0.9, 0.03),
        0x222222,
        s * (m.W / 2 + 0.01),
        y0 + m.bh * 0.5,
        z
      ))
    })

    g.add(part(
      new THREE.BoxGeometry(0.1, 0.1, 0.18),
      body,
      s * (m.W / 2 + 0.1),
      y0 + m.bh + 0.12,
      m.cz + m.cl / 2 - 0.1
    ))

    g.add(part(
      new THREE.BoxGeometry(0.18, 0.04, 0.04),
      0x222222,
      s * (m.W / 2 - 0.1),
      y0 + m.bh * 0.55,
      0.3
    ))
  })

  g.add(part(
    new THREE.BoxGeometry(m.W + 0.08, 0.28, 0.2),
    0x2a2a2a, 0, y0 + 0.15, m.L / 2 + 0.03
  ))

  g.add(part(
    new THREE.BoxGeometry(m.W + 0.08, 0.28, 0.2),
    0x2a2a2a, 0, y0 + 0.15, -m.L / 2 - 0.03
  ))

  g.add(part(
    new THREE.BoxGeometry(0.55, 0.14, 0.04),
    0xffffff, 0, y0 + 0.2, m.L / 2 + 0.14
  ))

  g.add(part(
    new THREE.BoxGeometry(0.55, 0.14, 0.04),
    0xffffff, 0, y0 + 0.2, -m.L / 2 - 0.14
  ))

  g.add(part(
    new THREE.BoxGeometry(0.5, 0.18, 0.04),
    0x333333, 0, y0 + m.bh * 0.55, m.L / 2 + 0.02
  ))

  ;[-1, 1].forEach((s) => {
    g.add(lamp(
      0.34, 0.2, 0xfff3b0,
      s * m.W * 0.34,
      y0 + m.bh * 0.68,
      m.L / 2 + 0.01
    ))

    g.add(lamp(
      0.3, 0.18, 0xd00000,
      s * m.W * 0.36,
      y0 + m.bh * 0.68,
      -m.L / 2 - 0.01
    ))
  })

  ;[-1, 1].forEach((sx) => {
    ;[-1, 1].forEach((sz) => {
      wheelAt(
        g,
        sx * (m.W / 2 - 0.05),
        m.wr,
        sz * (m.L / 2 - 0.85),
        m.wr,
        0.26
      )
    })
  })

  return g
}

export function makeBus() {
  const g = new THREE.Group()

  g.add(part(
    new THREE.BoxGeometry(2.5, 2.4, 8.4),
    0xf2f2f2, 0, 1.75, 0
  ))

  g.add(part(
    new THREE.BoxGeometry(2.52, 0.5, 8.42),
    0x1f6fd1, 0, 0.8, 0
  ))

  g.add(part(
    new THREE.BoxGeometry(2.4, 0.2, 8.2),
    0x1f6fd1, 0, 3.0, 0
  ))

  ;[-1, 1].forEach((s) => {
    for (let i = 0; i < 6; i++) {
      g.add(part(
        new THREE.BoxGeometry(0.04, 0.9, 0.95),
        0x8fb8d8, s * 1.26, 2.1, -3.2 + i * 1.25
      ))
    }

    g.add(part(
      new THREE.BoxGeometry(0.05, 1.7, 0.9),
      0x4a6a8a, s * 1.27, 1.5, 3
    ))
  })

  g.add(glassBox(2.2, 1.0, 0.06, 0, 2.15, 4.22))
  g.add(glassBox(2.2, 0.8, 0.06, 0, 2.15, -4.22))

  g.add(part(
    new THREE.BoxGeometry(1.6, 0.35, 0.05),
    0x111111, 0, 3.0, 4.23
  ))

  g.add(part(
    new THREE.BoxGeometry(2.6, 0.3, 0.3),
    0x2a2a2a, 0, 0.55, 4.3
  ))

  g.add(part(
    new THREE.BoxGeometry(2.6, 0.3, 0.3),
    0x2a2a2a, 0, 0.55, -4.3
  ))

  ;[-1, 1].forEach((s) => {
    g.add(lamp(0.4, 0.3, 0xfff3b0, s * 0.9, 0.95, 4.23))
    g.add(lamp(0.3, 0.25, 0xd00000, s * 0.9, 0.95, -4.23))
  })

  ;[-1, 1].forEach((sx) => {
    ;[-1, 1].forEach((sz) => {
      wheelAt(g, sx * 1.2, 0.5, sz * 2.8, 0.5, 0.35)
    })
  })

  return g
}

export function makeTrainCar(color, loco) {
  const g = new THREE.Group()

  g.add(part(
    new THREE.BoxGeometry(2.4, 0.5, 6.2),
    0x2a2a2a, 0, 0.9, 0
  ))

  if (loco) {
    g.add(part(
      new THREE.BoxGeometry(2.4, 2.4, 3.2),
      color, 0, 2.3, -1.4
    ))

    g.add(part(
      new THREE.BoxGeometry(2.1, 1.5, 2.8),
      color, 0, 2.05, 1.7
    ))

    const boiler = part(
      new THREE.CylinderGeometry(0.5, 0.5, 2.8, 14),
      0x222222, 0, 2.2, 1.7
    )
    boiler.rotation.x = Math.PI / 2
    g.add(boiler)

    g.add(part(
      new THREE.CylinderGeometry(0.28, 0.35, 0.9, 10),
      0x1a1a1a, 0, 3.4, 2.6
    ))

    g.add(part(
      new THREE.BoxGeometry(2.6, 0.2, 3.4),
      0x333333, 0, 3.6, -1.4
    ))

    ;[-1, 1].forEach((s) => {
      g.add(glassBox(0.05, 0.9, 1.3, s * 1.21, 2.9, -1.4))
    })

    g.add(glassBox(1.5, 0.9, 0.05, 0, 2.9, -3.02))

    g.add(part(
      new THREE.SphereGeometry(0.28, 10, 10),
      0xfff3b0, 0, 2.1, 3.15
    ))

    g.add(part(
      new THREE.BoxGeometry(2.5, 0.7, 0.2),
      0xd62828, 0, 0.85, 3.2
    ))
  } else {
    g.add(part(
      new THREE.BoxGeometry(2.4, 2.4, 6),
      color, 0, 2.3, 0
    ))

    g.add(part(
      new THREE.BoxGeometry(2.5, 0.3, 6.2),
      0x333333, 0, 3.6, 0
    ))

    g.add(part(
      new THREE.BoxGeometry(2.42, 0.25, 6),
      0xf2f2f2, 0, 1.5, 0
    ))

    ;[-1, 1].forEach((s) => {
      for (let i = 0; i < 5; i++) {
        g.add(part(
          new THREE.BoxGeometry(0.05, 0.9, 0.8),
          0x9cc6e6, s * 1.21, 2.6, -2.2 + i * 1.1
        ))
      }
    })
  }

  ;[-1, 1].forEach((sx) => {
    ;[-1.9, -0.6, 0.7, 2].forEach((z) => {
      wheelAt(g, sx * 1, 0.5, z, 0.5, 0.25)
    })
  })

  return g
}

export function makeClockTower() {
  const g = new THREE.Group()

  g.add(part(
    new THREE.BoxGeometry(3, 10, 3),
    0xb9a58a, 0, 5, 0
  ))

  g.add(part(
    new THREE.BoxGeometry(3.8, 3.8, 3.8),
    0xd9c7a8, 0, 11.9, 0
  ))

  const roof = part(
    new THREE.ConeGeometry(3.4, 3.2, 4),
    0x7a2e2e, 0, 15.4, 0
  )
  roof.rotation.y = Math.PI / 4
  g.add(roof)

  g.add(part(
    new THREE.ConeGeometry(1.5, 0.9, 4),
    0xffffff, 0, 16.4, 0
  ))

  const c = document.createElement('canvas')
  c.width = c.height = 256

  const x = c.getContext('2d')
  const tex = new THREE.CanvasTexture(c)

  const hand = (a, len, w) => {
    x.lineWidth = w
    x.lineCap = 'round'
    x.beginPath()
    x.moveTo(128, 128)
    x.lineTo(
      128 + Math.sin(a) * len,
      128 - Math.cos(a) * len
    )
    x.stroke()
  }

  const draw = () => {
    x.fillStyle = '#fffbea'
    x.fillRect(0, 0, 256, 256)

    x.strokeStyle = '#222'
    x.lineWidth = 10
    x.beginPath()
    x.arc(128, 128, 118, 0, Math.PI * 2)
    x.stroke()

    x.fillStyle = '#222'
    x.font = 'bold 34px Arial'
    x.textAlign = 'center'
    x.textBaseline = 'middle'

    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2
      x.fillText(
        String(i),
        128 + Math.sin(a) * 92,
        128 - Math.cos(a) * 92
      )
    }

    const d = new Date()
    const m = d.getMinutes() + d.getSeconds() / 60

    x.strokeStyle = '#222'

    hand(
      ((d.getHours() % 12) + m / 60) / 12 * Math.PI * 2,
      50, 10
    )

    hand((m / 60) * Math.PI * 2, 74, 6)

    x.strokeStyle = '#d62828'
    hand((d.getSeconds() / 60) * Math.PI * 2, 84, 2)

    tex.needsUpdate = true
  }

  draw()

  const faceMat = new THREE.MeshBasicMaterial({ map: tex })

  ;[0, 1, 2, 3].forEach((i) => {
    const f = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 3),
      faceMat
    )

    f.rotation.y = (i * Math.PI) / 2

    f.position.set(
      Math.sin((i * Math.PI) / 2) * 1.93,
      11.9,
      Math.cos((i * Math.PI) / 2) * 1.93
    )

    g.add(f)
  })

  g.userData.update = draw

  return g
}

const KINDS = {
  cottage: {
    n: 1, w: 8, d: 7, cols: 2, sp: 4.8, pitched: true
  },
  two: {
    n: 2, w: 9, d: 7.5, cols: 3, sp: 2.8, pitched: true
  },
  three: {
    n: 3, w: 9, d: 8, cols: 3, sp: 2.8, pitched: false
  },
  block: {
    n: 5, w: 12, d: 9, cols: 4, sp: 3, pitched: false
  },
}

const FH = 3.4

// Deraza ichidagi odam
const makeWindow = (person) => {
  const g = new THREE.Group()

  const mat = new THREE.MeshBasicMaterial({
    color: 0x44566e
  })

  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 1.4),
    mat
  )

  back.position.z = 0.02
  g.add(back)

  if (person) {
    const human = makePerson(
      0x315b91,
      0x20242f,
      0xd9a078,
      0x292929
    )

    // Odamni deraza ichkarisida kichraytiramiz
    human.scale.set(0.42, 0.42, 0.42)

    // Derazadan tashqariga chiqib ketmasligi uchun
    human.position.set(0, -0.43, -0.28)

    // MakePerson yuzi +X tomonga qaraydi.
    // -90 gradus burilganda +Z tomonga qaraydi.
    human.rotation.y = -Math.PI / 2

    // Oyoqlar ko'rinmaydi
    human.userData.legs.forEach((leg) => {
      leg.visible = false
    })

    human.userData.isWindowPerson = true

    g.add(human)
    g.userData.windowPerson = human
  }

  const fc = 0xf2efe6

  // Deraza gorizontal romlari
  ;[0.7, -0.7].forEach((y) => {
    g.add(part(
      new THREE.BoxGeometry(1.4, 0.1, 0.14),
      fc, 0, y, 0.07
    ))
  })

  // Deraza vertikal romlari
  ;[0.6, -0.6].forEach((x) => {
    g.add(part(
      new THREE.BoxGeometry(0.1, 1.4, 0.14),
      fc, x, 0, 0.07
    ))
  })

  // Deraza tokchasi
  g.add(part(
    new THREE.BoxGeometry(1.55, 0.1, 0.3),
    0xcfc8b8, 0, -0.78, 0.15
  ))

  return { group: g, mat }
}

function gableRoof(w, d, rh, color, over) {
  const s = new THREE.Shape()

  s.moveTo(-d / 2 - over, 0)
  s.lineTo(d / 2 + over, 0)
  s.lineTo(0, rh)
  s.closePath()

  const len = w + over * 2

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: len,
    bevelEnabled: false
  })

  geo.translate(0, 0, -len / 2)
  geo.rotateY(Math.PI / 2)

  return new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      color,
      flatShading: true,
      roughness: 0.9
    })
  )
}

export function makeHouseKind(kind, wallColor) {
  const k = KINDS[kind]
  const g = new THREE.Group()
  const wins = []
  const windowPeople = []

  const H = k.n * FH

  const box = (w, h, d, c, x, y, z) => {
    return part(
      new THREE.BoxGeometry(w, h, d),
      c, x, y, z
    )
  }

  const trim = 0xf2efe6

  // Uyning asosiy devori
  g.add(box(
    k.w, H, k.d,
    wallColor, 0, H / 2, 0
  ))

  // Poydevor
  g.add(box(
    k.w + 0.3, 0.55, k.d + 0.3,
    0x7d7f86, 0, 0.27, 0
  ))

  // Burchak ustunlari
  ;[-1, 1].forEach((sx) => {
    ;[-1, 1].forEach((sz) => {
      g.add(box(
        0.3, H, 0.3,
        trim,
        sx * k.w / 2,
        H / 2,
        sz * k.d / 2
      ))
    })
  })

  // Qavatlar orasidagi chiziqlar
  for (let f = 1; f < k.n; f++) {
    g.add(box(
      k.w + 0.2, 0.25, k.d + 0.2,
      trim, 0, f * FH, 0
    ))
  }

  let rh = 0

  if (k.pitched) {
    rh = 3.6

    const roof = gableRoof(
      k.w, k.d, rh, 0x7a2e2e, 0.7
    )

    roof.position.y = H
    g.add(roof)

    const snow = gableRoof(
      k.w - 0.3, k.d, rh, 0xffffff, 0.55
    )

    snow.position.y = H + 0.16
    g.add(snow)

    g.add(box(
      1, 2.4, 1,
      0x8a4b3a,
      k.w * 0.25,
      H + 2.7,
      -k.d * 0.2
    ))

    g.add(box(
      1.3, 0.22, 1.3,
      0xffffff,
      k.w * 0.25,
      H + 3.95,
      -k.d * 0.2
    ))
  } else {
    g.add(box(
      k.w + 0.5, 0.6, k.d + 0.5,
      0xcfc8b8, 0, H + 0.3, 0
    ))

    g.add(box(
      k.w, 0.2, k.d,
      0xffffff, 0, H + 0.7, 0
    ))

    g.add(box(
      2.4, 1.8, 2.4,
      0xb9b4a8,
      k.w / 4,
      H + 1.7,
      -k.d / 4
    ))

    g.add(box(
      0.1, 2.4, 0.1,
      0x444444,
      -k.w / 4,
      H + 2,
      k.d / 5
    ))
  }

  // Derazalar
  let wi = 0

  for (let f = 0; f < k.n; f++) {
    for (let c = 0; c < k.cols; c++) {
      const x = (c - (k.cols - 1) / 2) * k.sp

      if (f === 0 && Math.abs(x) < 1.6) {
        continue
      }

      const { group: win, mat } = makeWindow(wi % 3 !== 2)

      win.position.set(
        x,
        f * FH + 2,
        k.d / 2
      )

      g.add(win)
      wins.push(mat)

      if (win.userData.windowPerson) {
        windowPeople.push(win.userData.windowPerson)
      }

      wi++
    }

    // Yon tomondagi derazalar
    ;[-1, 1].forEach((s) => {
      const sw = makeWindow(f % 2 === 0)

      sw.group.position.set(
        s * k.w / 2,
        f * FH + 2,
        0
      )

      sw.group.rotation.y = s * Math.PI / 2

      g.add(sw.group)
      wins.push(sw.mat)

      if (sw.group.userData.windowPerson) {
        windowPeople.push(sw.group.userData.windowPerson)
      }
    })
  }

  // Eshik usti
  g.add(box(
    2, 0.15, 0.2,
    trim, 0, 2.7, k.d / 2 + 0.1
  ))

  ;[-0.9, 0.9].forEach((x) => {
    g.add(box(
      0.14, 2.7, 0.2,
      trim, x, 1.35, k.d / 2 + 0.1
    ))
  })

  // Eshik
  const door = new THREE.Group()

  door.position.set(
    -0.8, 0, k.d / 2 + 0.06
  )

  door.add(box(
    1.6, 2.6, 0.12,
    0x6b3f22, 0.8, 1.3, 0
  ))

  door.add(part(
    new THREE.SphereGeometry(0.07, 8, 8),
    0xd4af37, 1.4, 1.3, 0.1
  ))

  g.add(door)

  // Eshik oldidagi maydoncha
  g.add(box(
    2.6, 0.2, 1,
    0xa8aab2, 0, 0.1, k.d / 2 + 0.5
  ))

  const porchMat = new THREE.MeshBasicMaterial({
    color: 0x6b6b5a
  })

  const porch = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 10),
    porchMat
  )

  porch.position.set(
    1.35, 2.9, k.d / 2 + 0.3
  )

  g.add(porch)

  // Ko'p qavatli uy balkonlari
  if (!k.pitched) {
    for (let f = 1; f < k.n; f++) {
      g.add(box(
        k.w * 0.8, 0.18, 1.1,
        0xd9d4c5,
        0, f * FH + 0.1,
        k.d / 2 + 0.55
      ))

      g.add(box(
        k.w * 0.8, 0.8, 0.06,
        0x333a44,
        0, f * FH + 0.6,
        k.d / 2 + 1.08
      ))
    }
  }

  return {
    group: g,
    wins,
    windowPeople,
    door,
    porch: porchMat,

    doorLocal: new THREE.Vector3(
      0, 0, k.d / 2 + 0.9
    ),

    height: H + (k.pitched ? rh : 2.6),

    radius: Math.max(k.w, k.d) / 2 + 0.5,
  }
}
