import { prefersReducedMotion } from "./utils.js";

const SHOW_ALL = "todos";

const belongsTo = (character, group) =>
  group === SHOW_ALL || character.dataset.groups.split(" ").includes(group);

function countLabel(count) {
  return count === 1 ? "1 personaje" : `${count} personajes`;
}

/** Recoloca los retratos con una transición si el navegador la admite. */
function animateLayout(update) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  // Un segundo clic interrumpe la transición anterior: es lo esperado, no un fallo.
  document.startViewTransition(update).ready.catch((error) => {
    if (error.name !== "AbortError") console.warn("Transición no disponible.", error);
  });
}

export function initCharacterFilter({ controls, characters, status }) {
  const buttons = [...controls.querySelectorAll("[data-filter]")];

  const applyFilter = (group) => {
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === group));
    });
    const visible = [...characters].filter((character) => {
      character.hidden = !belongsTo(character, group);
      return !character.hidden;
    });
    status.textContent = countLabel(visible.length);
  };

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (button) animateLayout(() => applyFilter(button.dataset.filter));
  });

  characters.forEach((character, index) => {
    character.style.viewTransitionName = `personaje-${index}`;
  });
  controls.hidden = false;
}
