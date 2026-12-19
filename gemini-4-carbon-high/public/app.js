const bgCanvas = document.getElementById("bg-canvas");
const fxCanvas = document.getElementById("fx-canvas");
const bgCtx = bgCanvas.getContext("2d");
const fxCtx = fxCanvas.getContext("2d");

const chaosOverlay = document.getElementById("chaos-overlay");
const zaebisBtn = document.getElementById("zaebis-btn");
const btnSub = document.getElementById("btn-sub");
const tierIconEl = document.getElementById("tier-icon");
const tierNameEl = document.getElementById("tier-name");
const statClicksEl = document.getElementById("stat-clicks");
const statPercentEl = document.getElementById("stat-percent");
const statComboEl = document.getElementById("stat-combo");
const eyebrowEl = document.getElementById("eyebrow");
const headlineEl = document.getElementById("headline");
const meterTrackEl = document.getElementById("meter-track");
const meterFillEl = document.getElementById("meter-fill");
const meterStatusEl = document.getElementById("meter-status");
const hintEl = document.getElementById("hint");
const srStatusEl = document.getElementById("sr-status");

const soundToggleBtn = document.getElementById("sound-toggle");
const soundIconEl = document.getElementById("sound-icon");
const soundStateEl = document.getElementById("sound-state");
const motionToggleBtn = document.getElementById("motion-toggle");
const motionIconEl = document.getElementById("motion-icon");
const motionStateEl = document.getElementById("motion-state");
const resetBtn = document.getElementById("reset-btn");

const TIERS = [
  {
    min: 0,
    group: "calm",
    icon: "😐",
    name: "Уровень 0 · Пока пресновато",
    eyebrow: "Состояние реальности: обыденное",
    headline: "Пока всё слишком спокойно. Исправим?",
    sub: "Жми активно — эффекты складываются!",
    meterStatus: "ГОСТ в норме",
  },
  {
    min: 1,
    group: "low",
    icon: "🙂",
    name: "Уровень 1 · Становится заебись",
    eyebrow: "Первые искры пошли",
    headline: "Опа! Уже ощутимо заебись!",
    sub: "Не останавливайся — поддай жару!",
    meterStatus: "Бодрый прогрев",
  },
  {
    min: 3,
    group: "low",
    icon: "😎",
    name: "Уровень 2 · Уверенно заебись",
    eyebrow: "Неон просыпается",
    headline: "Красота пошла! Жми быстрее!",
    sub: "Каждый клик наваливает новый слой!",
    meterStatus: "Уверенный кайф",
  },
  {
    min: 6,
    group: "mid",
    icon: "🔥",
    name: "Уровень 3 · Плотный расколбас",
    eyebrow: "Включена кибер-сетка и молнии",
    headline: "Вот теперь реально ЗАЕБИСЬ!",
    sub: "Лупи сериями — разгоняй комбо!",
    meterStatus: "Почти на максимуме",
  },
  {
    min: 10,
    group: "mid",
    icon: "🚀",
    name: "Уровень 4 · Турбо-кайф с лазерами",
    eyebrow: "Лимит 100% пробит вдребезги",
    headline: "Шкала треснула, кайф прёт через край!",
    sub: "Спутники вышли на орбиту кнопки!",
    meterStatus: "ПЕРЕГРУЗКА ШКАЛЫ!",
  },
  {
    min: 16,
    group: "high",
    icon: "⚡",
    name: "Уровень 5 · Гиперпространство",
    eyebrow: "Варп-двигатель заебистности запущен",
    headline: "Страницу уносит в звёздный отрыв!",
    sub: "Давай ещё! Пусть всё сверкает!",
    meterStatus: "СВЕРХЗВУКОВОЙ КАЙФ",
  },
  {
    min: 24,
    group: "high",
    icon: "👑",
    name: "Уровень 6 · Королевский разнос",
    eyebrow: "Священная геометрия расколбаса",
    headline: "Роскошь, золото, лазеры и фейерверки!",
    sub: "Ещё быстрее — впереди полный абсурд!",
    meterStatus: "ГОСТ ПРЕВЫШЕН В 15 РАЗ",
  },
  {
    min: 35,
    group: "high",
    icon: "🦄",
    name: "Уровень 7 · Психоделический экстаз",
    eyebrow: "Дождь из чистого золота и радуги",
    headline: "ЗАЕБИСТЕЕ УЖЕ НЕКУДА? А ВОТ И ЕСТЬ КУДА!",
    sub: "ЖМИ БЕЗ ПОЩАДЫ!",
    meterStatus: "ДАТЧИК РАСПЛАВИЛСЯ",
  },
  {
    min: 48,
    group: "absurd",
    icon: "🪩",
    name: "Уровень 8 · Неприличный уровень кайфа",
    eyebrow: "Прожекторы вселенского рейва",
    headline: "НЕПРИЛИЧНО, БЕССОВЕСТНО ЗАЕБИСЬ!!",
    sub: "КНОПКА ПЕРЕШЛА В ЗОЛОТОЙ РЕЖИМ!",
    meterStatus: "АБСОЛЮТНЫЙ БЕСПРЕДЕЛ",
  },
  {
    min: 64,
    group: "absurd",
    icon: "🌌",
    name: "Уровень 9 · Квантовая сингулярность",
    eyebrow: "Законы физики официально сдались",
    headline: "ВСЕЛЕННАЯ ТРЕЩИТ ОТ УРОВНЯ ЗАЕБИСТНОСТИ!!!",
    sub: "ЕЩЁ! ЕЩЁ! ДО ПОЛНОГО КАТАРСИСА!",
    meterStatus: "МАТЕМАТИКА СЛОМАЛАСЬ",
  },
  {
    min: 82,
    group: "absurd",
    icon: "💎",
    name: "Уровень ∞ · АБСУРДНЫЙ КАТАРСИС",
    eyebrow: "Достигнут пик мироздания",
    headline: "ВСЁ! АБСОЛЮТНО, СВЕРХЪЕСТЕСТВЕННО ЗАЕБИСЬ!!!!",
    sub: "БЕСКОНЕЧНЫЙ ГЕНЕРАТОР ЭЙФОРИИ!",
    meterStatus: "∞% ЗАЕБИСТНОСТИ",
  },
];

const SHOUTOUTS_EARLY = [
  "ЗАЕБИСЬ!",
  "КАЙФ!",
  "ОГОНЬ!",
  "КРАСИВО!",
  "ПУШКА!",
  "БОДРО!",
  "ВОТ ЭТО ДА!",
];

const SHOUTOUTS_MID = [
  "ЕЩЁ ЗАЕБИСТЕЕ!",
  "ЛЮТЫЙ ДВИЖ!",
  "РАЗНОС!",
  "146% КАЙФА!",
  "РАСКОЛБАС!",
  "МОЩНО!",
  "КОСМОС!",
  "БЕЗУМИЕ!",
];

const SHOUTOUTS_ABSURD = [
  "НЕПРИЛИЧНО ЗАЕБИСЬ!!",
  "ВСЕЛЕНСКИЙ ЭКСТАЗ!",
  "ЗОЛОТОЙ КАТАРСИС!",
  "СЕРВЕР ПЛАВИТСЯ ОТ СЧАСТЬЯ!",
  "СОСЕДИ ОФИГЕЛИ!",
  "ГАЛАКТИЧЕСКИЙ РАЗРЫВ!",
  "СВЕРХЧЕЛОВЕЧЕСКИЙ КАЙФ!",
  "∞ × ЗАЕБИСЬ!",
  "ЭКРАН МИРОТОЧИТ РАДУГОЙ!",
];

const DECREES = [
  ["Сертификат №001", "Эта страница официально признана чертовски заебатой."],
  ["Экстренный выпуск", "Синоптики передают 100% вероятность радужного разноса."],
  ["Указ Министерства Кайфа", "Уныние отменено на всей территории вашего браузера."],
  ["Внимание: Перегрузка", "Шкала заебистности пробила потолок и улетела в стратосферу!"],
  ["Галактический Совет", "Инопланетяне зафиксировали вспышку кайфа из вашего окна."],
  ["Рекорд Вселенной", "Единороги и драконы аплодируют вашей скорости кликов стоя!"],
  ["Научный факт", "Концентрация золота, лазеров и счастья превысила ГОСТ в 777 раз."],
  ["Абсолютный Абсурд", "Законы термодинамики отступили перед вашей кнопкой!"],
];

const EMOJIS = [
  "🔥",
  "💎",
  "🚀",
  "👑",
  "⚡",
  "🪩",
  "🦄",
  "🌈",
  "🏆",
  "💥",
  "🍾",
  "🤩",
  "🌟",
  "🐉",
  "🎷",
  "✨",
];

const MATRIX_WORDS = ["ЗАЕБИСЬ", "КАЙФ", "777", "ОГОНЬ", "ПУШКА", "★", "♛", "∞"];

const prefersReducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const state = {
  clicks: 0,
  tierIndex: 0,
  recentClicks: [],
  combo: 1,
  cps: 0,
  energy: 0,
  flashAlpha: 0,
  flashHue: 330,
  warpOffset: 0,
  gridOffset: 0,
  hueBase: 330,
  soundEnabled: true,
  shakeEnabled: !prefersReducedMotionQuery.matches,
  width: window.innerWidth,
  height: window.innerHeight,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  btnCenterX: window.innerWidth * 0.5,
  btnCenterY: window.innerHeight * 0.58,
  shakeX: 0,
  shakeY: 0,
  decreeCursor: 0,
};

const MAX_PARTICLES = 760;
const MAX_SHOCKWAVES = 45;
const MAX_BOUNCERS = 84;
const MAX_BOLTS = 26;
const MAX_STAMPS = 26;

const particles = [];
const shockwaves = [];
const bouncers = [];
const bolts = [];
const stars = [];
const plasmaOrbs = [];
const matrixCols = [];

/* ---------- Setup & Resize ---------- */

function initBackgroundPools() {
  stars.length = 0;
  for (let i = 0; i < 150; i += 1) {
    stars.push({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random() * 0.95 + 0.03,
      speed: Math.random() * 0.65 + 0.35,
      hueOffset: Math.random() * 360,
      size: Math.random() * 2.2 + 0.8,
    });
  }

  plasmaOrbs.length = 0;
  for (let i = 0; i < 10; i += 1) {
    plasmaOrbs.push({
      phaseX: Math.random() * Math.PI * 2,
      phaseY: Math.random() * Math.PI * 2,
      freqX: 0.35 + Math.random() * 0.55,
      freqY: 0.3 + Math.random() * 0.55,
      radiusFactor: 0.22 + Math.random() * 0.24,
      hueOffset: i * 36,
    });
  }

  rebuildMatrixColumns();
}

function rebuildMatrixColumns() {
  matrixCols.length = 0;
  const colSpacing = 46;
  const count = Math.ceil(state.width / colSpacing);
  for (let i = 0; i < count; i += 1) {
    matrixCols.push({
      x: i * colSpacing + 14,
      y: Math.random() * state.height,
      speed: 110 + Math.random() * 190,
      wordIndex: i % MATRIX_WORDS.length,
      hueOffset: (i * 29) % 360,
    });
  }
}

function updateButtonCenter() {
  const rect = zaebisBtn.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    state.btnCenterX = rect.left + rect.width * 0.5;
    state.btnCenterY = rect.top + rect.height * 0.5;
  }
}

function handleResize() {
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  state.dpr = Math.min(window.devicePixelRatio || 1, 2);

  for (const canvas of [bgCanvas, fxCanvas]) {
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
  }
  bgCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  fxCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

  rebuildMatrixColumns();
  updateButtonCenter();
}

/* ---------- Web Audio Synthesizer ---------- */

let audioCtx = null;
let masterGain = null;
let masterCompressor = null;

const SCALE_SEMITONES = [0, 2, 4, 7, 9, 11, 12, 14, 16, 19, 21, 24];

function ensureAudio() {
  if (!state.soundEnabled) {
    return null;
  }
  try {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) {
        return null;
      }
      audioCtx = new AudioCtor();
      masterCompressor = audioCtx.createDynamicsCompressor();
      masterCompressor.threshold.value = -16;
      masterCompressor.knee.value = 18;
      masterCompressor.ratio.value = 8;
      masterCompressor.attack.value = 0.003;
      masterCompressor.release.value = 0.16;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.22;

      masterCompressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playZaebisSound(clicks, tierIdx, combo, isTierUp) {
  const ctx = ensureAudio();
  if (!ctx || !masterCompressor) {
    return;
  }

  try {
    const now = ctx.currentTime;
    const step = (clicks - 1) % SCALE_SEMITONES.length;
    const octaveBoost = Math.min(Math.floor(tierIdx / 4), 2) * 12;
    const semitone = SCALE_SEMITONES[step] + Math.min(combo, 8) + octaveBoost * 0.25;
    const baseFreq = 220 * Math.pow(2, semitone / 12);

    // Lead sparkle synth
    const leadOsc = ctx.createOscillator();
    const leadGain = ctx.createGain();
    leadOsc.type = tierIdx >= 5 ? "sawtooth" : "triangle";
    leadOsc.frequency.setValueAtTime(baseFreq, now);
    leadOsc.frequency.exponentialRampToValueAtTime(
      baseFreq * (tierIdx >= 7 ? 1.5 : 1.25),
      now + 0.14
    );

    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(0.28, now + 0.012);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    leadOsc.connect(leadGain);
    leadGain.connect(masterCompressor);
    leadOsc.start(now);
    leadOsc.stop(now + 0.26);

    // Punchy sub kick from click 3+
    if (clicks >= 3) {
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();
      kickOsc.type = "sine";
      kickOsc.frequency.setValueAtTime(150 + Math.min(tierIdx * 8, 60), now);
      kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.13);

      kickGain.gain.setValueAtTime(0.36, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      kickOsc.connect(kickGain);
      kickGain.connect(masterCompressor);
      kickOsc.start(now);
      kickOsc.stop(now + 0.18);
    }

    // Euphoric rave chord at higher tiers or tier-up
    if (tierIdx >= 3 || isTierUp) {
      const ratios = isTierUp ? [1, 1.25, 1.5, 2] : [1.25, 1.5];
      ratios.forEach((ratio, idx) => {
        const chordOsc = ctx.createOscillator();
        const chordGain = ctx.createGain();
        chordOsc.type = idx % 2 === 0 ? "triangle" : "sine";
        const startTime = now + idx * 0.018;
        const duration = isTierUp ? 0.36 : 0.2;
        chordOsc.frequency.setValueAtTime(baseFreq * ratio, startTime);

        chordGain.gain.setValueAtTime(0.001, startTime);
        chordGain.gain.linearRampToValueAtTime(0.16, startTime + 0.015);
        chordGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        chordOsc.connect(chordGain);
        chordGain.connect(masterCompressor);
        chordOsc.start(startTime);
        chordOsc.stop(startTime + duration + 0.02);
      });
    }
  } catch {
    // Ignore audio device errors gracefully
  }
}

/* ---------- Computation & Escalation ---------- */

function resolveTierIndex(clicks) {
  let idx = 0;
  for (let i = 0; i < TIERS.length; i += 1) {
    if (clicks >= TIERS[i].min) {
      idx = i;
    }
  }
  return idx;
}

function formatZaebisPercent(clicks, combo) {
  if (clicks === 0) {
    return { numeric: 0, text: "0%" };
  }
  if (clicks <= 8) {
    const pct = Math.min(100, Math.round(clicks * 12.5));
    return { numeric: pct, text: `${pct}%` };
  }
  if (clicks === 9) {
    return { numeric: 146, text: "146%" };
  }
  if (clicks < 35) {
    const val = Math.round(146 + Math.pow(clicks - 8, 2.25) * 11 + combo * 9);
    return { numeric: val, text: `${val.toLocaleString("ru-RU")}%` };
  }
  if (clicks < 80) {
    const val = Math.round(Math.pow(clicks - 20, 3.35) * 14 + combo * 777);
    return { numeric: val, text: `${val.toLocaleString("ru-RU")}%` };
  }
  const mult = (clicks - 78) * 100 + combo * 7;
  return { numeric: 9999999, text: `∞ × ${mult}%` };
}

/* ---------- Effect Spawners ---------- */

function pushCapped(list, maxLen, item) {
  if (list.length >= maxLen) {
    list.shift();
  }
  list.push(item);
}

function spawnShockwaves(x, y, clicks, combo) {
  const ringCount = Math.min(1 + Math.floor(clicks / 9) + (combo >= 5 ? 1 : 0), 6);
  const maxDim = Math.hypot(state.width, state.height);

  for (let i = 0; i < ringCount; i += 1) {
    const hue = (state.hueBase + i * 48) % 360;
    pushCapped(shockwaves, MAX_SHOCKWAVES, {
      x,
      y,
      radius: 14 + i * 16,
      maxRadius: Math.min(260 + clicks * 16 + i * 95, maxDim * 0.95),
      speed: 520 + clicks * 14 + i * 110,
      lineWidth: 6 + Math.min(clicks * 0.18, 12) - i * 0.6,
      hue,
      jagged: clicks >= 18 && i % 2 === 1,
      alpha: 0.95,
    });
  }
}

function spawnParticles(x, y, clicks, combo, secondary = false) {
  const baseCount = secondary
    ? 18
    : Math.min(26 + clicks * 2 + combo * 4, 135);
  const speedScale = secondary ? 0.68 : 1 + Math.min(clicks * 0.025, 1.35);

  for (let i = 0; i < baseCount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (110 + Math.random() * 440) * speedScale;
    const shapes = ["spark", "confetti", "star"];
    if (clicks >= 20) {
      shapes.push("ring");
    }
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const canSplit =
      !secondary && clicks >= 16 && i < 3 && Math.random() < 0.65;

    pushCapped(particles, MAX_PARTICLES, {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (secondary ? 30 : 120),
      gravity: shape === "confetti" ? 260 : 420,
      drag: shape === "confetti" ? 0.965 : 0.982,
      size: (shape === "confetti" ? 7 : 4.5) + Math.random() * 6.5,
      hue: (state.hueBase + Math.random() * 150) % 360,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 14,
      life: 0,
      maxLife: (secondary ? 0.55 : 0.85) + Math.random() * 0.75,
      shape,
      canSplit,
    });
  }
}

function buildLightningPoints(x1, y1, x2, y2, segments) {
  const pts = [{ x: x1, y: y1 }];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  for (let i = 1; i < segments; i += 1) {
    const t = i / segments;
    const jitter = (Math.random() - 0.5) * Math.min(len * 0.22, 90);
    pts.push({
      x: x1 + dx * t + nx * jitter,
      y: y1 + dy * t + ny * jitter,
    });
  }
  pts.push({ x: x2, y: y2 });
  return pts;
}

function spawnLightning(x, y, clicks) {
  if (clicks < 4) {
    return;
  }
  const boltCount = Math.min(1 + Math.floor((clicks - 4) / 8), 7);
  for (let i = 0; i < boltCount; i += 1) {
    let targetX = Math.random() * state.width;
    let targetY = Math.random() * state.height;
    if (bouncers.length > 0 && Math.random() < 0.55) {
      const pick = bouncers[Math.floor(Math.random() * bouncers.length)];
      targetX = pick.x;
      targetY = pick.y;
    } else {
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) targetY = 0;
      if (edge === 1) targetX = state.width;
      if (edge === 2) targetY = state.height;
      if (edge === 3) targetX = 0;
    }

    pushCapped(bolts, MAX_BOLTS, {
      points: buildLightningPoints(x, y, targetX, targetY, 9),
      hue: (state.hueBase + i * 55 + 180) % 360,
      life: 0,
      maxLife: 0.24 + Math.random() * 0.14,
      width: 2.5 + Math.min(clicks * 0.06, 4.5),
    });
  }
}

function spawnBouncers(x, y, clicks) {
  const addCount = clicks >= 45 ? 3 : clicks >= 14 ? 2 : 1;

  // Kick existing bouncers upward so rapid clicking turns them into a rave moshpit!
  for (const b of bouncers) {
    b.vy -= 95 + Math.random() * 140;
    b.vx += (Math.random() - 0.5) * 160;
    b.vRot += (Math.random() - 0.5) * 5;
  }

  for (let i = 0; i < addCount; i += 1) {
    const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.9;
    const speed = 260 + Math.random() * 380;
    const emoji = EMOJIS[(clicks + i * 3) % EMOJIS.length];
    pushCapped(bouncers, MAX_BOUNCERS, {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 26 + Math.min(clicks * 0.32, 24) + Math.random() * 10,
      emoji,
      rot: (Math.random() - 0.5) * 0.6,
      vRot: (Math.random() - 0.5) * 7,
      hue: (state.hueBase + i * 70) % 360,
      age: 0,
    });
  }
}

function spawnShoutoutStamp(x, y, clicks, combo) {
  while (chaosOverlay.childElementCount >= MAX_STAMPS) {
    chaosOverlay.firstElementChild?.remove();
  }

  let pool = SHOUTOUTS_EARLY;
  if (clicks >= 36) {
    pool = SHOUTOUTS_ABSURD;
  } else if (clicks >= 9) {
    pool = SHOUTOUTS_MID;
  }

  let label = pool[(clicks + Math.floor(Math.random() * pool.length)) % pool.length];
  if (combo >= 4 && clicks % 2 === 0) {
    label = `${label} ×${combo}`;
  }

  const stamp = document.createElement("div");
  stamp.className = "chaos-stamp";
  if (clicks >= 32 || combo >= 6) {
    stamp.dataset.gold = "true";
  }
  stamp.textContent = label;

  const spreadX = (Math.random() - 0.5) * Math.min(340, state.width * 0.65);
  const spreadY = (Math.random() - 0.5) * 130 - 36;
  const clampedX = Math.max(80, Math.min(state.width - 80, x + spreadX));
  const clampedY = Math.max(80, Math.min(state.height - 70, y + spreadY));

  const rot = ((Math.random() - 0.5) * 28).toFixed(1);
  const dx = ((Math.random() - 0.5) * 120).toFixed(0);
  const dy = (-20 - Math.random() * 65).toFixed(0);
  const peakScale = (1.05 + Math.min(clicks * 0.01, 0.55)).toFixed(2);

  stamp.style.left = `${clampedX}px`;
  stamp.style.top = `${clampedY}px`;
  stamp.style.fontSize = `${Math.min(0.92 + clicks * 0.012, 1.55).toFixed(2)}rem`;
  stamp.style.setProperty("--rot", `${rot}deg`);
  stamp.style.setProperty("--dx", `${dx}px`);
  stamp.style.setProperty("--dy", `${dy}px`);
  stamp.style.setProperty("--peak-scale", peakScale);

  chaosOverlay.appendChild(stamp);
  stamp.addEventListener("animationend", () => {
    stamp.remove();
  });
}

function spawnDecreeToast(title, bodyText) {
  const toast = document.createElement("div");
  toast.className = "decree-toast";

  const strong = document.createElement("strong");
  strong.textContent = `📜 ${title}`;
  const span = document.createElement("span");
  span.textContent = bodyText;

  toast.append(strong, span);

  const onLeft = state.decreeCursor % 2 === 0;
  const verticalSlot = state.decreeCursor % 3;
  state.decreeCursor += 1;

  toast.style.bottom = `${18 + verticalSlot * 84}px`;
  if (onLeft) {
    toast.style.left = "16px";
  } else {
    toast.style.right = "16px";
  }

  document.body.appendChild(toast);
  toast.addEventListener("animationend", () => {
    toast.remove();
  });
}

/* ---------- HUD & Accessibility Updates ---------- */

function syncUI(prevTierIndex) {
  const tier = TIERS[state.tierIndex];
  const pct = formatZaebisPercent(state.clicks, state.combo);

  tierIconEl.textContent = tier.icon;
  tierNameEl.textContent = tier.name;
  statClicksEl.textContent = state.clicks.toLocaleString("ru-RU");
  statPercentEl.textContent = pct.text;
  statComboEl.textContent =
    state.cps >= 2 ? `×${state.combo} (${state.cps}/с)` : `×${state.combo}`;

  eyebrowEl.textContent = tier.eyebrow;
  headlineEl.textContent = tier.headline;
  btnSub.textContent = tier.sub;
  meterStatusEl.textContent = tier.meterStatus;

  const visualFill =
    state.clicks === 0
      ? 0
      : state.clicks <= 8
        ? Math.min(100, state.clicks * 12.5)
        : 108;
  meterFillEl.style.width = `${visualFill}%`;
  meterTrackEl.setAttribute("aria-valuenow", String(Math.min(100, pct.numeric)));
  meterTrackEl.setAttribute("aria-valuetext", `${pct.text} заебистности`);

  document.body.dataset.tierGroup = tier.group;
  document.body.dataset.chaosDark = state.clicks >= 1 ? "true" : "false";
  document.body.dataset.overdrive = state.clicks >= 9 ? "true" : "false";

  const normalizedChaos = Math.min(state.clicks / 55, 1);
  document.documentElement.style.setProperty(
    "--chaos-intensity",
    normalizedChaos.toFixed(3)
  );

  resetBtn.hidden = state.clicks === 0;

  if (state.clicks >= 50) {
    hintEl.textContent =
      "Абсолютный беспредел активирован: каждый новый клик множит сингулярность кайфа!";
  } else if (state.clicks >= 16) {
    hintEl.textContent =
      "Жми ещё быстрее — на подходе золотой матричный дождь, мандалы и прожекторы рейва!";
  } else if (state.clicks >= 1) {
    hintEl.textContent =
      "Отлично идёт! Набивай серию кликов подряд, чтобы пробить шкалу за 100%!";
  } else {
    hintEl.textContent =
      "Совет: лупи по кнопке сериями (мышкой, тапом или пробелом), чтобы пробить лимит адекватности.";
  }

  if (state.tierIndex !== prevTierIndex) {
    srStatusEl.textContent = `${tier.name}. Заебистность: ${pct.text}. ${tier.headline}`;
  }
}

/* ---------- Main Button Action ---------- */

function triggerZaebis(event) {
  updateButtonCenter();

  const now = performance.now();
  state.recentClicks.push(now);
  while (state.recentClicks.length > 0 && now - state.recentClicks[0] > 1400) {
    state.recentClicks.shift();
  }

  state.clicks += 1;
  state.cps = Math.max(1, Math.round(state.recentClicks.length / 1.4));
  state.combo = Math.max(1, state.recentClicks.length);

  const prevTierIndex = state.tierIndex;
  state.tierIndex = resolveTierIndex(state.clicks);
  const isTierUp = state.tierIndex > prevTierIndex;

  state.hueBase = (state.hueBase + 29 + state.combo * 3) % 360;
  state.energy = Math.min(state.energy + 1.15 + state.combo * 0.24, 24);
  state.flashAlpha = state.shakeEnabled
    ? Math.min(0.42, 0.14 + state.tierIndex * 0.025)
    : 0.12;
  state.flashHue = state.hueBase;

  let originX = state.btnCenterX;
  let originY = state.btnCenterY;
  if (
    event &&
    typeof event.clientX === "number" &&
    typeof event.clientY === "number" &&
    (event.clientX !== 0 || event.clientY !== 0)
  ) {
    originX = event.clientX;
    originY = event.clientY;
  }

  spawnShockwaves(originX, originY, state.clicks, state.combo);
  spawnParticles(originX, originY, state.clicks, state.combo, false);
  spawnLightning(originX, originY, state.clicks);
  spawnBouncers(originX, originY, state.clicks);
  spawnShoutoutStamp(originX, originY, state.clicks, state.combo);

  // Orbital drones also fire celebratory bursts at high chaos!
  if (state.clicks >= 12) {
    const satCount = Math.min(2 + Math.floor((state.clicks - 10) / 10), 6);
    const orbitR = Math.min(state.width, state.height) * 0.3;
    const tSec = now * 0.0022;
    for (let s = 0; s < satCount; s += 1) {
      if (s % 2 === 0 || state.clicks >= 36) {
        const ang = tSec + (s * Math.PI * 2) / satCount;
        const sx = state.btnCenterX + Math.cos(ang) * orbitR;
        const sy = state.btnCenterY + Math.sin(ang) * orbitR * 0.65;
        spawnParticles(sx, sy, Math.floor(state.clicks * 0.4), 1, true);
      }
    }
  }

  if (
    isTierUp &&
    state.tierIndex >= 2 &&
    state.decreeCursor < DECREES.length
  ) {
    const [dTitle, dBody] = DECREES[state.decreeCursor];
    spawnDecreeToast(dTitle, dBody);
  } else if (state.clicks > 30 && state.clicks % 14 === 0) {
    const [dTitle, dBody] = DECREES[state.decreeCursor % DECREES.length];
    spawnDecreeToast(dTitle, dBody);
  }

  playZaebisSound(state.clicks, state.tierIndex, state.combo, isTierUp);
  syncUI(prevTierIndex);
}

function resetChaos() {
  state.clicks = 0;
  state.tierIndex = 0;
  state.recentClicks.length = 0;
  state.combo = 1;
  state.cps = 0;
  state.energy = 0;
  state.flashAlpha = 0;
  state.decreeCursor = 0;

  particles.length = 0;
  shockwaves.length = 0;
  bouncers.length = 0;
  bolts.length = 0;
  chaosOverlay.replaceChildren();
  document.querySelectorAll(".decree-toast").forEach((el) => el.remove());

  state.shakeX = 0;
  state.shakeY = 0;
  document.documentElement.style.setProperty("--shake-x", "0px");
  document.documentElement.style.setProperty("--shake-y", "0px");
  document.documentElement.style.setProperty("--shake-rot", "0deg");
  document.documentElement.style.setProperty("--bass-scale", "1");

  syncUI(-1);
  srStatusEl.textContent = "Хаос сброшен. Страница снова спокойна.";
}

/* ---------- Controls & Events ---------- */

function syncToggleControls() {
  soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  soundIconEl.textContent = state.soundEnabled ? "🔊" : "🔇";
  soundStateEl.textContent = state.soundEnabled ? "ВКЛ" : "ВЫКЛ";

  motionToggleBtn.setAttribute("aria-pressed", String(state.shakeEnabled));
  motionIconEl.textContent = state.shakeEnabled ? "⚡" : "🌿";
  motionStateEl.textContent = state.shakeEnabled ? "ВКЛ" : "ВЫКЛ";
}

zaebisBtn.addEventListener("pointerdown", () => {
  zaebisBtn.dataset.pressed = "true";
});

window.addEventListener("pointerup", () => {
  delete zaebisBtn.dataset.pressed;
});

zaebisBtn.addEventListener("click", (event) => {
  triggerZaebis(event);
});

soundToggleBtn.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  syncToggleControls();
});

motionToggleBtn.addEventListener("click", () => {
  state.shakeEnabled = !state.shakeEnabled;
  if (!state.shakeEnabled) {
    state.shakeX = 0;
    state.shakeY = 0;
    document.documentElement.style.setProperty("--shake-x", "0px");
    document.documentElement.style.setProperty("--shake-y", "0px");
    document.documentElement.style.setProperty("--shake-rot", "0deg");
    document.documentElement.style.setProperty("--bass-scale", "1");
  }
  syncToggleControls();
});

resetBtn.addEventListener("click", () => {
  resetChaos();
  zaebisBtn.focus();
});

prefersReducedMotionQuery.addEventListener("change", (e) => {
  state.shakeEnabled = !e.matches;
  syncToggleControls();
});

window.addEventListener("resize", handleResize);

/* ---------- Rendering Helpers ---------- */

function drawStarShape(ctx, cx, cy, spikes, outerR, innerR, rotation) {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rotation + (i * Math.PI) / spikes;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.closePath();
}

function renderBackground(timeSec, dt) {
  const { width: w, height: h, clicks, energy } = state;
  bgCtx.clearRect(0, 0, w, h);

  if (clicks === 0) {
    return;
  }

  // Deep cosmic backdrop starting right from click 1 so neon effects pop in both light and dark OS themes
  const darkAlpha = Math.min(0.96, 0.76 + clicks * 0.02);
  bgCtx.fillStyle = `rgba(7, 4, 18, ${darkAlpha})`;
  bgCtx.fillRect(0, 0, w, h);

  bgCtx.save();
  bgCtx.translate(state.shakeX * 1.2, state.shakeY * 1.2);

  const cx = state.btnCenterX;
  const cy = state.btnCenterY;
  const intensity = Math.min(clicks / 45, 1);

  // 1. Swirling Aurora / Neon Plasma Orbs (Click 1+)
  bgCtx.save();
  bgCtx.globalCompositeOperation = "screen";
  const activeOrbs = Math.min(3 + Math.floor(clicks / 4), plasmaOrbs.length);
  const speedMult = 1 + energy * 0.14 + intensity * 1.4;

  for (let i = 0; i < activeOrbs; i += 1) {
    const orb = plasmaOrbs[i];
    const ox =
      w * 0.5 +
      Math.cos(timeSec * orb.freqX * speedMult + orb.phaseX) * (w * 0.36);
    const oy =
      h * 0.5 +
      Math.sin(timeSec * orb.freqY * speedMult + orb.phaseY) * (h * 0.34);
    const rad = Math.max(w, h) * orb.radiusFactor * (0.85 + intensity * 0.55);
    const hue = (state.hueBase + orb.hueOffset + timeSec * 40) % 360;
    const alpha = Math.min(0.55, 0.14 + clicks * 0.014);

    const grad = bgCtx.createRadialGradient(ox, oy, 0, ox, oy, rad);
    grad.addColorStop(0, `hsla(${hue}, 100%, 58%, ${alpha})`);
    grad.addColorStop(0.55, `hsla(${(hue + 45) % 360}, 95%, 45%, ${alpha * 0.45})`);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");

    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, w, h);
  }
  bgCtx.restore();

  // 2. Rotating Laser God-Rays behind button (Click 3+)
  if (clicks >= 3) {
    bgCtx.save();
    bgCtx.globalCompositeOperation = "lighter";
    const rayCount = Math.min(6 + Math.floor(clicks / 3) * 2, 26);
    const maxR = Math.hypot(w, h);
    const rotBase = timeSec * (0.55 + intensity * 1.6);

    for (let i = 0; i < rayCount; i += 1) {
      const dir = i % 2 === 0 ? 1 : -0.75;
      const angle = rotBase * dir + (i * Math.PI * 2) / rayCount;
      const spread = 0.035 + intensity * 0.045;
      const hue = (state.hueBase + i * (360 / rayCount) + timeSec * 65) % 360;
      const rayAlpha = Math.min(0.32, 0.07 + clicks * 0.006 + energy * 0.008);

      bgCtx.beginPath();
      bgCtx.moveTo(cx, cy);
      bgCtx.lineTo(
        cx + Math.cos(angle - spread) * maxR,
        cy + Math.sin(angle - spread) * maxR
      );
      bgCtx.lineTo(
        cx + Math.cos(angle + spread) * maxR,
        cy + Math.sin(angle + spread) * maxR
      );
      bgCtx.closePath();
      bgCtx.fillStyle = `hsla(${hue}, 100%, 60%, ${rayAlpha})`;
      bgCtx.fill();
    }
    bgCtx.restore();
  }

  // 3. 3D Synthwave Cyber-Grid (Click 6+)
  if (clicks >= 6) {
    bgCtx.save();
    const horizonY = h * 0.62;
    state.gridOffset =
      (state.gridOffset + dt * (1.2 + intensity * 4.5 + energy * 0.35)) % 1;
    const gridHue = (state.hueBase + 190) % 360;
    const gridAlpha = Math.min(0.62, 0.18 + (clicks - 5) * 0.018);

    bgCtx.strokeStyle = `hsla(${gridHue}, 100%, 62%, ${gridAlpha})`;
    bgCtx.lineWidth = 1.6;

    // Perspective vertical lines
    const vLines = 18;
    for (let i = -vLines; i <= vLines; i += 1) {
      const topX = w * 0.5 + i * (w / 34);
      const bottomX = w * 0.5 + i * (w / 6.5);
      bgCtx.beginPath();
      bgCtx.moveTo(topX, horizonY);
      bgCtx.lineTo(bottomX, h);
      bgCtx.stroke();
    }

    // Scrolling horizontal lines
    for (let j = 0; j < 11; j += 1) {
      const progress = (j + state.gridOffset) / 11;
      const y = horizonY + Math.pow(progress, 2.3) * (h - horizonY);
      bgCtx.beginPath();
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(w, y);
      bgCtx.stroke();
    }
    bgCtx.restore();
  }

  // 4. Hyperspace Starfield Warp Tunnel (Click 14+)
  if (clicks >= 14) {
    bgCtx.save();
    bgCtx.globalCompositeOperation = "lighter";
    const maxR = Math.hypot(w, h) * 0.72;
    const warpStep = dt * (0.38 + intensity * 1.4 + energy * 0.12);

    for (const s of stars) {
      const prevDist = s.dist;
      s.dist += warpStep * s.speed * (0.35 + s.dist * 1.6);
      if (s.dist > 1.15) {
        s.dist = 0.02 + Math.random() * 0.06;
        s.angle = Math.random() * Math.PI * 2;
        continue;
      }

      const x1 = cx + Math.cos(s.angle) * (prevDist * maxR);
      const y1 = cy + Math.sin(s.angle) * (prevDist * maxR);
      const x2 = cx + Math.cos(s.angle) * (s.dist * maxR);
      const y2 = cy + Math.sin(s.angle) * (s.dist * maxR);

      const hue = (state.hueBase + s.hueOffset) % 360;
      bgCtx.strokeStyle = `hsla(${hue}, 100%, 72%, ${Math.min(0.9, s.dist)})`;
      bgCtx.lineWidth = s.size * (0.7 + s.dist * 1.6);
      bgCtx.beginPath();
      bgCtx.moveTo(x1, y1);
      bgCtx.lineTo(x2, y2);
      bgCtx.stroke();
    }
    bgCtx.restore();
  }

  // 5. Kaleidoscopic Sacred Mandala Geometry (Click 24+)
  if (clicks >= 24) {
    bgCtx.save();
    bgCtx.globalCompositeOperation = "lighter";
    bgCtx.translate(cx, cy);
    const layers = Math.min(2 + Math.floor((clicks - 20) / 10), 6);

    for (let l = 0; l < layers; l += 1) {
      const petals = 6 + l * 2;
      const radius = 150 + l * 78 + Math.sin(timeSec * 3.2 + l) * 22;
      const rot = timeSec * (l % 2 === 0 ? 0.65 : -0.85) * (1 + intensity * 0.8);
      const hue = (state.hueBase + l * 58 + timeSec * 90) % 360;

      bgCtx.strokeStyle = `hsla(${hue}, 100%, 68%, 0.45)`;
      bgCtx.lineWidth = 2.4;

      bgCtx.beginPath();
      for (let p = 0; p <= petals; p += 1) {
        const a = rot + (p * Math.PI * 2) / petals;
        const rMod = radius + (p % 2 === 0 ? 28 : -28);
        const px = Math.cos(a) * rMod;
        const py = Math.sin(a) * rMod;
        if (p === 0) bgCtx.moveTo(px, py);
        else bgCtx.lineTo(px, py);
      }
      bgCtx.closePath();
      bgCtx.stroke();
    }
    bgCtx.restore();
  }

  // 6. Golden & Rainbow Matrix Rain of ЗАЕБИСЬ (Click 35+)
  if (clicks >= 35) {
    bgCtx.save();
    bgCtx.font = "900 15px system-ui, sans-serif";
    const rainAlpha = Math.min(0.6, 0.2 + (clicks - 34) * 0.014);

    for (const col of matrixCols) {
      col.y += col.speed * dt * (1 + energy * 0.08);
      if (col.y > h + 40) {
        col.y = -30;
        col.wordIndex = (col.wordIndex + 1) % MATRIX_WORDS.length;
      }
      const hue = clicks >= 55 ? 48 : (state.hueBase + col.hueOffset) % 360;
      bgCtx.fillStyle = `hsla(${hue}, 100%, 65%, ${rainAlpha})`;
      bgCtx.fillText(MATRIX_WORDS[col.wordIndex], col.x, col.y);
    }
    bgCtx.restore();
  }

  // 7. Festival Rave Spotlights (Click 48+)
  if (clicks >= 48) {
    bgCtx.save();
    bgCtx.globalCompositeOperation = "lighter";
    const beamCount = 4;
    for (let b = 0; b < beamCount; b += 1) {
      const originX = (b / (beamCount - 1)) * w;
      const originY = h + 20;
      const swing = Math.sin(timeSec * (2.1 + b * 0.45) + b * 1.7) * 0.65;
      const angle = -Math.PI * 0.5 + swing;
      const len = Math.hypot(w, h);
      const hue = (timeSec * 140 + b * 90) % 360;

      bgCtx.beginPath();
      bgCtx.moveTo(originX, originY);
      bgCtx.lineTo(
        originX + Math.cos(angle - 0.09) * len,
        originY + Math.sin(angle - 0.09) * len
      );
      bgCtx.lineTo(
        originX + Math.cos(angle + 0.09) * len,
        originY + Math.sin(angle + 0.09) * len
      );
      bgCtx.closePath();
      bgCtx.fillStyle = `hsla(${hue}, 100%, 65%, 0.18)`;
      bgCtx.fill();
    }
    bgCtx.restore();
  }

  // Click flash overlay
  if (state.flashAlpha > 0.005) {
    bgCtx.save();
    bgCtx.globalCompositeOperation = "lighter";
    const flashGrad = bgCtx.createRadialGradient(
      cx,
      cy,
      10,
      cx,
      cy,
      Math.max(w, h) * 0.85
    );
    flashGrad.addColorStop(
      0,
      `hsla(${state.flashHue}, 100%, 72%, ${state.flashAlpha})`
    );
    flashGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    bgCtx.fillStyle = flashGrad;
    bgCtx.fillRect(0, 0, w, h);
    bgCtx.restore();
  }
  bgCtx.restore();
}

function renderForegroundFX(timeSec, dt) {
  const { width: w, height: h, clicks } = state;
  fxCtx.clearRect(0, 0, w, h);
  fxCtx.save();
  fxCtx.translate(state.shakeX, state.shakeY);

  // 1. Shockwaves
  fxCtx.save();
  fxCtx.globalCompositeOperation = "lighter";
  for (let i = shockwaves.length - 1; i >= 0; i -= 1) {
    const sw = shockwaves[i];
    sw.radius += sw.speed * dt;
    const progress = sw.radius / sw.maxRadius;
    sw.alpha = Math.max(0, 1 - progress);

    if (progress >= 1) {
      shockwaves.splice(i, 1);
      continue;
    }

    fxCtx.strokeStyle = `hsla(${sw.hue}, 100%, 66%, ${sw.alpha * 0.85})`;
    fxCtx.lineWidth = Math.max(1.5, sw.lineWidth * (1 - progress * 0.7));

    if (sw.jagged) {
      drawStarShape(
        fxCtx,
        sw.x,
        sw.y,
        16,
        sw.radius,
        sw.radius * 0.88,
        timeSec * 2.4
      );
    } else {
      fxCtx.beginPath();
      fxCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    }
    fxCtx.stroke();
  }
  fxCtx.restore();

  // 2. Chain Lightning Bolts
  fxCtx.save();
  fxCtx.globalCompositeOperation = "lighter";
  for (let i = bolts.length - 1; i >= 0; i -= 1) {
    const bolt = bolts[i];
    bolt.life += dt;
    if (bolt.life >= bolt.maxLife) {
      bolts.splice(i, 1);
      continue;
    }
    const alpha = 1 - bolt.life / bolt.maxLife;
    fxCtx.strokeStyle = `hsla(${bolt.hue}, 100%, 78%, ${alpha})`;
    fxCtx.lineWidth = bolt.width * alpha;
    fxCtx.beginPath();
    bolt.points.forEach((pt, idx) => {
      if (idx === 0) fxCtx.moveTo(pt.x, pt.y);
      else fxCtx.lineTo(pt.x, pt.y);
    });
    fxCtx.stroke();
  }
  fxCtx.restore();

  // 3. Orbital Satellites circling the hero button (Click 10+)
  if (clicks >= 10) {
    fxCtx.save();
    fxCtx.globalCompositeOperation = "lighter";
    const satCount = Math.min(2 + Math.floor((clicks - 10) / 10), 8);
    const orbitRx = Math.min(w * 0.42, 330);
    const orbitRy = Math.min(h * 0.3, 210);

    for (let s = 0; s < satCount; s += 1) {
      const ang = timeSec * (2.2 + clicks * 0.015) + (s * Math.PI * 2) / satCount;
      const sx = state.btnCenterX + Math.cos(ang) * orbitRx;
      const sy = state.btnCenterY + Math.sin(ang) * orbitRy;
      const hue = (state.hueBase + s * 50 + timeSec * 120) % 360;

      fxCtx.fillStyle = `hsla(${hue}, 100%, 70%, 0.92)`;
      drawStarShape(fxCtx, sx, sy, 5, 14, 6, ang * 2);
      fxCtx.fill();
    }
    fxCtx.restore();
  }

  // 4. Bouncing Physics Emblems
  fxCtx.save();
  fxCtx.textAlign = "center";
  fxCtx.textBaseline = "middle";
  for (let i = 0; i < bouncers.length; i += 1) {
    const b = bouncers[i];
    b.age += dt;
    b.vy += 580 * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.rot += b.vRot * dt;

    const pad = b.size * 0.55;
    if (b.x < pad) {
      b.x = pad;
      b.vx = Math.abs(b.vx) * 0.88;
    } else if (b.x > w - pad) {
      b.x = w - pad;
      b.vx = -Math.abs(b.vx) * 0.88;
    }

    if (b.y > h - pad) {
      b.y = h - pad;
      b.vy = -Math.max(Math.abs(b.vy) * 0.84, 240);
      b.vx *= 0.97;
    } else if (b.y < pad) {
      b.y = pad;
      b.vy = Math.abs(b.vy) * 0.82;
    }

    fxCtx.save();
    fxCtx.translate(b.x, b.y);
    fxCtx.rotate(b.rot);
    fxCtx.font = `${Math.round(b.size)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    fxCtx.fillText(b.emoji, 0, 0);
    fxCtx.restore();
  }
  fxCtx.restore();

  // 5. Fireworks, Confetti, Stars & Sparks
  fxCtx.save();
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i];
    p.life += dt;

    if (p.canSplit && p.life >= p.maxLife * 0.48) {
      p.canSplit = false;
      spawnParticles(p.x, p.y, state.clicks, 2, true);
    }

    if (p.life >= p.maxLife) {
      particles.splice(i, 1);
      continue;
    }

    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vRot * dt;

    const alpha = Math.max(0, 1 - p.life / p.maxLife);

    if (p.shape === "confetti") {
      fxCtx.save();
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = `hsla(${p.hue}, 100%, 62%, ${alpha})`;
      fxCtx.fillRect(
        -p.size * 0.65,
        -p.size * 0.35,
        p.size * 1.3,
        p.size * 0.7 * Math.abs(Math.cos(p.rot * 2))
      );
      fxCtx.restore();
    } else if (p.shape === "star") {
      fxCtx.fillStyle = `hsla(${p.hue}, 100%, 72%, ${alpha})`;
      drawStarShape(fxCtx, p.x, p.y, 5, p.size, p.size * 0.45, p.rot);
      fxCtx.fill();
    } else if (p.shape === "ring") {
      fxCtx.strokeStyle = `hsla(${p.hue}, 100%, 70%, ${alpha})`;
      fxCtx.lineWidth = 2;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxCtx.stroke();
    } else {
      fxCtx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${alpha})`;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
      fxCtx.fill();
    }
  }
  fxCtx.restore();
  fxCtx.restore();
}

/* ---------- Animation Loop ---------- */

let lastFrameMs = performance.now();
let autoFireTimer = 0;

function tick(nowMs) {
  const dt = Math.min((nowMs - lastFrameMs) / 1000, 0.05);
  lastFrameMs = nowMs;
  const timeSec = nowMs / 1000;

  // Decay energy & flash smoothly
  state.energy = Math.max(0, state.energy - dt * (2.6 + state.energy * 0.45));
  state.flashAlpha = Math.max(0, state.flashAlpha - dt * 1.5);

  // Decay combo when idle for > 1.5s
  while (
    state.recentClicks.length > 0 &&
    nowMs - state.recentClicks[0] > 1400
  ) {
    state.recentClicks.shift();
  }
  if (state.clicks > 0 && state.recentClicks.length === 0 && state.combo !== 1) {
    state.combo = 1;
    state.cps = 0;
    statComboEl.textContent = "×1";
  }

  // Continuous ambient firework celebration once in absurd singularity (Click 75+)!
  if (state.clicks >= 75) {
    autoFireTimer += dt;
    if (autoFireTimer >= 0.34) {
      autoFireTimer = 0;
      const rx = state.width * (0.12 + Math.random() * 0.76);
      const ry = state.height * (0.14 + Math.random() * 0.62);
      spawnParticles(rx, ry, 30, 2, true);
    }
  }

  // Screen shake & bass pulse (respecting motion toggle!)
  if (state.shakeEnabled && state.energy > 0.04) {
    const shakeAmp = Math.min(state.energy * 1.1, 13);
    const sxNum = (Math.random() - 0.5) * 2 * shakeAmp;
    const syNum = (Math.random() - 0.5) * 2 * shakeAmp;
    const rot = (Math.sin(timeSec * 36) * Math.min(state.energy * 0.12, 1.8)).toFixed(2);
    const bass = (1 + Math.min(state.energy * 0.005, 0.048)).toFixed(3);

    state.shakeX = sxNum;
    state.shakeY = syNum;
    document.documentElement.style.setProperty("--shake-x", `${sxNum.toFixed(1)}px`);
    document.documentElement.style.setProperty("--shake-y", `${syNum.toFixed(1)}px`);
    document.documentElement.style.setProperty("--shake-rot", `${rot}deg`);
    document.documentElement.style.setProperty("--bass-scale", bass);
  } else if (state.energy <= 0.04) {
    state.shakeX = 0;
    state.shakeY = 0;
    document.documentElement.style.setProperty("--shake-x", "0px");
    document.documentElement.style.setProperty("--shake-y", "0px");
    document.documentElement.style.setProperty("--shake-rot", "0deg");
    document.documentElement.style.setProperty("--bass-scale", "1");
  }

  renderBackground(timeSec, dt);
  renderForegroundFX(timeSec, dt);

  requestAnimationFrame(tick);
}

/* ---------- Boot ---------- */

initBackgroundPools();
handleResize();
syncToggleControls();
syncUI(-1);
requestAnimationFrame(tick);
