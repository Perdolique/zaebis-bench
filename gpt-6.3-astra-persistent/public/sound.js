let context
let master

export function chime(hit) {
  if (!window.AudioContext) return
  if (!context) {
    context = new AudioContext()
    master = context.createGain()
    master.gain.value = .16
    master.connect(context.destination)
  }
  if (context.state === 'suspended') context.resume()
  const notes = [0, 4, 7, 9, 12, 16, 19, 21]
  const root = notes[(hit - 1) % notes.length]
  const now = context.currentTime
  master.gain.setTargetAtTime(.16, now, .01)
  function tone(interval, delay, duration, level) {
    const start = now + delay
    const osc = context.createOscillator()
    const envelope = context.createGain()
    osc.type = 'square'
    osc.frequency.value = 261.63 * 2 ** (interval / 12)
    envelope.gain.setValueAtTime(.001, start)
    envelope.gain.linearRampToValueAtTime(level, start + .006)
    envelope.gain.exponentialRampToValueAtTime(.001, start + duration)
    osc.connect(envelope).connect(master)
    osc.start(start)
    osc.stop(start + duration)
  }
  tone(root, 0, .14, .43)
  tone(root + 7, .055, .18, .24)
  if (hit % 5 === 0) {
    tone(0, .1, .32, .35)
    tone(12, .17, .32, .28)
    tone(19, .24, .38, .25)
  }
}

export function silence() {
  if (context) master.gain.setTargetAtTime(0, context.currentTime, .008)
}
