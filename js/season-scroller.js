import { clamp, oncePerFrame, setAriaCurrent } from "./utils.js";

const PINNED_LAYOUT = "(min-width: 75.01rem) and (min-height: 30rem) and (prefers-reduced-motion: no-preference)";
const BACKGROUNDS = ["#f7df35", "#f7df35", "#c9b52b", "#1c5a2d", "#000"];
const TITLE_COLORS = ["#29773e", "#29773e", "#1c5a2d", "#f7df35", "#f7df35"];
const REST = 0.25;

/** Convierte un avance continuo en pasos: cada temporada descansa antes de dar paso a la siguiente. */
function restOnEachStep(position) {
  const step = Math.floor(position);
  const move = clamp((position - step - REST) / (1 - 2 * REST), 0, 1);
  return step + move * move * (3 - 2 * move);
}

export function initSeasonScroller(root) {
  const pin = root.querySelector(".seasons-pin");
  const track = root.querySelector(".seasons-track");
  const nav = root.querySelector(".seasons-nav");
  const cards = [...track.children];
  const buttons = [...nav.children];
  const lastIndex = cards.length - 1;
  const pinnedLayout = matchMedia(PINNED_LAYOUT);
  const timing = { duration: lastIndex, fill: "both" };
  const colorChanges = [
    root.animate({ backgroundColor: BACKGROUNDS }, timing),
    root.querySelector(".section-title").animate({ color: TITLE_COLORS }, timing),
  ];
  let currentIndex = -1;

  colorChanges.forEach((change) => change.pause());

  const paintAt = (position) => colorChanges.forEach((change) => { change.currentTime = position; });

  // Distancia recorrida desde que la pista queda fijada bajo la cabecera.
  const scrolledDistance = () => parseFloat(getComputedStyle(pin).top) - root.getBoundingClientRect().top;
  const pinDistance = () => root.offsetHeight - pin.offsetHeight;

  const setCurrent = (index) => {
    if (index === currentIndex) return;
    currentIndex = index;
    buttons.forEach((button, i) => setAriaCurrent(button, i === index));
  };

  const updatePinned = () => {
    const progress = clamp(scrolledDistance() / pinDistance(), 0, 1);
    const position = restOnEachStep(progress * lastIndex);
    track.style.transform = `translateX(${-position * 100}%)`;
    paintAt(position);
    cards.forEach((card, i) => card.style.setProperty("--offset", (i - position).toFixed(3)));
    setCurrent(Math.round(position));
  };

  const updateCarousel = () => {
    const cardStep = cards[1].offsetLeft - cards[0].offsetLeft;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
    setCurrent(atEnd ? lastIndex : Math.round(track.scrollLeft / cardStep));
  };

  const update = () => (pinnedLayout.matches ? updatePinned() : updateCarousel());

  const goTo = (index, behavior = "smooth") => {
    if (pinnedLayout.matches) {
      scrollBy({ top: (index / lastIndex) * pinDistance() - scrolledDistance(), behavior });
    } else {
      track.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft });
    }
  };

  const applyLayout = () => {
    root.classList.toggle("is-pinned", pinnedLayout.matches);
    // Fijada, la pista ya no se desplaza por sí misma y no debe recibir el foco.
    track.tabIndex = pinnedLayout.matches ? -1 : 0;
    if (!pinnedLayout.matches) {
      track.style.transform = "";
      paintAt(0);
    }
    update();
  };

  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) goTo(buttons.indexOf(button));
  });
  // Con el tabulador se puede llegar a una temporada que aún no está en pantalla.
  track.addEventListener("focusin", ({ target }) => {
    const index = cards.findIndex((card) => card.contains(target));
    if (pinnedLayout.matches && index !== -1 && index !== currentIndex) goTo(index, "instant");
  });

  const scheduleUpdate = oncePerFrame(update);
  addEventListener("scroll", scheduleUpdate, { passive: true });
  track.addEventListener("scroll", scheduleUpdate, { passive: true });
  addEventListener("resize", scheduleUpdate);
  pinnedLayout.addEventListener("change", applyLayout);

  nav.hidden = false;
  applyLayout();
}
