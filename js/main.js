import { initCharacterFilter } from "./character-filter.js";
import { initTrailers } from "./trailers.js";
import { initVote } from "./vote.js";

initTrailers(document.querySelectorAll(".trailer-link"));
initCharacterFilter({
  controls: document.querySelector(".filters"),
  characters: document.querySelectorAll(".character-list li"),
  status: document.querySelector("#personajes-estado"),
});
initVote(document.querySelector("#voto"));
