import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return // safety: mount might not be available immediately
    const width = mount.clientWidth
    const height = Math.max(400, mount.clientHeight)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xbfd1e5)

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 2000)
    camera.position.set(0, 6, 10)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    // Lights
    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6)
    hemi.position.set(0, 20, 0)
    scene.add(hemi)
    const dir = new THREE.DirectionalLight(0xffffff, 0.6)
    dir.position.set(-3, 10, -10)
    scene.add(dir)

    // Track (long plane)
    const trackLength = 800
    const trackGeom = new THREE.PlaneGeometry(8, trackLength)
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2b })
    const track = new THREE.Mesh(trackGeom, trackMat)
    track.rotation.x = -Math.PI / 2
    track.position.z = -trackLength / 2 + 5
    scene.add(track)

    // Lane lines
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
    for (let z = 0; z > -trackLength; z -= 8) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.01, 2), lineMat)
      dash.position.set(0, 0.01, z)
      scene.add(dash)
    }

    // Car (composed model: body, cabin, wheels)
    const car = new THREE.Group()
    const wheels = []

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x00aa00, metalness: 0.4, roughness: 0.35 })
    const bodyGeom = new THREE.BoxGeometry(1.4, 0.5, 2.2)
    const body = new THREE.Mesh(bodyGeom, bodyMat)
    body.position.set(0, 0.45, 0)
    car.add(body)

    // Sloped hood (slightly rotated thin box)
    const hoodMat = new THREE.MeshStandardMaterial({ color: 0x009900, metalness: 0.45, roughness: 0.35 })
    const hoodGeom = new THREE.BoxGeometry(1.4, 0.12, 0.9)
    const hood = new THREE.Mesh(hoodGeom, hoodMat)
    hood.position.set(0, 0.6, 0.7)
    hood.rotation.x = -0.15
    car.add(hood)

    // Cabin / windshield
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x66ccff, metalness: 0.05, roughness: 0.2, opacity: 0.85, transparent: true })
    const cabinGeom = new THREE.BoxGeometry(0.9, 0.45, 1.0)
    const cabin = new THREE.Mesh(cabinGeom, cabinMat)
    cabin.position.set(0, 0.9, -0.1)
    car.add(cabin)

    // Bumpers
    const bumperMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.6, roughness: 0.4 })
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), bumperMat)
    frontBumper.position.set(0, 0.35, 1.25)
    car.add(frontBumper)
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.12), bumperMat)
    rearBumper.position.set(0, 0.35, -1.25)
    car.add(rearBumper)

    // Side mirrors
    const mirrorMat = new THREE.MeshStandardMaterial({ color: 0x003311, metalness: 0.2, roughness: 0.5 })
    const leftMirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.06), mirrorMat)
    leftMirror.position.set(-0.9, 0.9, 0.1)
    leftMirror.rotation.y = 0.2
    car.add(leftMirror)
    const rightMirror = leftMirror.clone()
    rightMirror.position.set(0.9, 0.9, 0.1)
    rightMirror.rotation.y = -0.2
    car.add(rightMirror)

    // Wheels + rims
    const wheelGeom = new THREE.CylinderGeometry(0.25, 0.25, 0.22, 20)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.1, roughness: 0.8 })
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.8, roughness: 0.25 })
    const wheelPositions = [
      [-0.55, 0.25, 0.8],
      [0.55, 0.25, 0.8],
      [-0.55, 0.25, -0.8],
      [0.55, 0.25, -0.8],
    ]
    for (const p of wheelPositions) {
      const wg = new THREE.Group()
      const tire = new THREE.Mesh(wheelGeom, tireMat)
      tire.rotation.z = Math.PI / 2
      tire.position.set(0, 0, 0)
      wg.add(tire)
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 24), rimMat)
      rim.rotation.x = Math.PI / 2
      rim.position.set(0, 0, 0)
      wg.add(rim)
      wg.position.set(p[0], p[1], p[2])
      car.add(wg)
      wheels.push(wg)
    }

    // Headlights (emissive spheres + tiny spotlights)
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffcc, emissive: 0xffffcc, emissiveIntensity: 0.8 })
    const leftHead = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), headMat)
    leftHead.position.set(-0.35, 0.45, 1.15)
    car.add(leftHead)
    const rightHead = leftHead.clone()
    rightHead.position.set(0.35, 0.45, 1.15)
    car.add(rightHead)
    const headLightL = new THREE.SpotLight(0xfff1c7, 0.8, 8, Math.PI / 8, 0.5)
    headLightL.position.set(-0.35, 0.45, 1.15)
    headLightL.target.position.set(-0.35, 0.35, 4)
    scene.add(headLightL)
    scene.add(headLightL.target)
    const headLightR = new THREE.SpotLight(0xfff1c7, 0.8, 8, Math.PI / 8, 0.5)
    headLightR.position.set(0.35, 0.45, 1.15)
    headLightR.target.position.set(0.35, 0.35, 4)
    scene.add(headLightR)
    scene.add(headLightR.target)

    car.position.set(0, 0.6, 5)
    scene.add(car)

    // Obstacles
    const obstacles = []
    const obsMat = new THREE.MeshStandardMaterial({ color: 0xaa0000 })
    for (let i = 1; i <= 30; i++) {
      const z = -i * (Math.random() * 15 + 10)
      const x = (Math.random() * 6 - 3) // between -3 and 3
      const size = Math.random() * 0.8 + 0.6
      const box = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), obsMat)
      box.position.set(x, size / 2, z)
      scene.add(box)
      obstacles.push(box)
    }

    // Ground helper (subtle)
    const grid = new THREE.GridHelper(trackLength, 50, 0x111111, 0x111111)
    grid.rotation.x = 0
    grid.position.y = 0.001
    scene.add(grid)

    // Movement & collision
    let speed = 0.4
    let running = true
    const carBox = new THREE.Box3()
    const obsBox = new THREE.Box3()

    // Keyboard controls
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') car.position.x = Math.max(car.position.x - 0.6, -3)
      if (e.key === 'ArrowRight' || e.key === 'd') car.position.x = Math.min(car.position.x + 0.6, 3)
      if (e.key === ' ') {
        // toggle
        running = !running
        if (running && speed === 0) speed = 0.4
      }
      if (e.key === 'r') {
        // reset
        car.position.set(0, 0.6, 5)
        speed = 0.4
        obsMat.color.set(0xaa0000)
        bodyMat.color.set(0x00aa00)
        running = true
      }
    }
    window.addEventListener('keydown', onKey)

    // Resize
    const onResize = () => {
      const w = mount.clientWidth
      const h = Math.max(400, mount.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // Animation loop
    const clock = new THREE.Clock()
    const animate = () => {
      const dt = clock.getDelta()

      if (running && speed > 0) {
        car.position.z -= speed
      }

      // move camera behind car
      camera.position.lerp(new THREE.Vector3(car.position.x, car.position.y + 4, car.position.z + 10), 0.08)
      camera.lookAt(car.position.x, car.position.y, car.position.z)

      // collision detection (use chassis/body for tighter bounds)
      carBox.setFromObject(body)
      for (const o of obstacles) {
        obsBox.setFromObject(o)
        if (carBox.intersectsBox(obsBox)) {
          speed = 0
          running = false
          bodyMat.color.set(0xff0000)
          obsMat.color.set(0x550000)
          break
        }
      }

      // rotate wheels when moving
      if (running && speed > 0) {
        for (const w of wheels) {
          w.rotation.x -= speed * 0.6
        }
      }

      renderer.render(scene, camera)
      reqId = requestAnimationFrame(animate)
    }

    let reqId = requestAnimationFrame(animate)

    // cleanup
    return () => {
      cancelAnimationFrame(reqId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
      mount.removeChild(renderer.domElement)
      // dispose geometries and materials
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
    }
  }, [])

  return (
    <div style={{ width: '100%', height: '600px', borderRadius: 6, overflow: 'hidden' }} ref={mountRef} />
  )
}
