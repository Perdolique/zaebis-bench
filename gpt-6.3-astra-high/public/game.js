import { celebrate } from "./effects.js";

const button = /** @type {HTMLElement} */ (document.querySelector("#go"));
const sound = /** @type {HTMLElement} */ (document.querySelector("#sound"));
const full = /** @type {HTMLElement} */ (document.querySelector("#screen"));
const score = /** @type {HTMLOutputElement} */ (document.querySelector("output"));
const mascot = /** @type {HTMLElement} */ (document.querySelector(".mascot"));
const heart = /** @type {HTMLImageElement} */ (document.querySelector(".points img"));
let count = 0;
let audio;
let purrTimer = 0;

function chime() {
  if (sound.ariaPressed !== "true" || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  const notes = [0, 4, 7, 9, 12, 16, 19, 21];
  const start = audio.currentTime;
  const frequency = 330 * 2 ** (notes[count % notes.length] / 12);
  const tone = audio.createOscillator();
  const volume = audio.createGain();
  tone.type = "square";
  tone.frequency.setValueAtTime(frequency, start);
  tone.frequency.setValueAtTime(frequency * 1.5, start + 0.06);
  volume.gain.setValueAtTime(0.032, start);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.31);
  tone.connect(volume).connect(audio.destination);
  tone.start();
  tone.stop(start + 0.32);
}

sound.addEventListener("click", () => {
  sound.ariaPressed = String(sound.ariaPressed !== "true");
  chime();
});

full.hidden = !document.fullscreenEnabled;
full.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    console.error(error);
    full.hidden = true;
  }
});
document.addEventListener("fullscreenchange", () => {
  full.ariaPressed = String(!!document.fullscreenElement);
});

button.addEventListener("click", () => {
  count++;
  score.value = String(count).padStart(4, "0");
  celebrate(count);
  if (count === 10) mascot.classList.add("cool");
  if (count === 25) mascot.classList.add("royal");
  mascot.classList.add("purr");
  clearTimeout(purrTimer);
  purrTimer = setTimeout(() => mascot.classList.remove("purr"), 390);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mascot.animate(
      [
        { transform: "scale(1.05,.94)" },
        { transform: "scaleY(1.09) rotate(" + (count % 2 ? 5 : -5) + "deg)" },
        { transform: "none" },
      ],
      290,
    );
    heart.animate([{ transform: "scale(1.4)" }, { transform: "none" }], 200);
    button.querySelector(".face")?.animate([{ translate: "0 .65em" }, { translate: "0" }], 120);
  }
  chime();
});

window.addEventListener("keydown", (event) => {
  if (event.code !== "Space" || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target === sound || event.target === full) return;
  event.preventDefault();
  button.click();
});
