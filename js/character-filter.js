const SHOW_ALL = "todos";

const belongsTo = (character, group) =>
  group === SHOW_ALL || character.dataset.groups.split(" ").includes(group);

function countLabel(count) {
  return count === 1 ? "1 personaje" : `${count} personajes`;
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
    if (button) applyFilter(button.dataset.filter);
  });

  controls.hidden = false;
}
