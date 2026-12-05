import { useEffect, useRef } from 'react'
import './ScrollReveal.css'

const frames = [
  '/frames/frame_001.jpg',
  '/frames/frame_002.jpg',
  '/frames/frame_003.jpg',
  '/frames/frame_004.jpg',
  '/frames/frame_005.jpg',
  '/frames/frame_007.jpg',
  '/frames/frame_008.jpg',
  '/frames/frame_009.jpg',
  '/frames/frame_010.jpg',
]

export default function ScrollReveal() {
  const sceneRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!scene || !stage || !canvas || !context) {
      console.error('Unable to initialize the jewellery frame animation canvas.')
      return undefined
    }

    const images = frames.map(src => {
      const image = new Image()
      image.decoding = 'async'
      image.onload = scheduleRender
      image.onerror = () => console.error(`Unable to load animation frame: ${src}`)
      image.src = src
      return image
    })

    let animationFrame = 0
    let viewportWidth = 0
    let viewportHeight = 0
    let pixelRatio = 1
    let stickyTop = 0

    const resizeCanvas = () => {
      viewportWidth = stage.clientWidth
      viewportHeight = stage.clientHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0
      const canvasWidth = Math.round(viewportWidth * pixelRatio)
      const canvasHeight = Math.round(viewportHeight * pixelRatio)

      if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
        canvas.width = canvasWidth
        canvas.height = canvasHeight
      }
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const drawImageCover = (image, opacity) => {
      const scale = Math.max(viewportWidth / image.naturalWidth, viewportHeight / image.naturalHeight)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      context.globalAlpha = opacity
      context.drawImage(image, (viewportWidth - width) / 2, (viewportHeight - height) / 2, width, height)
    }

    const render = () => {
      animationFrame = 0
      context.fillStyle = '#030609'
      context.fillRect(0, 0, viewportWidth, viewportHeight)

      const scrollableDistance = scene.offsetHeight - stage.offsetHeight
      const sceneTop = scene.getBoundingClientRect().top + window.scrollY
      const progress = scrollableDistance > 0
        ? Math.min(1, Math.max(0, (window.scrollY - sceneTop + stickyTop) / scrollableDistance))
        : 0
      const framePosition = progress * (images.length - 1)
      const firstIndex = Math.floor(framePosition)
      const secondIndex = Math.min(firstIndex + 1, images.length - 1)
      const fraction = framePosition - firstIndex
      const crossfade = fraction * fraction * (3 - 2 * fraction)
      const firstImage = images[firstIndex]
      const secondImage = images[secondIndex]

      context.globalAlpha = 1
      if (firstImage.complete && firstImage.naturalWidth) {
        drawImageCover(firstImage, 1)
      }
      if (secondIndex !== firstIndex && secondImage.complete && secondImage.naturalWidth) {
        drawImageCover(secondImage, crossfade)
      }
      context.globalAlpha = 1
    }

    function scheduleRender() {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(render)
    }

    const handleResize = () => {
      resizeCanvas()
      scheduleRender()
    }

    resizeCanvas()
    scheduleRender()
    window.addEventListener('scroll', scheduleRender, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', scheduleRender)
      window.removeEventListener('resize', handleResize)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section className="reveal-scroll" ref={sceneRef} aria-label="Scroll-driven jewellery film">
      <div className="reveal-stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="reveal-canvas"
          role="img"
          aria-label="Scroll-controlled sequence: moonlight, swirling stardust, and a Vinayak Jewellers reveal."
        />
        <div className="reveal-vignette" aria-hidden="true" />
      </div>
    </section>
  )
}
