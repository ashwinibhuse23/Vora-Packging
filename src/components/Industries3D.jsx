import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function Industries3D({ items }) {
  const containerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const isHoveredRef = useRef(false)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !items.length) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const width = container.clientWidth || 960
    const height = container.clientHeight || 360

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.35, 7.6)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const loader = new THREE.TextureLoader()
    const geometries = []
    const materials = []
    const textures = []

    const cardGroup = new THREE.Group()
    scene.add(cardGroup)

    // Custom shader material that keys out near-white backgrounds cleanly
    const createPodMaterial = (texture) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uOpacity: { value: 1.0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            vec4 tex = texture2D(uMap, vUv);
            float minChannel = min(tex.r, min(tex.g, tex.b));
            float maxChannel = max(tex.r, max(tex.g, tex.b));
            float whiteness = minChannel;
            float chroma = maxChannel - minChannel;
            float alpha = 1.0;
            if (chroma < 0.08 && whiteness > 0.88) {
              alpha = 1.0 - smoothstep(0.88, 0.98, whiteness);
            }
            gl_FragColor = vec4(tex.rgb, tex.a * alpha * uOpacity);
          }
        `,
        transparent: true,
        depthWrite: false,
      })
      materials.push(mat)
      return mat
    }

    const cardGeo = new THREE.PlaneGeometry(2.25, 2.25)
    geometries.push(cardGeo)

    const meshes = items.map((item, index) => {
      const texture = loader.load(item.image)
      texture.colorSpace = THREE.SRGBColorSpace
      textures.push(texture)

      const mat = createPodMaterial(texture)
      const mesh = new THREE.Mesh(cardGeo, mat)
      mesh.userData = { index }
      cardGroup.add(mesh)
      return mesh
    })

    // Subtle floating red & grey background particles
    const particleCount = 60
    const pPositions = new Float32Array(particleCount * 3)
    const pColors = new Float32Array(particleCount * 3)
    const red = new THREE.Color('#dc2626')
    const grey = new THREE.Color('#9ca3af')

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.5
      pPositions[i * 3 + 2] = -2 - Math.random() * 4
      const c = i % 3 === 0 ? red : grey
      pColors[i * 3] = c.r
      pColors[i * 3 + 1] = c.g
      pColors[i * 3 + 2] = c.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(pPositions, 3),
    )
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3))
    geometries.push(particleGeo)

    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
    })
    materials.push(particleMat)

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Auto-advance timer
    const intervalId = window.setInterval(() => {
      if (!isHoveredRef.current && !prefersReducedMotion) {
        setActiveIndex((prev) => (prev + 1) % items.length)
      }
    }, 3400)

    // Raycaster for clicking directly on 3D pods
    const raycaster = new THREE.Raycaster()
    const clickPointer = new THREE.Vector2()
    const handleClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect()
      clickPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      clickPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(clickPointer, camera)
      const hits = raycaster.intersectObjects(meshes)
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.index
        if (typeof hitIdx === 'number') {
          setActiveIndex(hitIdx)
        }
      }
    }
    renderer.domElement.addEventListener('click', handleClick)

    // Pointer parallax
    const pointer = { x: 0, y: 0 }
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    }
    container.addEventListener('pointermove', handlePointerMove, { passive: true })

    // Resize handling
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 960
      const h = container.clientHeight || 360
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    let currentOrbit = 0
    let animationFrameId = 0
    const clock = new THREE.Clock()
    const count = items.length
    const radiusX = 4.6
    const radiusZ = 2.6

    const renderFrame = (elapsed) => {
      const targetOrbit = -(activeIndexRef.current / count) * Math.PI * 2
      // Shortest angular path
      let diff = targetOrbit - currentOrbit
      while (diff > Math.PI) diff -= Math.PI * 2
      while (diff < -Math.PI) diff += Math.PI * 2
      currentOrbit += diff * 0.08

      meshes.forEach((mesh, i) => {
        const angle = (i / count) * Math.PI * 2 + currentOrbit
        const x = Math.sin(angle) * radiusX
        const z = Math.cos(angle) * radiusZ - 1.2
        const depthNorm = (Math.cos(angle) + 1) / 2 // 1 at front, 0 at back

        const floatY = Math.sin(elapsed * 1.6 + i * 0.9) * 0.08
        mesh.position.set(x, floatY + (depthNorm - 0.5) * 0.15, z)

        const scale = 0.58 + depthNorm * 0.62
        mesh.scale.set(scale, scale, 1)

        // Subtle facing tilt
        mesh.rotation.y = -Math.sin(angle) * 0.25 + pointer.x * 0.08
        mesh.rotation.x = pointer.y * 0.06
        mesh.material.uniforms.uOpacity.value = 0.35 + depthNorm * 0.65
      })

      particles.rotation.y = elapsed * 0.04 + pointer.x * 0.05
      particles.rotation.x = pointer.y * 0.04

      renderer.render(scene, camera)
    }

    if (prefersReducedMotion) {
      renderFrame(0)
    } else {
      const animate = () => {
        animationFrameId = window.requestAnimationFrame(animate)
        renderFrame(clock.getElapsedTime())
      }
      animate()
    }

    return () => {
      window.clearInterval(intervalId)
      window.cancelAnimationFrame(animationFrameId)
      renderer.domElement.removeEventListener('click', handleClick)
      container.removeEventListener('pointermove', handlePointerMove)
      resizeObserver.disconnect()
      textures.forEach((t) => t.dispose())
      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [items])

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false
      }}
      className="mt-6 flex flex-col items-center"
    >
      {/* 3D Orbital Carousel Canvas */}
      <div
        ref={containerRef}
        className="h-[260px] w-full cursor-pointer sm:h-[320px] lg:h-[360px]"
      />

      {/* Interactive Industry Selector Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${isActive
                ? 'bg-brand-red text-brand-white shadow-sm'
                : 'border border-brand-grey-border bg-brand-white text-brand-grey-dark hover:border-brand-red/50 hover:text-brand-red'
                }`}
            >
              {item.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
