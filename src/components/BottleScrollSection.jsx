import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 240

const getFrameUrl = (index) => {
  const num = String(index + 1).padStart(3, '0')
  return `/home/bottle-vid/ezgif-frame-${num}.jpg`
}

const stages = [
  {
    threshold: 0,
    title: 'Precision Closure Assembly',
    subtitle: 'Scroll to inspect every layer of our tamper-evident seal.',
  },
  {
    threshold: 0.35,
    title: 'Multi-Layer Induction Foil',
    subtitle: 'Hermetic barrier engineered against moisture, oxygen & leaks.',
  },
  {
    threshold: 0.7,
    title: 'Airtight Tamper-Proof Bond',
    subtitle: 'Consistent seal integrity across food, pharma & industrial lines.',
  },
]

export default function BottleScrollSection() {
  const [stageIndex, setStageIndex] = useState(0)

  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progressBarRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const ctx2d = canvas.getContext('2d')
    if (!ctx2d) return

    const images = new Array(TOTAL_FRAMES)
    const playhead = { frame: 0 }
    let lastDrawnFrame = -1

    const drawFrame = (frameIndex) => {
      const img = images[frameIndex]
      if (!img || !img.complete || img.naturalWidth === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const targetW = Math.max(1, Math.round(rect.width * dpr))
      const targetH = Math.max(1, Math.round(rect.height * dpr))

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      // Cover-fit drawing so the frame fills the canvas cleanly without distortion
      const imgRatio = img.naturalWidth / img.naturalHeight
      const canvasRatio = targetW / targetH
      let drawW = targetW
      let drawH = targetH
      let offsetX = 0
      let offsetY = 0

      if (canvasRatio > imgRatio) {
        drawH = targetW / imgRatio
        offsetY = (targetH - drawH) / 2
      } else {
        drawW = targetH * imgRatio
        offsetX = (targetW - drawW) / 2
      }

      ctx2d.clearRect(0, 0, targetW, targetH)
      ctx2d.drawImage(img, offsetX, offsetY, drawW, drawH)
      lastDrawnFrame = frameIndex
    }

    // Preload all 240 frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = getFrameUrl(i)
      if (i === 0) {
        img.onload = () => {
          if (lastDrawnFrame === -1) {
            drawFrame(0)
          }
        }
      }
      images[i] = img
    }

    const handleResize = () => {
      const current = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(playhead.frame)))
      drawFrame(current)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(canvas)

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const gsapCtx = gsap.context(() => {
      if (prefersReducedMotion) return

      gsap.to(playhead, {
        frame: TOTAL_FRAMES - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const targetFrame = Math.max(
              0,
              Math.min(TOTAL_FRAMES - 1, Math.round(playhead.frame)),
            )
            if (targetFrame !== lastDrawnFrame) {
              drawFrame(targetFrame)
            }

            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress })
            }

            const nextStage =
              self.progress >= stages[2].threshold
                ? 2
                : self.progress >= stages[1].threshold
                  ? 1
                  : 0
            setStageIndex((prev) => (prev !== nextStage ? nextStage : prev))
          },
        },
      })
    }, sectionRef)

    return () => {
      resizeObserver.disconnect()
      gsapCtx.revert()
    }
  }, [])

  const activeStage = stages[stageIndex]

  return (
    <section
      ref={sectionRef}
      id="bottle-sequence"
      className="relative h-[108vh] w-full overflow-hidden border-t border-brand-grey-border/70 bg-brand-white"
    >
      {/* Full-Screen Frame Canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Scroll-controlled 3D bottle seal sequence"
        className="h-full w-full block"
      />

      {/* Bottom Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 via-black/25 to-transparent"
      />

      {/* Bottom Stage Info & Scroll Progress */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 mx-auto max-w-7xl px-4 sm:bottom-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
              Stage 0{stageIndex + 1} / 0{stages.length}
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-brand-white sm:text-2xl">
              {activeStage.title}
            </h3>
            <p className="mt-0.5 text-xs text-brand-grey-light/90 sm:text-sm">
              {activeStage.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-white/90 uppercase">
            <span>Scroll to animate</span>
            <svg
              className="h-4 w-4 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-brand-white/30">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-brand-red"
          />
        </div>
      </div>
    </section>
  )
}
