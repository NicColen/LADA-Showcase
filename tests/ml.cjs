// Exercise both ML pages against the staged site without reading the recordings.
const assert = require("node:assert/strict");
const { dirname, join, resolve } = require("node:path");
const { chromium } = require("playwright-core");

const index = resolve(process.argv[2] || "LADA-Tour.html");
const site = new URL("https://niccolen.github.io/LADA-Showcase/");
const tours = [
  {
    path: "ml/", other: "workflow/", deepLink: "encounters",
    title: "Keeping a test bird out of training", source: "north-inlet-ml-integrity.mp4",
  },
  {
    path: "ml/workflow/", other: "../", deepLink: "draw",
    title: "From field images to a species catalogue", source: "north-inlet-species-workflow.mp4",
  },
];

// Serve directory links like Pages, including the absolute links on the home page.
async function serveLocal(route) {
  const request = route.request();
  const url = new URL(request.url());
  if (request.resourceType() === "media" || /\.mp4$/i.test(url.pathname)) return route.abort();
  if (!url.href.startsWith(site.href)) return route.abort();
  const relative = url.pathname.slice(site.pathname.length);
  const file = relative.endsWith("/") ? relative + "index.html" : relative;
  await route.fulfill({ path: file ? join(dirname(index), file) : index });
}

function mockMedia() {
  // A deliberately blocked source must not drive the real video error UI.
  window.addEventListener("error", event => {
    if (event.target instanceof HTMLMediaElement) event.stopImmediatePropagation();
  }, true);
  Object.defineProperties(HTMLMediaElement.prototype, {
    readyState: { value: HTMLMediaElement.HAVE_METADATA },
    duration: { value: 3600 },
    currentTime: { value: 0, writable: true },
    paused: { value: true, writable: true },
    play: { value: async function () {
      this.paused = false;
      this.dispatchEvent(new Event("play"));
    } },
    pause: { value: function () {
      this.paused = true;
      this.dispatchEvent(new Event("pause"));
    } },
  });
}

async function checkStep(page, chapter) {
  const { id, seconds, title, body } = chapter;
  await page.locator(`#chapters button[data-chapter="${id}"][aria-current="step"]`).waitFor();
  assert.equal(await page.locator('#chapters [aria-current="step"]').count(), 1);
  assert.equal(new URL(page.url()).hash, `#${id}`);
  assert.equal(await page.locator("#ml-video").evaluate(v => v.currentTime), seconds);
  assert.equal(await page.locator("#step-title").innerText(), title);
  assert.equal(await page.locator("#step-description").innerText(), body);
  assert.equal(await page.locator("#step-link").getAttribute("href"), `#${id}`);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    `Horizontal overflow at ${page.viewportSize().width}px in ${id}`);
}

async function exercisePages(browser, width) {
  const mobile = width < 600;
  const context = await browser.newContext({
    viewport: { width, height: mobile ? 850 : 900 },
    isMobile: mobile, hasTouch: mobile, locale: "en-US", reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(12000);
    await page.route("**/*", serveLocal);
    await page.addInitScript(mockMedia);
    const activate = locator => mobile ? locator.tap() : locator.click();
    await page.goto(site.href);
    for (const { path } of tours) {
      assert.ok(await page.locator(`.more-tours a[href="${site.href}${path}"]`).isVisible());
    }
    await activate(page.locator(`.more-tours a[href="${site.href}ml/"]`));

    for (const { path, other, deepLink, title, source } of tours) {
      const url = site.href + path;
      await page.waitForURL(url);
      assert.equal(await page.title(), title + " · LADA");
      assert.ok(await page.getByRole("heading", { level: 1, name: title, exact: true }).isVisible());
      assert.equal(await page.evaluate(() => innerWidth), width);
      const video = page.locator("#ml-video");
      assert.ok(await video.isVisible());
      assert.equal(await video.locator("source").getAttribute("src"), source);
      assert.ok(await page.locator(`.downloads a[download][href="${source}"]`).isVisible());
      const related = area => page.locator(`${area} a[href="${other}"]`);
      assert.ok(await related(".downloads").isVisible());
      assert.ok(await related("nav.tour-links").isVisible());

      const chapters = await page.evaluate(() => window.ML_CHAPTERS);
      assert.equal(chapters.length, 10);
      assert.equal(new Set(chapters.map(c => c.id)).size, chapters.length);
      const buttons = page.locator("#chapters button");
      assert.equal(await buttons.count(), chapters.length);
      for (const [i, chapter] of chapters.entries()) {
        assert.match(chapter.id, /^[a-z][a-z0-9-]*$/);
        assert.ok(chapter.title.trim() && chapter.body.trim());
        assert.ok(Number.isFinite(chapter.seconds) && chapter.seconds >= 0);
        if (i) assert.ok(chapter.seconds > chapters[i - 1].seconds);
        const button = buttons.nth(i);
        assert.equal(await button.getAttribute("data-chapter"), chapter.id);
        if (mobile) assert.ok((await button.boundingBox()).height >= 44);
        await activate(button);
        await checkStep(page, chapter);
        assert.ok(await video.evaluate(v => v.paused));
      }

      const target = chapters.find(chapter => chapter.id === deepLink);
      assert.ok(target, `Missing chapter #${deepLink}`);
      await page.goto(`${url}#${deepLink}`);
      await checkStep(page, target);
      await page.reload();
      await checkStep(page, target);
      const play = page.locator("#play-pause");
      assert.equal(await play.innerText(), "Play video");
      await activate(play);
      assert.equal(await play.innerText(), "Pause video");
      await activate(play);
      assert.equal(await play.innerText(), "Play video");
      assert.ok(await page.locator("#video-error").isHidden());

      await activate(related(mobile ? ".downloads" : "nav.tour-links"));
      await page.waitForURL(new URL(other, url).href);
    }
    assert.deepEqual(errors, []);
    console.log(`Both ML pages passed chapter, link, control and layout checks at ${width}px with mocked media`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    for (const width of [1440, 390, 320]) await exercisePages(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
