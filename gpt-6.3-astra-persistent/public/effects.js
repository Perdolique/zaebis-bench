import { cat, coolCat, gem, heart, saucer, star } from './sprites.js'

const { PI, sin, cos, round, min, max, random } = Math
const turn = 2 * PI
const colours = ['#ff467f', '#ff9531', '#fff35c', '#66ff99', '#39ecff', '#9781ff', '#ff70ed']
const pick = items => items[Math.floor(random() * items.length)]
const tint = () => pick(colours)

function add({ events, limit }, now, duration, draw, delay = 0) {
  events.push({ start: now + delay, duration, draw })
  if (events.length > limit) events.shift()
}

export function createEffects(canvas) {
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  // Separate budgets let long flights finish during a barrage of short bursts.
  const layers = {
    rays: { limit: 3, events: [] },
    rings: { limit: 6, events: [] },
    sparks: { limit: 30, events: [] },
    rain: { limit: 12, events: [] },
    flights: { limit: 12, events: [] },
    giants: { limit: 2, events: [] },
    parade: { limit: 2, events: [] }
  }
  const orderedLayers = Object.values(layers)
  let w, h, unit, lights
  let frame
  let lastTime = 0

  function resize(skyLights) {
    lights = skyLights
    const scale = max(1.25, innerHeight / 460, innerWidth / 860)
    w = canvas.width = round(innerWidth / scale)
    h = canvas.height = round(innerHeight / scale)
    unit = min(w / 330, h / 420)
    ctx.imageSmoothingEnabled = false
    requestPaint()
  }

  function box(x, y, width, height, colour) {
    ctx.fillStyle = colour
    ctx.fillRect(round(x), round(y), round(width), round(height))
  }

  function spark(x, y, r, colour) {
    box(x - r, y, 2 * r + 1, 1, colour)
    box(x, y - r, 1, 2 * r + 1, colour)
    box(x - .5, y - .5, 2, 2, '#fff')
  }

  function drawSprite(image, x, y, scale) {
    const wide = round(image.width * scale)
    const high = round(image.height * scale)
    ctx.drawImage(image, round(x - wide / 2), round(y - high / 2), wide, high)
  }

  function ambience(t) {
    if (reduced.matches) return
    for (const light of lights) {
      const brightness = sin(t * 2 + light.phase)
      if (brightness < .3) continue
      ctx.globalAlpha = brightness ** 4
      spark(w * light.x, h * light.y, 1, '#fff3ce')
    }
    for (let i = 0; i < 36; i++) {
      const x = w * ((i * .641) % 1) + 10 * sin(t * .7 + i)
      const y = h * (.81 + .18 * ((i * .737) % 1)) + 6 * cos(t * .8 + i * 6)
      const glow = sin(t * 1.4 + i * 19)
      if (glow < 0) continue
      ctx.globalAlpha = glow * .25
      box(x - 1, y - 1, 4, 4, '#ffb748')
      ctx.globalAlpha = glow
      box(x, y, 2, 2, '#fff89a')
    }
    ctx.globalAlpha = 1
  }

  function fireworks(now, x, y, radius, type, delay) {
    const hue = tint()
    const offset = random() * turn
    const trail = hue + '86'
    const sparks = Array.from({length: 58}, (_, i) => {
      const a = i / 58 * turn
      const length = type === 1 ? .72 + .25 * cos(a * 5) : .74 + random() * .28
      const dx = type === 2 ? sin(a) ** 3 : cos(a + offset) * length
      const dy = type === 2 ? -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) / 16 : sin(a + offset) * length
      return { dx, dy, colour: i % 4 === 0 ? '#fffad6' : hue }
    })
    add(layers.sparks, now, 1.65, p => {
      const r = (1 - (1 - p) ** 4) * radius * unit
      const cx = x * w
      const cy = y * h + 56 * unit * p * p
      ctx.globalAlpha = min(1, (1 - p) * 2)
      sparks.forEach(({dx, dy, colour}, i) => {
        for (let j = 0; j < 3; j++) {
          const s = r * (1 - j * .075 * (1 - p))
          box(cx + s * dx, cy + s * dy + j * p, 2, 2, j === 0 ? colour : trail)
        }
        if (sin(p * 18 + i) > .84) spark(cx + r * dx, cy + r * dy, 2, colour)
      })
    }, delay)
  }

  function confetti(now, intensity) {
    const pieces = Array.from({length: 48 + round(24 * intensity)}, (_, i) => {
      const angle = random() * turn
      const speed = .32 + random() * .51
      return {
        dx: cos(angle) * speed, dy: sin(angle) * speed * .74 - random() * .38,
        speed: 5 + random() * 8, size: 2 + random() * 4, colour: tint(),
        image: i % 8 === 0 ? pick([star, heart, gem]) : null
      }
    })
    add(layers.rain, now, 2.45, p => {
      const speed = 1 - (1 - p) ** 5
      ctx.globalAlpha = min(1, (1 - p) * 4)
      for (const piece of pieces) {
        const x = w * (.5 + piece.dx * speed) + sin(p * piece.speed) * 10
        const y = h * (.5 + piece.dy * speed + 1.36 * p * p)
        if (y > h + 30 || y < -30 || x < -30 || x > w + 30) continue
        if (piece.image) {
          drawSprite(piece.image, x, y, unit * (.75 + piece.size * .26))
        } else {
          const size = piece.size * unit
          box(x, y, max(1, size * Math.abs(cos(p * piece.speed))), size + 1, piece.colour)
          box(x, y, 1, 2, '#ffffffaf')
        }
      }
    })
  }

  function shockwave(now, rainbow) {
    const hue = tint()
    add(layers.rings, now, .85, p => {
      ctx.globalAlpha = .85 * (1 - p) ** 2
      for (let i = 0; i < (rainbow ? 7 : 2); i++) {
        const radius = (.15 + p * .63) * Math.hypot(w, h) + i * 5
        ctx.strokeStyle = rainbow ? colours[i] : i ? '#fffac6' : hue
        ctx.lineWidth = i || rainbow ? 5 : 12
        ctx.beginPath()
        ctx.arc(w / 2, h / 2, radius, 0, turn)
        ctx.stroke()
      }
    })
  }

  function fly(now, side, image, level, delay) {
    const pickup = pick([heart, cat, gem])
    const baseline = random() * .34 + (random() < .5 ? .03 : .6)
    const phase = random() * turn
    const size = 2 + level + random()
    add(layers.flights, now, 3.2, p => {
      const scale = unit * size
      const path = s => baseline * h + sin(phase + s * 10) * 34 * unit
      const width = w + scale * 60
      const x = (side === 1 ? p : 1 - p) * width - 30 * scale
      const y = path(p)
      if (image === saucer) {
        ctx.fillStyle = '#71ffcb45'
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + scale * 17, y + scale * 42)
        ctx.lineTo(x - scale * 17, y + scale * 42)
        ctx.fill()
        drawSprite(pickup, x, y + scale * (19 + sin(p * 12) * 4), scale * .6)
      } else {
        for (let i = 0; i < 40; i++) {
          const xx = x - side * i * scale
          const yy = path(p - i * scale / width)
          ctx.globalAlpha = 1 - (i / 40) ** 2
          colours.forEach((colour, n) => box(xx, yy + (n - 3) * scale, scale + 1, scale + 1, colour))
          if (i % 5 === 0) spark(xx, yy + sin(p * 20 + i) * scale * 6, 2, '#fff0bd')
        }
      }
      ctx.globalAlpha = 1
      drawSprite(image, x, y, scale)
    }, delay)
  }

  function prism(now, level) {
    add(layers.rays, now, 2.6, p => {
      ctx.globalAlpha = sin(p * PI) * min(.53, level * .26)
      const radius = Math.hypot(w, h)
      for (let i = 0; i < 21; i++) {
        const angle = turn * i / 21 + p * 1.8
        ctx.fillStyle = colours[i % 7]
        ctx.beginPath()
        ctx.moveTo(w / 2, h / 2)
        for (const a of [angle, angle + .16])
          ctx.lineTo(w / 2 + radius * cos(a), h / 2 + radius * sin(a))
        ctx.fill()
      }
    })
  }

  function giant(now, side) {
    add(layers.giants, now, 3.4, p => {
      const scale = unit * min(9, w / unit / 54)
      const x = (side === 1 ? 0 : w) + side * scale * (-11 + min(1, sin(p * PI) * 2.3) * 20)
      const y = h * (.49 + (w < h ? .32 : .19) * sin(p * 8))
      drawSprite(coolCat, x, y, scale)
      if (p < .2 || p > .8) return
      for (const eye of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(x + eye * scale * 4, y + scale * .5)
        ctx.lineTo(w / 2, h / 2)
        ctx.lineWidth = scale * 2
        ctx.strokeStyle = '#ff298987'
        ctx.stroke()
        ctx.lineWidth = scale * .8
        ctx.strokeStyle = '#ff2c66'
        ctx.stroke()
        ctx.lineWidth = scale * .31
        ctx.strokeStyle = '#fff6e6'
        ctx.stroke()
        spark(x + eye * scale * 4, y + scale * .5, 8, '#fff')
      }
    })
  }

  function parade(now, image, direction, size) {
    add(layers.parade, now, 3.8, p => {
      const radius = min(1, sin(p * PI) * 2) * .44
      const scale = size * unit * sin(p * PI)
      for (let i = 0; i < 16; i++) {
        const a = i * turn / 16 + p * turn * direction
        const x = w * (.5 + radius * cos(a))
        const y = h * (.5 + radius * sin(a))
        const body = i % 2 ? image : star
        drawSprite(body, x, y, scale * (1 + .2 * sin(8 * a)))
      }
    })
  }

  function burst(count, combo) {
    const now = performance.now() / 1000
    const side = count % 2 ? 1 : -1
    const level = min(2, Math.sqrt(count / 15) + combo * .045)
    const amount = min(5, 3 + Math.floor(level))
    if (reduced.matches) clear()
    if (count >= 6 && count % 4 === 2 && !reduced.matches) prism(now, level)
    shockwave(now, count % 3 === 0)
    confetti(now, level)
    for (let i = 0; i < amount; i++) {
      const x = i === 2 ? .33 + random() * .34 : (i % 2 ? .72 : .08) + random() * .2
      const y = i === 2 ? .72 + random() * .12 : .14 + random() * .26
      fireworks(now, x, y, 55 + 21 * level, (i + count - 1) % 3, i * .09)
    }
    if (count >= 3 && count % 2) fly(now, count % 4 === 3 ? 1 : -1, count % 5 === 0 ? coolCat : cat, level, 0)
    if (count >= 5 && count % 3 === 2) fly(now, -side, saucer, level, .1)
    if (count >= 10 && count % 5 === 0) giant(now, side)
    if (count >= 25 && count % 10 === 5) parade(now, pick([gem, heart, cat]), 1, 2.8)
    if (count >= 50 && count % 10 === 0) parade(now, coolCat, -1, 4)
    if (count >= 18 && (count - 18) % 8 === 0) {
      for (let i = 0; i < 3; i++) fly(now, -side, pick([heart, coolCat, star]), level, i * .23)
    }
    requestPaint()
  }

  function requestPaint() {
    if (!frame) frame = requestAnimationFrame(paint)
  }

  function paint(time) {
    frame = null
    if (!orderedLayers.some(layer => layer.events.length) && !reduced.matches && time - lastTime < 50) {
      requestPaint()
      return
    }
    lastTime = time
    const t = time / 1000
    ctx.clearRect(0, 0, w, h)
    ambience(t)
    for (const { events } of orderedLayers) drawLayer(events, t)
    if (!reduced.matches || orderedLayers.some(layer => layer.events.length)) requestPaint()
  }

  function drawLayer(events, t) {
    for (let i = 0; i < events.length;) {
      const event = events[i]
      const progress = (t - event.start) / event.duration
      if (progress >= 1) {
        events.splice(i, 1)
        continue
      }
      if (reduced.matches || progress >= 0) {
        event.draw(reduced.matches ? .28 : progress)
        ctx.globalAlpha = 1
      }
      i++
    }
  }

  function clear() {
    for (const { events } of orderedLayers) events.length = 0
    requestPaint()
  }

  reduced.addEventListener('change', clear)
  return { resize, burst }
}
