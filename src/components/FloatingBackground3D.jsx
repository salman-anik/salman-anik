'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function FloatingBackground3D({ theme = 'light' }) {
  const containerRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.set(0, 1.4, 11.5)

    // Studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.1)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8)
    keyLight.position.set(5, 8, 6)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.4)
    rimLight.position.set(-6, 3, -4)
    scene.add(rimLight)

    const modelPivot = new THREE.Group()
    scene.add(modelPivot)

    let mixer = null
    let loadedModel = null
    let disposed = false

    const loader = new GLTFLoader()
    loader.load(
      '/models/robot.glb',
      (gltf) => {
        if (disposed) return
        const model = gltf.scene
        model.scale.setScalar(0.85)
        model.position.set(0, -1.65, 0)
        modelPivot.add(model)
        loadedModel = model

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model)
          const preferred =
            gltf.animations.find((clip) => clip.name === 'Idle') ||
            gltf.animations.find((clip) => clip.name === 'Walking') ||
            gltf.animations[0]
          const action = mixer.clipAction(preferred)
          action.play()
        }
      },
      undefined,
      () => {
        // Non-fatal if model fails to load
      },
    )

    let pointerX = 0
    let pointerY = 0
    let scrollFactor = 0

    const handlePointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      scrollFactor = window.scrollY / maxScroll
    }

    const updatePlacement = () => {
      const isMobile = window.innerWidth < 768
      modelPivot.position.x = isMobile ? 0 : 3.25
      modelPivot.scale.setScalar(isMobile ? 0.72 : 1)
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      updatePlacement()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let rafId = 0

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      const isDark = themeRef.current === 'dark'
      rimLight.color.setHex(isDark ? 0x2dd4bf : 0x0f766e)
      rimLight.intensity = isDark ? 1.8 : 1.1
      renderer.toneMappingExposure = isDark ? 1.15 : 1.0

      if (mixer && !reducedMotion) {
        mixer.update(delta)
      }

      // Smooth floating, scroll drift, and pointer look-at
      const targetRotY = -0.38 + pointerX * 0.35 + scrollFactor * Math.PI * 0.85
      const targetRotX = pointerY * 0.14
      modelPivot.rotation.y += (targetRotY - modelPivot.rotation.y) * 0.05
      modelPivot.rotation.x += (targetRotX - modelPivot.rotation.x) * 0.05
      modelPivot.position.y = Math.sin(elapsed * 1.1) * 0.22 - scrollFactor * 0.45

      renderer.render(scene, camera)

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    updatePlacement()
    handleScroll()
    renderFrame()

    return () => {
      disposed = true
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)

      if (loadedModel) {
        loadedModel.traverse((child) => {
          if (child.isMesh) {
            child.geometry?.dispose()
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose())
            } else {
              child.material?.dispose()
            }
          }
        })
      }
      envTexture.dispose()
      pmremGenerator.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="floating-3d-bg"
      aria-hidden="true"
    />
  )
}

export default FloatingBackground3D
