(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const chapters = window.quotationTour || [];
  const steps = chapters.flatMap((chapter, chapterIndex) => chapter.steps.map((step, chapterStep) => ({
    ...step, chapter, chapterIndex, chapterStep,
    sequence: [...(step.frames || []), {image: step.image, alt: step.alt, duration: step.duration || 4800}]
  })));
  if (!steps.length) {
    byId('step-title').textContent = 'Tour unavailable';
    byId('caption').textContent = 'The tour could not load its screen list.';
    return;
  }

  const frame = byId('frame');
  const viewer = byId('viewer');
  const playButton = byId('play');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const chapterElements = [];
  const stepButtons = [];
  let current = 0;
  let frameIndex = 0;
  let playing = false;
  let ended = false;
  let timer;
  let generation = 0;
  let displayed = null;

  function stepHash(step) {
    return `#${step.chapter.id}/${step.chapterStep + 1}`;
  }

  function requestedStep() {
    const found = steps.findIndex(step => location.hash === stepHash(step) ||
      (step.chapterStep === 0 && location.hash === `#${step.chapter.id}`));
    return found;
  }

  function makeChapters() {
    let firstStep = 0;
    chapters.forEach((chapter, chapterIndex) => {
      const chapterStart = firstStep;
      const section = document.createElement('div');
      section.className = 'chapter';
      const heading = document.createElement('button');
      heading.type = 'button';
      heading.className = 'chapter-button';
      heading.dataset.chapter = chapter.id;
      const number = document.createElement('span');
      number.className = 'chapter-number';
      number.setAttribute('aria-hidden', 'true');
      number.textContent = String(chapterIndex + 1).padStart(2, '0');
      heading.append(number, document.createTextNode(chapter.title));
      heading.addEventListener('click', () => chooseFromChapters(chapterStart));
      const list = document.createElement('ul');
      list.id = `steps-${chapter.id}`;
      heading.setAttribute('aria-controls', list.id);
      chapter.steps.forEach((step, n) => {
        const index = chapterStart + n;
        const item = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'step-button';
        button.dataset.step = index;
        const title = document.createElement('span');
        title.textContent = step.title;
        button.append(title);
        button.addEventListener('click', () => chooseFromChapters(index));
        item.append(button);
        list.append(item);
        stepButtons.push(button);
      });
      section.append(heading, list);
      chapterElements.push({section, heading, list});
      byId('chapters').append(section);
      firstStep += chapter.steps.length;
    });
  }

  function updateStep() {
    const step = steps[current];
    byId('active-chapter').textContent = step.chapter.title;
    byId('step-title').textContent = step.title;
    byId('caption').textContent = step.caption;
    byId('step-number').textContent = `${current + 1} of ${steps.length}`;
    byId('progress').firstElementChild.style.width = `${100 * (current + 1) / steps.length}%`;
    byId('previous').disabled = current === 0;
    byId('next').disabled = current === steps.length - 1;
    const doc = byId('document');
    doc.hidden = !step.document;
    if (step.document) {
      doc.href = step.document.href;
      doc.textContent = step.document.label || 'Open example document';
    } else {
      doc.removeAttribute('href');
    }
    byId('engineering').hidden = !step.chapter.note;
    byId('engineering-text').textContent = step.chapter.note || '';
    chapterElements.forEach(({section, heading, list}, index) => {
      const active = index === step.chapterIndex;
      section.classList.toggle('is-current', active);
      heading.setAttribute('aria-expanded', String(active));
      list.hidden = !active;
    });
    stepButtons.forEach((button, index) => {
      if (index === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function setPlaying(value) {
    clearTimeout(timer);
    playing = value;
    playButton.classList.toggle('is-playing', value);
    const label = value ? 'Pause' : ended ? 'Replay' : 'Play tour';
    playButton.lastElementChild.textContent = label;
    playButton.title = label;
    playButton.disabled = false;
  }

  function showFrame() {
    clearTimeout(timer);
    const step = steps[current];
    const shot = step.sequence[frameIndex];
    const version = ++generation;
    byId('image-error').hidden = true;
    byId('enlarge').disabled = true;
    const image = new Image();
    image.onload = () => {
      if (version !== generation) return;
      displayed = {image: shot.image, alt: shot.alt || step.alt || step.title};
      frame.alt = displayed.alt;
      frame.src = displayed.image;
      byId('enlarge').disabled = false;
      if (playing) timer = setTimeout(advance, shot.duration || 1200);
      const next = step.sequence[frameIndex + 1] || steps[current + 1]?.sequence[0];
      if (next) new Image().src = next.image;
    };
    image.onerror = () => {
      if (version !== generation) return;
      displayed = null;
      frame.removeAttribute('src');
      frame.alt = '';
      byId('image-error').hidden = false;
      setPlaying(false);
    };
    image.src = shot.image;
  }

  function selectStep(index, firstFrame) {
    current = index;
    frameIndex = firstFrame ? 0 : steps[index].sequence.length - 1;
    updateStep();
    showFrame();
  }

  function jump(index, writeHash = true) {
    ended = false;
    setPlaying(false);
    selectStep(index, false);
    if (writeHash) history.replaceState(null, '', stepHash(steps[index]));
    byId('announce').textContent = `Step ${index + 1} of ${steps.length}. ${steps[index].title}`;
  }

  function chooseFromChapters(index) {
    jump(index);
    if (matchMedia('(max-width: 900px)').matches) {
      playButton.focus({preventScroll: true});
      byId('tour').scrollIntoView({block: 'start'});
    }
  }

  function advance() {
    if (!playing) return;
    if (frameIndex + 1 < steps[current].sequence.length) {
      frameIndex++;
      showFrame();
    } else if (current + 1 < steps.length) {
      selectStep(current + 1, true);
    } else {
      ended = true;
      setPlaying(false);
      byId('announce').textContent = 'End of tour.';
    }
  }

  function togglePlayback() {
    if (playing) {
      setPlaying(false);
      return;
    }
    const restart = ended;
    ended = false;
    setPlaying(true);
    if (restart) selectStep(0, true);
    else {
      if (frameIndex === steps[current].sequence.length - 1) frameIndex = 0;
      showFrame();
    }
  }

  function setZoom(value) {
    const scroll = byId('viewer-scroll');
    scroll.classList.toggle('is-zoomed', value);
    byId('zoom').textContent = value ? 'Fit screen' : 'Actual size';
    byId('zoom').setAttribute('aria-pressed', String(value));
    scroll.scrollTo(0, 0);
  }

  playButton.addEventListener('click', togglePlayback);
  byId('previous').addEventListener('click', () => jump(current - 1));
  byId('next').addEventListener('click', () => jump(current + 1));
  byId('enlarge').addEventListener('click', () => {
    if (!displayed) return;
    setPlaying(false);
    byId('viewer-title').textContent = steps[current].title;
    byId('viewer-image').src = displayed.image;
    byId('viewer-image').alt = displayed.alt;
    setZoom(false);
    viewer.showModal();
  });
  byId('zoom').addEventListener('click', () => setZoom(!byId('viewer-scroll').classList.contains('is-zoomed')));
  byId('close-viewer').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => byId('enlarge').focus());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) setPlaying(false);
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setPlaying(false);
  });
  window.addEventListener('hashchange', () => {
    const target = requestedStep();
    if (target >= 0) jump(target, false);
  });

  makeChapters();
  const linked = requestedStep();
  setPlaying(linked < 0 && !reducedMotion.matches && !document.hidden);
  selectStep(linked < 0 ? 0 : linked, playing);
})();
