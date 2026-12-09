// Pass the staged quotation/index.html to exercise exactly what Pages will publish.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { fileURLToPath, pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");

const url = pathToFileURL(resolve(process.argv[2] || "quotation/index.html")).href;

async function verifyAssets(page) {
  const paths = await page.evaluate(async () => {
    const images = new Set();
    const documents = new Set();
    for (const chapter of window.quotationTour) {
      for (const step of chapter.steps) {
        images.add(step.image);
        for (const frame of step.frames || []) images.add(frame.image);
        if (step.document) documents.add(step.document.href);
      }
    }
    for (const link of document.querySelectorAll("a[download]")) {
      documents.add(link.getAttribute("href"));
    }
    const shareImage = new URL(document.querySelector('meta[property="og:image"]').content);
    const canonical = document.querySelector('link[rel="canonical"]').href;
    if (!shareImage.href.startsWith(canonical)) throw new Error("Expected a quotation-specific sharing image");
    images.add(shareImage.href.slice(canonical.length));
    for (const src of images) {
      const image = new Image();
      image.src = src;
      await image.decode();
      if (!image.naturalWidth || !image.naturalHeight) throw new Error("Empty frame: " + src);
    }
    return Array.from(documents);
  });
  for (const path of paths) {
    const asset = new URL(path, url);
    assert.equal(asset.protocol, "file:", "Downloadable evidence is available offline");
    const bytes = readFileSync(fileURLToPath(asset));
    assert.ok(bytes.length, `Empty supporting file: ${path}`);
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
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => errors.push(request.url()));
    await page.goto(url);

    const activate = selector => mobile ? page.locator(selector).tap() : page.locator(selector).click();
    const play = page.locator("#play");
    await page.waitForFunction(() => document.querySelector("#frame")?.naturalWidth > 0);
    assert.match(await page.locator("html").getAttribute("lang"), /^en\b/);
    if (!mobile) await verifyAssets(page);
    assert.equal(await page.evaluate(() => innerWidth), width);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true,
      `Horizontal overflow at ${width}px`);

    const chapters = page.locator("#chapters button[data-chapter]");
    assert.ok(await chapters.count() >= 4, "Import, quotation, review and PDF chapters are available");
    const chapterHashes = [];
    for (const chapter of await chapters.all()) {
      if (mobile) await chapter.tap();
      else await chapter.click();
      await page.waitForFunction(() => document.querySelector("#frame")?.naturalWidth > 0);
      const hash = new URL(page.url()).hash;
      assert.match(hash, /^#[a-z0-9-]+\/1$/);
      chapterHashes.push(hash);
      assert.ok((await page.locator("#step-title").innerText()).trim());
      assert.ok((await page.locator("#caption").innerText()).trim());
    }
    assert.equal(new Set(chapterHashes).size, chapterHashes.length);

    // A partner opening a shared link lands on the same chapter and still frame.
    const title = await page.locator("#step-title").innerText();
    await page.reload();
    await page.waitForFunction(() => document.querySelector("#frame")?.naturalWidth > 0);
    assert.equal(await page.locator("#step-title").innerText(), title);
    await activate("#enlarge");
    assert.equal(await page.locator("#viewer").isVisible(), true);
    await activate("#zoom");
    if (mobile) await activate("#close-viewer");
    else await page.keyboard.press("Escape");
    assert.equal(await page.locator("#viewer").isVisible(), false);

    await page.goto(url + chapterHashes[0]);
    const initial = await page.locator("#step-title").innerText();
    await activate("#next");
    assert.notEqual(await page.locator("#step-title").innerText(), initial);
    await activate("#previous");
    assert.equal(await page.locator("#step-title").innerText(), initial);
    const getPlayLabel = () => play.evaluate(button => button.getAttribute("aria-label") || button.innerText);
    assert.match(await getPlayLabel(), /play/i);
    await activate("#play");
    assert.match(await getPlayLabel(), /pause/i);
    const startingImage = await page.locator("#frame").getAttribute("src");
    await page.waitForFunction(src => {
      const frame = document.querySelector("#frame");
      return frame?.getAttribute("src") !== src && frame?.naturalWidth > 0;
    }, startingImage, { timeout: 15000 });
    await activate("#play");
    assert.match(await getPlayLabel(), /play/i);
    if (!mobile) {
      await chapters.last().click();
      await page.locator("#chapters button[data-step]:visible").last().click();
      assert.equal(await page.locator("#next").isDisabled(), true);
      await activate("#play");
      await page.waitForFunction(() => document.querySelector("#play")?.innerText.trim() === "Replay",
        null, { timeout: 30000 });
      await activate("#play");
      assert.equal(await page.locator("#step-title").innerText(), initial);
      await activate("#play");
    }
    await page.getByRole("link", { name: "Engineering notes", exact: true }).click();
    assert.match(new URL(page.url()).pathname, /\/engineering\.html$/);
    assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
    await page.getByRole("link", { name: /Quotation tour/ }).click();
    await page.waitForFunction(() => document.querySelector("#frame")?.naturalWidth > 0);
    assert.deepEqual(errors, []);
    console.log(`Quotation playback, chapter links and enlarged frames passed at ${width}px`);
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
