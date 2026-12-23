import { initCharacterFilter } from "./character-filter.js";
import { initSeasonScroller } from "./season-scroller.js";
import { initSectionSpy } from "./section-spy.js";
import { initSmoke } from "./smoke.js";
import { initHeroLook, initTilt } from "./tilt.js";
import { initTrailers } from "./trailers.js";
import { initVote } from "./vote.js";

initTrailers(document.querySelectorAll(".trailer-link"));
initCharacterFilter({
  controls: document.querySelector(".filters"),
  characters: document.querySelectorAll(".cast-list li"),
  status: document.querySelector("#reparto-estado"),
});
initVote(document.querySelector("#voto"));
initSeasonScroller(document.querySelector(".seasons"));
initSectionSpy(document.querySelectorAll(".site-nav a"));
initTilt(document.querySelectorAll("[data-tilt]"));
initHeroLook(document.querySelector(".hero"));
initSmoke({
  canvas: document.querySelector(".smoke"),
  toggle: document.querySelector(".smoke-toggle"),
});
