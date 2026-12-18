import { SoundEngine } from "./audio.js";

const TIERS = [
  {
    min: 0,
    name: "Тишина перед бурей",
    subtitle: "Нажми. Посмотрим, что будет.",
    eyebrow: "ПУЛЬТ УПРАВЛЕНИЯ РЕАЛЬНОСТЬЮ",
    sublabel: "",
    orbiters: 0,
    percentBase: 0,
  },
  {
    min: 1,
    name: "Уже неплохо",
    subtitle: "Пошла жара, брат.",
    eyebrow: "СИСТЕМА ПРОСНУЛАСЬ",
    sublabel: "ещё!",
    orbiters: 0,
    percentBase: 10,
  },
  {
    min: 4,
    name: "Нормально так!",
    subtitle: "Вот это уже разговор.",
    eyebrow: "УРОВЕНЬ РАСТЁТ",
    sublabel: "не останавливайся",
    orbiters: 2,
    percentBase: 28,
  },
  {
    min: 9,
    name: "Хорошечно",
    subtitle: "Соседи начали стучать в стену.",
    eyebrow: "РЕЙВ ПОДКЛЮЧЁН",
    sublabel: "жми сильнее",
    orbiters: 3,
    percentBase: 55,
  },
  {
    min: 16,
    name: "Мощнейше",
    subtitle: "Видюха греется, но держится.",
    eyebrow: "РЕЖИМ ТУРБО",
    sublabel: "корона активирована",
    orbiters: 4,
    percentBase: 85,
  },
  {
    min: 25,
    name: "ЛЮТЫЙ ВАЙБ",
    subtitle: "Учёные в шоке. Остановить уже нельзя.",
    eyebrow: "ДИСКОТЕКА ВЕКА",
    sublabel: "врубай диско-шар",
    orbiters: 6,
    percentBase: 120,
  },
  {
    min: 38,
    name: "НЕОСТАНОВИМО",
    subtitle: "Браузер официально пошёл вразнос.",
    eyebrow: "ПОЛНЫЙ ФАРТ",
    sublabel: "ломай реальность",
    orbiters: 7,
    percentBase: 190,
  },
  {
    min: 55,
    name: "ЭКСТРЕМАЛЬНАЯ ЗАЕБИСТНОСТЬ",
    subtitle: "Мы пробили стратосферу.",
    eyebrow: "ЭКСТРЕННЫЙ ВЫПУСК",
    sublabel: "ещё абсурднее",
    orbiters: 8,
    percentBase: 320,
  },
  {
    min: 76,
    name: "УЛЬТРА-МЕГА-ИМБА",
    subtitle: "Законы физики вышли покурить.",
    eyebrow: "ПРЕВЫШЕНИЕ ЛИМИТОВ",
    sublabel: "дави до талого",
    orbiters: 9,
    percentBase: 550,
  },
  {
    min: 100,
    name: "НЕПРИЛИЧНО ЗАЕБИСЬ",
    subtitle: "Серьёзно, хватит? Нет, жми ещё!",
    eyebrow: "ОФИЦИАЛЬНО ПЕРЕБОР",
    sublabel: "в сингулярность!",
    orbiters: 10,
    percentBase: 999,
  },
  {
    min: 135,
    name: "АБСУРДНАЯ СИНГУЛЯРНОСТЬ",
    subtitle: "Поздравляем, ты сломал концепцию нормальности.",
    eyebrow: "ТРЕВОГА: ВСЁ ИДЕАЛЬНО",
    sublabel: "бесконечный угар",
    orbiters: 12,
    percentBase: 9000,
  },
];

const POP_WORDS = [
  "ЗАЕБИСЬ!",
  "ПУШКА!",
  "ОГОНЬ!",
  "КРАСОТА!",
  "МЕГА!",
  "УЛЬТРА!",
  "ИМБА!",
  "ТОПЧИК!",
  "КОСМОС!",
  "ЖИР!",
  "ШЕДЕВР!",
  "КАЙФ!",
  "БОМБА!",
  "ЛЕГЕНДА!",
  "БАМ!",
  "МОЩЬ!",
  "РАЙСКО!",
  "СОЧНО!",
  "ЭПИК!",
  "НИШТЯК!",
];

const PARTY_GLYPHS = [
  "🔥",
  "💎",
  "👑",
  "🚀",
  "⚡",
  "🎉",
  "🌟",
  "🪩",
  "🦆",
  "🦄",
  "🏆",
  "💥",
  "😎",
  "🌈",
  "🍍",
  "✨",
];

const ORBIT_EMOJIS = [
  "👑",
  "🔥",
  "💎",
  "🚀",
  "⚡",
  "🪩",
  "🦄",
  "🌟",
  "🦆",
  "🏆",
  "😎",
  "🌈",
];

const ACHIEVEMENTS = [
  { clicks: 1, icon: "✨", title: "Первый пошёл!" },
  { clicks: 5, icon: "🔥", title: "Разогрев засчитан" },
  { clicks: 10, icon: "🎆", title: "Десяточка! Салют!" },
  { clicks: 20, icon: "⚡", title: "Пошла жара на полную" },
  { clicks: 30, icon: "🪩", title: "Дискотека в мониторе" },
  { clicks: 50, icon: "👑", title: "ПОЛТОС ЗАЕБИСТНОСТИ" },
  { clicks: 75, icon: "🦄", title: "Уровень: Свадьба в 2007" },
  { clicks: 100, icon: "🚀", title: "СОТНЯ! Звоним в НАСА" },
  { clicks: 150, icon: "🌌", title: "Неприличный передоз" },
  { clicks: 200, icon: "🏆", title: "Абсолютная легенда" },
];

const MARQUEE_ITEMS_TOP = [
  "СРОЧНЫЕ НОВОСТИ: УРОВЕНЬ ЗАЕБИСТНОСТИ ПРОБИЛ ПОТОЛОК",
  "УЧЁНЫЕ ПОДТВЕРДИЛИ: КНОПКА РАБОТАЕТ СЛИШКОМ ХОРОШО",
  "СОСЕДИ ПОПРОСИЛИ НЕ ОСТАНАВЛИВАТЬСЯ",
  "ВНИМАНИЕ: НАБЛЮДАЕТСЯ УТЕЧКА ЧИСТОГО КАЙФА",
];

const MARQUEE_ITEMS_BOTTOM = [
  "ЖМИ ЕЩЁ",
  "НЕПРИЛИЧНО ХОРОШО",
  "ЗАПРЕЩЕНО ТОРМОЗИТЬ",
  "МАКСИМАЛЬНЫЙ УГАР",
  "10000% СВЕРХНОРМЫ",
  "КОСМИЧЕСКИЙ ВАЙБ",
];

const MAX_CONFETTI = 220;
const MAX_SPARKS = 520;
const MAX_ROCKETS = 20;
const MAX_SHOCKWAVES = 22;
const MAX_LASERS = 18;
const MAX_BOLTS = 16;
const MAX_METEORS = 14;
const MAX_SPRITES = 28;
const MAX_POPS = 14;
const MAX_TOASTS = 4;

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function formatNumber(n) {
  return Math.floor(n).toLocaleString("ru-RU");
}

function getTierIndex(clicks) {
  let idx = 0;
  for (let i = 0; i < TIERS.length; i++) {
    if (clicks >= TIERS[i].min) idx = i;
  }
  return idx;
}

class ZaebisApp {
  constructor() {
    this.root = document.documentElement;
    this.body = document.body;
    this.bgCanvas = document.getElementById("bg-canvas");
    this.bgCtx = this.bgCanvas.getContext("2d", { alpha: true });
    this.fxCanvas = document.getElementById("fx-canvas");
    this.fxCtx = this.fxCanvas.getContext("2d", { alpha: true });

    this.btn = document.getElementById("zaebis-btn");
    this.btnLabel = document.getElementById("btn-label");
    this.btnSublabel = document.getElementById("btn-sublabel");
    this.counterEl = document.getElementById("counter");
    this.percentEl = document.getElementById("percent-label");
    this.cpsEl = document.getElementById("cps-label");
    this.comboEl = document.getElementById("combo-pill");
    this.tierProgressEl = document.getElementById("tier-progress-label");
    this.progressFill = document.getElementById("progress-fill");
    this.tierChip = document.getElementById("tier-chip");
    this.tierNum = document.getElementById("tier-num");
    this.tierChipName = document.getElementById("tier-chip-name");
    this.eyebrowEl = document.getElementById("eyebrow");
    this.titleEl = document.getElementById("stage-title");
    this.subtitleEl = document.getElementById("stage-subtitle");
    this.hintEl = document.getElementById("hint");
    this.liveRegion = document.getElementById("live-region");
    this.popLayer = document.getElementById("pop-layer");
    this.toastLayer = document.getElementById("toast-layer");
    this.flashOverlay = document.getElementById("flash-overlay");
    this.eqRing = document.getElementById("eq-ring");
    this.orbitersEl = document.getElementById("orbiters");
    this.dvdEl = document.getElementById("dvd-badge");

    this.soundToggle = document.getElementById("sound-toggle");
    this.soundIcon = document.getElementById("sound-icon");
    this.soundText = document.getElementById("sound-text");
    this.motionToggle = document.getElementById("motion-toggle");
    this.motionIcon = document.getElementById("motion-icon");
    this.motionText = document.getElementById("motion-text");
    this.resetBtn = document.getElementById("reset-btn");

    this.sound = new SoundEngine();

    this.prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.calmMode = this.prefersReduced;

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = 1;

    // Core simulation state
    this.clicks = 0;
    this.tier = 0;
    this.chaos = 0; // Smoothed 0..1+ baseline from clicks
    this.heat = 0; // Spike energy from rapid clicking (0..1.6)
    this.shakePower = 0;
    this.flashAlpha = 0;
    this.hue = 348;
    this.time = 0;
    this.btnScaleVel = 0;
    this.btnScale = 1;
    this.clickTimestamps = [];
    this.unlocked = new Set();
    this.comboUnlocked = new Set();
    this.autoFireTimer = 0;

    // Active VFX pools
    this.confetti = [];
    this.sparks = [];
    this.rockets = [];
    this.shockwaves = [];
    this.lasers = [];
    this.bolts = [];
    this.meteors = [];
    this.sprites = [];
    this.stars = [];

    // Bouncing DVD badge (spawn away from the top-left meter card)
    this.dvd = {
      x: Math.max(220, Math.round(window.innerWidth * 0.72)),
      y: Math.max(120, Math.round(window.innerHeight * 0.34)),
      vx: 220,
      vy: 165,
      hue: 188,
      w: 132,
      h: 42,
    };

    // Equalizer & orbiter DOM caches
    this.eqBars = [];
    this.orbiterNodes = [];

    this.rafId = null;
    this.lastFrame = 0;

    this.initDOM();
    this.initStars();
    this.resize();
    this.bindEvents();
    this.applyMotionState();
    this.updateHUD();
  }

  initDOM() {
    // Populate marquees with duplicated spans for seamless looping
    const buildTrack = (el, items) => {
      const html = items.map((t) => `<span>★ ${t}</span>`).join("");
      el.innerHTML = html + html;
    };
    buildTrack(document.getElementById("marquee-top-track"), MARQUEE_ITEMS_TOP);
    buildTrack(document.getElementById("marquee-bottom-track"), MARQUEE_ITEMS_BOTTOM);

    // Pre-build 24 equalizer ring bars
    const eqFrag = document.createDocumentFragment();
    for (let i = 0; i < 24; i++) {
      const bar = document.createElement("span");
      bar.className = "eq-bar";
      eqFrag.appendChild(bar);
      this.eqBars.push(bar);
    }
    this.eqRing.appendChild(eqFrag);

    // Pre-build max orbiter emoji slots
    const orbFrag = document.createDocumentFragment();
    for (let i = 0; i < ORBIT_EMOJIS.length; i++) {
      const node = document.createElement("span");
      node.className = "orbiter";
      node.textContent = ORBIT_EMOJIS[i];
      node.hidden = true;
      orbFrag.appendChild(node);
      this.orbiterNodes.push(node);
    }
    this.orbitersEl.appendChild(orbFrag);
  }

  initStars() {
    this.stars.length = 0;
    for (let i = 0; i < 160; i++) {
      this.stars.push({
        angle: Math.random() * Math.PI * 2,
        dist: Math.random(),
        speed: 0.25 + Math.random() * 0.9,
        size: 1 + Math.random() * 2.4,
        hueOffset: Math.random() * 360,
      });
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    this.bgCanvas.width = Math.round(this.width * this.dpr);
    this.bgCanvas.height = Math.round(this.height * this.dpr);
    this.bgCanvas.style.width = `${this.width}px`;
    this.bgCanvas.style.height = `${this.height}px`;
    this.bgCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.fxCanvas.width = Math.round(this.width * this.dpr);
    this.fxCanvas.height = Math.round(this.height * this.dpr);
    this.fxCanvas.style.width = `${this.width}px`;
    this.fxCanvas.style.height = `${this.height}px`;
    this.fxCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const rect = this.dvdEl.getBoundingClientRect();
    if (rect.width > 0) {
      this.dvd.w = rect.width;
      this.dvd.h = rect.height;
    }
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resize());

    this.btn.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      this.btn.classList.add("is-pressed");
    });

    const releasePress = () => this.btn.classList.remove("is-pressed");
    window.addEventListener("pointerup", releasePress);
    window.addEventListener("pointercancel", releasePress);

    this.btn.addEventListener("click", (e) => {
      const rect = this.btn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      this.trigger(x, y);
    });

    // Subtle 3D tilt when hovering around the button
    this.btn.addEventListener("pointermove", (e) => {
      if (this.calmMode || e.pointerType !== "mouse") return;
      const rect = this.btn.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      this.root.style.setProperty("--tilt-x", `${(-ny * 12).toFixed(2)}deg`);
      this.root.style.setProperty("--tilt-y", `${(nx * 14).toFixed(2)}deg`);
    });

    this.btn.addEventListener("pointerleave", () => {
      this.root.style.setProperty("--tilt-x", "0deg");
      this.root.style.setProperty("--tilt-y", "0deg");
    });

    // Keyboard mash support (Space / Enter anywhere outside HUD buttons)
    window.addEventListener("keydown", (e) => {
      if (e.code !== "Space" && e.code !== "Enter") return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest(".hud-btn")) return;
      // Avoid double-firing when native button handles Enter/Space on single tap
      if (e.repeat) {
        e.preventDefault();
        this.btn.classList.add("is-pressed");
        const rect = this.btn.getBoundingClientRect();
        this.trigger(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return;
      }
      if (target !== this.btn) {
        e.preventDefault();
        this.btn.classList.add("is-pressed");
        const rect = this.btn.getBoundingClientRect();
        this.trigger(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        this.btn.classList.remove("is-pressed");
      }
    });

    this.soundToggle.addEventListener("click", () => {
      const next = !this.sound.enabled;
      this.sound.setEnabled(next);
      this.soundToggle.setAttribute("aria-pressed", String(next));
      this.soundIcon.textContent = next ? "🔊" : "🔇";
      this.soundText.textContent = next ? "Звук" : "Тихо";
    });

    this.motionToggle.addEventListener("click", () => {
      this.calmMode = !this.calmMode;
      this.applyMotionState();
    });

    this.resetBtn.addEventListener("click", () => this.reset());
  }

  applyMotionState() {
    this.body.classList.toggle("calm-motion", this.calmMode);
    this.body.classList.toggle("force-chaos", !this.calmMode);
    this.motionToggle.setAttribute("aria-pressed", String(this.calmMode));
    this.motionIcon.textContent = this.calmMode ? "🛡️" : "⚡";
    this.motionText.textContent = this.calmMode ? "Бережно" : "Угар";
    if (this.calmMode) {
      this.shakePower = 0;
      this.flashAlpha = 0;
      this.root.style.setProperty("--shake-x", "0px");
      this.root.style.setProperty("--shake-y", "0px");
      this.root.style.setProperty("--shake-rot", "0deg");
      this.root.style.setProperty("--rgb-split", "0px");
    }
  }

  getCPS(nowMs = performance.now()) {
    const cutoff = nowMs - 1000;
    while (this.clickTimestamps.length && this.clickTimestamps[0] < cutoff) {
      this.clickTimestamps.shift();
    }
    return this.clickTimestamps.length;
  }

  trigger(originX, originY) {
    const nowMs = performance.now();
    this.clicks += 1;
    this.clickTimestamps.push(nowMs);
    const cps = this.getCPS(nowMs);

    const prevTier = this.tier;
    this.tier = getTierIndex(this.clicks);
    const leveledUp = this.tier > prevTier;

    // Smooth escalating chaos factor
    const targetChaos = clamp(Math.log1p(this.clicks) / Math.log1p(135), 0, 1.25);
    this.chaos = Math.max(this.chaos, targetChaos);
    this.heat = clamp(this.heat + 0.14 + this.tier * 0.018, 0, 1.65);
    this.hue = (this.hue + 19 + this.tier * 3.5) % 360;

    // Spring kick on the button
    this.btnScale = 0.9;
    this.btnScaleVel = 5.4 + Math.min(this.tier * 0.22, 2.2);

    // Subtle shake & warm flash (disabled in calm mode)
    if (!this.calmMode) {
      this.shakePower = Math.min(
        this.shakePower + 3.2 + this.tier * 1.45 + Math.min(cps * 0.65, 6),
        28
      );
      this.flashAlpha = Math.min(this.flashAlpha + 0.18 + this.tier * 0.025, 0.56);
    }

    // Sound effects
    this.sound.playPress(this.clicks, this.tier, cps);
    if (leveledUp) {
      this.sound.playTierUp(this.tier);
    }

    // Sync body tier and orbiters
    if (this.body.dataset.tier !== String(this.tier)) {
      this.body.dataset.tier = String(this.tier);
    }

    // Spawn layered visual effects proportional to tier + heat!
    this.spawnClickSpectacle(originX, originY, leveledUp, cps);

    // Check achievements & combo milestones
    this.checkMilestones(cps);

    // Update UI text/counters
    if (leveledUp) {
      this.titleEl.classList.remove("pop");
      // Force reflow once on tier-up so pop animation replays
      void this.titleEl.offsetWidth;
      this.titleEl.classList.add("pop");
      this.liveRegion.textContent = `Новый уровень ${this.tier}: ${TIERS[this.tier].name}`;
    }
    this.updateHUD(cps);
    this.startLoop();
  }

  spawnClickSpectacle(x, y, leveledUp, cps) {
    const t = this.tier;
    const bonus = leveledUp ? 1.85 : 1;

    // 1. Always: multi-ring shockwave
    const ringCount = leveledUp ? 3 : t >= 6 ? 2 : 1;
    for (let i = 0; i < ringCount; i++) {
      this.addShockwave(x, y, (this.hue + i * 55) % 360, (120 + t * 28 + i * 60) * bonus);
    }

    // 2. Always: tumbling 3D confetti burst
    const confettiCount = Math.round((14 + t * 6) * bonus);
    this.spawnConfetti(x, y, confettiCount);

    // 3. Always: glowing radial sparks
    const sparkCount = Math.round((18 + t * 7) * bonus);
    this.spawnSparks(x, y, sparkCount, 240 + t * 34);

    // 4. Floating kinetic word burst
    this.spawnPopWord(x, y, leveledUp ? `${TIERS[t].name}!` : pick(POP_WORDS), leveledUp);

    // 5. Tier 1+: firework rockets launching up!
    if (t >= 1) {
      const rocketsToSpawn = leveledUp ? 3 : t >= 7 ? 2 : 1;
      for (let i = 0; i < rocketsToSpawn; i++) {
        this.spawnRocket();
      }
    }

    // 6. Tier 2+: party emoji sprites bouncing across the viewport
    if (t >= 2) {
      const spritesToSpawn = leveledUp ? 5 : Math.min(1 + Math.floor(t / 3), 4);
      for (let i = 0; i < spritesToSpawn; i++) {
        this.spawnSprite(x, y);
      }
    }

    // 7. Tier 3+: sweeping additive laser beams
    if (t >= 3) {
      const lasersToSpawn = leveledUp ? 4 : Math.min(1 + Math.floor((t - 2) / 2), 4);
      for (let i = 0; i < lasersToSpawn; i++) {
        this.spawnLaser(x, y);
      }
    }

    // 8. Tier 4+: plasma lightning arcs shooting from the button!
    if (t >= 4) {
      const boltsToSpawn = leveledUp ? 4 : Math.min(1 + Math.floor((t - 3) / 2), 4);
      for (let i = 0; i < boltsToSpawn; i++) {
        this.spawnLightning(x, y);
      }
    }

    // 9. Tier 5+: diagonal golden meteors / comets
    if (t >= 5 && (leveledUp || Math.random() < 0.65 || cps >= 5)) {
      const count = leveledUp ? 3 : 1;
      for (let i = 0; i < count; i++) {
        this.spawnMeteor();
      }
    }
  }

  addShockwave(x, y, hue, maxRadius) {
    if (this.shockwaves.length >= MAX_SHOCKWAVES) this.shockwaves.shift();
    this.shockwaves.push({
      x,
      y,
      r: 22,
      maxR: Math.max(maxRadius, this.width * 0.28),
      life: 0,
      maxLife: 0.55 + Math.random() * 0.25,
      hue,
      lineWidth: 6 + this.tier * 0.8,
    });
  }

  spawnConfetti(x, y, count) {
    const shapes = ["rect", "circle", "ribbon", "star"];
    for (let i = 0; i < count; i++) {
      if (this.confetti.length >= MAX_CONFETTI) this.confetti.shift();
      const angle = rand(-Math.PI * 0.96, -Math.PI * 0.04) + rand(-0.6, 0.6);
      const speed = rand(210, 620 + this.tier * 36);
      this.confetti.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(40, 180),
        size: rand(6, 13),
        w: rand(6, 14),
        h: rand(4, 9),
        color: `hsl(${Math.floor(rand(0, 360))}, 96%, ${rand(56, 72)}%)`,
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-10, 10),
        tilt: rand(0, Math.PI * 2),
        tiltSpeed: rand(4, 12),
        shape: pick(shapes),
        life: 0,
        maxLife: rand(1.3, 2.5),
      });
    }
  }

  spawnSparks(x, y, count, maxSpeed, hueOverride = null) {
    for (let i = 0; i < count; i++) {
      if (this.sparks.length >= MAX_SPARKS) this.sparks.shift();
      const angle = rand(0, Math.PI * 2);
      const speed = rand(90, maxSpeed);
      const hue = hueOverride !== null ? (hueOverride + rand(-28, 28) + 360) % 360 : rand(0, 360);
      this.sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: rand(0.38, 0.92),
        size: rand(2, 4.8),
        hue,
        gravity: rand(120, 340),
      });
    }
  }

  spawnRocket() {
    if (this.rockets.length >= MAX_ROCKETS) this.rockets.shift();
    const x = rand(this.width * 0.1, this.width * 0.9);
    const targetY = rand(this.height * 0.12, this.height * 0.45);
    this.rockets.push({
      x,
      y: this.height + 16,
      vx: rand(-90, 90),
      vy: -rand(520, 780),
      targetY,
      hue: rand(0, 360),
      trail: [],
    });
  }

  explodeRocket(rocket) {
    const pattern = Math.floor(Math.random() * 3);
    const burstCount = pattern === 2 ? 32 : 28 + Math.min(this.tier * 2, 20);
    if (pattern === 1) {
      // Crisp ring firework
      for (let i = 0; i < burstCount; i++) {
        if (this.sparks.length >= MAX_SPARKS) this.sparks.shift();
        const angle = (i / burstCount) * Math.PI * 2;
        const speed = 260 + Math.random() * 40;
        this.sparks.push({
          x: rocket.x,
          y: rocket.y,
          px: rocket.x,
          py: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: rand(0.7, 1.15),
          size: rand(2.5, 4.6),
          hue: rocket.hue,
          gravity: 120,
        });
      }
    } else {
      this.spawnSparks(rocket.x, rocket.y, burstCount, 380, rocket.hue);
    }
    this.addShockwave(rocket.x, rocket.y, rocket.hue, 150 + this.tier * 12);
    this.sound.playBoom(0.8 + Math.min(this.tier * 0.05, 0.5));
  }

  spawnLaser(x, y) {
    if (this.lasers.length >= MAX_LASERS) this.lasers.shift();
    const angle = rand(0, Math.PI * 2);
    this.lasers.push({
      x,
      y,
      angle,
      sweep: rand(-1.2, 1.2),
      hue: (this.hue + rand(0, 220)) % 360,
      width: rand(3, 8 + this.tier * 0.6),
      life: 0,
      maxLife: rand(0.28, 0.52),
    });
  }

  spawnLightning(startX, startY) {
    if (this.bolts.length >= MAX_BOLTS) this.bolts.shift();
    const edge = Math.floor(Math.random() * 4);
    let endX = rand(0, this.width);
    let endY = rand(0, this.height);
    if (edge === 0) endY = 0;
    else if (edge === 1) endX = this.width;
    else if (edge === 2) endY = this.height;
    else endX = 0;

    const segments = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const jitter = i === 0 || i === steps ? 0 : rand(-46, 46);
      segments.push({
        x: startX + (endX - startX) * t + jitter,
        y: startY + (endY - startY) * t + jitter,
      });
    }
    this.bolts.push({
      segments,
      hue: pick([188, 292, 52, 330]),
      life: 0,
      maxLife: 0.24 + Math.random() * 0.14,
    });
  }

  spawnMeteor() {
    if (this.meteors.length >= MAX_METEORS) this.meteors.shift();
    const fromLeft = Math.random() < 0.5;
    this.meteors.push({
      x: fromLeft ? -40 : this.width + 40,
      y: rand(0, this.height * 0.5),
      vx: fromLeft ? rand(620, 980) : -rand(620, 980),
      vy: rand(240, 480),
      size: rand(10, 22),
      hue: rand(0, 360),
      life: 0,
      maxLife: 1.6,
    });
  }

  spawnSprite(x, y) {
    if (this.sprites.length >= MAX_SPRITES) this.sprites.shift();
    const angle = rand(0, Math.PI * 2);
    const speed = rand(180, 460 + this.tier * 22);
    this.sprites.push({
      glyph: pick(PARTY_GLYPHS),
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 120,
      size: rand(26, 46 + Math.min(this.tier * 2, 18)),
      rot: rand(-0.4, 0.4),
      rotSpeed: rand(-5, 5),
      life: 0,
      maxLife: rand(1.8, 3.2),
    });
  }

  spawnPopWord(x, y, text, isHero = false) {
    while (this.popLayer.childElementCount >= MAX_POPS) {
      this.popLayer.firstElementChild?.remove();
    }
    const el = document.createElement("span");
    el.className = "pop-word";
    el.textContent = text;
    const dx = rand(-110, 110);
    const rot = rand(-16, 16);
    el.style.left = `${x + rand(-26, 26)}px`;
    el.style.top = `${y + rand(-22, 12)}px`;
    el.style.color = `hsl(${Math.floor(rand(0, 360))}, 98%, ${isHero ? 74 : 68}%)`;
    el.style.setProperty("--dx0", `${dx * 0.15}px`);
    el.style.setProperty("--dx1", `${dx * 0.65}px`);
    el.style.setProperty("--dx2", `${dx * 1.15}px`);
    el.style.setProperty("--rot", `${rot}deg`);
    if (isHero) {
      el.style.fontSize = "clamp(1.5rem, 4vw, 2.7rem)";
      el.style.zIndex = "30";
    }
    this.popLayer.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  showToast(icon, kicker, title) {
    while (this.toastLayer.childElementCount >= MAX_TOASTS) {
      this.toastLayer.firstElementChild?.remove();
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast-icon" aria-hidden="true">${icon}</span>
      <span class="toast-body">
        <span class="toast-kicker">${kicker}</span>
        <span class="toast-title">${title}</span>
      </span>`;
    this.toastLayer.appendChild(el);
    setTimeout(() => el.remove(), 3700);
  }

  checkMilestones(cps) {
    for (const ach of ACHIEVEMENTS) {
      if (this.clicks >= ach.clicks && !this.unlocked.has(ach.clicks)) {
        this.unlocked.add(ach.clicks);
        this.showToast(ach.icon, `ДОСТИЖЕНИЕ · ${ach.clicks}`, ach.title);
      }
    }
    if (cps >= 6 && !this.comboUnlocked.has("mg")) {
      this.comboUnlocked.add("mg");
      this.showToast("🔫", "КОМБО", "ПУЛЕМЁТ! 6+ кликов/с");
    }
    if (cps >= 10 && !this.comboUnlocked.has("god")) {
      this.comboUnlocked.add("god");
      this.showToast("⚡", "ЛЕГЕНДАРНОЕ КОМБО", "ПАЛЬЦЫ БОГА! 10+ кликов/с");
    }
  }

  updateHUD(cps = this.getCPS()) {
    const t = TIERS[this.tier];
    const nextTier = TIERS[this.tier + 1];

    this.counterEl.textContent = formatNumber(this.clicks);
    const pct =
      this.clicks === 0
        ? 0
        : Math.round(t.percentBase + (this.clicks - t.min) * (this.tier >= 7 ? 38 : 12));
    this.percentEl.textContent = `${formatNumber(pct)}%`;
    this.cpsEl.textContent = `${cps} клик/с`;

    if (cps >= 3) {
      const mult = Math.min(1 + Math.floor(cps / 2), 10);
      this.comboEl.hidden = false;
      this.comboEl.textContent = `x${mult}`;
    } else {
      this.comboEl.hidden = true;
    }

    if (nextTier) {
      const span = Math.max(1, nextTier.min - t.min);
      const done = clamp(this.clicks - t.min, 0, span);
      const ratio = (done / span) * 100;
      this.progressFill.style.width = `${ratio.toFixed(1)}%`;
      this.tierProgressEl.textContent = `До LVL ${this.tier + 1}: ${nextTier.min - this.clicks}`;
    } else {
      this.progressFill.style.width = "100%";
      this.tierProgressEl.textContent = "МАКСИМУМ ДОСТИГНУТ ∞";
    }

    this.tierChip.hidden = this.clicks === 0;
    this.tierNum.textContent = `LVL ${this.tier}`;
    this.tierChipName.textContent = t.name;

    this.eyebrowEl.textContent = t.eyebrow;
    this.titleEl.textContent = t.name;
    this.titleEl.dataset.text = t.name;
    this.subtitleEl.textContent = t.subtitle;

    this.btnSublabel.hidden = !t.sublabel;
    this.btnSublabel.textContent = t.sublabel;

    this.resetBtn.hidden = this.clicks === 0;
    if (this.clicks >= 12) {
      this.hintEl.style.opacity = "0.52";
    } else {
      this.hintEl.style.opacity = "1";
    }

    // Toggle visible orbiters count
    for (let i = 0; i < this.orbiterNodes.length; i++) {
      this.orbiterNodes[i].hidden = i >= t.orbiters;
    }
  }

  reset() {
    this.clicks = 0;
    this.tier = 0;
    this.chaos = 0;
    this.heat = 0;
    this.shakePower = 0;
    this.flashAlpha = 0;
    this.hue = 348;
    this.btnScale = 1;
    this.btnScaleVel = 0;
    this.clickTimestamps = [];
    this.unlocked.clear();
    this.comboUnlocked.clear();

    this.confetti.length = 0;
    this.sparks.length = 0;
    this.rockets.length = 0;
    this.shockwaves.length = 0;
    this.lasers.length = 0;
    this.bolts.length = 0;
    this.meteors.length = 0;
    this.sprites.length = 0;

    this.popLayer.innerHTML = "";
    this.toastLayer.innerHTML = "";
    this.body.dataset.tier = "0";
    this.btnLabel.textContent = "сделать заебись";

    this.bgCtx.clearRect(0, 0, this.width, this.height);
    this.fxCtx.clearRect(0, 0, this.width, this.height);
    this.flashOverlay.style.opacity = "0";
    this.root.style.setProperty("--chaos", "0");
    this.root.style.setProperty("--heat", "0");
    this.root.style.setProperty("--shake-x", "0px");
    this.root.style.setProperty("--shake-y", "0px");
    this.root.style.setProperty("--shake-rot", "0deg");
    this.root.style.setProperty("--rgb-split", "0px");
    this.root.style.setProperty("--btn-scale", "1");

    this.updateHUD(0);
    this.stopLoop();
  }

  startLoop() {
    if (this.rafId !== null) return;
    this.lastFrame = performance.now();
    const tick = (now) => {
      const dt = clamp((now - this.lastFrame) / 1000, 0, 0.05);
      this.lastFrame = now;
      this.update(dt, now);
      this.renderBG();
      this.renderFX();

      const busy =
        this.clicks > 0 ||
        this.heat > 0.01 ||
        this.confetti.length > 0 ||
        this.sparks.length > 0 ||
        this.rockets.length > 0 ||
        this.shockwaves.length > 0 ||
        this.lasers.length > 0 ||
        this.bolts.length > 0 ||
        this.meteors.length > 0 ||
        this.sprites.length > 0;

      if (busy) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  update(dt, nowMs) {
    this.time += dt;

    // Gentle heat decay while permanent tier visuals persist
    this.heat = Math.max(0, this.heat - dt * (0.28 + this.heat * 0.16));
    if (this.tier >= 5 && !this.calmMode) {
      this.hue = (this.hue + dt * (18 + this.tier * 6 + this.heat * 28)) % 360;
    }

    // Spring physics for hero button scale
    const k = 180;
    const damp = 14;
    const force = (1 - this.btnScale) * k;
    this.btnScaleVel += force * dt;
    this.btnScaleVel *= Math.exp(-damp * dt);
    this.btnScale += this.btnScaleVel * dt;

    // Screen shake & flash decay
    if (!this.calmMode) {
      this.shakePower = Math.max(0, this.shakePower - dt * 36);
      const sx = (Math.random() * 2 - 1) * this.shakePower;
      const sy = (Math.random() * 2 - 1) * this.shakePower;
      const srot = (Math.random() * 2 - 1) * this.shakePower * 0.12;
      this.root.style.setProperty("--shake-x", `${sx.toFixed(1)}px`);
      this.root.style.setProperty("--shake-y", `${sy.toFixed(1)}px`);
      this.root.style.setProperty("--shake-rot", `${srot.toFixed(2)}deg`);

      const split = this.tier >= 4 ? Math.min(this.heat * 5 + (this.tier - 3) * 0.9, 10) : 0;
      this.root.style.setProperty("--rgb-split", `${split.toFixed(1)}px`);

      this.flashAlpha = Math.max(0, this.flashAlpha - dt * 1.45);
      this.flashOverlay.style.opacity = this.flashAlpha.toFixed(3);
    }

    this.root.style.setProperty("--chaos", this.chaos.toFixed(3));
    this.root.style.setProperty("--heat", clamp(this.heat, 0, 1).toFixed(3));
    this.root.style.setProperty("--hue", Math.round(this.hue).toString());
    this.root.style.setProperty("--hue-2", Math.round((this.hue + 56) % 360).toString());
    this.root.style.setProperty("--hue-3", Math.round((this.hue + 190) % 360).toString());
    this.root.style.setProperty("--btn-scale", clamp(this.btnScale, 0.85, 1.24).toFixed(3));

    // Periodic ambient pyrotechnics at high tiers so the page stays wild!
    if (this.tier >= 6) {
      this.autoFireTimer += dt;
      const interval = clamp(1.35 - (this.tier - 6) * 0.22 - this.heat * 0.35, 0.26, 1.35);
      if (this.autoFireTimer >= interval) {
        this.autoFireTimer = 0;
        this.spawnRocket();
        if (this.tier >= 8 && Math.random() < 0.65) {
          this.spawnMeteor();
        }
        if (this.tier >= 9 && Math.random() < 0.7) {
          this.spawnLaser(this.width / 2, this.height / 2);
        }
      }
    }

    // Update bouncing DVD badge (tier >= 6)
    if (this.tier >= 6) {
      const speedMult = this.calmMode ? 0.45 : 1 + Math.min(this.heat * 0.55, 0.9);
      this.dvd.x += this.dvd.vx * dt * speedMult;
      this.dvd.y += this.dvd.vy * dt * speedMult;
      const maxX = Math.max(0, this.width - this.dvd.w);
      const maxY = Math.max(0, this.height - this.dvd.h);
      let bounced = false;
      if (this.dvd.x <= 0) {
        this.dvd.x = 0;
        this.dvd.vx = Math.abs(this.dvd.vx);
        bounced = true;
      } else if (this.dvd.x >= maxX) {
        this.dvd.x = maxX;
        this.dvd.vx = -Math.abs(this.dvd.vx);
        bounced = true;
      }
      if (this.dvd.y <= 0) {
        this.dvd.y = 0;
        this.dvd.vy = Math.abs(this.dvd.vy);
        bounced = true;
      } else if (this.dvd.y >= maxY) {
        this.dvd.y = maxY;
        this.dvd.vy = -Math.abs(this.dvd.vy);
        bounced = true;
      }
      if (bounced) {
        this.dvd.hue = (this.dvd.hue + 73) % 360;
        this.dvdEl.style.color = `hsl(${this.dvd.hue}, 100%, 66%)`;
      }
      this.dvdEl.style.transform = `translate3d(${this.dvd.x.toFixed(1)}px, ${this.dvd.y.toFixed(1)}px, 0)`;
    }

    // Update equalizer bars (tier >= 5)
    if (this.tier >= 5) {
      const radius = Math.min(this.width, this.height) < 500 ? 132 : 178;
      for (let i = 0; i < this.eqBars.length; i++) {
        const angle = (i / this.eqBars.length) * 360 + this.time * 28;
        const wave = Math.sin(this.time * 8 + i * 0.7) * 0.5 + 0.5;
        const scaleY = 0.5 + wave * (1.2 + this.heat * 1.9);
        this.eqBars[i].style.transform =
          `rotate(${angle.toFixed(1)}deg) translateY(${-radius}px) scaleY(${scaleY.toFixed(2)})`;
      }
    }

    // Update orbiters around hero button
    const visibleOrbiters = TIERS[this.tier].orbiters;
    if (visibleOrbiters > 0) {
      const rx = Math.min(this.width * 0.36, 210 + this.tier * 8);
      const ry = 104 + this.tier * 5;
      const speed = 1.15 + this.tier * 0.14 + this.heat * 0.85;
      for (let i = 0; i < visibleOrbiters; i++) {
        const a = this.time * speed + (i / visibleOrbiters) * Math.PI * 2;
        const ox = Math.cos(a) * rx;
        const oy = Math.sin(a) * ry;
        const scale = 0.82 + Math.sin(a) * 0.25 + this.heat * 0.22;
        this.orbiterNodes[i].style.transform =
          `translate(-50%, -50%) translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
      }
    }

    // Refresh CPS label smoothly as timestamps age out
    if (Math.floor(nowMs / 150) !== Math.floor((nowMs - dt * 1000) / 150)) {
      const cps = this.getCPS(nowMs);
      this.cpsEl.textContent = `${cps} клик/с`;
      if (cps >= 3) {
        this.comboEl.hidden = false;
        this.comboEl.textContent = `x${Math.min(1 + Math.floor(cps / 2), 10)}`;
      } else {
        this.comboEl.hidden = true;
      }
    }

    // Update shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life = Math.max(0, sw.life + dt);
      const p = clamp(sw.life / sw.maxLife, 0, 1);
      sw.r = Math.max(1, 20 + (sw.maxR - 20) * (1 - Math.pow(1 - p, 3)));
      if (p >= 1) this.shockwaves.splice(i, 1);
    }

    // Update confetti
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.life += dt;
      c.vy += 420 * dt;
      c.vx *= 0.99;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.rotSpeed * dt;
      c.tilt += c.tiltSpeed * dt;
      if (c.life >= c.maxLife || c.y > this.height + 60) this.confetti.splice(i, 1);
    }

    // Update sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dt;
      s.px = s.x;
      s.py = s.y;
      s.vy += s.gravity * dt;
      s.vx *= 0.985;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life >= s.maxLife) this.sparks.splice(i, 1);
    }

    // Update rockets
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 220 * dt;
      if (r.y <= r.targetY || r.vy >= -40) {
        this.explodeRocket(r);
        this.rockets.splice(i, 1);
      }
    }

    // Update lasers
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.life += dt;
      l.angle += l.sweep * dt;
      if (l.life >= l.maxLife) this.lasers.splice(i, 1);
    }

    // Update lightning bolts
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life += dt;
      if (b.life >= b.maxLife) this.bolts.splice(i, 1);
    }

    // Update meteors
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.life >= m.maxLife) this.meteors.splice(i, 1);
    }

    // Update bouncing party sprites
    for (let i = this.sprites.length - 1; i >= 0; i--) {
      const sp = this.sprites[i];
      sp.life += dt;
      sp.vy += 380 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.rot += sp.rotSpeed * dt;
      if (sp.y > this.height - 28 && sp.vy > 0) {
        sp.y = this.height - 28;
        sp.vy *= -0.72;
      }
      if (sp.x < 24 || sp.x > this.width - 24) {
        sp.vx *= -0.85;
        sp.x = clamp(sp.x, 24, this.width - 24);
      }
      if (sp.life >= sp.maxLife) this.sprites.splice(i, 1);
    }

    // Update hyperspace starfield
    const starSpeed = (0.16 + this.tier * 0.14 + this.heat * 0.55) * (this.calmMode ? 0.35 : 1);
    for (let i = 0; i < this.stars.length; i++) {
      const st = this.stars[i];
      st.dist += st.speed * starSpeed * dt;
      if (st.dist > 1.25) {
        st.dist = 0.03;
        st.angle = Math.random() * Math.PI * 2;
      }
    }
  }

  renderBG() {
    const ctx = this.bgCtx;
    const w = this.width;
    const h = this.height;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.hypot(cx, cy);

    ctx.clearRect(0, 0, w, h);
    if (this.clicks === 0) return;

    ctx.save();

    // Layer 1: Rotating golden/rainbow sunburst rays (tier >= 1)
    const rayCount = 12 + Math.min(this.tier * 2, 20);
    const spin = this.time * (0.18 + this.tier * 0.05 + this.heat * 0.25);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(spin);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < rayCount; i++) {
      const a0 = (i / rayCount) * Math.PI * 2;
      const a1 = a0 + (Math.PI / rayCount) * 0.55;
      const rayHue = (this.hue + i * (360 / rayCount)) % 360;
      const grad = ctx.createRadialGradient(0, 0, 20, 0, 0, maxR);
      const alpha = clamp(0.06 + this.tier * 0.015 + this.heat * 0.06, 0.05, 0.22);
      grad.addColorStop(0, `hsla(${rayHue}, 100%, 66%, ${alpha})`);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Layer 2: Hyperspace warp starfield (tier >= 2)
    if (this.tier >= 2) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      const streakFactor = 0.03 + this.tier * 0.01 + this.heat * 0.06;
      for (let i = 0; i < this.stars.length; i++) {
        const st = this.stars[i];
        const r1 = st.dist * maxR;
        const r0 = Math.max(0, r1 - r1 * streakFactor);
        const x1 = cx + Math.cos(st.angle) * r1;
        const y1 = cy + Math.sin(st.angle) * r1;
        const x0 = cx + Math.cos(st.angle) * r0;
        const y0 = cy + Math.sin(st.angle) * r0;
        const hue = (this.hue + st.hueOffset) % 360;
        ctx.strokeStyle =
          this.tier >= 5
            ? `hsla(${hue}, 100%, 72%, ${clamp(st.dist * 0.9, 0.1, 0.78)})`
            : `rgba(255, 246, 220, ${clamp(st.dist * 0.75, 0.1, 0.65)})`;
        ctx.lineWidth = st.size * (0.6 + st.dist * 0.9);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Layer 3: Aurora plasma waves (tier >= 4)
    if (this.tier >= 4) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const waveCount = this.tier >= 8 ? 4 : 2;
      for (let wIdx = 0; wIdx < waveCount; wIdx++) {
        const baseY = h * (0.28 + (wIdx / Math.max(1, waveCount - 1)) * 0.44);
        const waveHue = (this.hue + wIdx * 78) % 360;
        ctx.strokeStyle = `hsla(${waveHue}, 100%, 62%, ${0.18 + this.heat * 0.12})`;
        ctx.lineWidth = 4 + wIdx * 2;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.008 + this.time * (2.2 + wIdx * 0.6) + wIdx) *
              (42 + this.heat * 48);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Layer 4: Kaleidoscopic sacred-rave mandala (tier >= 5)
    if (this.tier >= 5) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = "lighter";
      const layers = this.tier >= 8 ? 3 : 2;
      for (let l = 0; l < layers; l++) {
        const sides = 6 + l * 2;
        const rad = 120 + l * 88 + Math.sin(this.time * 2.8 + l) * 28 + this.heat * 36;
        ctx.save();
        ctx.rotate(this.time * (l % 2 === 0 ? 0.5 : -0.65) + l);
        ctx.strokeStyle = `hsla(${(this.hue + l * 110) % 360}, 100%, 66%, ${0.28 + this.heat * 0.18})`;
        ctx.lineWidth = 2.5 + l;
        ctx.beginPath();
        for (let i = 0; i <= sides; i++) {
          const a = (i / sides) * Math.PI * 2;
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // Layer 5: Synthwave infinite perspective grid floor (tier >= 7)
    if (this.tier >= 7) {
      ctx.save();
      const horizonY = h * 0.56;
      const gridHue = (this.hue + 140) % 360;
      ctx.strokeStyle = `hsla(${gridHue}, 100%, 64%, ${0.28 + this.heat * 0.16})`;
      ctx.lineWidth = 1.6;
      const scroll = (this.time * (1.8 + this.heat * 1.6)) % 1;
      for (let i = 0; i < 12; i++) {
        const t = (i + scroll) / 12;
        const y = horizonY + Math.pow(t, 2.2) * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 24, horizonY);
        ctx.lineTo(cx + i * (w * 0.22), h);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Layer 6: Pulsing chromatic interference rings at peak chaos (tier >= 9)
    if (this.tier >= 9) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const count = 5;
      for (let i = 0; i < count; i++) {
        const phase = (this.time * 0.9 + i / count) % 1;
        const rad = Math.max(1, phase * maxR * 1.05);
        ctx.strokeStyle = `hsla(${(this.hue + i * 72) % 360}, 100%, 65%, ${(1 - phase) * 0.36})`;
        ctx.lineWidth = 8 * (1 - phase) + 2;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Layer 7: Lasers rendered BEHIND the hero button so its label stays sharp
    if (this.lasers.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const len = Math.hypot(w, h) * 1.2;
      for (const l of this.lasers) {
        const a = clamp(1 - l.life / l.maxLife, 0, 1);
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);
        ctx.strokeStyle = `hsla(${l.hue}, 100%, 62%, ${a * 0.42})`;
        ctx.lineWidth = Math.max(1, l.width * 2.1 * a);
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${a * 0.65})`;
        ctx.lineWidth = Math.max(1, l.width * 0.4 * a);
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // Layer 8: Shockwaves behind foreground sprites & button text
    if (this.shockwaves.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const sw of this.shockwaves) {
        if (sw.r <= 0.5) continue;
        const a = clamp(1 - sw.life / sw.maxLife, 0, 1);
        ctx.strokeStyle = `hsla(${sw.hue}, 100%, 68%, ${a * 0.72})`;
        ctx.lineWidth = Math.max(0.5, sw.lineWidth * a);
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  renderFX() {
    const ctx = this.fxCtx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Firework rockets & trails
    if (this.rockets.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const r of this.rockets) {
        if (r.trail.length > 1) {
          ctx.strokeStyle = `hsla(${r.hue}, 100%, 72%, 0.75)`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let i = 1; i < r.trail.length; i++) {
            ctx.lineTo(r.trail[i].x, r.trail[i].y);
          }
          ctx.stroke();
        }
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Diagonal golden/rainbow meteors
    if (this.meteors.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const m of this.meteors) {
        const tailX = m.x - m.vx * 0.14;
        const tailY = m.y - m.vy * 0.14;
        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, `hsla(${m.hue}, 100%, 72%, 0.92)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Sparks
    if (this.sparks.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const s of this.sparks) {
        const a = 1 - s.life / s.maxLife;
        ctx.strokeStyle = `hsla(${s.hue}, 100%, 68%, ${a})`;
        ctx.lineWidth = s.size * a;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Confetti
    if (this.confetti.length) {
      for (const c of this.confetti) {
        const a = clamp(1 - Math.max(0, c.life / c.maxLife - 0.6) / 0.4, 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(Math.cos(c.tilt), 1);
        ctx.fillStyle = c.color;
        if (c.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, c.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (c.shape === "ribbon") {
          ctx.fillRect(-c.w * 0.9, -c.h * 0.25, c.w * 1.8, c.h * 0.5);
        } else if (c.shape === "star") {
          this.drawStar(ctx, 0, 0, 5, c.size * 0.65, c.size * 0.28);
          ctx.fill();
        } else {
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        }
        ctx.restore();
      }
    }

    // 7. Tesla lightning bolts
    if (this.bolts.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineJoin = "round";
      for (const b of this.bolts) {
        const a = 1 - b.life / b.maxLife;
        ctx.beginPath();
        ctx.moveTo(b.segments[0].x, b.segments[0].y);
        for (let i = 1; i < b.segments.length; i++) {
          ctx.lineTo(b.segments[i].x, b.segments[i].y);
        }
        ctx.strokeStyle = `hsla(${b.hue}, 100%, 66%, ${a * 0.72})`;
        ctx.lineWidth = 8 * a;
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${a})`;
        ctx.lineWidth = 2.4 * a;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 8. Bouncing glowing party sprites (emoji)
    if (this.sprites.length) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const sp of this.sprites) {
        const a = clamp(1 - Math.max(0, sp.life / sp.maxLife - 0.65) / 0.35, 0, 1);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.rot);
        ctx.font = `${Math.round(sp.size)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
        ctx.fillText(sp.glyph, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  drawStar(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }
}

new ZaebisApp();
