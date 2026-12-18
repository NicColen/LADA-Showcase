// Exercise the real MP4 and links from the staged Pages home page or an extracted ZIP.
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const home = pathToFileURL(resolve(process.argv[2] || "LADA-Tour.html")).href;
const movie = new URL("film/north-inlet-survey.mp4?v=2", home).href;
const site = "https://niccolen.github.io/LADA-Showcase/";

async function testFilm(browser, width, height) {
  const mobile = width < 600 || height < 500;
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: mobile, hasTouch: mobile, offline: true, reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    page.on("requestfailed", r => {
      // Navigating away or seeking can cancel a pending media request.
      if (r.failure()?.errorText !== "net::ERR_ABORTED") errors.push(r.url());
    });
    const activate = locator => mobile ? locator.tap() : locator.click();
    const checkLayout = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}px on ${page.url()}`);

    await page.goto(home);
    await page.waitForFunction(() => Number.isFinite(document.querySelector("#film")?.duration));
    const film = page.locator("video#film");
    const play = page.locator("button#play");
    const meta = await film.evaluate(async v => {
      const image = new Image();
      image.src = v.poster;
      await image.decode();
      return { src: v.currentSrc, poster: v.poster, width: v.videoWidth, height: v.videoHeight,
        duration: v.duration, paused: v.paused, controls: v.controls, inline: v.playsInline, autoplay: v.autoplay };
    });
    assert.equal(meta.src, movie);
    assert.equal(meta.poster, new URL("film/poster.jpg", home).href);
    assert.deepEqual([meta.width, meta.height], [1920, 1080]);
    assert.ok(Math.abs(meta.duration - 196) < 0.05);
    assert.ok(meta.paused && !meta.controls && meta.inline && !meta.autoplay);
    assert.ok(await play.isVisible());
    assert.equal(await page.evaluate(() => innerWidth), width);
    await checkLayout();
    assert.ok(await page.evaluate(src => [...document.querySelectorAll("a[download]")]
      .some(a => a.href === src), movie));
    for (const path of ["ml/", "ml/workflow/", "scheduling/", "quotation/"]) {
      assert.ok(await page.locator(`.more-tours a[href="${site}${path}"]`).isVisible(), path);
    }

    await activate(play);
    await play.waitFor({ state: "hidden" });
    await page.waitForFunction(() => {
      const v = document.querySelector("#film");
      return !v.paused && v.currentTime > 0.5 && v.getVideoPlaybackQuality().totalVideoFrames >= 6;
    });
    const frame = await film.boundingBox();
    const title = await page.locator(".intro h1").boundingBox();
    const chapters = await page.locator(".intro .chapters").boundingBox();
    if (width > 980) {
      const original = Math.min(width * .92, 1480) * .96 * 2.65 / 3.65;
      assert.ok(frame.width > original && frame.width < original * 1.12, JSON.stringify(frame));
      for (const item of [title, chapters]) {
        assert.ok(item.x > frame.x + frame.width && item.y < frame.y + frame.height,
          "The title and chapter links should sit beside the film");
      }
    } else {
      assert.ok(frame.width >= Math.min(width, height * 16 / 9, 812) * .94, JSON.stringify(frame));
      assert.ok(title.y >= frame.y + frame.height && chapters.y > title.y);
    }
    assert.ok(Math.abs(frame.height - frame.width * 9 / 16) < 1, JSON.stringify(frame));
    assert.ok(frame.y >= -1 && frame.y + frame.height <= height + 1, JSON.stringify(frame));
    assert.ok(frame.x >= -1 && frame.x + frame.width <= width + 1, JSON.stringify(frame));
    console.log(`Player at ${width}x${height}: ${Math.round(frame.width)}x${Math.round(frame.height)}`);
    await film.evaluate(v => v.pause());
    assert.ok(await film.evaluate(v => v.paused && v.controls));

    for (const [id, seconds] of [["species", 4], ["scheduling", 80], ["quotation", 140]]) {
      const chapter = page.locator(`.chapters a[href="#${id}"]`);
      await activate(chapter);
      await page.waitForFunction(({ id, seconds }) => {
        const v = document.querySelector("#film");
        return location.hash === "#" + id && !v.seeking && !v.paused && v.readyState >= 2 &&
          v.currentTime >= seconds - 0.1 && v.currentTime < seconds + 4;
      }, { id, seconds });
      await film.evaluate(v => v.pause());
      await checkLayout();
    }

    // A visitor following a shared link lands on the right frame without autoplay.
    await page.goto("about:blank");
    await page.goto(home + "#release");
    await page.waitForFunction(() => {
      const v = document.querySelector("#film");
      return v.paused && !v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - 58) < 0.2;
    });
    for (const suffix of ["#view-b", "?mode=screens"]) {
      await page.goto("about:blank");
      await page.goto(home + suffix, { waitUntil: "commit" });
      await page.waitForURL(new URL("LADA-Scenes.html" + suffix, home).href);
      await page.locator("#canvas img").first().waitFor();
      if (suffix === "#view-b") assert.match(await page.locator("#title").innerText(), /wider view/i);
    }
    assert.deepEqual(errors, []);
    console.log(`${width}px passed North Inlet playback, chapters, route links, layout and old bookmarks`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const [w,h] of [[1440,900], [1366,768], [1920,1080], [390,850], [844,390], [320,850]]) {
      await testFilm(browser, w, h);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
