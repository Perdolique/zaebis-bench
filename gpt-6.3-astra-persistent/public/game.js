import { paintLandscape } from './landscape.js'
import { createEffects } from './effects.js'
import { chime, silence } from './sound.js'

const landscape = document.querySelector('#landscape')
const effects = createEffects(document.querySelector('#effects'))
const hit = document.querySelector('#hit')
const score = document.querySelector('output')
const sound = document.querySelector('#sound')
const fullscreen = document.querySelector('#fullscreen')
const comboLabel = document.querySelector('.combo')
const hearts = document.querySelectorAll('.hearts img')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function resize() {
  effects.resize(paintLandscape(landscape))
}

resize()
window.addEventListener('resize', resize)

let count = 0
let combo = 0
let unpress
let timeout

function activate() {
  count++
  if (!reduced.matches) landscape.style.filter = `hue-rotate(${count * 7}deg)`
  combo++
  score.value = String(count).padStart(6, '0')
  effects.burst(count, combo)
  hit.classList.add('pressed')
  clearTimeout(unpress)
  unpress = setTimeout(() => hit.classList.remove('pressed'), 72)
  if (combo > 1) {
    comboLabel.textContent = 'Комбо ×' + combo
    comboLabel.hidden = false
  }
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    comboLabel.hidden = true
    combo = 0
  }, 1400)
  if (!reduced.matches) {
    score.animate({ transform: ['scale(1.13)', 'scale(1)'] }, {duration: 160})
    hearts[(count - 1) % 3].animate(
      { transform: ['translateY(0)', 'translateY(-28%)', 'translateY(0)'] },
      { duration: 260 }
    )
  }
  if (sound.ariaPressed === 'true') chime(count)
}

hit.addEventListener('click', activate)
window.addEventListener('keydown', event => {
  if (event.code !== 'Space' || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.target.closest('.tools')) return
  event.preventDefault()
  activate()
})

// Keep Space on the main action after pointer use. Tab users keep native controls.
document.querySelector('.tools').addEventListener('click', event => {
  if (event.detail > 0) hit.focus({ preventScroll: true })
})

sound.addEventListener('click', () => {
  const muted = sound.ariaPressed === 'true'
  sound.ariaPressed = String(!muted)
  sound.title = muted ? 'Включить звук' : 'Выключить звук'
  if (muted) silence()
  else chime(1)
})

fullscreen.hidden = !document.fullscreenEnabled
fullscreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch (error) {
    console.error(error)
    fullscreen.hidden = true
  }
})
document.addEventListener('fullscreenchange', () => {
  fullscreen.ariaLabel = fullscreen.title = document.fullscreenElement
    ? 'Выйти из полноэкранного режима'
    : 'На весь экран'
})
