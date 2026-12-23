import { prefersReducedMotion } from "./utils.js";

const PUFF_COUNT = 16;
const PUFF_LIFE_MS = 11000;
const SPRITE_SIZE = 256;
const COLORS = ["41, 119, 62", "20, 20, 10", "255, 250, 205"];

function createSprite(color) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  const radius = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(radius, radius, 0, radius, radius, radius);
  gradient.addColorStop(0, `rgba(${color}, .5)`);
  gradient.addColorStop(0.5, `rgba(${color}, .18)`);
  gradient.addColorStop(1, `rgba(${color}, 0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

const createPuff = (_, index) => ({
  x: Math.random(),
  drift: (Math.random() - 0.5) * 0.25,
  size: 0.35 + Math.random() * 0.4,
  phase: index / PUFF_COUNT,
  sprite: index % COLORS.length,
});

export function initSmoke({ canvas, toggle }) {
  if (prefersReducedMotion()) return;

  const context = canvas.getContext("2d");
  const sprites = COLORS.map(createSprite);
  const puffs = Array.from({ length: PUFF_COUNT }, createPuff);
  let frame = 0;
  let isOnScreen = false;
  let isPaused = false;

  const resize = () => {
    // El humo es difuso: a media resolución se ve igual y cuesta la cuarta parte.
    canvas.width = Math.round(canvas.clientWidth / 2);
    canvas.height = Math.round(canvas.clientHeight / 2);
  };

  const draw = (time) => {
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    puffs.forEach(({ x, drift, size, phase, sprite }) => {
      const age = (time / PUFF_LIFE_MS + phase) % 1;
      const diameter = height * size * (0.6 + age);
      context.globalAlpha = Math.sin(age * Math.PI) * 0.55;
      context.drawImage(
        sprites[sprite],
        (x + drift * age) * width - diameter / 2,
        height * (1.05 - age * 0.75) - diameter / 2,
        diameter,
        diameter,
      );
    });
    frame = requestAnimationFrame(draw);
  };

  const updatePlayback = () => {
    cancelAnimationFrame(frame);
    if (isOnScreen && !isPaused) frame = requestAnimationFrame(draw);
  };

  toggle.addEventListener("click", () => {
    isPaused = !isPaused;
    toggle.textContent = isPaused ? "Mover el humo" : "Parar el humo";
    updatePlayback();
  });
  new ResizeObserver(resize).observe(canvas);

  // La portada queda fija detrás de la página: se para cuando el contenido ya la tapa.
  const updateVisibility = () => {
    const isVisible = scrollY < innerHeight;
    if (isVisible === isOnScreen) return;
    isOnScreen = isVisible;
    updatePlayback();
  };
  addEventListener("scroll", updateVisibility, { passive: true });

  toggle.hidden = false;
  resize();
  updateVisibility();
}
