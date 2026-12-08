(function () {
  "use strict";

  // The calendar starts on September 21. Each unit is one day.
  const work = [
    ["Inlet water samples", "North Inlet Survey", 1.33, 26.71, "inlet"],
    ["Tidal stations", "West Bay Monitoring", 7.33, 24.71, "bay"],
    ["Wetland transects", "Marsh Restoration", 28.33, 43.71, "marsh"],
    ["Sediment cores", "Delta Sediment Study", 33.33, 49.71, "delta"]
  ];
  const fieldwork = [
    ["Shorebird census", "North Inlet Survey", 11.33, 28.71, "inlet"],
    ["Habitat mapping", "West Bay Monitoring", 47.33, 65.71, "bay"]
  ];
  const bookings = work.concat(fieldwork);
  const people = [
    ["Alex Chen", "F-101", [0, 2, 5]],
    ["Emily Park", "F-102", [0, 3]],
    ["Maya Lewis", "F-103", [1, 3]],
    ["Jordan Lee", "F-104", [4, 3]],
    ["Taylor Davis", "F-105", [1, 5]]
  ];
  const weeks = ["Sep 21", "Sep 28", "Oct 5", "Oct 12", "Oct 19", "Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23"];

  sceneStyles(`
    .plan-sheet { position:relative; font-size:14px; line-height:1.32; overflow:hidden; color:#193f37; font-variant-numeric:tabular-nums }
    .plan-sheet .sheet-title { line-height:1.2; letter-spacing:-.02em }
    .plan-sheet .sheet-sub { margin-top:4px }
    .plan-tools { display:flex; align-items:center; gap:6px; font-size:13px; color:#43655c; white-space:nowrap }
    .plan-key { display:grid; place-items:center; background:white; width:30px; height:30px; border:1px solid #c8dcd1; border-radius:6px; color:#17513e; font-size:18px }
    .plan-key.plan-on { background:#14624c; color:white }
    .plan-table { --label:clamp(138px,25%,205px); --week:12.5%; flex:1; min-height:0; display:flex; flex-direction:column; border:1px solid #cedfd5; border-radius:9px; overflow:hidden; background:white }
    .plan-line { display:grid; grid-template-columns:var(--label) 1fr; align-items:stretch; flex:1; position:relative; min-height:0; border-top:1px solid #dce7e0 }
    .plan-line:nth-child(even) { background:#f7faf8 }
    .plan-label { display:flex; justify-content:center; flex-direction:column; padding:0 11px; min-width:0; font-weight:650; font-size:13px; line-height:1.25 }
    .plan-label small { margin-top:3px; color:#5a746a; font-size:12px; font-weight:400 }
    .plan-week { font-size:11px; line-height:28px; text-align:center; color:#4c6a5e; font-weight:600; flex:none; width:var(--week); white-space:nowrap }
    .plan-axis { flex:none; border:0; background:#ecf4ef }
    .plan-axis .plan-label { font-size:12px; color:#406355 }
    .plan-track { display:flex; min-width:0; align-items:center; position:relative; overflow:hidden; border-left:1px solid #cfdfd5; background:linear-gradient(to right,transparent calc(100% - 1px),#dce7e0 0) 0 0/var(--week) 100% }
    .plan-inlet { --line-color:#237965; --fill:#cce7e0 }
    .plan-bay { --line-color:#366eab; --fill:#d5e5f7 }
    .plan-marsh { --line-color:#a66625; --fill:#f4e3cb }
    .plan-delta { --line-color:#805898; --fill:#e5dced }
    .plan-book { position:absolute; display:flex; align-items:center; left:calc(var(--start) * var(--week)); width:calc(var(--days) * var(--week)); height:min(32px,64%); border:1px solid color-mix(in srgb,var(--line-color) 67%,white); border-left:4px solid var(--line-color); border-radius:7px; background:var(--fill); overflow:hidden; color:#173e35 }
    .plan-book b { font-size:12px; font-weight:600; padding-inline:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
    .plan-book.plan-on { outline:2px solid var(--line-color); outline-offset:2px; z-index:2 }
    .plan-field { border-bottom:2px dashed var(--line-color) }
    .plan-overlap { opacity:0; position:absolute; inset-block:0; background:#18816614; border-inline:1px dashed #578f7d; pointer-events:none }
    .plan-note { min-height:42px; display:flex; gap:10px; align-items:center; padding:8px 12px; background:#edf5f0; border-radius:7px; color:#235344; font-size:13px; font-weight:550 }
    .plan-note::before { content:""; flex:none; background:#237965; width:7px; height:7px; border-radius:50% }
    .plan-pop { position:absolute; right:4%; top:20%; width:min(350px,85%); z-index:3; background:white; padding:16px; border:1px solid #c5dacf; border-top:3px solid #17775e; border-radius:10px; box-shadow:0 10px 30px #12392b24 }
    .plan-tag { display:inline-block; padding:4px 8px; border-radius:5px; font-weight:600; font-size:12px; color:#23634a; background:#e5f2eb; white-space:nowrap }
    .plan-metric { padding:8px; margin-top:8px; border-radius:5px; background:#f1f6f2; font-size:13px }
    .plan-metric.plan-on { outline:1.5px solid #328069 }
    .plan-rail { height:5px; border-radius:4px; background:#dbe7e0; margin-top:7px }
    .plan-rail i { display:block; height:100%; background:#218162; border-radius:inherit }
    .plan-metric:last-child i { background:#b47931 }
    .plan-daily { border:1px solid #d3e3db; border-radius:8px; overflow:hidden; flex:none }
    .plan-dates { display:grid; grid-template-columns:repeat(7,1fr); text-align:center; font-size:12px; font-weight:600; line-height:30px; background:#edf5f0; color:#3a6253 }
    .plan-dates .plan-on { background:#14624c; color:white }
    .plan-drag { --week:calc(100% / 7); height:60px; border:none; background-color:#fcfdfc; overflow:visible }
    .plan-drag .plan-book { left:-6px; width:var(--end); height:34px; overflow:visible }
    .plan-handle { position:absolute; right:-7px; display:grid; place-items:center; height:26px; width:14px; border-radius:4px; background:#16614c; color:white; font-size:12px; font-weight:700; letter-spacing:1px; border:1px solid white }
    .plan-ghost { position:absolute; inset-block:0; left:52.98%; border-left:2px dashed #977032; z-index:1 }
    .plan-edit { padding:12px; border:1px solid #cfdfd5; border-radius:9px; background:#f7faf8; font-size:13px }
    .plan-input { display:flex; justify-content:space-between; align-items:center; background:white; padding:9px 11px; border:1px solid #afcbbb; border-radius:6px; font-weight:600; margin-top:8px }
    .plan-input.plan-on { border-left:3px solid #b47931 }
    .plan-sheet .plan-wait { background:#fff2d9; color:#845214 }
    .plan-edit .sheet-sub { margin-top:10px }
    @container (max-width:650px) {
      .plan-book b { font-size:11px; padding-inline:5px }
      .plan-table .plan-week:nth-child(even) { visibility:hidden }
      .plan-table .plan-week:nth-child(odd) { text-align:left; padding-left:3px }
      .plan-table .plan-book b { display:none }
      .plan-table .plan-book { height:24px }
      .plan-chart .plan-label small { display:none }
      .plan-staff .plan-label small { display:none }
    }
    @container (max-width:470px) {
      .plan-sheet.sheet { padding:12px; gap:10px }
      .plan-sheet .sheet-title { font-size:15px }
      .plan-sheet .sheet-sub { font-size:12px }
      .plan-sheet .plan-tools { gap:4px }
      .plan-key { width:26px; height:26px }
      .plan-zoom-label { display:none }
      .plan-table { --label:36% }
      .plan-label { padding-inline:6px; font-size:12px }
      .plan-note { min-height:42px; padding:6px 9px; gap:7px; font-size:12px }
      .plan-table .plan-week { font-size:10px; line-height:26px }
      .plan-table .plan-week:nth-child(odd) { width:calc(var(--week) * 2) }
      .plan-table .plan-week:nth-child(even) { display:none }
      .plan-table .plan-book { height:19px; border-radius:5px; border-left-width:3px }
      .plan-pop { top:18%; padding:11px; width:92% }
      .plan-metric { margin-top:6px; padding:6px 8px; font-size:12px }
      .plan-tag { font-size:11px; padding:4px 6px }
      .plan-edit { padding:10px }
      .plan-drag { height:54px }
      .plan-drag .plan-book b { font-size:11px; padding-inline:8px }
    }
  `);

  function booking(index, who) {
    const [, project, start, end, color] = bookings[index];
    return `<div class="plan-book plan-${color} plan-${who}-${index}${index>=work.length ? " plan-field" : ""}" style="--start:${start/7};--days:${(end-start)/7}"><b>${project}</b></div>`;
  }
  function chart(staff = false, details = "") {
    const rows = staff ? people : work;
    return `<div class="sheet plan-sheet">
      <div class="sheet-head">
        <div><div class="sheet-title">${staff ? "Staff timeline" : "Project Gantt chart"}</div><div class="sheet-sub">${staff ? "Ecology" : "Sampling"} · Sep – Nov 2026</div></div>
        <div class="plan-tools"><span class="plan-key">−</span><span class="plan-zoom-label">Weekly</span><span class="plan-key plan-zoom">+</span></div>
      </div>
      <div class="plan-table ${staff ? "plan-staff" : "plan-chart"}">
        <div class="plan-line plan-axis"><div class="plan-label">${staff ? "Employee" : "Package"}</div>
          <div class="plan-track">${weeks.map(date=>`<span class="plan-week">${date}</span>`).join("")}</div></div>
        ${rows.map(([label, sub, ids], i) => `
          <div class="plan-line">
            <div class="plan-label">${label}<small>${sub}</small></div>
            <div class="plan-track">${i<2 ? '<div class="plan-overlap"></div>' : ""}
              ${(staff ? ids : [i]).map(id=>booking(id,i)).join("")}
            </div>
          </div>`).join("")}
      </div>
      <div class="plan-note"></div>${details}
    </div>`;
  }
  function mark(root, selector, on) {
    root.querySelector(selector).classList.toggle("plan-on", on);
  }
  function note(root, value) {
    const text = root.querySelector(".plan-note");
    if (text.textContent !== value) text.textContent = value;
  }
  function band(root, left, width, amount) {
    for (const el of root.querySelectorAll(".plan-overlap")) {
      el.style.left = left+"%";
      el.style.width = width*amount+"%";
      el.style.opacity = amount;
    }
  }

  register("timeline", {
    html: chart(),
    steps: [[0,"Zoom in on the sampling calendar"],[.3,"Find the Inlet water samples"],[.56,"Compare the Tidal stations booking"],[.79,"Check the shared sampling window"]],
    render(root,t) {
      root.querySelector(".plan-table").style.setProperty("--week", (10+2.5*progress(t,.14,.32))+"%");
      mark(root,".plan-zoom",t>=.14 && t<.32);
      mark(root,".plan-0-0",t>=.39);
      mark(root,".plan-1-1",t>=.64);
      band(root,7.33/56*100,17.38/56*100,progress(t,.64,.82));
      note(root,t<.39 ? "Four sampling packages on one calendar" : t<.64 ? "North Inlet Survey · Sep 22 – Oct 17" : "North Inlet and West Bay overlap in October.");
      cursor(root,t,[[.14,".plan-zoom"],[.39,".plan-0-0"],[.64,".plan-1-1"]]);
    }
  });

  register("staff", {
    html: chart(true),
    steps: [[0,"Find Alex and Emily in the ecology team"],[.23,"Compare their North Inlet bookings"],[.48,"Follow Alex to Marsh Restoration"],[.73,"Follow Emily to the Delta Sediment Study"]],
    render(root,t) {
      mark(root,".plan-0-0",t>=.12 && t<.5);
      mark(root,".plan-1-0",t>=.28 && t<.75);
      mark(root,".plan-0-2",t>=.5);
      mark(root,".plan-1-3",t>=.75);
      band(root,1.33/56*100,25.38/56*100,progress(t,.28,.43)*(1-progress(t,.5,.65)));
      note(root,t<.12 ? "Ecology · 5 staff" : t<.28 ? "Alex Chen · North Inlet Survey" : t<.5 ? "Alex and Emily share the same sampling window." : t<.75 ? "Alex Chen → Marsh Restoration" : "Emily Park → Delta Sediment Study");
      cursor(root,t,[[.12,".plan-0-0"],[.28,".plan-1-0"],[.5,".plan-0-2"],[.75,".plan-1-3"]]);
    }
  });

  const metrics = ["Sites collected","Samples received","Tasks complete"];
  const panel = `<div class="plan-pop">
    <div class="sheet-head"><b>Inlet water samples</b><span class="plan-tag">In progress</span></div>
    <div class="sheet-sub">NI-2026-04 · North Inlet Survey</div>
    ${metrics.map((label,i)=>`<div class="plan-metric plan-stat-${i}">
      <div class="sheet-head"><span>${label}</span><strong>${i===2 ? 2 : 3} / 3</strong></div>
      <div class="plan-rail"><i></i></div></div>`).join("")}
  </div>`;

  register("package", {
    html: chart(false,panel),
    steps: [[0,"Open the Inlet water samples package"],[.32,"Check all three collection sites"],[.51,"Confirm the lab received every sample"],[.73,"Check how many tasks remain"]],
    render(root,t) {
      const p=progress(t,.16,.3), panel=root.querySelector(".plan-pop");
      panel.style.opacity=p;
      panel.style.transform=`translateY(${12*(1-p)}px)`;
      mark(root,".plan-0-0",t>=.16);
      metrics.forEach((_,i)=>{
        const start=.33+i*.2;
        mark(root,".plan-stat-"+i,t>=start && (i===2 || t<start+.2));
        root.querySelector(".plan-stat-"+i+" i").style.width=(i===2?200/3:100)*progress(t,start,start+.13)+"%";
      });
      note(root,t<.73 ? "NI-2026-04 · Inlet water samples" : "One task remains open.");
      cursor(root,t,[[.16,".plan-0-0"],[.33,".plan-stat-0"],[.53,".plan-stat-1"],[.73,".plan-stat-2"]]);
    }
  });

  register("extension", {
    html: `<div class="sheet plan-sheet">
      <div class="sheet-head"><div><div class="sheet-title">Scheduling mode</div><div class="sheet-sub">October 2026 · Daily</div></div><span class="plan-tag plan-status"></span></div>
      <div class="plan-daily">
        <div class="plan-dates">${[14,15,16,17,18,19,20].map(d=>`<span class="plan-day-${d}">${d}</span>`).join("")}</div>
        <div class="plan-track plan-drag"><span class="plan-ghost"></span><div class="plan-book plan-inlet"><b>North Inlet Survey</b><span class="plan-handle">Ⅱ</span></div></div>
      </div>
      <div class="plan-edit">
        <div class="sheet-head"><b>Inlet water samples</b><span class="plan-tag plan-edited">Edited</span></div>
        <div class="sheet-sub plan-current">End time</div>
        <div class="plan-input"><span class="plan-date"></span><span>17:00</span></div>
        <div class="sheet-sub plan-previous">Previously · Oct 17, 2026 at 17:00</div>
      </div>
    </div>`,
    steps: [[0,"Select the current end time"],[.24,"Drag the booking forward one day"],[.55,"Compare the proposed and original times"],[.8,"Leave the change pending"]],
    render(root,t) {
      const amount=progress(t,.23,.49), changed=t>=.49;
      const status=root.querySelector(".plan-status");
      status.textContent=changed ? "Pending save · 1" : "Daily view";
      status.classList.toggle("plan-wait",changed);
      root.querySelector(".plan-drag").style.setProperty("--end",`calc(${(3+17/24+amount)/7*100}% + 6px)`);
      root.querySelector(".plan-ghost").style.opacity=amount;
      mark(root,".plan-day-17",!changed);
      mark(root,".plan-day-18",changed);
      root.querySelector(".plan-date").textContent=changed?"Oct 18, 2026":"Oct 17, 2026";
      root.querySelector(".plan-current").textContent=changed?"Proposed end time":"End time";
      mark(root,".plan-input",changed);
      for (const el of root.querySelectorAll(".plan-previous,.plan-edited")) el.style.opacity=progress(t,.49,.58);
      cursor(root,t,[[.19,".plan-handle"],[.5,".plan-handle"],[.68,".plan-input"],[.86,".plan-status"]]);
    }
  });
})();
