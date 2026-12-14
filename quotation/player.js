(() => {
  "use strict";
  const video = document.querySelector("#quotation-video, #scheduling-video, #ml-video");
  const chapters = {
    "scheduling-video": window.SCHEDULING_CHAPTERS,
    "quotation-video": window.quotationVideo?.chapters,
    "ml-video": window.ML_CHAPTERS,
  }[video?.id];
  if (!video || !Array.isArray(chapters) || !chapters.length) return;

  const list = document.querySelector("#chapters");
  const title = document.querySelector("#step-title");
  const description = document.querySelector("#step-description");
  const stepLink = document.querySelector("#step-link");
  const play = document.querySelector("#play-pause");
  const status = document.querySelector("#video-error");
  const legacyChapters = {
    "quotation": "project-brief",
    "review": "approve-quotation",
    "pdf": "pdf-draft",
    "import-workbook": "capabilities",
    "inspect-catalogue": "capabilities",
    "submit-catalogue": "capabilities",
    "create-quotation": "project-brief",
    "set-quantity": "select-capability",
    "review-pricing": "inherit-fields",
    "submit-quotation": "fees-total",
    "edit-wording": "pdf-draft",
    "preview": "pdf-draft",
    "complete": "issue"
  };
  let active = -1;
  let pendingChapter = null;

  const timeLabel = seconds => {
    const value = Math.floor(seconds);
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  };

  const buttons = chapters.map((chapter, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const time = document.createElement("span");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "chapter-button";
    button.dataset.chapter = chapter.id;
    button.setAttribute("aria-label", `Jump to ${chapter.title} at ${timeLabel(chapter.seconds)}`);
    time.className = "chapter-time";
    time.textContent = timeLabel(chapter.seconds);
    time.setAttribute("aria-hidden", "true");
    label.textContent = chapter.title;
    button.append(time, label);
    button.addEventListener("click", () => {
      history.replaceState(null, "", `#${chapter.id}`);
      seek(chapter);
    });
    item.append(button);
    list.append(item);
    return button;
  });

  function updateCurrent() {
    let index = 0;
    for (let i = 1; i < chapters.length; i += 1) {
      if (video.currentTime + 0.05 >= chapters[i].seconds) index = i;
      else break;
    }
    if (index === active) return;
    active = index;
    buttons.forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    title.textContent = chapters[index].title;
    description.textContent = chapters[index].body;
    stepLink.href = `#${chapters[index].id}`;
    document.querySelector("#now-playing").hidden = false;
  }

  function seek(chapter) {
    if (video.readyState < 1 || !Number.isFinite(video.duration)) {
      pendingChapter = chapter;
      return;
    }
    video.currentTime = Math.min(chapter.seconds, Math.max(0, video.duration - 0.05));
    updateCurrent();
  }

  function readHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch { return; }
    const section = id.split("/")[0];
    const destination = video.id === "quotation-video" ? (legacyChapters[section] || section) : section;
    const chapter = chapters.find(item => item.id === destination);
    if (chapter) seek(chapter);
  }

  function updatePlay() {
    play.textContent = video.ended ? "Replay video" : video.paused ? "Play video" : "Pause video";
    play.setAttribute("aria-label", play.textContent);
  }

  function mediaReady() {
    if (Number.isFinite(video.duration)) {
      document.querySelector("#video-duration").textContent = `${timeLabel(Math.round(video.duration))} · English`;
    }
    status.hidden = true;
    document.querySelector("#transport").hidden = false;
    if (pendingChapter) {
      const chapter = pendingChapter;
      pendingChapter = null;
      seek(chapter);
    } else readHash();
    updateCurrent();
  }

  play.addEventListener("click", async () => {
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      try { await video.play(); }
      catch { status.hidden = false; }
    } else video.pause();
  });
  video.addEventListener("loadedmetadata", mediaReady);
  video.addEventListener("timeupdate", updateCurrent);
  video.addEventListener("seeked", updateCurrent);
  for (const event of ["play", "pause", "ended"]) video.addEventListener(event, updatePlay);
  video.addEventListener("error", () => { status.hidden = false; });
  window.addEventListener("hashchange", readHash);
  readHash();
  updateCurrent();
  updatePlay();
  if (video.readyState >= 1) mediaReady();
})();
