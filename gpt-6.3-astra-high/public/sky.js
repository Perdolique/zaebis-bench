const sky = /** @type {HTMLCanvasElement} */ (document.querySelector("#sky"));
const ctx = /** @type {CanvasRenderingContext2D} */ (sky.getContext("2d", { alpha: false }));
let seed = 1727;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {string | CanvasGradient} colour
 */
function rect(x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} r
 * @param {string} colour
 */
function glow(x, y, r, colour) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, colour);
  halo.addColorStop(1, colour.slice(0, 7) + "00");
  rect(x - r, y - r, 2 * r, 2 * r, halo);
}

/**
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} size
 * @param {string} colour
 */
export function sparkle(c, x, y, size, colour) {
  c.fillStyle = colour;
  c.fillRect(x - size, y, size * 2 + 1, 1);
  c.fillRect(x, y - size - 1, 1, size * 2 + 3);
  if (size >= 3) c.fillRect(x - 1, y - 1, 3, 3);
  c.fillStyle = "white";
  c.fillRect(x, y - 1, 1, 3);
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} r
 */
function planet(x, y, r) {
  glow(x, y, r * 2.8, "#b578ff55");
  const bands = [
    "#ffc0d9",
    "#e69af3",
    "#ba78f6",
    "#e78de5",
    "#c77ef8",
    "#ac67de",
    "#9952d3",
    "#7543b5",
    "#8c52bd",
    "#553899",
  ];
  for (let front of [false, true]) {
    if (front) {
      for (let i = -r; i <= r; i++) {
        for (let j = -r; j <= r; j++) {
          const d = Math.hypot(i, j);
          if (d > r) continue;
          const t = (j + i * 0.33 + i * i * 0.008) / r;
          let colour = bands[Math.floor((t + 1) * 4.7)] || bands[0];
          if (Math.hypot(i + r * 0.26, j + r * 0.31) > r * 1.08) colour = "#663bae";
          rect(x + i, y + j, 1, 1, d > r - 1 && i + j < 0 ? "#ffd4e5" : colour);
        }
      }
    }
    for (let i = -2 * r; i <= 2 * r; i++) {
      for (let j = -r; j <= r; j++) {
        const height = j + i * 0.36;
        if (height > 0 !== front) continue;
        const d = Math.hypot(i, 4.6 * height);
        if (d < 1.38 * r || d > 1.87 * r) continue;
        rect(x + i, y + j, 1, 1, d < 1.6 * r ? "#ef92dc" : "#ffc5db");
      }
    }
  }
}

// Each bank is a silhouette of overlapping puffs, with stepped rims and shadows.
/**
 * @param {number} base
 * @param {number} amplitude
 * @param {number} r
 * @param {string[]} palette
 */
function clouds(base, amplitude, r, palette) {
  const { width, height } = sky;
  const ridge = Array(width).fill(height);
  for (let x = -r; x < width + r; x += r * (0.22 + random() * 0.68)) {
    const radius = r * (0.45 + random() * 0.8);
    const edge = Math.abs((2 * x) / width - 1);
    const y =
      height * (base - amplitude * Math.min(1, (width / height) * 1.25) * edge ** 1.8) +
      r * (random() * 0.65 + 0.5);
    for (let i = Math.max(0, Math.ceil(x - radius)); i < Math.min(x + radius, width); i++) {
      ridge[i] = Math.min(ridge[i], Math.round(y - Math.sqrt(radius ** 2 - (i - x) ** 2)));
    }
  }
  ridge.forEach((y, x) => {
    const offset = ridge[Math.max(0, x - Math.round(r * 0.28))] - y;
    const light = Math.max(1, Math.round(r * 0.09 + offset * 0.25));
    rect(x, y, 1, height, palette[0]);
    rect(x, y + light, 1, height, palette[1]);
    rect(x, y + Math.max(light, Math.round(r * 0.43 + offset)), 1, height, palette[2]);
  });
}

export function drawSky() {
  seed = 1727;
  const pixel = Math.max(2, Math.round(Math.min(innerHeight / 285, innerWidth / 195)));
  const w = (sky.width = Math.round(innerWidth / pixel));
  const h = (sky.height = Math.round(innerHeight / pixel));
  const unit = Math.min(w, h) / 280;
  const dusk = ctx.createLinearGradient(0, 0, 0, h);
  const colours = ["#0c0b30", "#151146", "#23185f", "#332077", "#542e9d", "#9750c8", "#f585ce"];
  colours.forEach((colour, i) => dusk.addColorStop(i / 7, colour));
  rect(0, 0, w, h, dusk);
  glow(w * 0.5, h * 0.53, h * 0.48, "#9e55ff4d");
  for (let i = 0; i < (w * h) / 316; i++) {
    const x = Math.floor(random() * w);
    const y = Math.floor(random() * h * 0.88);
    const size = random();
    const colour = ["#b2a3ff", "#81d5ff", "#fff3be", "#ffc8fe"][Math.floor(random() * 4)];
    if (size < 0.92) {
      ctx.globalAlpha = random() * 0.66 + 0.18;
      rect(x, y, 1, 1, colour);
      ctx.globalAlpha = 1;
    } else {
      glow(x, y, 6, colour + "55");
      sparkle(ctx, x, y, size > 0.987 ? 2 : 1, colour);
    }
  }
  for (const [px, py, length] of [
    [0.14, 0.28, 37],
    [0.69, 0.13, 21],
    [0.815, 0.58, 30],
  ]) {
    const x = Math.floor(w * px);
    const y = Math.floor(h * py);
    for (let i = 0; i < length * unit; i++) {
      ctx.globalAlpha = (1 - i / (length * unit)) ** 2;
      rect(x + i, y - i * 0.46, 1, 1, "#ebbdff");
      rect(x + i, y + 1 - i * 0.46, 1, 1, "#9c78fa");
    }
    ctx.globalAlpha = 1;
    sparkle(ctx, x, y, 1, "#ffcbff");
    glow(x, y, 7, "#cd96ff66");
  }
  planet(Math.round(w * 0.835), Math.round(h * 0.267), Math.round(14 * unit));
  const radius = Math.max(12, Math.min(h * 0.082, w * 0.1));
  clouds(0.85, 0.23, radius * 0.78, ["#ffb2da", "#fc87cf", "#c96adb"]);
  clouds(0.88, 0.22, radius, ["#f795ee", "#c973e7", "#9954d5"]);
  clouds(0.91, 0.19, radius, ["#c97dfb", "#9e5ee6", "#7142be"]);
  clouds(0.94, 0.16, radius * 1.23, ["#a36bf5", "#7642cb", "#4e309e"]);
  clouds(0.98, 0.16, radius, ["#754cca", "#4e2ca4", "#301e79"]);
  clouds(1.03, 0.17, radius, ["#5536a5", "#322079", "#18154f"]);
  const scale = ((document.querySelector(".mascot")?.clientWidth ?? 0) * 0.4) / pixel;
  for (const [dx, dy, size] of [
    [-1.42, -0.49, 3],
    [-1.07, -0.89, 1],
    [-1.1, -0.15, 1],
    [1.29, -0.73, 3],
    [1.62, -0.3, 1],
    [0.87, -1, 1],
  ]) {
    const x = Math.round(w / 2 + dx * scale);
    const y = Math.round(h / 2 - scale * 0.1 + dy * scale);
    glow(x, y, 8, "#ffc14544");
    sparkle(ctx, x, y, size, "#ffe568");
  }
  return sky;
}
