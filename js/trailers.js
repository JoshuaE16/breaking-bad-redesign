const EMBED_URL = "https://www.youtube-nocookie.com/embed/";

function createPlayer({ videoId, videoTitle }) {
  const player = document.createElement("iframe");
  player.src = `${EMBED_URL}${encodeURIComponent(videoId)}?autoplay=1`;
  player.title = videoTitle;
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  return player;
}

const opensElsewhere = (event) =>
  event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

/** Sustituye cada enlace por el reproductor al pulsarlo. Sin JavaScript, el enlace lleva a YouTube. */
export function initTrailers(links) {
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (opensElsewhere(event)) return;
      event.preventDefault();
      const player = createPlayer(link.dataset);
      link.replaceWith(player);
      player.focus();
    });
  });
}
