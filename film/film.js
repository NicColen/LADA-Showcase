"use strict";
(() => {
  const film = document.getElementById("film");
  const start = document.getElementById("play");
  const status = document.getElementById("status");
  const links = [...document.querySelectorAll(".chapters a")];
  const cues = new Map(links.map(a => [a.hash, Number(a.dataset.start)]));
  cues.set("#release", 58);
  const scenes = new Set("timeline staff package extension selected collected receipt delivery history queue count view-a view-b targets groups cohort".split(" "));
  const mode = new URLSearchParams(location.search).get("mode");
  function replay() {
    // Keep links already shared with reviewers pointing at the right screen.
    if (scenes.has(location.hash.slice(1)) || ["animation","screens","replay"].includes(mode)) {
      location.replace("LADA-Scenes.html" + location.search + location.hash);
      return true;
    }
    return false;
  }
  if (replay()) return;
  function highlight() {
    const at = film.currentTime;
    links.forEach((a,i) => {
      const next = links[i+1];
      if (at >= Number(a.dataset.start) && at < (next ? Number(next.dataset.start) : 190)) {
        a.setAttribute("aria-current","time");
      } else a.removeAttribute("aria-current");
    });
  }
  function reveal() {
    start.hidden = true;
    film.controls = true;
  }
  function play() {
    reveal();
    status.textContent = "";
    const frame = film.getBoundingClientRect();
    if (frame.top < 0 || frame.bottom > innerHeight) film.scrollIntoView({block:"center"});
    film.play().catch(e => {
      if (e.name !== "AbortError" && !film.error) status.textContent = "Use the video controls to start playback.";
    });
  }
  function seek() {
    const time = cues.get(location.hash);
    if (time === undefined) return;
    reveal();
    // The media element retains a pending seek if metadata is still loading.
    film.currentTime = time;
    highlight();
  }
  function unavailable() {
    reveal();
    status.textContent = "The film could not load. Use Download MP4 to watch it locally.";
  }
  if (film.error) unavailable();
  else if (cues.has(location.hash)) {
    reveal();
    if (film.readyState) seek();
    else film.addEventListener("loadedmetadata", seek, {once:true});
  } else {
    film.controls = false;
    start.hidden = false;
  }
  film.addEventListener("error", unavailable);
  film.querySelector("source").addEventListener("error", unavailable);
  film.addEventListener("play", reveal);
  film.addEventListener("timeupdate", highlight);
  film.addEventListener("seeked", highlight);
  start.addEventListener("click", () => { play(); film.focus({preventScroll:true}); });
  film.addEventListener("click", () => { if (!film.controls) play(); });
  links.forEach(a => a.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (location.hash !== a.hash) history.replaceState(null, "", a.hash);
    seek();
    play();
  }));
  window.addEventListener("hashchange", () => { if (!replay()) seek(); });
})();
