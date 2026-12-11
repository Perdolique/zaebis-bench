// Paint the landscape once at its own pixel scale, independent of screen density.
export function paintLandscape(canvas) {
  const scale = Math.max(1.5, Math.min(innerWidth / 218, innerHeight / 320))
  const w = canvas.width = Math.round(innerWidth / scale)
  const h = canvas.height = Math.round(innerHeight / scale)
  const ctx = canvas.getContext('2d')
  let seed = 1937
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const int = n => Math.floor(random() * n)
  const { round, sqrt, abs, sin, cos } = Math
  const water = round(h * .79)
  const skyLights = []

  function box(x, y, width, height, colour) {
    ctx.fillStyle = colour
    ctx.fillRect(round(x), round(y), round(width), round(height))
  }

  function fade(y, end, colours) {
    const grad = ctx.createLinearGradient(0, y, 0, end)
    colours.forEach(([stop, colour]) => grad.addColorStop(stop, colour))
    box(0, y, w, end - y, grad)
  }

  function halo(x, y, radius, colour) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius)
    grad.addColorStop(0, colour)
    grad.addColorStop(1, 'transparent')
    box(x - radius, y - radius, radius * 2, radius * 2, grad)
  }

  fade(0, water, [
    [0, '#0f0b37'], [.22, '#21165e'], [.45, '#4e269a'], [.62, '#9044c4'],
    [.79, '#e963ba'], [.92, '#ff918b'], [1, '#ffcb8f']
  ])
  halo(w * .5, water, h * .49, '#ff807158')
  for (let i = 0; i < w * h / 285; i++) {
    const x = int(w)
    const y = int(h * .61)
    const light = random()
    box(x, y, 1, 1, ['#fff8fd', '#ffe8f0', '#b9b1ff', '#c4b8ff86', '#b491f688'][int(5)])
    if (light < .13) {
      halo(x, y, 4, '#a481fa55')
      skyLights.push({ x: x / w, y: y / h, phase: random() * 6 })
    }
    if (light < .04) {
      const length = int(2) + 1
      const colour = int(2) ? '#f497ff' : '#9addff'
      box(x - length, y, length * 2 + 1, 1, colour)
      box(x, y - length, 1, length * 2 + 1, colour)
      box(x, y, 1, 1, '#ffffff')
    }
  }

  function meteor(sx, sy, size) {
    for (let i = size; i >= 0; i--) {
      const x = sx + i
      const y = sy - round(i * .52)
      ctx.globalAlpha = (1 - i / size) ** 1.5
      box(x, y, 2, 1, '#ebbbff')
      box(x, y + 1, 1, 1, '#a060fb')
    }
    box(sx - 1, sy, 3, 1, '#fff5fa')
    box(sx, sy - 1, 1, 3, '#fff5fa')
    halo(sx, sy, 6, '#ffe4fa66')
  }
  meteor(round(w * .185), round(h * .26), round(w * .082))
  meteor(round(w * .635), round(h * .125), round(w * .037))
  meteor(round(w * .885), round(h * .4), round(w * .045))

  const moonX = round(w * (w < h ? .8 : .783))
  const moonY = round(h * (w < h ? .175 : .227))
  const r = round(Math.min(h * .053, w * .064))
  halo(moonX, moonY, r * 2.3, '#ffc1d04f')
  halo(moonX, moonY, r * 1.45, '#ffd7be44')
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      const d = x * x + y * y
      const cut = (x - r * .46) ** 2 + (y + r * .35) ** 2
      if (d < r * r && cut > (r * .94) ** 2) {
        const edge = d > (r - 1.5) ** 2
        box(moonX + x, moonY + y, 1, 1, edge && y > 0 ? '#ffb998' : y > r * .38 ? '#ffdc9f' : '#fff3bd')
      }
    }
  }

  // Overlapping banks of backlit clouds, with staggered horizontal wisps.
  function cloud(cx, bottom, size, colours) {
    const rolls = []
    for (let i = 0; i < 30; i++) {
      const dx = (random() * 2 - 1) * size
      const radius = (.05 + random() * .24) * (1 - abs(dx / size)) * size
      rolls.push({ x: cx + dx, y: bottom - (size - abs(dx)) * random() * .22, radius })
    }
    for (let x = round(cx - size); x <= cx + size; x++) {
      let top = bottom
      for (const roll of rolls) {
        const d = roll.radius ** 2 - (roll.x - x) ** 2
        if (d > 0) top = Math.min(top, roll.y - sqrt(d))
      }
      const depth = bottom - round(top)
      if (depth <= 0) continue
      box(x, top, 1, depth, colours[0])
      const shade = round(depth * .8 + sin(x * .36) + sin(x * .15))
      if (shade > 0) box(x, bottom - shade, 1, shade, colours[1])
      const shadow = round(depth * .48 + cos(x * .27) * 2)
      if (shadow > 0) box(x, bottom - shadow, 1, shadow, colours[2])
    }
    for (let i = 0; i < size * .5; i++) {
      const x = cx + (random() - .5) * size * 2.4
      box(x, bottom - int(6) + int(4), 2 + int(size * .25), 1 + int(2), colours[int(3)])
    }
  }
  const lilac = ['#9a58d9', '#733ec0', '#5930ae']
  const pink = ['#ff96c6', '#e373c5', '#af51bf']
  const coral = ['#ffbcac', '#ff92ac', '#ea75b4']
  for (const side of [0, 1]) {
    const sign = side ? -1 : 1
    const sx = f => w * (side + sign * f)
    const span = Math.min(w, h * 1.7)
    cloud(sx(.02), round(h * (.48 - side * .06)), span * .155, lilac)
    cloud(sx(.233), round(h * (.46 + side * .024)), span * .052, lilac)
    cloud(sx(.05), round(h * (.58 + side * .02)), span * .23, pink)
    cloud(sx(.21), round(h * (.62 - side * .05)), span * .102, pink)
    cloud(sx(.265), round(h * .7), span * .16, coral)
  }

  function ridge(level, height, period, colour, lit) {
    const edge = []
    for (let x = 0; x < w; x++) {
      const side = abs(x / w - .5) * 2
      let peak = 0
      for (let f = 1; f < 40; f *= 2.2) {
        peak += Math.asin(sin(x / period * f + level * f)) / f
      }
      const y = round(h * level - height * (side ** 1.45 + peak * .16 * (.26 + side)))
      edge.push(y)
      box(x, y, 1, water - y, colour)
    }
    if (!lit) return
    for (let x = 0; x < w; x++) {
      const direction = x < w / 2 ? 1 : -1
      const y = edge[x]
      if (edge[x + direction] > y) {
        const depth = 1 + int(6) + int(7)
        for (let i = 0; i < depth; i++) {
          const px = x - direction * round(i * .45)
          if (y + i >= edge[px]) box(px, y + i, 1 + int(2), 1, lit)
        }
      }
    }
  }
  ridge(.754, h * .21, 22, '#ac50b7', '#ed7cbb')
  ridge(.77, h * .189, 33, '#7337a4', '#b656bc')
  ridge(.79, h * .14, 30, '#452785', '#65339c')

  function pine(x, floor, size, colour, rim) {
    box(x, floor - size, 1, size, colour)
    for (let i = 1; i < size * .94; i++) {
      const y = floor - size + i
      const span = i * .235 * (.72 + sin(9 * sqrt(i)) * .2 + random() * .25)
      for (const dir of [-1, 1]) {
        const length = round(span * (.65 + random() * .42))
        box(x, y, dir * length, 1, colour)
        if (length < 2) continue
        for (let j = 0; j < length; j++) {
          const tip = y + round(j * .52) + int(2)
          box(x + dir * j, tip - 1, 1, 2 + int(2), colour)
          if (rim && dir === (x < w / 2 ? 1 : -1) && random() < .32)
            box(x + dir * j, tip - 1, 1, 1, rim)
        }
      }
    }
  }

  for (let i = 0; i < w; i++) {
    const x = int(w)
    const side = abs(x / w - .5) * 2
    const bank = round(water - 1 - (14 + sin(x * .058) * 6) * side)
    box(x, bank, 1, water - bank, '#281967')
    pine(x, water, water - bank + int(11) * side, '#281967')
  }

  fade(water, h, [[0, '#ff91bf'], [.09, '#c968ca'], [.38, '#7446c1'], [1, '#292078']])
  ctx.save()
  ctx.translate(0, 2 * water)
  ctx.scale(1, -1)
  ctx.globalAlpha = .38
  ctx.drawImage(canvas, 0, 0, w, water, 0, 0, w, water)
  ctx.restore()
  for (let i = 0; i < w * .95; i++) {
    const y = water + int(h - water)
    const x = int(w)
    const light = abs(x - w * .5) < random() * .21 * w
    box(x, y, int(12) + 1, 1, light ? '#fe8dd5' : '#301a8a74')
  }
  for (let i = 0; i < 175; i++) {
    const y = random() ** 2
    const x = w * (.5 + (random() - .5) * (.1 + y * .21))
    box(x, water + y * (h - water), int(8) + 1, 1, y < .3 ? '#ffceac' : '#ff95cf')
  }

  for (const side of [0, 1]) {
    const sx = f => round(w * (side ? 1 - f : f))
    for (let i = 0; i < 115; i++) {
      const f = random() * .345
      const floor = water + 3 + round((.345 - f) * 16)
      const size = round(3 + (.345 - f) * (55 + int(100)))
      pine(sx(f), floor, size, '#1c1151')
      box(sx(f), floor - 1, int(12) + 3, 1, '#1c1151')
      box(sx(f), floor + int(6), int(9) + 1, 1, '#281565aa')
    }
    for (let i = 0; i < 17; i++) {
      const f = random() * .208
      pine(sx(f), water + 11, round((.23 - f) * (140 + int(240))), '#110d3d')
    }
    for (const [f, size] of [[.013, .46], [.07, .356], [.123, .26], [.173, .16]]) {
      pine(sx(f), water + 19, round(h * size * (.84 + random() * .32)), '#100c36', '#39206a')
    }
  }

  // The near bank frames the reflection, with clusters of tiny blooms.
  for (let x = 0; x < w; x++) {
    const t = abs(x / w - .5) * 2
    const y = round(h * (1.047 - .214 * t ** 2) + 3 * sin(x * .08) + sin(x * .42))
    box(x, y, 1, h - y, '#0c0929')
    for (let i = 0; i < 4; i++) {
      const base = y + int(14)
      const height = 3 + int(10)
      const lean = random() - .5
      const stem = ['#1a1247', '#311966', '#4b2586', '#221356'][int(4)]
      for (let j = 0; j < height; j++) box(x + j * lean, base - j, 1, 1, stem)
      if (random() < .048) {
        const px = x + round(height * lean)
        const py = base - height
        const hue = int(3)
        box(px - 1, py, 3, 2, ['#ad419c', '#7452e5', '#e7509f'][hue])
        box(px, py - 1, 1, 2, ['#ff78c4', '#ba92ff', '#ffb2b4'][hue])
      }
    }
  }
  return skyLights
}
