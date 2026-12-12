import { useEffect, useRef } from 'react'

// Position, start time and horizontal/vertical spread in fractions of the drawing.
const blooms = [
  [.32, .55, .00, .82, .34], // awning
  [.18, .23, .12, .62, .48], // roof
  [.52, .14, .28, .54, .40],
  [.65, .36, .26, .49, .64], // canopy
  [.83, .19, .44, .38, .52],
  [.18, .74, .45, .55, .64], // pots and terrace
  [.66, .83, .54, .88, .65],
]

// Calculate when pigment reaches each point once. A small mask controls the
// wet edge while the artwork and fine ink lines keep their full resolution.
function makeWashMask() {
  const mask = document.createElement('canvas')
  mask.width = 384
  mask.height = 256
  const { width: w, height: h } = mask
  const ctx = mask.getContext('2d')
  const frame = ctx.createImageData(w, h)
  const times = new Float32Array(w * h)

  for (let i = 0; i < times.length; i++) {
    const x = (i % w) / w
    const y = Math.floor(i / w) / h
    let time = 1
    for (const [cx, cy, start, dx, dy] of blooms) {
      time = Math.min(time, start + Math.sqrt(((x - cx) / dx) ** 2 + ((y - cy) / dy) ** 2))
    }
    times[i] = time
  }

  // Overlap broad ripples and fine flecks to break up the outlines of the washes.
  for (let size = 32; size >= 1; size /= 2) {
    const cols = w / size + 1
    const strength = Math.sqrt(size) * .036
    const grain = new Float32Array(cols * (h / size + 1))
    for (let i = 0; i < grain.length; i++) grain[i] = (Math.random() - .5) * strength
    for (let y = 0; y < h; y++) {
      const fy = (y % size) / size
      for (let x = 0; x < w; x++) {
        const fx = (x % size) / size
        const j = Math.floor(y / size) * cols + Math.floor(x / size)
        const upper = grain[j] * (1 - fx) + grain[j + 1] * fx
        const lower = grain[j + cols] * (1 - fx) + grain[j + cols + 1] * fx
        times[y * w + x] += upper * (1 - fy) + lower * fy
      }
    }
  }

  return progress => {
    const wet = progress * 1.32 - .12
    for (let i = 0; i < times.length; i++) {
      // ImageData clamps the soft leading edge to the alpha range 0–255.
      frame.data[4 * i + 3] = (wet - times[i]) * 1900
    }
    ctx.putImageData(frame, 0, 0)
    return mask
  }
}

export default function Watercolor({ alt }) {
  const surface = useRef(null)
  const linework = useRef(null)
  useEffect(() => {
    const canvas = surface.current
    const ink = linework.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const paint = new Image()
    let mask, frame, start
    let inView = false

    function draw(progress) {
      ctx.globalCompositeOperation = 'copy'
      if (progress < 1) {
        ctx.drawImage(mask(progress), 0, 0, canvas.width, canvas.height)
        ctx.globalCompositeOperation = 'source-in'
      }
      ctx.drawImage(paint, 0, 0, canvas.width, canvas.height)
    }

    function animate(now) {
      const progress = (now - start) / 2400
      if (progress >= 0) draw(progress)
      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    function update() {
      cancelAnimationFrame(frame)
      if (!ink.complete || !ink.naturalWidth || !paint.complete || !paint.naturalWidth) return
      if (reduced.matches) {
        draw(1)
      } else if (inView) {
        mask ??= makeWashMask()
        start = performance.now() + 170
        frame = requestAnimationFrame(animate)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      // Wait until enough of the drawing is visible. Re-arm only fully offscreen.
      if (!inView && entry.intersectionRatio >= .25) inView = true
      else if (inView && !entry.isIntersecting) inView = false
      else return
      update()
    }, {threshold: [0, .25]})
    observer.observe(canvas)
    reduced.addEventListener('change', update)
    ink.addEventListener('load', update)
    paint.fetchPriority = 'low'
    paint.onload = update
    paint.src = '/marktplatz-watercolor.webp'
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', update)
      ink.removeEventListener('load', update)
      paint.onload = null
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="watercolor">
    <img ref={linework} src="/marktplatz-ink.webp" width="1536" height="1024" alt={alt} loading="lazy"/>
    <canvas ref={surface} width="1536" height="1024" aria-hidden="true"/>
  </div>
}
