const STORAGE_KEY = "breaking-bad:temporada-favorita";

function readVote() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("No se ha podido leer el voto guardado.", error);
    return null;
  }
}

function saveVote(season) {
  try {
    localStorage.setItem(STORAGE_KEY, season);
    return true;
  } catch (error) {
    console.warn("No se ha podido guardar el voto.", error);
    return false;
  }
}

export function initVote(form) {
  const options = [...form.querySelectorAll('input[name="temporada"]')];
  const status = form.querySelector(".vote-status");

  // Se compara con las opciones reales: un valor manipulado o antiguo se ignora.
  const savedOption = options.find((option) => option.value === readVote());
  if (savedOption) {
    savedOption.checked = true;
    status.textContent = `La última vez elegiste la temporada ${savedOption.value}.`;
  }

  form.addEventListener("change", ({ target }) => {
    status.textContent = saveVote(target.value)
      ? `Has elegido la temporada ${target.value}. Queda guardado en este navegador.`
      : `Has elegido la temporada ${target.value}, pero este navegador no permite guardarlo.`;
  });
  form.addEventListener("submit", (event) => event.preventDefault());

  form.hidden = false;
}
