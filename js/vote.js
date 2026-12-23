const STORAGE_PREFIX = "breaking-bad:voto:";

function readVote(question) {
  try {
    return localStorage.getItem(STORAGE_PREFIX + question);
  } catch (error) {
    console.warn("No se ha podido leer el voto guardado.", error);
    return null;
  }
}

function saveVote(question, answer) {
  try {
    localStorage.setItem(STORAGE_PREFIX + question, answer);
    return true;
  } catch (error) {
    console.warn("No se ha podido guardar el voto.", error);
    return false;
  }
}

function restoreVotes(options) {
  // Solo se marca una opción existente: un valor manipulado o antiguo se ignora.
  options
    .filter((option) => option.value === readVote(option.name))
    .forEach((option) => { option.checked = true; });
}

export function initVote(section) {
  const form = section.querySelector("form");
  const status = section.querySelector(".vote-status");

  restoreVotes([...form.querySelectorAll('input[type="radio"]')]);

  form.addEventListener("change", ({ target }) => {
    status.textContent = saveVote(target.name, target.value)
      ? "Guardado. La próxima vez que entres seguirá aquí."
      : "Este navegador no permite guardar tu voto, así que se perderá al salir.";
  });
  form.addEventListener("submit", (event) => event.preventDefault());

  section.hidden = false;
}
