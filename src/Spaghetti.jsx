import { useLayoutEffect, useRef } from 'react'

const clamp = (x, low, high) => Math.max(low, Math.min(high, x))
const mix = (a, b, t) => a + (b - a) * t
const ease = t => t * t * (3 - 2 * t)

// Enter from the lower left, trace both lobes, then cross the same point
// on the way out. The tip draws the loop as part of the continuous strand.
function heart(x, y, width, angle) {
  const cos = Math.cos(angle) * width
  const sin = Math.sin(angle) * width
  return [
    [0, 0], [.22, -.15], [.425, -.35], [.5, -.55],
    [.441, -.72], [.282, -.797], [.119, -.766],
    [.024, -.673], [0, -.643], [-.029, -.682],
    [-.133, -.783], [-.302, -.811], [-.45, -.723],
    [-.5, -.54], [-.413, -.34], [-.207, -.145], [0, 0],
  ].map(([u, v]) => [x + u * cos - v * sin, y + u * sin + v * cos, 0, true])
}

// Points are in the homepage's coordinate system. The third value is how much
// room the noodle has to swing, in pixels, before it reaches the type.
function route(home, plate, origin) {
  const { width: w, top } = home.getBoundingClientRect()
  const waiter = home.querySelector('.waiter')
  const size = waiter.offsetWidth
  const lip = waiter.offsetLeft - size / 2
  const start = waiter.offsetTop + origin.offsetTop
  const story = home.querySelector('.story').offsetTop
  const kitchen = home.querySelector('.kitchen').offsetTop
  const reviews = home.querySelector('.reviews').offsetTop
  const photo = home.querySelector('.photographs')
  const dish = plate.getBoundingClientRect()
  const finish = dish.top - top + dish.height * .3
  const endX = dish.left + dish.width * .565
  const mobile = matchMedia('(max-width: 740px)').matches
  const invitation = home.querySelector('.invitation').getBoundingClientRect()
  const clearance = mobile ? null : {
    top: invitation.top - top, bottom: invitation.bottom - top, right: invitation.right + 9,
  }
  const length = mobile ? clamp(w * .31, 106, 155) : clamp(w * .155, 145, 280)
  const swing = length * .04
  const points = [
    [lip + origin.offsetLeft, start, 0],
    [lip + .027 * size, start - size * .009, .5],
    [lip - .011 * size, start + size * .011, 1],
    [lip - .025 * size, start + size * .095, 1.5],
  ]

  if (mobile) {
    const art = home.querySelector('.watercolor')
    const tabs = home.querySelector('.dish-list')
    const side = w * .031
    const photoBottom = photo.offsetTop + photo.offsetHeight
    const gap = tabs.offsetTop - photoBottom
    const left = Math.min(w * .081, photo.offsetLeft * .4)
    const right = (w + tabs.offsetLeft + tabs.offsetWidth) / 2
    const span = clamp(w * .227, 76, 108)
    const crossX = w * .5
    const crossY = story + span * 1.04

    // Sweep out of the heart into the right margin of the illustration
    // and the story, then return to the left below the last link.
    points.push(
      [Math.max(side * 1.7, lip * .63), start + size * .39, swing * .65],
      [side * 1.65, waiter.offsetTop + size * .93, 3],
      [side * 1.73, story - 12, 2],
      [w * .115, story + span * .58, 2],
      [crossX - span * .67, crossY + span * .02, 1],
      [crossX - span * .23, crossY + span * .1, .4],
      ...heart(crossX, crossY, span, -.05),
      [crossX + span * .21, crossY + span * .087, .5],
      [crossX + span * .65, crossY + span * .13, 1],
      [w * .855, art.offsetTop - 19, 1.5],
      [w - side * 1.8, art.offsetTop, 1.5],
      [w - side * 1.08, art.offsetTop + art.offsetHeight * .15, 2],
      [w - side, art.offsetTop + art.offsetHeight * .6, 2],
      [w - side * 1.48, art.offsetTop + art.offsetHeight + 60, 3],
      [w - side, kitchen - 260, 3],
      [w - side * 1.3, kitchen - 131, 3],
      [w * .84, kitchen - 52, 3],
      [w * .48, kitchen - 16, 4],
      [w * .18, kitchen + 5, 3],
      [side * 1.6, kitchen + 33, 3],
      [side * 1.14, kitchen + 70, 2],
      // Cross between the stacked photos and menu on phones.
      [side * 1.21, photo.offsetTop - 26, 2],
      [left, photo.offsetTop + photo.offsetHeight * .35, 3],
      [left, photoBottom - 10, 2],
      [w * .17, photoBottom + gap * .5, 2],
      [w * .49, photoBottom + gap * .63, 3],
      [right - w * .14, photoBottom + gap * .67, 2],
      [right - 4, tabs.offsetTop - 9, 1],
      [right, tabs.offsetTop + 25, 1],
      [right, tabs.offsetTop + tabs.offsetHeight * .8, 2],
      [w * .87, reviews - 114, 3],
      [w * .62, finish - 46, 3],
    )
  } else {
    const art = home.querySelector('.story-art')
    const copy = home.querySelector('.story-text')
    const gap = copy.offsetLeft - art.offsetLeft - art.offsetWidth
    const middle = copy.offsetLeft - gap / 2
    const room = Math.min(swing, gap * .16)
    const fall = story - start
    const upright = Math.max(clearance.right + 2, lip - size * .105)
    const crossX = middle - w * .038
    const crossY = story + w * .108
    const span = w * .11

    // Both columns move when the viewport changes. Allow for the back
    // print's rotation when calculating the open space between them.
    const menu = home.querySelector('.kitchen-copy')
    const menuEdge = menu.offsetLeft + menu.offsetWidth
    const photoEdge = photo.offsetLeft - photo.offsetWidth * .1
    const center = (menuEdge + photoEdge) / 2
    const drift = Math.min(swing, (photoEdge - menuEdge) * .13)
    points.push(
      [upright, start + fall * .42, swing * .26],
      [upright, story - w * .061, swing * .24],
      [upright + w * .023, story + w * .021, swing * .28],
      [crossX - span * .92, crossY - span * .22, swing * .27],
      [crossX - span * .31, crossY + span * .084, .5],
      ...heart(crossX, crossY, span, .105),
      [crossX + span * .19, crossY + span * .199, .6],
      [middle, story + w * .183, room * .35],
      [middle + room, story + (kitchen - story) * .48, room * .7],
      [middle - room, story + (kitchen - story) * .77, room * .74],
      [center, kitchen + (reviews - kitchen) * .09, drift * .7],
      [center - drift, kitchen + (reviews - kitchen) * .37, drift * .74],
      [center + drift, kitchen + (reviews - kitchen) * .68, drift * .74],
      [endX - drift, finish - plate.offsetHeight * .77, drift * .42],
    )
  }
  points.push([endX, finish, 0])
  const from = Math.max(0, top + scrollY + start - innerHeight * .59)
  const to = Math.min(document.documentElement.scrollHeight - innerHeight, top + scrollY + finish - innerHeight * .38)
  // Finish with a loose curl on the pasta in the lower dish.
  const turns = [
    [.07, .046], [.133, .035], [.12, -.006], [.058, .007],
    [-.052, .077], [-.147, .08], [-.159, .043], [-.111, .028], [-.03, .077], [.045, .09],
  ]
  for (const [x, y] of turns) {
    points.push([endX + x * plate.offsetWidth, finish + y * plate.offsetWidth, 0])
  }
  // A wide, stacked layout has a long sideways crossing under the photos.
  // Give it less scroll distance on short screens to keep the tip in view.
  const arcWeight = mobile ? Math.min(.46, innerHeight / w * .25) : .46
  const heartWeight = Math.min(.32, innerHeight / w * .64)
  const { samples, crossing } = trace(points, arcWeight, heartWeight)
  return { samples, crossing, length, from, to, size, width: w, clearance }
}

// Sample a smooth curve through the layout landmarks once per layout change.
// Measure both arc length (how much pasta is visible) and scroll distance
// (give horizontal sweeps and backwards curls time to play out).
function trace(points, arcWeight, heartWeight) {
  const samples = [{ x: points[0][0], y: points[0][1], nx: 0, ny: 0, distance: 0, time: 0 }]
  let crossing
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 2] || points[0], b = points[i - 1]
    const c = points[i], d = points[i + 1] || c
    const inHeart = b[3] && c[3]
    if (b[3] && !c[3]) crossing = samples.at(-1).distance
    const steps = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 5) + 4
    for (let j = 1; j <= steps; j++) {
      const t = j / steps, u = 1 - t
      const curve = k => mix(b[k], c[k], ease(t))
        + .46 * u * t * ((c[k] - a[k]) * u - (d[k] - b[k]) * t)
      const x = curve(0), y = curve(1)
      const prev = samples.at(-1)
      const ds = Math.hypot(x - prev.x, y - prev.y)
      if (!ds) continue
      const sway = mix(b[2], c[2], t) / ds
      // Give the upward and downward halves of the heart equal drawing speed.
      samples.push({ x, y, nx: (prev.y - y) * sway, ny: (x - prev.x) * sway,
        distance: prev.distance + ds,
        time: prev.time + (inHeart ? ds * heartWeight : mix(Math.max(0, y - prev.y), ds, arcWeight)) })
    }
  }
  return { samples, crossing }
}

// Convert scroll progress to the distance the free end has travelled.
function distanceAt(samples, progress) {
  const time = samples.at(-1).time * progress
  let lo = 0, hi = samples.length - 1
  while (hi > lo + 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].time < time) lo = mid
    else hi = mid
  }
  const a = samples[lo], b = samples[hi]
  return mix(a.distance, b.distance, (time - a.time) / (b.time - a.time))
}

export default function Spaghetti() {
  const thread = useRef(null)
  const fold = useRef(null)

  useLayoutEffect(() => {
    const strand = thread.current
    const svg = strand.ownerSVGElement
    const home = svg.parentElement
    const origin = home.querySelector('.pasta-origin')
    const dish = home.querySelector('.landing-dish')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let path, frame, last, position, startedAt
    let velocity = 0

    function draw(scroll, elapsed) {
      const { from, to, length, size, samples, crossing, width, clearance } = path
      if (scroll <= from) return ['', '']
      const travel = distanceAt(samples, (scroll - from) / (to - from))
      const head = travel * (1 - .34 * Math.max(0, 1 - travel / (length * 1.75)) ** 2)

      // Pin the trailing end to the moving tray, including during the entrance.
      const anchor = origin.getBoundingClientRect()
      const bounds = svg.getBoundingClientRect()
      const dx = anchor.left - bounds.left - samples[0].x
      const dy = anchor.top - bounds.top - samples[0].y

      // Keep the pen weight of the original drawing until well past the rim.
      const ink = Math.max(1.8, size * .0065)
      const growth = ease(clamp((head / length - .85) / 1.55, 0, 1))
      svg.style.setProperty('--strand', `calc(${ink * (1 - growth)}px + ${growth}em)`)

      // Draw from the same first point on every frame. Only the free end
      // sways, so the bends already laid down settle as the strand grows.
      const swing = Math.sin(elapsed * 6) * Math.exp(-elapsed * 3) * clamp(2 - head / length, 0, 1)
      let line = '', overlap = ''
      for (let i = 0; i < samples.length; i++) {
        const p = samples[i]
        const distance = Math.min(head, p.distance)
        const grip = ease(clamp(1 - distance / (size * .48), 0, 1))
        const loose = Math.max(0, 1 - (head - distance) / (length * 1.35))
        const wave = loose && ease(loose) * Math.sin((distance - head * .43) / length * 8.4)
        const hanging = Math.max(0, distance - size * .085)
        const prev = samples[i - 1]
        const f = distance < p.distance ? (distance - prev.distance) / (p.distance - prev.distance) : 1
        const y = (f < 1 ? mix(prev.y, p.y, f) : p.y) + grip * dy + p.ny * wave
        const left = clearance
          ? Math.max(6, clearance.right - Math.max(0, clearance.top - y, y - clearance.bottom))
          : 6
        const x = (f < 1 ? mix(prev.x, p.x, f) : p.x) + grip * dx + p.nx * wave - hanging * .085 * swing
        const point = (i ? clamp(x, left, width - 6) : x).toFixed(2) + ' ' + y.toFixed(2)
        line += (i ? 'L' : 'M') + point
        // Lay the returning stroke over the first pass at the heart's point.
        if (Math.abs(distance - crossing) < 18) overlap += (overlap ? 'L' : 'M') + point
        if (distance >= head) break
      }
      return [line, overlap]
    }

    function render(now) {
      frame = 0
      const target = clamp(scrollY, path.from, path.to)
      const dt = clamp(now - last, 1, 34) / 1000
      last = now
      // Critically damped response to wheel steps, swipes and direction changes.
      const lag = clamp(position - target, -innerHeight * .22, innerHeight * .22)
      const decay = Math.exp(-26 * dt)
      const step = (velocity + lag * 26) * dt
      position = clamp(target + (lag + step) * decay, path.from, path.to)
      velocity = (velocity - step * 26) * decay
      if (Math.abs(position - target) < .35 && Math.abs(velocity) < 10) {
        position = target
        velocity = 0
      }
      if (position <= path.from) startedAt = undefined
      else startedAt ??= now
      const elapsed = (now - (startedAt ?? now)) / 1000
      const [line, overlap] = draw(position, elapsed)
      strand.setAttribute('d', line)
      fold.current.setAttribute('d', overlap)
      if (position !== target || (line && elapsed < 2 && position - path.from < path.length * 2)) request()
    }

    function request() {
      if (!frame && !reduce.matches) frame = requestAnimationFrame(render)
    }

    function measure() {
      cancelAnimationFrame(frame)
      frame = 0
      if (reduce.matches) return
      path = route(home, dish, origin)
      position = clamp(scrollY, path.from, path.to)
      velocity = 0
      last = performance.now()
      request()
    }

    const observer = new ResizeObserver(measure)
    for (const section of home.querySelectorAll('section')) observer.observe(section)
    observer.observe(dish)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', measure)
    reduce.addEventListener('change', measure)
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', measure)
      reduce.removeEventListener('change', measure)
    }
  }, [])

  return <svg className="spaghetti-thread" aria-hidden="true">
    <defs>
      {/* Match the plate's black and white tones to the ink and ivory on the tray. */}
      <filter id="waiter-ink" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="table" tableValues=".102 .980"/>
          <feFuncG type="table" tableValues=".078 .957"/>
          <feFuncB type="table" tableValues=".047 .906"/>
        </feComponentTransfer>
      </filter>
    </defs>
    <g className="spaghetti-outline">
      <path ref={thread} id="pasta-strand" className="spaghetti-line"/>
    </g>
    <use href="#pasta-strand" className="spaghetti-center"/>
    <use href="#pasta-strand" className="spaghetti-hatching"/>
    <g strokeLinecap="butt">
      <g className="spaghetti-outline">
        <path ref={fold} id="pasta-fold"/>
      </g>
      <use href="#pasta-fold" className="spaghetti-center"/>
    </g>
  </svg>
}
