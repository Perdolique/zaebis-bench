const go = document.querySelector('#go')
const buttonFace = document.querySelector('.top')
const cat = document.querySelector('.kitty img')
const score = document.querySelector('output b')
const meter = document.querySelector('.meter')
const combo = document.querySelector('#combo')
const sound = document.querySelector('#sound')
const landscape = document.querySelector('.landscape')
const hearts = document.querySelectorAll('.hearts img')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const colours = ['#ff388b', '#ff8844', '#ffe64c', '#43ffae', '#53eaff', '#9774ff', '#ff65fa']
const random = (a, b) => a + Math.random() * (b - a)
const pick = items => items[Math.floor(Math.random() * items.length)]
const sprites = {}
for (const name of ['cat', 'blink', 'joy', 'cool', 'star', 'heart']) {
  const img = new Image()
  img.src = name + '.png'
  sprites[name] = img
}

let width, height, size
function resize() {
  const pixel = Math.max(1.5, Math.max(canvas.clientWidth, canvas.clientHeight) / 800)
  width = canvas.width = Math.round(canvas.clientWidth / pixel)
  height = canvas.height = Math.round(canvas.clientHeight / pixel)
  size = go.offsetWidth / pixel
  ctx.imageSmoothingEnabled = false
}
new ResizeObserver(resize).observe(canvas)
resize()

let audio
let audible = false
function chime(notes) {
  if (!audible) return
  const start = audio.currentTime
  notes.forEach((note, i) => {
    const oscillator = audio.createOscillator()
    const level = audio.createGain()
    const t = start + i * .06
    oscillator.type = 'square'
    oscillator.frequency.value = 330 * 2 ** (note / 12)
    level.gain.setValueAtTime(.034, t)
    level.gain.exponentialRampToValueAtTime(.0001, t + .18)
    oscillator.connect(level).connect(audio.destination)
    oscillator.start(t)
    oscillator.stop(t + .2)
  })
}
sound.onclick = () => {
  audio ??= new AudioContext()
  audible = !audible
  sound.setAttribute('aria-pressed', String(audible))
  sound.title = audible ? 'Выключить звук' : 'Включить звук'
  if (audible) {
    audio.resume()
    chime([0, 7, 12])
  } else {
    audio.close()
    audio = null
  }
}

let clicks = 0
let chain = 0
let lastPress = -Infinity
let stampede = -Infinity
let points = 0
let particles = []
let waves = []
let flyers = []
let frame = 0
let moodTimer, comboTimer

function updateScore() {
  score.textContent = points + '%'
  meter.style.setProperty('--progress', Math.min(100, points) + '%')
  meter.classList.toggle('full', points >= 100)
}
function expression(face) {
  cat.src = sprites[face].src
}
setInterval(() => {
  if (performance.now() - lastPress < 1400 || reduced.matches) return
  expression('blink')
  moodTimer = setTimeout(() => expression('cat'), 140)
}, 4200)

function animate(element, frames, duration) {
  if (reduced.matches) return
  for (const animation of element.getAnimations()) animation.cancel()
  element.animate(frames, { duration, easing: 'ease-out' })
}

function burst(x, y, count, power, firework = false) {
  const colour = pick(colours)
  for (let i = 0; i < count; i++) {
    const angle = (i + Math.random()) / count * Math.PI * 2
    const speed = random(.5, 1.55) * power
    const vx = Math.cos(angle)
    const vy = Math.sin(angle)
    const offset = firework ? 0 : size * random(.32, .56)
    particles.push({
      x: x + offset * vx, y: y + offset * vy * .55,
      vx: vx * speed, vy: vy * speed - power * .24,
      born: lastPress, life: random(.85, 2.45),
      colour: firework && i % 4 ? colour : pick(colours),
      kind: firework ? 'spark' : pick(['heart', 'star', 'star', 'confetti', 'confetti', 'spark']),
      scale: random(.022, .085) * size,
      rotation: random(-6, 6)
    })
  }
  if (particles.length > 1500) particles.splice(0, particles.length - 1500)
}

function drawParticle(p, age) {
  const t = age / p.life
  const distance = reduced.matches ? 0 : (1 - Math.exp(-2.2 * age)) / 2.2
  const x = Math.round(p.x + p.vx * distance)
  const y = Math.round(p.y + p.vy * distance + (reduced.matches ? 0 : age * age * size * .48))
  const s = Math.ceil(p.scale * Math.min(1, (1 - t) * 2))
  if (x < -s || x > width + s || y > height + s || y < -s) return
  ctx.fillStyle = p.colour
  ctx.globalAlpha = Math.min(1, (1 - t) * 3)
  if (p.kind === 'heart') {
    ctx.drawImage(sprites.heart, x, y, s, s)
  } else if (p.kind === 'star') {
    const r = Math.ceil(s / 5)
    ctx.fillRect(x - r, y - 3*r, 2*r, 6*r)
    ctx.fillRect(x - 3*r, y - r, 6*r, 2*r)
    ctx.fillRect(x - 2*r, y - 2*r, 4*r, 4*r)
    ctx.fillStyle = '#fffad6'
    ctx.fillRect(x - r, y - r, 2*r, 2*r)
  } else if (p.kind === 'spark') {
    const r = Math.ceil(s / 4)
    for (let j = 0; j < 5; j++) {
      const dt = j * .012 * Math.exp(-2.2 * age)
      ctx.fillRect(Math.round(x - p.vx * dt), Math.round(y - p.vy * dt), r, r)
      ctx.globalAlpha *= .7
    }
  } else {
    ctx.save()
    ctx.translate(x, y)
    if (!reduced.matches) ctx.rotate(p.rotation * age)
    ctx.fillRect(0, 0, Math.ceil(s * .43), Math.ceil(s * .7))
    ctx.restore()
  }
}

function fly() {
  flyers.push({
    born: lastPress, dir: Math.random() < .5 ? 1 : -1,
    y: height * pick([.13, .22, .76, .86]),
    face: pick(['star', 'joy', 'cool']), scale: random(.14, .33)
  })
  if (flyers.length > 12) flyers.shift()
}
function drawFlyer(flyer, age) {
  const s = Math.round(size * flyer.scale)
  const x = Math.round((age / 2.7 * 1.6 - .8) * width * flyer.dir + width / 2)
  const yAt = t => Math.round(flyer.y + Math.sin(t * 7) * s * .43)
  const part = Math.ceil(s / 16)
  for (let i = 0; i < 32; i++) {
    ctx.globalAlpha = 1 - i / 32
    colours.forEach((colour, n) => {
      ctx.fillStyle = colour
      ctx.fillRect(x - i * part * flyer.dir, yAt(age - i * .024) + (n - 3) * part, part, part)
    })
  }
  ctx.globalAlpha = 1
  ctx.drawImage(sprites[flyer.face], x - s/2, yAt(age) - s/3, s, Math.round(s * 25/36))
}

function drawGiants(age) {
  const s = Math.min(width * .53, size * 1.2)
  const rise = Math.min(1, age * 3, (2.6 - age) * 2)
  ctx.globalAlpha = 1
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.translate(side < 0 ? 0 : width, height - s * .43 * rise)
    ctx.rotate(side * (.42 + Math.sin(age * 8) * .17))
    const face = Math.sin(age * 8) * side > 0 ? 'joy' : 'cool'
    ctx.drawImage(sprites[face], -s / 2, -s / 3, s, s * 25/36)
    ctx.restore()
  }
}

function drawSky(now, energy) {
  const radius = Math.hypot(width, height)
  ctx.save()
  ctx.translate(width/2, height/2)
  ctx.rotate(now / 1700)
  ctx.globalAlpha = .25 * energy
  for (let i = 0; i < 28; i++) {
    ctx.rotate(Math.PI / 14)
    ctx.fillStyle = colours[i % colours.length]
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(radius, 0)
    ctx.lineTo(radius, radius * .12)
    ctx.fill()
  }
  ctx.restore()
}

function draw(now) {
  ctx.clearRect(0, 0, width, height)
  const since = Math.max(0, now - lastPress) / 1000
  ctx.globalAlpha = 1
  if (!reduced.matches) {
    const energy = Math.min(1, (chain - 1) / 9 + clicks / 100) * Math.max(0, 1 - since / 3)
    if (energy > 0) drawSky(now, energy)
    waves = waves.filter(w => now - w.born < 950)
    for (const wave of waves) {
      const age = Math.max(0, (now - wave.born) / 950)
      ctx.lineWidth = Math.ceil(size * .024 * (1 - age))
      ctx.strokeStyle = wave.colour
      ctx.globalAlpha = .9 * (1 - age)
      ctx.beginPath()
      ctx.arc(width/2, height/2, size * (.23 + 1.9 * age), 0, Math.PI * 2)
      ctx.stroke()
    }
  }
  particles = particles.filter(p => now - p.born < p.life * 1000)
  for (const p of particles) drawParticle(p, Math.max(0, (now - p.born) / 1000))
  if (!reduced.matches) {
    const age = (now - stampede) / 1000
    if (age >= 0 && age < 2.6) drawGiants(age)
    flyers = flyers.filter(f => now - f.born < 3100)
    for (const flyer of flyers) drawFlyer(flyer, (now - flyer.born) / 1000)
  }
  frame = since < 3.2 ? requestAnimationFrame(draw) : 0
}

go.onclick = () => {
  const now = performance.now()
  chain = now - lastPress < 950 ? chain + 1 : 1
  lastPress = now
  clicks++
  points += 5 * Math.min(20, Math.ceil(chain / 3) + Math.floor(clicks / 10))
  updateScore()
  const intensity = Math.min(24, chain + Math.floor(clicks / 3))
  clearTimeout(moodTimer)
  clearTimeout(comboTimer)
  expression(intensity < 4 ? 'joy' : intensity < 10 ? 'star' : 'cool')
  moodTimer = setTimeout(() => expression('cat'), 950)
  combo.textContent = chain > 1 ? 'Комбо ×' + chain : ''
  comboTimer = setTimeout(() => combo.textContent = '', 950)
  animate(combo, [{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 240)
  animate(cat, [{ transform: 'translateY(-13%)' }, { transform: 'translateY(0)' }], 240)
  animate(buttonFace, [{ transform: 'translateY(3%) scale(.97)' }, { transform: 'scale(1.04)' }, { transform: 'none' }], 220)
  animate(hearts[(clicks - 1) % 3], [{ transform: 'scale(1.35)' }, { transform: 'none' }], 320)
  chime(clicks % 5 ? [chain % 8, chain % 8 + 7] : [0, 4, 7, 12, 16])
  burst(width/2, height/2, reduced.matches ? 30 : 65 + intensity * 3, size * (1.7 + intensity * .085))
  if (!reduced.matches) {
    if (clicks % 20 === 0) stampede = now
    waves.push({ born: now, colour: colours[clicks % colours.length] })
    if (waves.length > 14) waves.shift()
    if (clicks % 3 === 0 || intensity >= 7) fly()
    if (intensity >= 4) {
      for (let i = 0; i < Math.ceil(intensity / 9); i++) {
        burst(random(.08, .92) * width, pick([.18, .8]) * height, 48, size * 1.15, true)
      }
    }
    if (intensity >= 10) {
      landscape.style.transition = ''
      landscape.style.filter = 'hue-rotate(' + (clicks - 7) * 23 + 'deg) saturate(1.4)'
    }
  }
  if (!frame) frame = requestAnimationFrame(draw)
}

document.querySelector('#reset').onclick = () => {
  points = clicks = chain = 0
  lastPress = stampede = -Infinity
  particles = []
  waves = []
  flyers = []
  clearTimeout(moodTimer)
  clearTimeout(comboTimer)
  expression('cat')
  combo.textContent = ''
  updateScore()
  landscape.style.transition = 'none'
  landscape.style.filter = ''
  ctx.clearRect(0, 0, width, height)
  chime([7, 0])
}
