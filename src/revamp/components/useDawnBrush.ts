import { useEffect, type RefObject } from 'react'
import { art, frames } from '../assets'

const STAGE_RATIO = 5 / 3
/** How long a stroke of daylight lingers, in seconds. */
const LINGER = 2.6

interface Dab {
  x: number
  y: number
  angle: number
  born: number
}

function makeBrush(size: number): HTMLCanvasElement {
  const brush = document.createElement('canvas')
  brush.width = brush.height = size
  const context = brush.getContext('2d')
  if (!context) return brush
  context.lineCap = 'round'
  for (let bristle = 0; bristle < 40; bristle++) {
    const offset = (bristle / 39 - 0.5) * 0.86
    const reach = Math.sqrt(Math.max(0, 0.21 - offset ** 2)) * size * (0.6 + Math.random() * 0.42)
    context.globalAlpha = 0.35 + Math.random() * 0.65
    context.lineWidth = (size / 40) * (0.9 + Math.random() * 1.4)
    context.beginPath()
    context.moveTo(size / 2 - reach, size / 2 + offset * size)
    context.lineTo(size / 2 + reach, size / 2 + offset * size + Math.random() * 4 - 2)
    context.stroke()
  }
  return brush
}

/** Moving the pointer over the night scene paints strokes of the dawn, friend included, underneath. */
export function useDawnBrush(canvasRef: RefObject<HTMLCanvasElement | null>, isEnabled: boolean) {
  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas?.parentElement
    const context = canvas?.getContext('2d')
    if (!isEnabled || !canvas || !stage || !context || !window.matchMedia('(hover: hover)').matches) return

    const layers = [frames('sky-dawn')[0], art('city-dawn'), art('terrace-dawn'), art('friend')].map(
      (src) => {
        const image = new Image()
        image.src = src
        return image
      },
    )
    const dawn = document.createElement('canvas')
    let brush = makeBrush(8)
    let scale = 1
    let dabs: Dab[] = []
    let last: { x: number; y: number } | null = null
    let frame = 0

    const layOut = () => {
      const { clientWidth, clientHeight } = stage
      scale = Math.min(1, 1200 / Math.max(clientWidth, clientHeight))
      const width = Math.round(clientWidth * scale)
      const height = Math.round(clientHeight * scale)
      canvas.width = dawn.width = width
      canvas.height = dawn.height = height
      const sceneHeight = Math.max(height, width / STAGE_RATIO)
      const sceneWidth = sceneHeight * STAGE_RATIO
      // Mirrors `--sink` in revamp.css.
      const sink = Math.max(0, (width / STAGE_RATIO - height) / 2)
      const paint = dawn.getContext('2d')
      layers.forEach((image) =>
        paint?.drawImage(
          image,
          (width - sceneWidth) / 2,
          height - sceneHeight + sink,
          sceneWidth,
          sceneHeight,
        ),
      )
      brush = makeBrush(Math.round(Math.max(width, height) * 0.15))
    }

    const draw = (now: number) => {
      const time = now / 1000
      dabs = dabs.filter((dab) => time - dab.born < LINGER)
      context.globalCompositeOperation = 'source-over'
      context.clearRect(0, 0, canvas.width, canvas.height)
      for (const dab of dabs) {
        const life = 1 - (time - dab.born) / LINGER
        context.save()
        context.globalAlpha = Math.min(1, life * 1.7)
        context.translate(dab.x, dab.y)
        context.rotate(dab.angle)
        context.drawImage(brush, -brush.width / 2, -brush.height / 2)
        context.restore()
      }
      context.globalCompositeOperation = 'source-in'
      context.drawImage(dawn, 0, 0)
      frame = dabs.length ? requestAnimationFrame(draw) : 0
    }

    const handleMove = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect()
      const point = { x: (event.clientX - bounds.left) * scale, y: (event.clientY - bounds.top) * scale }
      if (last) {
        const dx = point.x - last.x
        const dy = point.y - last.y
        const distance = Math.hypot(dx, dy)
        const steps = Math.floor(distance / (brush.width * 0.16))
        if (!steps) return
        for (let step = 1; step <= steps; step++) {
          dabs.push({
            x: last.x + (dx * step) / steps,
            y: last.y + (dy * step) / steps,
            angle: Math.atan2(dy, dx),
            born: performance.now() / 1000,
          })
        }
        dabs = dabs.slice(-140)
      }
      last = point
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const handleLeave = () => {
      last = null
    }

    let isCurrent = true
    void Promise.all(layers.map((image) => image.decode().catch(() => undefined))).then(() => {
      if (!isCurrent) return
      layOut()
      window.addEventListener('resize', layOut)
      stage.addEventListener('pointermove', handleMove)
      stage.addEventListener('pointerleave', handleLeave)
    })
    return () => {
      isCurrent = false
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', layOut)
      stage.removeEventListener('pointermove', handleMove)
      stage.removeEventListener('pointerleave', handleLeave)
    }
  }, [canvasRef, isEnabled])
}
