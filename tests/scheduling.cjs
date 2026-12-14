// Exercise the actual static files that GitHub Pages will publish.
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const url = pathToFileURL(resolve(process.argv[2] || "scheduling/index.html")).href;
const movie = new URL("north-inlet-scheduling.mp4", url);
// Chapter boundaries from the approved edit, including the new planner segment.
const starts = [0, 19.72, 35.8, 57.92, 77.96, 87.24, 96.52, 107.12, 122.24,
  128.16, 147.96, 169.6, 189.92, 211, 222.36, 244.64, 259.04, 272.32, 284.2,
  312.04, 336, 356.52, 379.48];

async function ready(page) {
  await page.waitForFunction(() => {
    const video = document.querySelector("#scheduling-video");
    return video?.readyState >= 1 && Number.isFinite(video.duration) &&
      !document.querySelector("#transport").hidden && document.querySelector("#chapters button");
  });
}

async function seekReached(page, chapter) {
  await page.waitForFunction(({ id, seconds }) => {
    const video = document.querySelector("#scheduling-video");
    return !video.seeking && video.readyState >= 2 && Math.abs(video.currentTime - seconds) < 0.2 &&
      document.querySelector('#chapters [aria-current="step"]')?.dataset.chapter === id;
  }, chapter);
  assert.equal(await page.locator("#step-title").innerText(), chapter.title);
  assert.equal(await page.locator("#step-description").innerText(), chapter.body);
  assert.equal(await page.locator("#step-link").getAttribute("href"), `#${chapter.id}`);
}

async function exerciseTour(browser, width) {
  const mobile = width < 600;
  const context = await browser.newContext({
    viewport: { width, height: mobile ? 850 : 900 },
    isMobile: mobile, hasTouch: mobile, locale: "en-US", offline: true, reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => {
      // Reloading a deep link can cancel the previous video stream.
      if (request.failure()?.errorText !== "net::ERR_ABORTED") errors.push(request.url());
    });
    await page.goto(url);
    await ready(page);
    const video = page.locator("#scheduling-video");
    const play = page.locator("#play-pause");
    const activate = locator => mobile ? locator.tap() : locator.click();
    const choose = chapter => page.locator(`#chapters button[data-chapter="${chapter.id}"]`);
    const chapters = await page.evaluate(() => window.SCHEDULING_CHAPTERS);
    assert.deepEqual(chapters.map(c => c.seconds), starts);
    assert.equal(new Set(chapters.map(c => c.id)).size, starts.length);
    assert.equal(await page.locator("#chapters button").count(), starts.length);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await play.innerText(), "Play video");
    assert.equal(await page.evaluate(() => innerWidth), width);
    assert.ok(await page.evaluate(() => [...document.querySelectorAll("a[download]")].some(
      link => link.href === document.querySelector("#scheduling-video").currentSrc)));

    const meta = await video.evaluate(v => ({
      src: v.currentSrc, width: v.videoWidth, height: v.videoHeight, duration: v.duration,
      controls: v.controls, paused: v.paused, inline: v.playsInline, autoplay: v.autoplay,
    }));
    assert.equal(meta.src, movie.href);
    assert.deepEqual([meta.width, meta.height], [1920, 1080]);
    assert.ok(Math.abs(meta.duration - 390.6) < 0.02);
    assert.ok(meta.controls && meta.paused && meta.inline && !meta.autoplay);
    const box = await video.boundingBox();
    assert.ok(Math.abs(box.width / box.height - 16 / 9) < 0.02);

    for (const chapter of chapters) {
      assert.match(chapter.id, /^[a-z][a-z0-9-]+$/);
      assert.ok(chapter.title.trim() && chapter.body.trim());
      const button = choose(chapter);
      if (mobile) assert.ok((await button.boundingBox()).height >= 44);
      await activate(button);
      await seekReached(page, chapter);
      assert.equal(new URL(page.url()).hash, `#${chapter.id}`);
      assert.ok(await video.evaluate(v => v.paused));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `Horizontal overflow at ${width}px in ${chapter.id}`);
    }

    const subgroup = chapters[19];
    await page.goto(`${url}#${subgroup.id}`);
    await seekReached(page, subgroup);
    await page.reload();
    await ready(page);
    await seekReached(page, subgroup);
    if (!mobile) {
      await choose(chapters[1]).focus();
      await page.keyboard.press("Enter");
      await seekReached(page, chapters[1]);
    }

    // Verify decoded motion in both the re-recorded planner and the retained timeline.
    for (const chapter of [chapters[0], chapters[10]]) {
      await activate(choose(chapter));
      await seekReached(page, chapter);
      const before = await video.evaluate(v => v.getVideoPlaybackQuality().totalVideoFrames);
      await activate(play);
      await page.waitForFunction(({ before, seconds }) => {
        const v = document.querySelector("#scheduling-video");
        return !v.paused && v.currentTime > seconds + 0.7 &&
          v.getVideoPlaybackQuality().totalVideoFrames >= before + 8 &&
          document.querySelector("#play-pause").textContent === "Pause video";
      }, { before, seconds: chapter.seconds });
      await activate(play);
      await page.waitForFunction(() => document.querySelector("#scheduling-video").paused &&
        document.querySelector("#play-pause").textContent === "Play video");
    }
    await video.evaluate((v, seconds) => { v.currentTime = seconds; }, subgroup.seconds);
    await seekReached(page, subgroup);
    assert.equal(await page.locator("#video-error").isVisible(), false);
    assert.deepEqual(errors, []);
    console.log(`Scheduling tour, ${chapters.length} chapter seeks, playback, deep links and layout passed at ${width}px`);
  } finally {
    await context.close();
  }
}

(async () => {
  assert.equal(createHash("sha256").update(readFileSync(movie)).digest("hex"),
    "8b947e192a8b26db534e10eb7164b710200f00da82c459804b4b551df0471593",
    "The staged file must match the approved scheduling tour");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const width of [1440, 390, 320]) await exerciseTour(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
