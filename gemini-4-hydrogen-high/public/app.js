(() => {
  "use strict";

  const TIERS = [
    {
      minClicks: 0,
      name: "Уровень 0 · Тишина перед бурей",
      bannerTitle: "ТИШИНА ПЕРЕД БУРЕЙ",
      sub: "нажми или жми пробел",
      hint: "Жми без остановки — эффекты наслаиваются друг на друга",
    },
    {
      minClicks: 1,
      name: "Уровень 1 · Нормально так",
      bannerTitle: "НОРМАЛЬНО ТАК!",
      sub: "уже пошло тепло — жми ещё",
      hint: "Отличное начало! Продолжай нажимать, чтобы разогнаться",
    },
    {
      minClicks: 5,
      name: "Уровень 2 · Реально заебись",
      bannerTitle: "РЕАЛЬНО ЗАЕБИСЬ!",
      sub: "добавляем огоньку и варп-скорость",
      hint: "Стикеры полетели, прожекторы включились — не сбавляй темп!",
    },
    {
      minClicks: 12,
      name: "Уровень 3 · Очень заебись",
      bannerTitle: "ОЧЕНЬ ЗАЕБИСЬ!",
      sub: "раскручиваем реальность",
      hint: "Лазеры, мандала, молнии Теслы — дальше будет ещё жёстче!",
    },
    {
      minClicks: 22,
      name: "Уровень 4 · Турбо-разъёб",
      bannerTitle: "ТУРБО-РАЗЪЁБ!",
      sub: "держись за кресло",
      hint: "Пушки конфетти и срочные новости в эфире — жми быстрее!",
    },
    {
      minClicks: 35,
      name: "Уровень 5 · Неприлично заебись",
      bannerTitle: "НЕПРИЛИЧНО ЗАЕБИСЬ!",
      sub: "шкала сломалась — идём за 100%",
      hint: "Приборы зашкаливают! Корона получена, но предел ещё далеко",
    },
    {
      minClicks: 50,
      name: "Уровень 6 · Абсурдно заебись",
      bannerTitle: "АБСУРДНО ЗАЕБИСЬ!",
      sub: "открыт гиперпортал кайфа",
      hint: "Метеориты из золота и радужная сингулярность! Это уже не остановить",
    },
    {
      minClicks: 75,
      name: "Уровень 7 · БОЖЕСТВЕННЫЙ ПЕРЕДОЗ",
      bannerTitle: "БОЖЕСТВЕННЫЙ ПЕРЕДОЗ!",
      sub: "НЕВОЗМОЖНО ОСТАНОВИТЬ",
      hint: "ДОСТИГНУТ ПРЕДЕЛ АБСУРДНОЙ ЗАЕБИСТОСТИ. НО ТЫ ВСЁ РАВНО ЖМИ!",
    },
  ];

  const PRAISE_WORDS = [
    "+1 ЗАЕБИСЬ",
    "ЧЁТКО!",
    "СОЧНО!",
    "ОГОНЬ!",
    "МОЩНО!",
    "ВОСХИТИТЕЛЬНО!",
    "КОСМОС!",
    "ИМБА!",
    "РАЗЪЁБ!",
    "ЛЕГЕНДАРНО!",
    "КАЙФ!",
    "ШИКАРДОС!",
    "ПУШКА!",
    "НЕПРИЛИЧНО ХОРОШО!",
    "СВЕРХРАЗУМ!",
    "ГИПЕРЗАЕБИСЬ!",
  ];

  const STICKER_LABELS = [
    { text: "ЗАЕБИСЬ ✓", bg: "#ff2d95", fg: "#ffffff" },
    { text: "🔥 ТОП-1", bg: "#ffc800", fg: "#090912" },
    { text: "⚡ TURBO", bg: "#00f0ff", fg: "#090912" },
    { text: "💎 LUXE 100%", bg: "#9d4edd", fg: "#ffffff" },
    { text: "👑 ИМБА", bg: "#ffd166", fg: "#090912" },
    { text: "🚀 В КОСМОС", bg: "#06d6a0", fg: "#090912" },
    { text: "🪩 ДИСКО-ШАР", bg: "#f72585", fg: "#ffffff" },
    { text: "🦄 МАГИЯ", bg: "#4cc9f0", fg: "#090912" },
    { text: "💥 РАЗЪЁБ", bg: "#ff5400", fg: "#ffffff" },
    { text: "🌈 ХАЙП", bg: "#5bff6e", fg: "#090912" },
    { text: "🏆 ГРАН-ПРИ", bg: "#ffe600", fg: "#090912" },
    { text: "✨ ОДОБРЕНО", bg: "#7209b7", fg: "#ffffff" },
    { text: "🛸 НЕЗЕМНОЕ", bg: "#00f5d4", fg: "#090912" },
    { text: "🔋 9000% КАЙФА", bg: "#ff006e", fg: "#ffffff" },
    { text: "🎸 РОК-Н-РОЛЛ", bg: "#ffbe0b", fg: "#090912" },
    { text: "🧨 ОПАСНО КРУТО", bg: "#fb5607", fg: "#ffffff" },
    { text: "🌟 АБСОЛЮТ", bg: "#3a86ff", fg: "#ffffff" },
    { text: "🍾 ПРАЗДНИК", bg: "#8338ec", fg: "#ffffff" },
    { text: "🪩 РЕЙВ 24/7", bg: "#ff2d95", fg: "#ffffff" },
    { text: "♾️ БЕСКОНЕЧНО", bg: "#00f0ff", fg: "#090912" },
  ];

  const ORBIT_EMOJIS = ["✨", "🔥", "⚡", "💎", "🚀", "👑", "🌈", "🪩", "💥", "🦄", "⭐", "🎉", "🏆", "🌀"];
  const FOUNTAIN_EMOJIS = ["🔥", "⚡", "✨", "🚀", "💥", "💎", "👑", "🌈", "🪩", "🎉", "🦄", "🏆", "⭐", "🍾"];
  const NEON_PALETTE = ["#ff2d95", "#ffc800", "#00f0ff", "#5bff6e", "#9d4edd", "#ff6b35", "#ffffff"];

  const MARQUEE_TOP_ITEMS = [
    "⚡ ВНИМАНИЕ: УРОВЕНЬ ЗАЕБИСТОСТИ ПРЕВЫСИЛ ВСЕ НОРМЫ",
    "🚀 ОБНАРУЖЕН НЕСАНКЦИОНИРОВАННЫЙ ВЫБРОС ЧИСТОГО КАЙФА",
    "💎 БИРЖА ЭМОЦИЙ ПРОБИЛА ИСТОРИЧЕСКИЙ МАКСИМУМ",
    "👑 БРИГАДА ЭКСТРЕННОГО ВОСХИЩЕНИЯ УЖЕ ВЫЕХАЛА",
    "🪩 ВСЕ ДИСКО-ШАРЫ ПЛАНЕТЫ ПЕРЕВЕДЕНЫ В РЕЖИМ ТУРБО",
  ];

  const MARQUEE_BOTTOM_ITEMS = [
    "СРОЧНАЯ НОВОСТЬ: КНОПКА РАБОТАЕТ НА 146% МОЩНОСТИ",
    "УЧЁНЫЕ ПОДТВЕРДИЛИ — СТАНОВИТСЯ ТОЛЬКО ЗАЕБИСТЕЕ",
    "ОСТОРОЖНО: ВОЗМОЖЕН НЕПРИЛИЧНЫЙ ПРИСТУП ХОРОШЕГО НАСТРОЕНИЯ",
    "РЕКОМЕНДАЦИЯ: ПРОДОЛЖАТЬ НАЖИМАТЬ БЕЗ ОСТАНОВКИ",
  ];

  // DOM Elements
  const body = document.body;
  const bgCanvas = document.getElementById("bg-canvas");
  const fgCanvas = document.getElementById("fg-canvas");
  const bgCtx = bgCanvas.getContext("2d");
  const fgCtx = fgCanvas.getContext("2d");

  const zaebisBtn = document.getElementById("zaebis-btn");
  const btnSub = document.getElementById("btn-sub");
  const hintLine = document.getElementById("hint-line");
  const clicksValueEl = document.getElementById("clicks-value");
  const meterPercentEl = document.getElementById("meter-percent");
  const meterFillEl = document.getElementById("meter-fill");
  const meterBarWrap = document.getElementById("meter-bar-wrap");
  const tierBadgeEl = document.getElementById("tier-badge");
  const comboBadgeEl = document.getElementById("combo-badge");
  const tierBannerEl = document.getElementById("tier-banner");
  const tierBannerKickerEl = document.getElementById("tier-banner-kicker");
  const tierBannerTitleEl = document.getElementById("tier-banner-title");
  const flashOverlayEl = document.getElementById("flash-overlay");
  const stickerLayerEl = document.getElementById("sticker-layer");
  const popupLayerEl = document.getElementById("popup-layer");
  const orbitRingEl = document.getElementById("orbit-ring");
  const soundToggleBtn = document.getElementById("sound-toggle");
  const soundIconEl = document.getElementById("sound-icon");
  const resetBtn = document.getElementById("reset-btn");
  const marqueeTopTrack = document.getElementById("marquee-top-track");
  const marqueeBottomTrack = document.getElementById("marquee-bottom-track");

  // Populate marquee tracks twice for continuous feel
  function fillMarquee(trackEl, items) {
    const content = [...items, ...items]
      .map((text) => `<span>${text}</span>`)
      .join('<span aria-hidden="true">•</span>');
    trackEl.innerHTML = content;
  }
  fillMarquee(marqueeTopTrack, MARQUEE_TOP_ITEMS);
  fillMarquee(marqueeBottomTrack, MARQUEE_BOTTOM_ITEMS);

  // Viewport sizing
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const canvas of [bgCanvas, fgCanvas]) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  // State
  const state = {
    clicks: 0,
    tier: 0,
    chaos: 0, // 0..1 smooth normalized chaos
    pulse: 0, // decaying impulse on click
    shake: 0,
    hue: 320,
    soundEnabled: true,
    recentClickTimes: [],
    combo: 1,
    bannerTimer: null,
    lastAutoBurst: 0,
    lastMeteorSpawn: 0,
    time: 0,
  };

  // Web Audio Synth Engine (zero external files)
  class SynthEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuffer = null;
      this.scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.34;
        this.master.connect(this.ctx.destination);

        // Pre-build white noise buffer for firework crackles
        const length = this.ctx.sampleRate * 0.45;
        this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playClick(clicks, tier, combo) {
      if (!state.soundEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // 1. Punchy kick
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();
      kickOsc.type = "sine";
      kickOsc.frequency.setValueAtTime(155 + Math.min(tier * 12, 90), now);
      kickOsc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      kickGain.gain.setValueAtTime(0.45, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      kickOsc.connect(kickGain).connect(this.master);
      kickOsc.start(now);
      kickOsc.stop(now + 0.16);

      // 2. Rising pentatonic chime
      const noteIdx = (clicks - 1) % this.scale.length;
      const octaveBoost = tier >= 5 ? 1.5 : 1;
      const freq = this.scale[noteIdx] * octaveBoost * (1 + Math.min(combo - 1, 8) * 0.025);
      const chimeOsc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chimeOsc.type = tier >= 3 ? "sawtooth" : "triangle";

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200 + tier * 600, now);

      chimeOsc.frequency.setValueAtTime(freq, now);
      chimeOsc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 0.18);
      chimeGain.gain.setValueAtTime(0.22, now);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      chimeOsc.connect(filter).connect(chimeGain).connect(this.master);
      chimeOsc.start(now);
      chimeOsc.stop(now + 0.25);

      // 3. Laser zap at tier 2+
      if (tier >= 2) {
        const zapOsc = ctx.createOscillator();
        const zapGain = ctx.createGain();
        zapOsc.type = "square";
        zapOsc.frequency.setValueAtTime(920 + Math.random() * 600, now);
        zapOsc.frequency.exponentialRampToValueAtTime(160, now + 0.12);
        zapGain.gain.setValueAtTime(0.08, now);
        zapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        zapOsc.connect(zapGain).connect(this.master);
        zapOsc.start(now);
        zapOsc.stop(now + 0.14);
      }

      // 4. Firework sparkle crackle at tier 3+
      if (tier >= 3 && this.noiseBuffer) {
        const noise = ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = "bandpass";
        hp.frequency.value = 3200 + Math.random() * 2500;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.11, now + 0.02);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        noise.connect(hp).connect(nGain).connect(this.master);
        noise.start(now + 0.02);
        noise.stop(now + 0.24);
      }

      // 5. Euphoric fifth harmony at tier 4+
      if (tier >= 4) {
        const harmOsc = ctx.createOscillator();
        const harmGain = ctx.createGain();
        harmOsc.type = "sawtooth";
        harmOsc.frequency.setValueAtTime(freq * 1.5, now);
        harmGain.gain.setValueAtTime(0.11, now);
        harmGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        harmOsc.connect(harmGain).connect(this.master);
        harmOsc.start(now);
        harmOsc.stop(now + 0.3);
      }
    }

    playTierUp(tier) {
      if (!state.soundEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const chord = [261.63, 329.63, 392.0, 523.25, 659.25];
      chord.forEach((base, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(base * (1 + tier * 0.08), t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain).connect(this.master);
        osc.start(t);
        osc.stop(t + 0.46);
      });
    }
  }

  const synth = new SynthEngine();

  // Background Starfield
  const stars = Array.from({ length: 180 }, () => ({
    angle: Math.random() * Math.PI * 2,
    dist: Math.random() * 0.95 + 0.05,
    speed: Math.random() * 0.6 + 0.4,
    size: Math.random() * 2 + 0.7,
    colorIdx: Math.floor(Math.random() * NEON_PALETTE.length),
  }));

  // Foreground Particle Pools (bounded for smooth 60fps even under autoclickers)
  const MAX_PARTICLES = 1100;
  const particles = [];
  const shockwaves = [];
  const lasers = [];
  const lightnings = [];
  const stickers = [];
  const orbitItems = [];

  function pushParticle(p) {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }
    particles.push(p);
  }

  function randomNeon() {
    return NEON_PALETTE[Math.floor(Math.random() * NEON_PALETTE.length)];
  }

  function getButtonCenter() {
    const rect = zaebisBtn.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      r: Math.max(rect.width, rect.height) * 0.5,
    };
  }

  // Spawn helpers
  function spawnShockwave(x, y, maxRadius, color, lineWidth = 4) {
    if (shockwaves.length > 35) shockwaves.shift();
    shockwaves.push({
      x,
      y,
      r: 18,
      maxR: maxRadius,
      alpha: 0.95,
      color,
      lineWidth,
    });
  }

  function spawnConfettiBurst(x, y, count, speedScale = 1) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 11 + 4) * speedScale;
      pushParticle({
        kind: "confetti",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        gravity: 0.24,
        drag: 0.985,
        w: Math.random() * 10 + 6,
        h: Math.random() * 6 + 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.35,
        tilt: Math.random() * Math.PI,
        vTilt: Math.random() * 0.25 + 0.08,
        color: randomNeon(),
        life: 1,
        decay: Math.random() * 0.01 + 0.008,
      });
    }
  }

  function spawnFirework(targetX, targetY) {
    const color = randomNeon();
    const color2 = randomNeon();
    const count = 34 + state.tier * 6;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 7 + 2.5;
      pushParticle({
        kind: "spark",
        x: targetX,
        y: targetY,
        prevX: targetX,
        prevY: targetY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.11,
        drag: 0.96,
        size: Math.random() * 3 + 1.8,
        color: i % 2 === 0 ? color : color2,
        life: 1,
        decay: Math.random() * 0.014 + 0.012,
      });
    }
    spawnShockwave(targetX, targetY, 140 + state.tier * 18, color, 2.5);
  }

  function spawnEmojiFountain(x, y, count) {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
      const speed = Math.random() * 12 + 5;
      pushParticle({
        kind: "emoji",
        emoji: FOUNTAIN_EMOJIS[Math.floor(Math.random() * FOUNTAIN_EMOJIS.length)],
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        gravity: 0.34,
        drag: 0.992,
        size: Math.random() * 18 + 20,
        rot: (Math.random() - 0.5) * 0.5,
        vRot: (Math.random() - 0.5) * 0.16,
        life: 1,
        decay: 0.007,
        bounces: 2,
      });
    }
  }

  function spawnMeteor() {
    const startX = Math.random() * width * 1.2 - width * 0.1;
    const color = randomNeon();
    pushParticle({
      kind: "spark",
      x: startX,
      y: -20,
      prevX: startX,
      prevY: -20,
      vx: (Math.random() - 0.5) * 6 + 3,
      vy: Math.random() * 9 + 8,
      gravity: 0.05,
      drag: 0.998,
      size: Math.random() * 4 + 2.5,
      color,
      life: 1,
      decay: 0.011,
    });
  }

  function spawnLaser(originX, originY) {
    if (lasers.length > 26) lasers.shift();
    lasers.push({
      x: originX,
      y: originY,
      angle: Math.random() * Math.PI * 2,
      length: Math.max(width, height) * 1.4,
      width: Math.random() * 6 + 2.5,
      color: randomNeon(),
      life: 1,
      decay: 0.055,
    });
  }

  function spawnLightning(x1, y1, x2, y2, color) {
    if (lightnings.length > 22) lightnings.shift();
    const segments = [];
    const steps = 10;
    let cx = x1;
    let cy = y1;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const jitter = i === steps ? 0 : (1 - Math.abs(t - 0.5) * 1.6) * 48;
      const nx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter;
      const ny = y1 + (y2 - y1) * t + (Math.random() - 0.5) * jitter;
      segments.push([cx, cy, nx, ny]);
      cx = nx;
      cy = ny;
    }
    lightnings.push({
      segments,
      color: color || randomNeon(),
      life: 1,
      decay: 0.09,
    });
  }

  function spawnPopup(x, y) {
    const word = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
    const el = document.createElement("div");
    el.className = "click-popup";
    el.textContent = word;
    const color = randomNeon();
    el.style.color = color;
    el.style.left = `${x + (Math.random() - 0.5) * 120}px`;
    el.style.top = `${y + (Math.random() - 0.5) * 60}px`;
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 26}deg`);
    el.style.setProperty("--dx", `${(Math.random() - 0.5) * 130}px`);
    el.style.setProperty("--dy", `${(Math.random() - 0.5) * 40}px`);

    popupLayerEl.appendChild(el);
    if (popupLayerEl.childElementCount > 24) {
      popupLayerEl.firstElementChild?.remove();
    }
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  function syncStickersForTier(tier) {
    const targetCounts = [0, 0, 2, 5, 9, 13, 17, 20];
    const target = targetCounts[tier] || 0;
    while (stickers.length < target && stickers.length < STICKER_LABELS.length) {
      const spec = STICKER_LABELS[stickers.length];
      const el = document.createElement("div");
      el.className = "bouncing-sticker";
      el.textContent = spec.text;
      el.style.backgroundColor = spec.bg;
      el.style.color = spec.fg;
      stickerLayerEl.appendChild(el);

      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 2.4 + tier * 0.35;
      stickers.push({
        el,
        x: Math.random() * Math.max(100, width - 160) + 20,
        y: Math.random() * Math.max(100, height - 100) + 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: (Math.random() - 0.5) * 18,
      });
    }
  }

  function syncOrbitersForTier(tier) {
    const targetCounts = [0, 0, 3, 6, 8, 10, 12, 14];
    const target = targetCounts[tier] || 0;
    while (orbitItems.length < target) {
      const idx = orbitItems.length;
      const el = document.createElement("div");
      el.className = "orbit-item";
      el.textContent = ORBIT_EMOJIS[idx % ORBIT_EMOJIS.length];
      orbitRingEl.appendChild(el);
      orbitItems.push({
        el,
        ring: idx % 2,
        phase: (Math.PI * 2 * idx) / Math.max(target, 1),
      });
    }
    // Re-distribute phases cleanly
    orbitItems.forEach((item, idx) => {
      item.phase = (Math.PI * 2 * idx) / orbitItems.length;
    });
  }

  function triggerScreenFlash(intensity = 0.35) {
    flashOverlayEl.style.opacity = String(Math.min(intensity, 0.75));
  }

  function showTierBanner(tierObj) {
    tierBannerKickerEl.textContent = `УРОВЕНЬ ${state.tier} АКТИВИРОВАН`;
    tierBannerTitleEl.textContent = tierObj.bannerTitle;
    tierBannerEl.classList.add("is-visible");
    clearTimeout(state.bannerTimer);
    state.bannerTimer = setTimeout(() => {
      tierBannerEl.classList.remove("is-visible");
    }, 2200);
  }

  function computeTier(clicks) {
    let found = 0;
    for (let i = TIERS.length - 1; i >= 0; i--) {
      if (clicks >= TIERS[i].minClicks) {
        found = i;
        break;
      }
    }
    return found;
  }

  function computePercent(clicks) {
    if (clicks === 0) return 0;
    if (clicks <= 35) {
      return Math.min(100, Math.round(7 + (clicks / 35) * 93));
    }
    // Overdrive past 100% into absurd territory
    const extra = clicks - 35;
    return Math.round(100 + extra * 14 + Math.pow(extra, 1.45));
  }

  function updateHud() {
    const tierObj = TIERS[state.tier];
    const pct = computePercent(state.clicks);

    clicksValueEl.textContent = state.clicks.toLocaleString("ru-RU");
    meterPercentEl.textContent = pct > 9999 ? "∞%" : `${pct.toLocaleString("ru-RU")}%`;
    meterFillEl.style.width = `${Math.min(pct, 100)}%`;
    meterBarWrap.setAttribute("aria-valuenow", String(Math.min(pct, 100)));
    tierBadgeEl.textContent = tierObj.name;
    btnSub.textContent = tierObj.sub;
    hintLine.textContent = tierObj.hint;

    if (state.combo > 1) {
      comboBadgeEl.hidden = false;
      comboBadgeEl.textContent = `COMBO x${state.combo}`;
    } else {
      comboBadgeEl.hidden = true;
    }

    resetBtn.hidden = state.clicks === 0;
    body.dataset.tier = String(state.tier);
  }

  // Main Click Handler
  function handleZaebisClick(clientX, clientY) {
    const nowMs = performance.now();
    state.clicks += 1;

    // Update CPS / combo window (1.4s)
    state.recentClickTimes.push(nowMs);
    state.recentClickTimes = state.recentClickTimes.filter((t) => nowMs - t <= 1400);
    state.combo = Math.min(12, Math.max(1, Math.floor(state.recentClickTimes.length / 2) + 1));

    const prevTier = state.tier;
    state.tier = computeTier(state.clicks);
    state.chaos = Math.min(1, state.clicks / 75);
    state.pulse = 1;
    state.shake = Math.min(16, 3 + state.tier * 1.6 + state.combo * 0.65);
    state.hue = (state.hue + 29 + state.combo * 7) % 360;

    const btnCenter = getButtonCenter();
    const ox = typeof clientX === "number" && clientX > 0 ? clientX : btnCenter.x;
    const oy = typeof clientY === "number" && clientY > 0 ? clientY : btnCenter.y;

    // Tier-up celebration!
    if (state.tier > prevTier) {
      const tierObj = TIERS[state.tier];
      showTierBanner(tierObj);
      syncStickersForTier(state.tier);
      syncOrbitersForTier(state.tier);
      synth.playTierUp(state.tier);
      triggerScreenFlash(0.6);

      // Multi-firework salute around the stage
      const burstCount = 2 + Math.min(state.tier, 5);
      for (let i = 0; i < burstCount; i++) {
        spawnFirework(
          width * (0.15 + Math.random() * 0.7),
          height * (0.14 + Math.random() * 0.48),
        );
      }
      spawnConfettiBurst(btnCenter.x, btnCenter.y, 45 + state.tier * 10, 1.35);
    }

    // Layered per-click visual effects (stacking with tier!)
    spawnShockwave(ox, oy, Math.max(width, height) * (0.38 + state.chaos * 0.45), randomNeon(), 3 + state.tier * 0.6);
    if (state.tier >= 3) {
      spawnShockwave(btnCenter.x, btnCenter.y, Math.max(width, height) * 0.65, randomNeon(), 2.5);
    }

    spawnConfettiBurst(ox, oy, 20 + state.tier * 7 + state.combo * 3, 1 + state.chaos * 0.55);
    spawnPopup(ox, oy);

    if (state.tier >= 1) {
      spawnEmojiFountain(btnCenter.x, btnCenter.y, 2 + Math.min(state.tier, 6));
    }

    if (state.tier >= 2) {
      const fwCount = state.tier >= 5 ? 2 : 1;
      for (let i = 0; i < fwCount; i++) {
        spawnFirework(
          width * (0.12 + Math.random() * 0.76),
          height * (0.12 + Math.random() * 0.5),
        );
      }
      spawnLightning(
        btnCenter.x + (Math.random() - 0.5) * 80,
        btnCenter.y,
        Math.random() * width,
        Math.random() * height,
        randomNeon(),
      );
    }

    if (state.tier >= 3) {
      const laserCount = 2 + Math.min(state.tier, 5);
      for (let i = 0; i < laserCount; i++) {
        spawnLaser(btnCenter.x, btnCenter.y);
      }
    }

    if (state.tier >= 4) {
      triggerScreenFlash(0.22 + state.chaos * 0.25);
    }

    synth.playClick(state.clicks, state.tier, state.combo);
    updateHud();
  }

  // Controls
  zaebisBtn.addEventListener("click", (e) => {
    handleZaebisClick(e.clientX, e.clientY);
  });

  // Allow rapid Space / Enter mashing when focused anywhere except control buttons
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && document.activeElement !== soundToggleBtn && document.activeElement !== resetBtn) {
      e.preventDefault();
      zaebisBtn.classList.add("is-pressed");
      const c = getButtonCenter();
      handleZaebisClick(c.x, c.y);
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
      zaebisBtn.classList.remove("is-pressed");
    }
  });

  // Cursor sparkle trail at Tier 2+
  window.addEventListener("pointermove", (e) => {
    if (state.tier < 2 || Math.random() > 0.45) return;
    pushParticle({
      kind: "spark",
      x: e.clientX,
      y: e.clientY,
      prevX: e.clientX,
      prevY: e.clientY,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2.2 - 0.5,
      gravity: 0.04,
      drag: 0.94,
      size: 2.2,
      color: randomNeon(),
      life: 0.8,
      decay: 0.045,
    });
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    soundIconEl.textContent = state.soundEnabled ? "🔊" : "🔇";
    if (state.soundEnabled) {
      synth.ensureContext();
    }
  });

  resetBtn.addEventListener("click", () => {
    state.clicks = 0;
    state.tier = 0;
    state.chaos = 0;
    state.pulse = 0;
    state.shake = 0;
    state.combo = 1;
    state.recentClickTimes = [];
    particles.length = 0;
    shockwaves.length = 0;
    lasers.length = 0;
    lightnings.length = 0;
    stickers.forEach((s) => s.el.remove());
    stickers.length = 0;
    orbitItems.forEach((o) => o.el.remove());
    orbitItems.length = 0;
    popupLayerEl.innerHTML = "";
    tierBannerEl.classList.remove("is-visible");
    flashOverlayEl.style.opacity = "0";
    updateHud();
  });

  // Background Canvas Renderer (Layer 0)
  function renderBackground(dt) {
    const t = state.time;
    const cx = width * 0.5;
    const cy = height * 0.5;

    if (state.tier === 0) {
      bgCtx.clearRect(0, 0, width, height);
      return;
    }

    // Transparent trail fade so body grid and radial aura stay visible
    const fadeAlpha = Math.max(0.16, 0.34 - state.chaos * 0.16);
    bgCtx.save();
    bgCtx.globalCompositeOperation = "destination-out";
    bgCtx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha})`;
    bgCtx.fillRect(0, 0, width, height);
    bgCtx.restore();

    // 1. Pulsing plasma nebula
    const nebulaR = Math.max(width, height) * (0.35 + state.chaos * 0.4 + state.pulse * 0.15);
    const grad = bgCtx.createRadialGradient(cx, cy, 10, cx, cy, nebulaR);
    grad.addColorStop(0, `hsla(${state.hue}, 100%, 58%, ${0.14 + state.chaos * 0.22})`);
    grad.addColorStop(0.5, `hsla(${(state.hue + 90) % 360}, 95%, 48%, ${0.06 + state.chaos * 0.12})`);
    grad.addColorStop(1, "transparent");
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, width, height);

    // 2. Warp Starfield (Tier 2+)
    if (state.tier >= 2) {
      const warpSpeed = (0.35 + state.chaos * 2.2 + state.pulse * 1.4) * dt;
      const maxDist = Math.hypot(cx, cy);
      for (const s of stars) {
        const prevDist = s.dist;
        s.dist += s.speed * warpSpeed * (0.35 + s.dist * 1.4);
        if (s.dist > 1.08) {
          s.dist = 0.03;
          s.angle = Math.random() * Math.PI * 2;
          continue;
        }
        const x1 = cx + Math.cos(s.angle) * prevDist * maxDist;
        const y1 = cy + Math.sin(s.angle) * prevDist * maxDist;
        const x2 = cx + Math.cos(s.angle) * s.dist * maxDist;
        const y2 = cy + Math.sin(s.angle) * s.dist * maxDist;

        bgCtx.strokeStyle = NEON_PALETTE[s.colorIdx];
        bgCtx.lineWidth = s.size * (0.6 + s.dist * 1.4);
        bgCtx.globalAlpha = Math.min(0.9, 0.25 + s.dist * 0.75);
        bgCtx.beginPath();
        bgCtx.moveTo(x1, y1);
        bgCtx.lineTo(x2, y2);
        bgCtx.stroke();
      }
      bgCtx.globalAlpha = 1;
    }

    // 3. Rotating Sacred Mandala / Polygon Rings (Tier 3+)
    if (state.tier >= 3) {
      const rings = Math.min(5, state.tier - 1);
      bgCtx.save();
      bgCtx.translate(cx, cy);
      for (let r = 0; r < rings; r++) {
        const dir = r % 2 === 0 ? 1 : -1;
        bgCtx.save();
        bgCtx.rotate(t * (0.4 + r * 0.22 + state.chaos * 0.9) * dir);
        const radius = (130 + r * 72) * (1 + state.pulse * 0.09);
        const sides = 5 + r;
        bgCtx.strokeStyle = `hsla(${(state.hue + r * 55) % 360}, 100%, 62%, ${0.22 + state.chaos * 0.28})`;
        bgCtx.lineWidth = 1.6 + state.chaos * 1.5;
        bgCtx.beginPath();
        for (let i = 0; i <= sides; i++) {
          const a = (i / sides) * Math.PI * 2;
          const px = Math.cos(a) * radius;
          const py = Math.sin(a) * radius;
          if (i === 0) bgCtx.moveTo(px, py);
          else bgCtx.lineTo(px, py);
        }
        bgCtx.stroke();
        bgCtx.restore();
      }
      bgCtx.restore();
    }

    // 4. Synthwave Perspective Floor Grid (Tier 3+) & Ceiling Mirror (Tier 5+)
    if (state.tier >= 3) {
      const drawGrid = (isTop) => {
        const horizonY = isTop ? height * 0.22 : height * 0.78;
        const edgeY = isTop ? 0 : height;
        const gridColor = isTop ? "rgba(255, 45, 149, 0.28)" : "rgba(0, 240, 255, 0.3)";

        bgCtx.save();
        bgCtx.strokeStyle = gridColor;
        bgCtx.lineWidth = 1.25;

        // Perspective lines
        const numCols = 14;
        for (let i = -numCols; i <= numCols; i++) {
          bgCtx.beginPath();
          bgCtx.moveTo(cx + i * 28, horizonY);
          bgCtx.lineTo(cx + i * 165, edgeY);
          bgCtx.stroke();
        }

        // Scrolling horizontal lines
        const scroll = (t * (1.4 + state.chaos * 2.5)) % 1;
        for (let j = 0; j < 7; j++) {
          const p = (j + scroll) / 7;
          const eased = p * p;
          const y = horizonY + (edgeY - horizonY) * eased;
          bgCtx.globalAlpha = 0.15 + eased * 0.55;
          bgCtx.beginPath();
          bgCtx.moveTo(0, y);
          bgCtx.lineTo(width, y);
          bgCtx.stroke();
        }
        bgCtx.restore();
      };

      drawGrid(false);
      if (state.tier >= 5) drawGrid(true);
    }

    // 5. Edge Equalizer Bars (Tier 4+)
    if (state.tier >= 4) {
      const bars = 28;
      const barW = width / bars;
      for (let i = 0; i < bars; i++) {
        const wave = Math.abs(Math.sin(t * 7 + i * 0.55)) * 0.65 + Math.abs(Math.cos(t * 11 - i * 0.3)) * 0.35;
        const h = (16 + wave * (54 + state.chaos * 65)) * (0.7 + state.pulse * 0.6);
        const hue = (state.hue + i * 13) % 360;
        bgCtx.fillStyle = `hsla(${hue}, 100%, 60%, ${0.26 + state.chaos * 0.25})`;
        bgCtx.fillRect(i * barW + 2, height - h, barW - 4, h);
        if (state.tier >= 6) {
          bgCtx.fillRect(i * barW + 2, 0, barW - 4, h * 0.65);
        }
      }
    }

    // 6. Kaleidoscope Prism Rays (Tier 6+)
    if (state.tier >= 6) {
      const rays = state.tier >= 7 ? 16 : 10;
      bgCtx.save();
      bgCtx.translate(cx, cy);
      bgCtx.rotate(-t * 0.85);
      bgCtx.globalCompositeOperation = "screen";
      for (let i = 0; i < rays; i++) {
        const a = (i / rays) * Math.PI * 2;
        bgCtx.fillStyle = `hsla(${(state.hue + i * 32) % 360}, 100%, 55%, 0.09)`;
        bgCtx.beginPath();
        bgCtx.moveTo(0, 0);
        bgCtx.arc(0, 0, Math.max(width, height), a, a + 0.14);
        bgCtx.closePath();
        bgCtx.fill();
      }
      bgCtx.restore();
    }
  }

  // Foreground Canvas Renderer (Layer 2)
  function renderForeground() {
    fgCtx.clearRect(0, 0, width, height);

    // Lasers
    for (let i = lasers.length - 1; i >= 0; i--) {
      const l = lasers[i];
      l.life -= l.decay;
      if (l.life <= 0) {
        lasers.splice(i, 1);
        continue;
      }
      fgCtx.save();
      fgCtx.globalCompositeOperation = "screen";
      fgCtx.globalAlpha = l.life * 0.7;
      fgCtx.strokeStyle = l.color;
      fgCtx.lineWidth = l.width * l.life;
      fgCtx.beginPath();
      fgCtx.moveTo(l.x, l.y);
      fgCtx.lineTo(l.x + Math.cos(l.angle) * l.length, l.y + Math.sin(l.angle) * l.length);
      fgCtx.stroke();
      fgCtx.restore();
    }

    // Shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.16 + 4;
      sw.alpha -= 0.032;
      if (sw.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      fgCtx.save();
      fgCtx.globalCompositeOperation = "screen";
      fgCtx.globalAlpha = sw.alpha;
      fgCtx.strokeStyle = sw.color;
      fgCtx.lineWidth = sw.lineWidth * sw.alpha;
      fgCtx.beginPath();
      fgCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      fgCtx.stroke();
      fgCtx.restore();
    }

    // Lightning bolts
    for (let i = lightnings.length - 1; i >= 0; i--) {
      const bolt = lightnings[i];
      bolt.life -= bolt.decay;
      if (bolt.life <= 0) {
        lightnings.splice(i, 1);
        continue;
      }
      fgCtx.save();
      fgCtx.globalCompositeOperation = "screen";
      fgCtx.globalAlpha = bolt.life;
      fgCtx.strokeStyle = bolt.color;
      fgCtx.lineWidth = 3 * bolt.life;
      fgCtx.shadowBlur = 16;
      fgCtx.shadowColor = bolt.color;
      fgCtx.beginPath();
      for (const [x1, y1, x2, y2] of bolt.segments) {
        fgCtx.moveTo(x1, y1);
        fgCtx.lineTo(x2, y2);
      }
      fgCtx.stroke();
      fgCtx.restore();
    }

    // Confetti, Sparks, Emojis
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay;
      if (p.life <= 0 || p.y > height + 120) {
        particles.splice(i, 1);
        continue;
      }

      if (p.kind === "spark") {
        p.prevX = p.x;
        p.prevY = p.y;
      }

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;

      if (p.kind === "emoji" && p.bounces > 0 && p.y > height - 24) {
        p.y = height - 24;
        p.vy = -Math.abs(p.vy) * 0.65;
        p.bounces -= 1;
      }

      fgCtx.save();
      fgCtx.globalAlpha = Math.min(1, p.life * 1.2);

      if (p.kind === "confetti") {
        p.rot += p.vRot;
        p.tilt += p.vTilt;
        fgCtx.translate(p.x, p.y);
        fgCtx.rotate(p.rot);
        fgCtx.scale(1, Math.cos(p.tilt));
        fgCtx.fillStyle = p.color;
        fgCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.kind === "spark") {
        fgCtx.globalCompositeOperation = "screen";
        fgCtx.strokeStyle = p.color;
        fgCtx.lineWidth = p.size * p.life;
        fgCtx.lineCap = "round";
        fgCtx.beginPath();
        fgCtx.moveTo(p.prevX, p.prevY);
        fgCtx.lineTo(p.x, p.y);
        fgCtx.stroke();
      } else if (p.kind === "emoji") {
        p.rot += p.vRot;
        fgCtx.translate(p.x, p.y);
        fgCtx.rotate(p.rot);
        fgCtx.font = `${p.size}px system-ui, sans-serif`;
        fgCtx.textAlign = "center";
        fgCtx.textBaseline = "middle";
        fgCtx.fillText(p.emoji, 0, 0);
      }

      fgCtx.restore();
    }
  }

  // Update DOM Stickers & Orbiters + Continuous Chaos Triggers
  function updateDomFx(nowMs) {
    // Bouncing stickers
    for (const s of stickers) {
      s.x += s.vx;
      s.y += s.vy;
      const w = s.el.offsetWidth || 120;
      const h = s.el.offsetHeight || 36;
      if (s.x <= 8) {
        s.x = 8;
        s.vx = Math.abs(s.vx);
        s.rot = (Math.random() - 0.5) * 16;
      } else if (s.x + w >= width - 8) {
        s.x = width - w - 8;
        s.vx = -Math.abs(s.vx);
        s.rot = (Math.random() - 0.5) * 16;
      }
      if (s.y <= 34) {
        s.y = 34;
        s.vy = Math.abs(s.vy);
      } else if (s.y + h >= height - 34) {
        s.y = height - h - 34;
        s.vy = -Math.abs(s.vy);
      }
      s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
    }

    // Orbiting icons around button
    if (orbitItems.length > 0) {
      const baseSpeed = 0.9 + state.chaos * 2.3;
      const rx = Math.min(width * 0.42, 230 + state.chaos * 60);
      const ry = Math.min(height * 0.34, 130 + state.chaos * 45);
      for (const item of orbitItems) {
        const dir = item.ring === 0 ? 1 : -1.25;
        const angle = item.phase + state.time * baseSpeed * dir;
        const ox = Math.cos(angle) * (rx + item.ring * 52);
        const oy = Math.sin(angle) * (ry + item.ring * 34);
        const scale = 0.9 + 0.25 * Math.sin(angle * 2);
        item.el.style.transform = `translate(-50%, -50%) translate3d(${ox}px, ${oy}px, 0) scale(${scale})`;
      }
    }

    // Continuous autonomous chaos at high tiers!
    if (state.tier >= 4) {
      const autoInterval = Math.max(150, 950 - state.tier * 110);
      if (nowMs - state.lastAutoBurst > autoInterval) {
        state.lastAutoBurst = nowMs;
        // Bottom corner confetti cannons
        const fromLeft = Math.random() > 0.5;
        spawnConfettiBurst(fromLeft ? 20 : width - 20, height - 20, 8 + state.tier * 2, 1.3);

        if (state.tier >= 5) {
          spawnFirework(width * (0.1 + Math.random() * 0.8), height * (0.12 + Math.random() * 0.45));
        }
        if (state.tier >= 6) {
          const c = getButtonCenter();
          spawnLightning(c.x, c.y, Math.random() * width, Math.random() * height, randomNeon());
        }
      }
    }

    // Meteor / gold rain at Tier 5+
    if (state.tier >= 5) {
      const meteorInterval = state.tier >= 7 ? 38 : state.tier >= 6 ? 70 : 125;
      if (nowMs - state.lastMeteorSpawn > meteorInterval) {
        state.lastMeteorSpawn = nowMs;
        spawnMeteor();
      }
    }
  }

  // Main Animation Loop
  let lastFrame = performance.now();
  function tick(nowMs) {
    const dt = Math.min(0.05, (nowMs - lastFrame) / 1000);
    lastFrame = nowMs;
    state.time += dt;

    // Decay pulse, shake, flash, and combo
    state.pulse *= Math.pow(0.04, dt);
    state.shake *= Math.pow(0.005, dt);

    const recent = state.recentClickTimes.filter((t) => nowMs - t <= 1400);
    if (recent.length !== state.recentClickTimes.length) {
      state.recentClickTimes = recent;
      const newCombo = Math.min(12, Math.max(1, Math.floor(recent.length / 2) + 1));
      if (newCombo !== state.combo) {
        state.combo = newCombo;
        if (state.combo > 1) {
          comboBadgeEl.hidden = false;
          comboBadgeEl.textContent = `COMBO x${state.combo}`;
        } else {
          comboBadgeEl.hidden = true;
        }
      }
    }

    const sx = (Math.random() - 0.5) * state.shake * 2;
    const sy = (Math.random() - 0.5) * state.shake * 2;
    const srot = (Math.random() - 0.5) * state.shake * 0.14;
    const scale = 1 + state.pulse * (0.025 + state.chaos * 0.03);

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--chaos", state.chaos.toFixed(3));
    rootStyle.setProperty("--pulse", state.pulse.toFixed(3));
    rootStyle.setProperty("--hue", String(Math.round((state.hue + state.time * state.tier * 12) % 360)));
    rootStyle.setProperty("--shake-x", `${sx.toFixed(1)}px`);
    rootStyle.setProperty("--shake-y", `${sy.toFixed(1)}px`);
    rootStyle.setProperty("--shake-rot", `${srot.toFixed(2)}deg`);
    rootStyle.setProperty("--stage-scale", scale.toFixed(4));

    const flashOp = parseFloat(flashOverlayEl.style.opacity || "0");
    if (flashOp > 0.01) {
      flashOverlayEl.style.opacity = String(Math.max(0, flashOp - dt * 2.8));
    }

    renderBackground(dt);
    renderForeground();
    updateDomFx(nowMs);

    requestAnimationFrame(tick);
  }

  updateHud();
  requestAnimationFrame(tick);
})();
