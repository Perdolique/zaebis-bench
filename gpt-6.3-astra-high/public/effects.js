import { drawSky, sparkle } from "./sky.js";

const canvas = /** @type {HTMLCanvasElement} */ (document.querySelector("#effects"));
const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext("2d"));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const heart = /** @type {HTMLImageElement} */ (document.querySelector(".love"));
const cat = new Image();
const kitten = /** @type {SVGSVGElement} */ (
  document.querySelector(".mascot svg")?.cloneNode(true)
);
kitten.querySelectorAll("#happy, #shades, #crown").forEach((part) => part.remove());
const paws = /** @type {SVGSVGElement} */ (document.querySelector(".paws")?.cloneNode(true));
paws.setAttribute("y", "24");
paws.setAttribute("height", "10");
kitten.append(paws);
kitten.setAttribute("viewBox", "0 0 60 34");
cat.src = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(kitten));

const colours = ["#ff4a99", "#ff8744", "#ffea57", "#7dff9f", "#4feaff", "#a88eff", "#ff82fc"];
/** @param {string[]} list */
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const turn = Math.PI * 2;
/** @param {number} low @param {number} high */
const rand = (low, high) => low + Math.random() * (high - low);
let width = 0,
  height = 0,
  unit = 0,
  cx = 0,
  cy = 0,
  edge = 0;
/** @typedef {{x: number, y: number, vx: number, vy: number, life: number, age: number, size: number, type: string, colour: string}} Particle */
/** @type {Particle[]} */
let particles = [];
/** @typedef {{age: number, index: number, life: number, rings: number}} Wave */
/** @type {Wave[]} */
let waves = [];
/** @typedef {{age: number, size: number, direction: number, phase: number, y: number, speed: number}} Flyer */
/** @type {Flyer[]} */
let flyers = [];
/** @typedef {{x: number, y: number, wait: number}} Firework */
/** @type {Firework[]} */
let fireworks = [];
let energy = 0;
let lastTime = 0;
let running = false;

function resize() {
  const sky = drawSky();
  width = canvas.width = sky.width;
  height = canvas.height = sky.height;
  unit = Math.min(width, height) / 280;
  cx = width / 2;
  const button = /** @type {HTMLElement} */ (document.getElementById("go")).getBoundingClientRect();
  cy = (button.top * height) / innerHeight;
  edge = ((button.width * width) / innerWidth) * 0.46;
  ctx.imageSmoothingEnabled = false;
}
resize();
window.addEventListener("resize", resize);

/**
 * @param {number} x
 * @param {number} y
 * @param {number} count
 * @param {number} power
 */
function spray(x, y, count, power, firework = false) {
  const base = pick(colours);
  for (let i = 0; i < count; i++) {
    const angle = (turn * (i + Math.random())) / count;
    const speed = rand(0.36, 1.3) * power * unit;
    const type = firework ? "dot" : pick(["dot", "dot", "heart", "star", "square", "strip"]);
    const size = Math.max(1, Math.round(unit * rand(1.3, 3.5)));
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (firework ? 0 : 55 * unit),
      life: rand(0.85, 2.2),
      age: 0,
      size,
      type,
      colour: firework && i % 3 ? base : pick(colours),
    });
  }
  if (particles.length > 1800) particles.splice(0, particles.length - 1800);
}

/**
 * @param {Particle} p
 * @param {number} dt
 */
function drawParticle(p, dt) {
  p.age += dt;
  if (p.age > p.life || p.y > height + 12) return false;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.vy += 120 * unit * dt;
  p.vx *= 1 - dt * 0.58;
  const x = Math.round(p.x),
    y = Math.round(p.y);
  const s = p.size;
  ctx.globalAlpha = Math.min(1, (p.life - p.age) * 2);
  ctx.fillStyle = p.colour;
  switch (p.type) {
    case "heart":
      ctx.drawImage(heart, x, y, 4 * s, 4 * s);
      break;
    case "dot":
      for (let i = 3; i >= 0; i--) {
        ctx.globalAlpha *= i === 3 ? 0.2 : 1.64;
        ctx.fillRect(Math.round(x - p.vx * i * 0.014), Math.round(y - p.vy * i * 0.014), s, s);
      }
      break;
    case "star":
      sparkle(ctx, x, y, s, p.colour);
      break;
    case "strip":
      ctx.fillRect(x, y, s, Math.round(Math.sin(p.age * 14) * s * 3));
      break;
    default:
      ctx.fillRect(x, y, s, s);
  }
  return true;
}

/**
 * @param {Wave} wave
 * @param {number} dt
 */
function drawWave(wave, dt) {
  wave.age += dt;
  const t = wave.age / wave.life;
  if (t >= 1) return false;
  const r = (30 + (1 - (1 - t) ** 2) * 240) * unit;
  ctx.globalAlpha = 0.8 * (1 - t);
  for (let i = 0; i < wave.rings; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, r - i * 4 * unit, 0, turn);
    ctx.strokeStyle = colours[(wave.index + i) % colours.length];
    ctx.lineWidth = Math.max(1, 4 * unit * (1 - t));
    ctx.stroke();
  }
  return true;
}

/**
 * @param {Flyer} flyer
 * @param {number} dt
 */
function drawFlyer(flyer, dt) {
  flyer.age += dt;
  const { age, size, direction, phase, y, speed } = flyer;
  const x = age * speed - size;
  if (x > width + 3 * size) return false;
  const altitude = (/** @type {number} */ distance) =>
    Math.round(y + Math.min(height * 0.16, size * 0.5) * Math.sin((distance / width) * 10 + phase));
  ctx.save();
  if (direction === -1) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  const step = Math.max(2, Math.ceil(size / 48));
  for (let j = 0; j < 1.7 * size; j += step) {
    const top = altitude(x - j);
    ctx.globalAlpha = 0.86 * (1 - j / (1.7 * size));
    for (let k = 0; k < colours.length; k++) {
      ctx.fillStyle = colours[k];
      ctx.fillRect(
        Math.round(x - j),
        top + Math.round(((k - 3) * size) / 22),
        step,
        Math.ceil(size / 22),
      );
    }
  }
  ctx.globalAlpha = 1;
  if (cat.naturalWidth)
    ctx.drawImage(
      cat,
      Math.round(x - size / 2),
      Math.round(altitude(x) - size * 0.29),
      size,
      Math.round(size * 0.57),
    );
  ctx.restore();
  return true;
}

/**
 * @param {number} time
 */
function rays(time) {
  const n = 21;
  const length = width + height;
  ctx.globalAlpha = Math.min(0.38, (energy - 3) / 36);
  for (let i = 0; i < n; i++) {
    const angle = (turn * i) / n + time * 0.00044;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let a of [angle, angle + 2.7 / n]) {
      ctx.lineTo(cx + Math.cos(a) * length, cy + Math.sin(a) * length);
    }
    ctx.fillStyle = colours[i % colours.length];
    ctx.fill();
  }
}

/**
 * @param {number} time
 */
function frame(time) {
  if (reduced.matches) {
    running = false;
    return;
  }
  const dt = Math.min(0.06, Math.max(0, (time - lastTime) / 1000));
  lastTime = time;
  ctx.clearRect(0, 0, width, height);
  energy = Math.max(0, energy - dt * (1.1 + energy * 0.29));
  if (energy > 3) rays(time);
  waves = waves.filter((w) => drawWave(w, dt));
  flyers = flyers.filter((f) => drawFlyer(f, dt));
  fireworks = fireworks.filter((f) => {
    f.wait -= dt;
    if (f.wait > 0) return true;
    spray(f.x, f.y, 52, rand(48, 96), true);
    return false;
  });
  particles = particles.filter((p) => drawParticle(p, dt));
  ctx.globalAlpha = 1;
  running = particles.length + waves.length + flyers.length + fireworks.length > 0 || energy > 3;
  if (running) requestAnimationFrame(frame);
  else document.body.classList.remove("playing");
}

reduced.addEventListener("change", () => {
  energy = 0;
  waves = [];
  particles = [];
  fireworks = [];
  flyers = [];
  ctx.clearRect(0, 0, width, height);
  document.body.classList.remove("playing");
});

/**
 * @param {number} count
 */
export function celebrate(count) {
  if (reduced.matches) {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < Math.min(100, 8 + count); i++) {
      sparkle(
        ctx,
        Math.round(Math.random() * width),
        Math.round(Math.random() * height),
        3,
        pick(colours),
      );
    }
    return;
  }
  energy = Math.min(30, energy + 1.6);
  const power = Math.min(30, Math.sqrt(count) * 1.6 + energy);
  waves.push({ age: 0, index: count % 7, life: 0.82, rings: Math.min(count, 7) });
  spray(cx, cy, 44 + Math.floor(power * 2), 142 + power * 5);
  for (const side of [-1, 1]) spray(cx + edge * side, cy, 28, 122);
  for (let i = 0; i < Math.min(4, Math.floor(power / 5)); i++) {
    fireworks.push({ x: rand(0, width), y: rand(0.07, 0.72) * height, wait: rand(0.05, 0.75) });
  }
  if (count >= 4) {
    const giant = count >= 50 && count % 5 === 0;
    const size = Math.round(unit * (giant ? 245 : rand(42, 52 + power * 2)));
    flyers.push({
      age: 0,
      size,
      direction: count % 2 ? 1 : -1,
      phase: rand(0, turn),
      y: rand(0.15, 0.81) * height,
      speed: width * rand(0.41, 0.92),
    });
  }
  waves = waves.slice(-15);
  flyers = flyers.slice(-24);
  fireworks = fireworks.slice(-36);
  if (!running) {
    document.body.classList.add("playing");
    running = true;
    lastTime = performance.now();
    requestAnimationFrame(frame);
  }
}
