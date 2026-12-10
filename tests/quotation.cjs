// Pass the staged quotation/index.html to check exactly what Pages will publish.
const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { resolve } = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright-core");

const url = pathToFileURL(resolve(process.argv[2] || "quotation/index.html")).href;

async function ready(page) {
  await page.waitForFunction(() => {
    const video = document.querySelector("#quotation-video");
    return window.quotationVideo?.chapters.length && video?.readyState >= 1 &&
      Number.isFinite(video.duration) && !document.querySelector("#transport").hidden;
  });
}

async function seekReached(page, chapter) {
  await page.waitForFunction(({ seconds, id }) => {
    const video = document.querySelector("#quotation-video");
    return !video.seeking && video.readyState >= 2 && Math.abs(video.currentTime - seconds) < 0.2 &&
      document.querySelector(`#chapters button[data-chapter="${id}"]`)?.getAttribute("aria-current") === "step";
  }, chapter);
}

async function verifyAssets(page) {
  const assets = await page.evaluate(async () => {
    const video = document.querySelector("#quotation-video");
    const poster = new Image();
    poster.src = video.getAttribute("poster");
    await poster.decode();
    if (!poster.naturalWidth || !poster.naturalHeight) throw new Error("The video poster is empty");
    const shareImage = document.querySelector('meta[property="og:image"]').content;
    const canonical = document.querySelector('link[rel="canonical"]').href;
    if (!shareImage.startsWith(canonical) || shareImage.slice(canonical.length) !== video.getAttribute("poster")) {
      throw new Error("The sharing image must match the USD video poster");
    }
    return {
      video: video.querySelector("source").getAttribute("src"),
      pdf: document.querySelector("a.document").getAttribute("href"),
      poster: video.getAttribute("poster"),
      downloads: [...document.querySelectorAll("a[download]")].map(link => link.getAttribute("href")),
    };
  });
  assert.equal(assets.video, "quotation-usd-english.mp4");
  assert.equal(assets.pdf, "north-inlet-quotation-usd.pdf");
  for (const [legacy, current] of [
    ["quotation-workflow.mp4", assets.video],
    ["north-inlet-quotation.pdf", assets.pdf],
    ["share-preview.png", assets.poster],
  ]) {
    const digest = name => createHash("sha256").update(readFileSync(fileURLToPath(new URL(name, url)))).digest("hex");
    assert.equal(digest(legacy), digest(current), `Saved ${legacy} links must serve the approved USD asset`);
  }
  for (const path of new Set([assets.video, assets.pdf, assets.poster, ...assets.downloads])) {
    const asset = new URL(path, url);
    assert.equal(asset.protocol, "file:", "The video and sample document are available offline");
    const bytes = readFileSync(fileURLToPath(asset));
    assert.ok(bytes.length > 100, `Empty supporting file: ${path}`);
    if (/\.pdf$/i.test(asset.pathname)) assert.equal(bytes.toString("ascii", 0, 5), "%PDF-");
    if (/\.mp4$/i.test(asset.pathname)) assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
  }
}

async function exerciseTour(browser, width) {
  const mobile = width < 600;
  const context = await browser.newContext({
    viewport: { width, height: mobile ? 850 : 900 },
    isMobile: mobile,
    hasTouch: mobile,
    locale: "en-US",
    offline: true,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => {
      // Navigating away from a media stream may cancel an outstanding read.
      if (request.failure()?.errorText !== "net::ERR_ABORTED") errors.push(`${request.url()}: ${request.failure()?.errorText}`);
    });
    // Start from both established showcase entry points, not only the new player URL.
    const overview = existsSync(fileURLToPath(new URL("../index.html", url))) ? "../index.html" : "../LADA-Tour.html";
    for (const entry of [overview, "../LADA-Demo.html"]) {
      await page.goto(new URL(entry, url).href);
      const link = page.locator("[data-quotation-tour]");
      assert.ok(await link.isVisible(), `Quotation navigation is visible from ${entry}`);
      assert.ok(await link.getByText("USD · 6:07", { exact: true }).isVisible(), "The current tour duration remains visible on mobile");
      assert.ok((await link.boundingBox()).height >= 44);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (mobile) await link.tap(); else await link.click();
      await ready(page);
      assert.equal(new URL(page.url()).searchParams.get("v"), "usd-20261210");
      assert.match(await page.locator("#quotation-video source").getAttribute("src"), /quotation-usd-english\.mp4$/);
      assert.equal(await page.locator("#quotation-video").evaluate(element => Math.round(element.duration)), 367);
    }

    await page.goto(url);
    await ready(page);
    const activate = selector => mobile ? page.locator(selector).tap() : page.locator(selector).click();
    const video = page.locator("#quotation-video");
    const chapters = await page.evaluate(() => window.quotationVideo.chapters);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.evaluate(() => window.quotationVideo.currency), "USD");
    assert.equal(await page.evaluate(() => window.quotationVideo.total), "1350.00");
    assert.ok(chapters.length >= 16, "The recording covers the detailed import-to-PDF workflow");
    assert.equal(new Set(chapters.map(chapter => chapter.id)).size, chapters.length);
    for (let index = 0; index < chapters.length; index += 1) {
      const chapter = chapters[index];
      assert.match(chapter.id, /^[a-z][a-z0-9-]+$/);
      assert.ok(chapter.title.trim() && chapter.body.trim());
      assert.ok(Number.isFinite(chapter.seconds) && chapter.seconds >= 0);
      if (index) assert.ok(chapter.seconds > chapters[index - 1].seconds, "Chapter times follow the recording order");
    }
    const metadata = await video.evaluate(element => ({
      width: element.videoWidth, height: element.videoHeight, duration: element.duration,
      autoplay: element.autoplay, paused: element.paused, controls: element.controls,
      playsInline: element.playsInline,
    }));
    assert.ok(metadata.width >= 1280 && metadata.height >= 720, "The recording has readable HD source frames");
    assert.ok(metadata.duration > chapters.at(-1).seconds + 1, "The final chapter is inside the video");
    assert.equal(metadata.autoplay, false);
    assert.equal(metadata.paused, true, "The viewer chooses when playback starts");
    assert.equal(metadata.controls, true, "Native seeking, volume and fullscreen controls are available");
    assert.equal(metadata.playsInline, true);
    assert.equal(await page.evaluate(() => innerWidth), width);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true,
      `Horizontal overflow at ${width}px`);
    assert.equal(await page.locator("#chapters button").count(), chapters.length);
    if (!mobile) await verifyAssets(page);

    for (const chapter of chapters) {
      const button = page.locator(`#chapters button[data-chapter="${chapter.id}"]`);
      if (mobile) {
        assert.ok((await button.boundingBox()).height >= 44, "Chapter controls meet the touch target height");
        await button.tap();
      } else await button.click();
      await seekReached(page, chapter);
      assert.equal(new URL(page.url()).hash, `#${chapter.id}`);
      assert.equal(await page.locator("#step-title").innerText(), chapter.title);
      assert.equal(await page.locator("#step-description").innerText(), chapter.body);
      assert.equal(await page.locator("#step-link").getAttribute("href"), `#${chapter.id}`);
      assert.equal(await video.evaluate(element => element.paused), true, "Choosing a step does not autoplay");
    }

    // A shared link and a reload preserve the selected step.
    const target = chapters[Math.floor(chapters.length / 2)];
    await page.goto(`${url}#${target.id}`);
    await ready(page);
    await seekReached(page, target);
    await page.reload();
    await ready(page);
    await seekReached(page, target);

    // Existing links to the old chapter player still reach the corresponding video section.
    await page.goto(`${url}#pdf/1`);
    await ready(page);
    await seekReached(page, chapters.find(chapter => chapter.id === "pdf-draft"));

    if (!mobile) {
      const keyboardTarget = chapters[2];
      await page.locator(`[data-chapter="${keyboardTarget.id}"]`).focus();
      await page.keyboard.press("Enter");
      await seekReached(page, keyboardTarget);
    }

    // Decode advancing video frames, rather than just swapping a poster or changing a label.
    await activate(`[data-chapter="${chapters[0].id}"]`);
    await seekReached(page, chapters[0]);
    const before = await video.evaluate(element => ({ time: element.currentTime, frames: element.getVideoPlaybackQuality().totalVideoFrames }));
    await activate("#play-pause");
    await page.waitForFunction(({ time, frames }) => {
      const element = document.querySelector("#quotation-video");
      return !element.paused && element.currentTime > time + 0.7 &&
        element.getVideoPlaybackQuality().totalVideoFrames >= frames + 8;
    }, before);
    assert.equal(await page.locator("#play-pause").innerText(), "Pause video");
    await activate("#play-pause");
    // Media properties change before their queued pause/ended events update the controls.
    await page.waitForFunction(() => document.querySelector("#quotation-video").paused &&
      document.querySelector("#play-pause").textContent === "Play video");

    // Seeking with the native timeline also updates the active chapter and description.
    await video.evaluate((element, seconds) => { element.currentTime = seconds; }, target.seconds);
    await seekReached(page, target);
    if (!mobile) {
      await video.evaluate(element => { element.currentTime = element.duration - 0.2; });
      await activate("#play-pause");
      await page.waitForFunction(() => document.querySelector("#quotation-video").ended &&
        document.querySelector("#play-pause").textContent === "Replay video");
      await activate("#play-pause");
      await page.waitForFunction(() => {
        const element = document.querySelector("#quotation-video");
        return !element.paused && element.currentTime < 2;
      });
      await activate("#play-pause");
    }
    assert.equal(await page.locator("#video-error").isVisible(), false);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole("link", { name: "Engineering notes", exact: true }).click();
    assert.match(new URL(page.url()).pathname, /\/engineering\.html$/);
    assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
    assert.match(await page.locator("main").innerText(), /USD 1,350/);
    await page.getByRole("link", { name: /Quotation tour/ }).click();
    await ready(page);
    assert.deepEqual(errors, []);
    console.log(`USD quotation video metadata, ${chapters.length} chapter seeks, playback, deep links and layout passed at ${width}px`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const width of [1440, 390, 320]) await exerciseTour(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

