import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { snowTexture } from './world'

export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 1, 1000)
    camera.position.z = 100
    const renderer = new THREE.WebGLRenderer({ alpha: true })
    renderer.setSize(innerWidth, innerHeight)
    ref.current.appendChild(renderer.domElement)

    const N = 450
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 300
      pos[i * 3 + 1] = (Math.random() - 0.5) * 300
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({
      map: snowTexture(), size: 3, transparent: true, opacity: 0.9, depthWrite: false,
    })
    const snow = new THREE.Points(geo, mat)
    scene.add(snow)

    let id
    const loop = () => {
      const p = geo.attributes.position.array
      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] -= 0.08
        p[i * 3] += Math.sin(Date.now() / 2500 + i) * 0.015
        if (p[i * 3 + 1] < -150) p[i * 3 + 1] = 150
      }
      geo.attributes.position.needsUpdate = true
      renderer.render(scene, camera)
      id = requestAnimationFrame(loop)
    }
    loop()

    const onResize = () => {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(innerWidth, innerHeight)
    }
    addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(id)
      removeEventListener('resize', onResize)
      renderer.dispose()
      ref.current?.removeChild(renderer.domElement)
    }
  }, [])
  return <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }} />
}