(function () {
  "use strict";

  // The counts, species and cohort come from the synthetic workbench screens.
  const tick = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 10 4 4 8-9"/></svg>';
  const lock = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="8" width="12" height="10" rx="2"/><path d="M6.5 8V5.5a3.5 3.5 0 1 1 7 0V8M10 12v2"/></svg>';
  const arrow = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
  const iconRow = (n, icon) => Array.from({length:n}, () => '<span>' + icon + '</span>').join("");
  const head = title => `<div class="sheet-head"><div class="sheet-title">${title}</div><span class="data-area">ML workbench</span></div>`;
  const reveal = (el, p) => {
    el.style.opacity = p;
    el.style.transform = "translateY(" + (1-p)*8 + "px)";
  };

  sceneStyles(`
    .stage .data-sheet { --tint:#e8f4ec; --rule:#d8e6df; --pine:#17674f; --slate:#48675e;
      font-size:14px; line-height:1.34; font-variant-numeric:tabular-nums; gap:14px; padding:20px }
    .data-sheet .sheet-head { gap:8px; min-height:24px }
    .data-sheet .sheet-title { letter-spacing:-.02em }
    .data-area { color:var(--slate); font-size:12px; font-weight:600 }
    .data-sheet .data-line { display:flex; align-items:center; gap:10px; position:relative }
    .data-sheet .data-select { position:relative; min-width:154px; border:1px solid #bcd0c6;
      background:#fff; border-radius:7px; padding:9px 12px; font-weight:500; display:flex;
      justify-content:space-between; align-items:center; gap:12px; white-space:nowrap }
    .data-select::after { content:""; width:6px; height:6px; transform:translateY(-2px) rotate(45deg);
      border-right:1.6px solid; border-bottom:1.6px solid }
    .data-menu { position:absolute; top:calc(100% + 4px); left:-1px; right:-1px; z-index:2;
      border:1px solid #bdd1c7; border-radius:7px; box-shadow:0 6px 15px #163e3620;
      padding:4px; background:white }
    .data-menu div { padding:8px; border-radius:4px }
    .data-sheet .data-active { background:var(--tint); color:var(--pine) }
    .data-sheet .data-view { background:var(--pine); color:white; padding:9px 17px;
      border-radius:7px; font-weight:650 }
    .data-summary { display:flex; align-items:center; flex-wrap:wrap; gap:6px 16px;
      padding:12px 14px; border:1px solid var(--rule); border-radius:9px; background:#f6faf7 }
    .data-summary b { font-size:19px; margin-right:3px; font-weight:650; color:var(--pine) }
    .data-summary .data-reviews { margin-left:auto }
    .data-table { display:flex; flex-direction:column; flex:1; min-height:0 }
    .data-tr { display:grid; grid-template-columns:1.45fr .85fr .8fr; gap:5px; align-items:center;
      padding:0 12px; border-bottom:1px solid var(--rule); overflow:hidden; min-height:0 }
    .data-tr > :last-child { text-align:right }
    .data-tr small { display:block; font-size:12px; font-style:italic; font-weight:400; color:var(--slate); margin-top:2px }
    .data-tr.data-labels { color:var(--slate); font-size:12px; font-weight:600; min-height:26px }
    .data-species { height:27%; max-height:63px }
    .data-tr strong { font-weight:600 }
    .data-tr.data-plover { border-bottom:0; border-radius:5px }
    .data-plover > :last-child { color:#985314; font-weight:650 }
    .data-plover.data-open { background:#fff6e5 }
    .data-callout { color:var(--pine); display:flex; align-items:center; justify-content:center;
      border-radius:8px; background:var(--tint); font-weight:600; text-align:center;
      min-height:42px; padding:9px; gap:8px }
    .data-table .data-callout { margin-top:8px; color:#844811; background:#fff6e5 }
    .data-table .data-callout[hidden] { display:none }
    .data-focus { display:flex; align-items:center; gap:10px; border:1px solid var(--rule);
      border-radius:9px; padding:13px 14px }
    .data-focus strong { display:block; font-size:15px; font-weight:650 }
    .data-focus small { color:var(--slate); font-size:12px }
    .data-focus .data-count { margin-left:auto; color:var(--pine); font-weight:650;
      padding:5px 10px; border-radius:6px; background:var(--tint); white-space:nowrap; font-size:13px }
    .data-tree { display:flex; flex-direction:column; flex:1; min-height:0; text-align:center; justify-content:center }
    .data-symbols { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); justify-items:center }
    .data-symbols span { display:grid; place-items:center; width:clamp(26px,7cqw,42px); aspect-ratio:1;
      border-radius:8px; background:var(--tint); border:1px solid #aed0bf; color:var(--pine) }
    .data-branches { display:block; width:100%; height:clamp(42px,9cqw,68px); flex-shrink:1;
      stroke:#3a886d; stroke-width:1.7; fill:none; min-height:23px }
    .data-bundle { display:flex; align-self:center; align-items:center; justify-content:center;
      border:1px solid #a3cbb9; background:#f3f9f5; border-radius:8px; gap:10px;
      font-weight:650; padding:10px 18px }
    .data-bundle b { display:grid; place-items:center; width:24px; height:24px;
      border-radius:6px; background:var(--pine); color:white }
    .data-cohort { border:1px solid var(--rule); padding:16px; border-radius:10px; background:#fafcfb }
    .data-cohort strong { font-weight:650; font-size:16px }
    .data-cohort .sheet-sub { margin-top:4px }
    .data-locked { display:inline-flex; align-items:center; gap:6px; margin-top:15px;
      padding:5px 9px; border-radius:20px; background:var(--tint); color:var(--pine); font-size:13px; font-weight:650 }
    .data-locks { grid-template-columns:repeat(8,minmax(0,1fr)); margin-top:15px }
    .data-locks span { width:clamp(22px,6cqw,36px); border-radius:6px }
    .data-carry { display:grid; grid-template-columns:1fr 16% 1fr; align-items:center;
      text-align:center; flex:1; min-height:0; color:var(--slate); font-size:12px }
    .data-carry strong { display:block; margin-top:5px; font-size:14px; color:var(--pine); font-weight:650 }
    .data-transfer { position:relative; height:18px; color:var(--pine) }
    .data-transfer i { display:block; height:2px; background:currentColor; position:absolute; top:8px; left:0 }
    .data-transfer svg { position:absolute; top:-8px; right:-3px }
    @container (max-width:550px) {
      .stage .data-sheet { padding:13px; gap:11px; font-size:13px }
      .data-area,.data-tr small { display:none }
      .data-summary { padding:8px 10px; gap:5px 9px; font-size:12px }
      .data-summary b { font-size:15px; margin-right:1px }
      .data-sheet .data-select { min-width:136px; padding:8px 10px }
      .data-sheet .data-view { padding:8px 13px }
      .data-tr { padding:0 6px; grid-template-columns:1.55fr .85fr .8fr }
      .data-species { height:26% }
      .data-tr.data-labels { font-size:11px }
      .data-cohort { padding:12px }
      .data-focus { padding:10px; gap:6px }
      .data-focus strong,.data-cohort strong { font-size:14px }
      .data-focus .data-count { font-size:12px; padding:5px 7px }
      .data-locks { margin-top:12px }
      .data-locked { margin-top:10px }
      .data-carry strong { font-size:13px }
      .data-callout { font-size:13px; min-height:38px }
    }
    @container (max-width:360px) {
      .stage .data-sheet { padding:11px; gap:10px; font-size:12px }
      .data-sheet .sheet-title { font-size:16px }
      .data-focus small { display:none }
      .data-focus .data-count { font-size:11px; padding:5px }
      .data-sheet .data-filter-title { display:none }
      .data-summary { gap:4px 8px; padding:7px }
      .data-summary .data-reviews { margin-left:0 }
      .data-tr { padding:0 4px; grid-template-columns:1.35fr .9fr .86fr; gap:3px }
      .data-tr.data-labels { font-size:11px }
      .data-callout { font-size:12px }
      .data-cohort { padding:10px }
      .data-locks svg { width:15px }
      .data-locked { font-size:12px }
    }
  `);

  register("targets", {
    html: `<div class="sheet data-sheet">
      ${head("Species recognition")}
      <div class="data-line">
        <span class="data-filter-title">Source</span>
        <div class="data-select"><span>All sources</span>
          <div class="data-menu"><div>All sources</div><div class="data-option">External images</div></div>
        </div>
        <span class="data-view">View</span>
      </div>
      <div class="data-summary">
        <span><b>5</b> <span>images</span></span><span><b>8</b> <span>targets</span></span>
        <span class="data-reviews"><b>7</b> reviewed</span>
      </div>
      <div class="data-table">
        <div class="data-tr data-labels"><span>Species</span><span>Source</span><span>Reviewed</span></div>
        <div class="data-tr data-species data-company"><strong>Common Sandpiper<small>Actitis hypoleucos</small></strong><span>Company</span><span>6 of 6</span></div>
        <div class="data-tr data-species data-company"><strong>Little Egret<small>Egretta garzetta</small></strong><span>Company</span><span>1 of 1</span></div>
        <div class="data-tr data-species data-plover"><strong>Grey Plover<small>Pluvialis squatarola</small></strong><span>External</span><span>0 of 1</span></div>
        <div class="data-callout">Box and species review missing</div>
      </div>
    </div>`,
    steps: [[0,"Compare eight targets with seven reviews."],[.16,"Choose external images."],[.51,"Apply the source filter."],[.74,"The Grey Plover still needs review."]],
    render(root, t) {
      const menu = root.querySelector(".data-menu");
      menu.style.opacity = progress(t,.15,.21) * (1-progress(t,.36,.40));
      root.querySelector(".data-option").classList.toggle("data-active", t>=.28 && t<.40);
      root.querySelector(".data-select > span").textContent = t<.36 ? "All sources" : "External images";
      root.querySelector(".data-view").style.transform = "scale(" + (1-.05*(progress(t,.5,.53)-progress(t,.53,.57))) + ")";
      const filtered = t>=.59;
      const counts = root.querySelectorAll(".data-summary b");
      counts.forEach((n,i) => n.textContent = (filtered ? [1,1,0] : [5,8,7])[i]);
      root.querySelectorAll(".data-summary > span > span").forEach((n,i) => n.textContent = ["image","target"][i] + (filtered ? "" : "s"));
      const collapse = progress(t,.54,.71);
      root.querySelectorAll(".data-company").forEach(el => {
        el.style.height = 26*(1-collapse) + "%";
        el.style.opacity = 1-progress(t,.53,.63);
        el.style.borderWidth = collapse===1 ? "0" : "";
      });
      root.querySelector(".data-plover").classList.toggle("data-open", t>=.71 && t<.8);
      const note = root.querySelector(".data-callout");
      note.hidden = t<.71;
      reveal(note,progress(t,.72,.82));
      cursor(root,t,[[.15,".data-select"],[.36,".data-option"],[.52,".data-view"],[.77,".data-plover > :last-child"]]);
    }
  });

  // Six targets share an encounter. The connectors represent grouping, not individual identities.
  const connectors = Array.from({length:6},(_,i) => {
    const x = 50+i*100;
    return `<path d="M${x} 0 C ${x} 46 300 28 300 72" vector-effect="non-scaling-stroke"/>`;
  }).join("");
  register("groups", {
    html: `<div class="sheet data-sheet">
      ${head("Species sample summary")}
      <div class="data-focus"><div><strong>Common Sandpiper</strong><small>Actitis hypoleucos</small></div><span class="data-count">6 of 6 reviewed</span></div>
      <div class="data-tree">
        <div class="data-symbols">${iconRow(6,tick)}</div>
        <svg class="data-branches" viewBox="0 0 600 72" preserveAspectRatio="none">${connectors}</svg>
        <div class="data-bundle"><b>1</b> Known capture group</div>
      </div>
      <div class="data-callout">Keep the encounter in one split</div>
    </div>`,
    steps: [[0,"Inspect the Common Sandpiper records."],[.21,"All six targets have reviews."],[.46,"Trace them to one capture group."],[.77,"Keep the whole encounter in one split."]],
    render(root,t) {
      root.querySelector(".data-focus").classList.toggle("data-active",t>=.14 && t<.46);
      root.querySelectorAll(".data-symbols span").forEach((el,i) => reveal(el,progress(t,.16+i*.037,.26+i*.037)));
      root.querySelectorAll(".data-branches path").forEach((el,i) => {
        el.style.clipPath = "inset(0 0 " + 100*(1-progress(t,.43+i*.015,.61+i*.015)) + "% 0)";
      });
      reveal(root.querySelector(".data-bundle"),progress(t,.59,.7));
      reveal(root.querySelector(".data-callout"),progress(t,.76,.86));
      cursor(root,t,[[.14,".data-focus strong"],[.39,".data-count"],[.74,".data-bundle"]]);
    }
  });

  register("cohort", {
    html: `<div class="sheet data-sheet">
      ${head("Evaluation cohorts")}
      <div class="data-cohort">
        <strong>North Inlet Survey</strong>
        <div class="sheet-sub">Coastal birds · Shorebird checklist 2026</div>
        <div class="data-locked">${lock} Locked evidence · 8</div>
        <div class="data-symbols data-locks">${iconRow(8,lock)}</div>
      </div>
      <div class="data-carry">
        <div class="data-earlier">This cohort<strong>Test groups</strong></div>
        <div class="data-transfer"><i>${arrow}</i></div>
        <div class="data-later">Later releases<strong>Same test groups</strong></div>
      </div>
      <div class="data-callout">${lock} Test groups stay protected</div>
    </div>`,
    steps: [[0,"Inspect the North Inlet Survey cohort."],[.22,"Eight evidence items are locked."],[.52,"Follow the test groups into later releases."],[.8,"The same groups stay in the test set."]],
    render(root,t) {
      root.querySelector(".data-cohort").style.borderColor = t>=.12 && t<.5 ? "#7aaa95" : "";
      root.querySelectorAll(".data-locks span").forEach((el,i) => reveal(el,progress(t,.21+i*.029,.29+i*.029)));
      reveal(root.querySelector(".data-earlier"),progress(t,.45,.54));
      const flow = progress(t,.53,.7);
      const line = root.querySelector(".data-transfer i");
      line.style.opacity = Math.min(1,flow*4);
      line.style.width = flow*100 + "%";
      reveal(root.querySelector(".data-later"),progress(t,.65,.74));
      reveal(root.querySelector(".data-callout"),progress(t,.79,.89));
      cursor(root,t,[[.12,".data-cohort strong"],[.22,".data-locked"],[.53,".data-earlier strong"],[.76,".data-later strong"]]);
    }
  });
})();
