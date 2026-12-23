import { prefersReducedMotion } from "./utils.js";

const canHover = matchMedia("(hover: hover) and (pointer: fine)");

/** Posición del puntero dentro del elemento, de -1 a 1 en cada eje. */
function pointerPosition(event, element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  return {
    x: ((event.clientX - left) / width) * 2 - 1,
    y: ((event.clientY - top) / height) * 2 - 1,
  };
}

function followPointer(area, target, [xProperty, yProperty]) {
  area.addEventListener("pointermove", (event) => {
    if (!canHover.matches || prefersReducedMotion()) return;
    const { x, y } = pointerPosition(event, area);
    target.style.setProperty(xProperty, x.toFixed(3));
    target.style.setProperty(yProperty, y.toFixed(3));
  });
  area.addEventListener("pointerleave", () => {
    target.style.removeProperty(xProperty);
    target.style.removeProperty(yProperty);
  });
}

export function initTilt(elements) {
  elements.forEach((element) => followPointer(element, element, ["--tilt-x", "--tilt-y"]));
}

export function initHeroLook(hero) {
  followPointer(hero, hero.querySelector("img"), ["--look-x", "--look-y"]);
}
