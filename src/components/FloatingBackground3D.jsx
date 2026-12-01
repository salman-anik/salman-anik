'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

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
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 14)

    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // 1. Primary floating Icosahedron + inner core (right side)
    const primaryGroup = new THREE.Group()
    primaryGroup.position.set(4.8, 1.8, -1.5)
    rootGroup.add(primaryGroup)

    const icoGeo = new THREE.IcosahedronGeometry(2.05, 1)
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x0f766e,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const icoMesh = new THREE.Mesh(icoGeo, icoMat)
    primaryGroup.add(icoMesh)

    const coreGeo = new THREE.IcosahedronGeometry(1.15, 0)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.1,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    primaryGroup.add(coreMesh)

    const ringGeo = new THREE.TorusGeometry(2.75, 0.025, 12, 72)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0f766e,
      transparent: true,
      opacity: 0.2,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    ringMesh.rotation.x = Math.PI * 0.36
    ringMesh.rotation.y = Math.PI * 0.14
    primaryGroup.add(ringMesh)

    // 2. Secondary floating TorusKnot (left side)
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.34, 84, 14)
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotMat)
    knotMesh.position.set(-5.2, -1.6, -2.5)
    rootGroup.add(knotMesh)

    // 3. Tertiary Octahedron (lower right)
    const octGeo = new THREE.OctahedronGeometry(1.2, 0)
    const octMat = new THREE.MeshBasicMaterial({
      color: 0x0f766e,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    })
    const octMesh = new THREE.Mesh(octGeo, octMat)
    octMesh.position.set(4.2, -3.4, -3.2)
    rootGroup.add(octMesh)

    // 4. Subtle floating 3D particles
    const particleCount = 70
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
    }
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0x0f766e,
      size: 0.075,
      transparent: true,
      opacity: 0.35,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    rootGroup.add(particles)

    const applyThemePalette = (mode) => {
      const isDark = mode === 'dark'
      icoMat.color.setHex(isDark ? 0x2dd4bf : 0x0f766e)
      icoMat.opacity = isDark ? 0.24 : 0.18
      coreMat.color.setHex(isDark ? 0x2dd4bf : 0x14b8a6)
      coreMat.opacity = isDark ? 0.08 : 0.07
      ringMat.color.setHex(isDark ? 0x5eead4 : 0x0f766e)
      ringMat.opacity = isDark ? 0.22 : 0.16
      knotMat.color.setHex(isDark ? 0x60a5fa : 0x2563eb)
      knotMat.opacity = isDark ? 0.16 : 0.12
      octMat.color.setHex(isDark ? 0x2dd4bf : 0x0f766e)
      octMat.opacity = isDark ? 0.2 : 0.14
      particlesMat.color.setHex(isDark ? 0x5eead4 : 0x0f766e)
      particlesMat.opacity = isDark ? 0.4 : 0.28
    }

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

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clock = new THREE.Clock()
    let rafId = 0

    const renderFrame = () => {
      const t = clock.getElapsedTime()
      applyThemePalette(themeRef.current)

      // Smoothly interpolate root group toward pointer parallax
      rootGroup.rotation.y += (pointerX * 0.12 - rootGroup.rotation.y) * 0.04
      rootGroup.rotation.x += (-pointerY * 0.08 - rootGroup.rotation.x) * 0.04

      // Primary icosahedron float & spin
      primaryGroup.position.y = 1.8 + Math.sin(t * 0.7) * 0.35 - scrollFactor * 1.4
      icoMesh.rotation.x = t * 0.16 + scrollFactor * 1.6
      icoMesh.rotation.y = t * 0.22
      coreMesh.rotation.y = -t * 0.28
      ringMesh.rotation.z = t * 0.14

      // Secondary torus knot float & spin
      knotMesh.position.y = -1.6 + Math.cos(t * 0.55) * 0.4 + scrollFactor * 1.8
      knotMesh.rotation.x = t * 0.12 + scrollFactor * 1.2
      knotMesh.rotation.y = -t * 0.18

      // Tertiary octahedron
      octMesh.position.y = -3.4 + Math.sin(t * 0.8 + 1.4) * 0.3 + scrollFactor * 2.2
      octMesh.rotation.x = -t * 0.2
      octMesh.rotation.z = t * 0.15

      // Gentle particle drift
      particles.rotation.y = t * 0.03 + scrollFactor * 0.4

      renderer.render(scene, camera)

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    handleScroll()
    renderFrame()

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)

      icoGeo.dispose()
      icoMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      knotGeo.dispose()
      knotMat.dispose()
      octGeo.dispose()
      octMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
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
