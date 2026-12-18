// Run against LADA-Scenes.html or pass the path to the staged replay page.
const { chromium } = require("playwright-core");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const url = pathToFileURL(resolve(process.argv[2] || "LADA-Scenes.html")).href;
const names = "timeline staff package extension selected collected receipt delivery history queue count view-a view-b targets groups cohort".split(" ");

async function run(browser, width) {
  const mobile = width < 881;
  const context = await browser.newContext({
    viewport: {width, height: mobile ? 850 : 900}, isMobile: mobile, hasTouch: mobile,
    offline: true, reducedMotion: "no-preference", locale: "en-US"
  });
  try {
    const p = await context.newPage(), errors = [];
    const el = id => p.locator("#" + id);
    const act = id => mobile ? el(id).tap() : el(id).click();
    const seek = seconds => el("seek").evaluate((input, value) => {
      input.value = value;
      input.dispatchEvent(new Event("input", {bubbles: true}));
    }, seconds);
    p.setDefaultTimeout(6000);
    p.on("pageerror", e => errors.push(e.message));
    p.on("requestfailed", r => errors.push(r.url()));
    p.on("request", r => { if (!r.url().startsWith("file:")) errors.push(r.url()); });
    await p.goto(url);
    await p.waitForFunction(() => Number(document.querySelector("#seek").value) > 0);
    await act("play");
    const stopped = await el("seek").inputValue();
    await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await el("seek").inputValue(), stopped);
    const seconds = Number(await el("seek").getAttribute("max")) / names.length;
    assert.equal(await el("replay").getAttribute("aria-pressed"), "true");
    for (const [i,name] of names.entries()) {
      const cues = await p.evaluate(id => captures[id].cues, name);
      const frames = new Set();
      for (const {at,frame,caption} of cues) {
        await seek((i + at + .008) * seconds);
        const picture = p.locator("#stage canvas[data-frame='" + frame + "']");
        await picture.waitFor({state:"visible"});
        assert.equal(await picture.getAttribute("aria-label"),caption);
        assert.equal(await el("position").innerText(), (i+1) + " of " + names.length);
        assert(await picture.evaluate(c => c.width >= 390 && document.documentElement.scrollWidth <= innerWidth));
        frames.add(frame);
      }
      assert(frames.size >= 2, name + " needs multiple captured states");
    }
    await seek(12.96 * seconds);
    await p.locator("#stage canvas[data-frame]").waitFor();
    for (const [bird,frame] of [[1,11],[3,10],[2,12]]) {
      const select = p.locator('#stage [data-individual="' + bird + '"]');
      await select.click();
      assert.equal(await select.getAttribute("aria-pressed"),"true");
      assert.equal(await p.locator("#stage canvas").getAttribute("data-frame"),String(frame));
    }
    await act("inspect");
    assert.equal(await el("fullFrame").evaluate(e => e.width),1440);
    await act("zoom");
    assert.equal(await el("zoom").getAttribute("aria-pressed"),"true");
    await act("close");
    await act("animate");
    await act("play");
    for (const [i,name] of names.entries()) {
      const states = [];
      for (const fraction of [.05,.50,.95]) {
        await seek((i + fraction) * seconds);
        assert.equal(await el("position").innerText(), (i+1) + " of " + names.length);
        const info = await p.evaluate(() => {
          const s = document.querySelector("#stage"), sheet = s.firstElementChild;
          const visible = [...document.querySelectorAll("#transport button,#speed,#seek,#modes button")];
          return {
            fit: document.documentElement.scrollWidth <= innerWidth &&
              sheet.scrollWidth <= s.clientWidth + 2 && sheet.scrollHeight <= s.clientHeight + 2,
            touch: visible.every(b => b.offsetWidth >= 24 && b.offsetHeight >= 24),
            caption: document.querySelector("#line").innerText,
            cursor: s.querySelector(".tracer").style.transform
          };
        });
        assert(info.fit && info.touch && info.cursor && info.caption, JSON.stringify({width,name,fraction,info}));
        states.push(info.caption);
      }
      assert(new Set(states).size >= 2, name + " must advance through multiple operations");
      if (name === "extension") assert.match(await el("stage").innerText(), /Oct 18, 2026/);
      if (name === "delivery") assert.match(await el("stage").innerText(), /Awaiting lead review/);
      if (name === "targets") assert.match(await el("stage").innerText(), /External images/);
    }
    await seek(seconds - .3);
    await el("speed").selectOption("2");
    await act("play");
    await p.waitForURL(url + "#staff");
    await act("play");
    await act("again");
    await p.waitForFunction(() => document.querySelector("#play").getAttribute("aria-label")==="Pause tour");
    await act("play");
    await seek(12.9 * seconds);
    const bird = p.locator('[data-individual="1"]');
    await bird.click();
    assert.equal(await bird.getAttribute("aria-pressed"),"true");
    await act("screens");
    await p.waitForFunction(() => document.querySelector("#canvas img")?.naturalWidth);
    assert.match(await p.locator("#canvas img").getAttribute("src"), /targets-b1.png$/);
    await act("inspect");
    await act("zoom");
    assert.equal(await el("zoom").getAttribute("aria-pressed"),"true");
    await act("close");
    await act("animate");
    await seek(16*seconds - .4);
    await act("play");
    await p.waitForFunction(() => document.querySelector("#play").getAttribute("aria-label")==="Replay tour");
    const [elapsed, total] = (await el("elapsed").innerText()).split(" / ");
    assert.equal(elapsed, total);
    assert(await el("audit").isVisible());
    await act("play");
    await p.waitForURL(url + "#timeline");
    await p.emulateMedia({reducedMotion:"reduce"});
    await p.reload();
    assert(await el("canvas").isVisible());
    assert(await el("player").isHidden());
    await act("animate");
    await p.waitForFunction(() => Number(document.querySelector("#seek").value) > 0);
    await seek(16*seconds);
    await act("audit");
    await p.waitForURL("**/LADA-Demo.html");
    await el("machine").check();
    assert.match(await el("decision").innerText(), /hold/i);
    assert.deepEqual(errors, []);
    console.log(width + " px passed all 16 scenes in replay and animation, original screens and audit");
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", headless: true});
  try {
    for (const width of [1440,390,320]) await run(browser,width);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
