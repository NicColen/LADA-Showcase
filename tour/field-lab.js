(function () {
  "use strict";
  sceneStyles(`
    .sheet.fl { --fl-line:#ccded6; --fl-main:#16644e; --fl-soft:#eff7f2; color:#183f38; font-size:14px; line-height:1.35; font-variant-numeric:tabular-nums; gap:clamp(8px,2cqi,16px); padding:clamp(12px,3cqi,22px) }
    .fl .fl-head,.fl .fl-line { display:flex; align-items:center; justify-content:space-between; gap:6px }
    .fl .fl-head { min-height:38px; border-left:3px solid var(--fl-main); padding-left:11px }
    .fl .fl-title { font-size:clamp(16px,3cqi,19px); font-weight:700; letter-spacing:-.02em }
    .fl .fl-meta { font-size:13px; color:#536e66 }
    .fl .fl-chip { display:inline-flex; align-items:center; width:max-content; max-width:100%; white-space:nowrap; line-height:1.5; border-radius:5px; padding:3px 8px; background:#e3f1e9; color:var(--fl-main); font-size:12px; font-weight:650 }
    .fl .fl-chip.fl-wait { background:#fff1cc; color:#865600 }
    .fl .fl-chip.fl-neutral { background:#edf1ef; color:#4d625c }
    .fl .fl-chip.fl-return { background:#fff0e7; color:#904824 }
    .fl .fl-list { display:grid; flex:1; min-height:0; gap:10px; grid-auto-rows:1fr }
    .fl .fl-card { padding:12px 15px; background:#fff; border-radius:9px; border:1px solid var(--fl-line); display:flex; flex-direction:column; gap:6px; justify-content:center; min-width:0 }
    .fl .fl-on { background:var(--fl-soft); border-color:#84b59f }
    .fl .fl-focus { box-shadow:0 0 0 2px #378563; border-color:transparent }
    .fl .fl-box { width:20px; height:20px; flex:none; background:white; border:1.5px solid #98b3a7; border-radius:4px; display:inline-grid; place-items:center; color:white; vertical-align:middle }
    .fl .fl-box.fl-checked { background:#22795c; border-color:#22795c }
    .fl .fl-checked:before { content:""; width:10px; height:5px; border:solid white; border-width:0 0 2px 2px; transform:translateY(-1px) rotate(-45deg) }
    .fl .fl-time { display:flex; justify-content:space-between; align-items:center; gap:4px; font-size:13px; color:#446259 }
    .fl .fl-clock,.fl .fl-field { background:white; border:1px solid #b5cfc1; padding:6px 10px; color:#173e35; border-radius:6px; min-height:32px; font-size:13px; display:flex; align-items:center }
    .fl .fl-clock { font-weight:650; gap:10px; letter-spacing:.015em }
    .fl .fl-value { display:inline-flex; align-items:center; min-width:39px; min-height:16px }
    .fl .fl-typing { border-color:#228462; box-shadow:0 0 0 2px #bbdece }
    .fl .fl-typing:after { content:""; height:1.15em; border-right:1px solid #16644e; margin-left:1px }
    .fl .fl-bottle { display:grid; grid-template-columns:22px 1fr auto; align-items:center; column-gap:10px; row-gap:5px; align-content:center; padding-block:7px }
    .fl .fl-bottle .fl-box { grid-row:1/3; grid-column:1 }
    .fl .fl-bottle b { grid-column:2; grid-row:1 }
    .fl .fl-amount { grid-column:3; grid-row:1; font-size:13px; font-weight:600 }
    .fl .fl-test { grid-row:2; grid-column:2/4; color:#46675d; font-size:13px }
    .fl .fl-field { grid-row:3; grid-column:2/4 }
    .fl .fl-action { background:#207459; color:white; border-radius:7px; font-size:14px; font-weight:650; padding:10px 12px; text-align:center; line-height:1.35 }
    .fl .fl-action.fl-disabled { color:#536f64; background:#e8f0ec }
    .fl .fl-outcome { display:flex; align-items:center; justify-content:center; min-height:39px; color:var(--fl-main); background:#e1f2e9; border:1px solid #b5d7c6; border-radius:7px; text-align:center; font-weight:650; font-size:13px }
    .fl .fl-sample { display:grid; grid-template-columns:20px 1fr auto; column-gap:12px; row-gap:4px; align-items:center; align-content:center }
    .fl .fl-sample .fl-box { grid-row:1/3 }
    .fl .fl-sample .fl-chip { grid-column:3; grid-row:1/3 }
    .fl .fl-warning { background:#ffF7e1; color:#845318; padding:10px 12px; line-height:1.4; font-size:13px; border:1px solid #e9d398; border-radius:7px }
    .fl .fl-track { height:5px; background:#e3ece8; border-radius:3px; overflow:hidden }
    .fl .fl-track i { display:block; background:#287f5f; height:100%; transform-origin:left }
    .fl .fl-banner { padding:10px 12px; border-radius:7px; background:#edf5f0; font-size:13px }
    .fl .fl-delivery { grid-template-columns:1fr 1fr; gap:14px }
    .fl .fl-delivery .fl-card { border-top:3px solid #398766; padding:18px; gap:14px; justify-content:flex-start }
    .fl .fl-delivery .fl-raw { border-top-color:#6f80b2 }
    .fl .fl-delivery b { font-size:17px }
    .fl .fl-delivery .fl-action { margin-top:auto; font-size:13px }
    .fl .fl-disclosure { display:flex; gap:10px; align-items:center; color:#16644e; background:#edf5f0; border:1px solid #cedfd6; padding:10px 12px; border-radius:7px; font-weight:650 }
    .fl .fl-chevron { width:8px; height:8px; border:solid currentColor; border-width:0 2px 2px 0; flex:none }
    .fl .fl-version { display:flex; align-items:center; gap:9px; font-weight:650 }
    .fl .fl-version b { color:#14614b; font-size:15px }
    .fl .fl-feedback { color:#904824; width:fit-content; background:linear-gradient(#ffe5bb,#ffe5bb) no-repeat left bottom / var(--fl-underline,0%) 45% }
    .fl .fl-compact { display:none }
    @container (max-width:710px) {
      .sheet.fl { padding:12px; gap:9px; font-size:13px }
      .fl .fl-meta,.fl .fl-time,.fl .fl-field,.fl .fl-clock,.fl .fl-test,.fl .fl-amount,.fl .fl-warning,.fl .fl-banner { font-size:12px }
      .fl .fl-card { padding:9px 11px; gap:4px }
      .fl .fl-bottle,.fl .fl-sample { column-gap:8px }
      .fl .fl-sample .fl-chip { grid-row:1 }
      .fl .fl-sample .fl-meta { grid-column:2/4 }
      .fl .fl-delivery { grid-template-columns:1fr; gap:9px }
      .fl .fl-delivery .fl-card { display:grid; grid-template-columns:auto 1fr; align-content:center; align-items:center; gap:5px; padding:9px 11px }
      .fl .fl-delivery b { font-size:14px }
      .fl .fl-delivery .fl-chip { justify-self:end }
      .fl .fl-delivery .fl-meta,.fl .fl-delivery .fl-action { grid-column:1/3 }
      .fl .fl-action,.fl .fl-delivery .fl-action { font-size:12px; padding:8px }
      .fl .fl-warning,.fl .fl-banner,.fl .fl-disclosure { padding:7px 9px }
      .fl .fl-list { gap:8px }
      .fl .fl-chip { font-size:11px; padding:2px 6px }
      .fl .fl-field,.fl .fl-clock { min-height:27px; padding:4px 7px }
      .fl .fl-outcome { font-size:12px; min-height:32px }
      .fl .fl-optional { display:none }
      .fl .fl-compact { display:inline }
    }
    @container (max-width:360px) {
      .sheet.fl { padding:10px; gap:7px; font-size:12px }
      .fl .fl-head { padding-left:8px }
      .fl .fl-title { font-size:15px }
      .fl .fl-box { width:17px; height:17px }
      .fl .fl-bottle,.fl .fl-sample { grid-template-columns:17px 1fr auto; column-gap:6px }
      .fl .fl-version { gap:5px }
      .fl .fl-card,.fl .fl-delivery .fl-card { padding:7px 8px }
      .fl .fl-test,.fl .fl-amount { font-size:11px }
      .fl .fl-chip { padding:2px 4px }
      .fl .fl-delivery b { font-size:13px }
      .fl .fl-sample .fl-meta { font-size:11px }
      .fl .fl-small-hide { display:none }
    }
  `);

  const el = (root, name) => root.querySelector(".fl-" + name);
  const flag = (node, name, value) => node.classList.toggle("fl-" + name, value);
  function write(node, text) {
    if (node.textContent !== text) node.textContent = text;
  }
  function type(node, text, t, start, end) {
    write(node, text.slice(0, Math.floor(text.length * Math.max(0, Math.min(1, (t - start) / (end - start))))));
    flag(node, "typing", t >= start && t < end);
  }
  function head(title, detail, badge) {
    return `<div class="fl-head"><div><div class="fl-title">${title}</div><div class="fl-meta">${detail}</div></div><span class="fl-chip fl-badge">${badge}</span></div>`;
  }
  const bottles = [
    ["250 mL · Glass", "Coastal pH · Conductivity", "Clear, colorless"],
    ["500 mL · Plastic", "Turbidity", "Sealed, intact"]
  ];
  const field = `<div class="sheet fl">
    ${head("NI-04-S01", "East Pier · Coastal water", "2 containers")}
    <div class="fl-time"><span>Collection time <span class="fl-small-hide">(UTC)</span></span><span class="fl-clock"><span>16 Oct</span><span class="fl-value">08:15</span></span></div>
    <div class="fl-list">${bottles.map(([size, test, note], i) => `
      <div class="fl-card fl-bottle fl-b${i}">
        <span class="fl-box"></span><b>Container ${i+1}</b><span class="fl-amount">${size}</span>
        <span class="fl-test">${test}</span><span class="fl-field">${note}</span>
      </div>`).join("")}</div>
    <div class="fl-submit fl-action">Collect selected containers</div>
  </div>`;
  function choose(root, i, checked) {
    const row = el(root, "b" + i);
    flag(row, "on", checked);
    flag(el(row, "box"), "checked", checked);
    return row;
  }
  register("selected", {
    html: field,
    steps: [[0,"Set one collection time for East Pier."],[.21,"Select the 250 mL glass bottle."],[.46,"Record its appearance."],[.62,"Select the plastic bottle and add its own note."],[.93,"Both containers share the same time."]],
    render(root, t) {
      type(el(root,"value"), "08:15", t, .1, .22);
      const glass = choose(root, 0, t >= .3);
      const plastic = choose(root, 1, t >= .68);
      type(el(glass,"field"), bottles[0][2], t, .43, .61);
      type(el(plastic,"field"), bottles[1][2], t, .78, .94);
      flag(el(root,"submit"), "disabled", t < .3);
      cursor(root,t,[[.1,".fl-value"],[.3,".fl-b0 .fl-box"],[.43,".fl-b0 .fl-field"],[.68,".fl-b1 .fl-box"],[.78,".fl-b1 .fl-field"]]);
    }
  });
  register("collected", {
    html: field,
    steps: [[0,"Check both condition notes."],[.24,"Confirm both containers together."],[.48,"Avery Chen confirmed collection at 08:17."],[.72,"The sample keeps its original 08:15 collection time."]],
    render(root, t) {
      const confirmed = t >= .34;
      for (let i=0; i<2; i++) {
        const row = choose(root, i, true);
        const note = el(row,"field");
        write(note, confirmed ? bottles[i][2]+" · Collected" : bottles[i][2]);
        note.style.opacity = confirmed ? .45+.55*progress(t,.34,.52) : 1;
      }
      const action = el(root,"submit");
      flag(action,"action",!confirmed);
      flag(action,"outcome",confirmed);
      write(action,confirmed ? "Avery Chen · Confirmed 08:17" : "Collect selected containers");
      write(el(root,"badge"),confirmed ? "2 collected" : "2 containers");
      flag(el(root,"clock"),"focus",t >= .71);
      cursor(root,t,[[.34,".fl-submit"],[.73,".fl-clock"]]);
    }
  });

  const samples = ["East Pier · 250 mL · Glass · Clear, colorless", "Marsh Edge · 250 mL · Glass", "Coastal pH · Round 1"];
  register("receipt", {
    html: `<div class="sheet fl">
      ${head("Confirm tested samples","Coastal pH · Round 1","0 / 3")}
      <div class="fl-track"><i></i></div>
      <div class="fl-list">${samples.map((description, i) => `
        <div class="fl-card fl-sample fl-b${i}">
          <span class="fl-box"></span><b>NI-04-S0${i+1}${i<2 ? '<span class="fl-optional"> / Container 1</span><span class="fl-compact"> · C1</span>' : ''}</b>
          <span class="fl-meta">${description}</span><span class="fl-chip">Received</span>
        </div>`).join("")}</div>
      <div class="fl-warning">Changing this list requires new results and original records.</div>
    </div>`,
    steps: [[0,"Match the East Pier glass bottle to the field note."],[.22,"Select the received sample for pH testing."],[.44,"Add the other two received samples."],[.82,"All three are on the same tested sample list."]],
    render(root, t) {
      const times = [.24,.51,.73];
      const n = times.filter(time => t >= time).length;
      times.forEach((time,i) => choose(root,i,t >= time));
      write(el(root,"badge"),n+" / 3");
      el(root,"track").firstElementChild.style.transform = "scaleX("+times.reduce((sum,at)=>sum+progress(t,at,at+.12)/3,0)+")";
      cursor(root,t,times.map((time,i)=>[time,".fl-b"+i+" .fl-box"]));
    }
  });
  register("delivery", {
    html: `<div class="sheet fl">
      ${head("Offline delivery","Coastal pH · Morgan Lee","3 samples")}
      <div class="fl-banner">Sample list v2 <span class="fl-optional">· NI-04-S01 · NI-04-S02 · NI-04-S03</span><span class="fl-small-hide"> · Round 1</span></div>
      <div class="fl-list fl-delivery">
        <div class="fl-card fl-result">
          <b>Test results</b><span class="fl-chip fl-result-state"></span>
          <span class="fl-meta fl-result-date"></span>
          <span class="fl-action fl-send">Confirm resubmission</span>
        </div>
        <div class="fl-card fl-raw">
          <b>Raw records</b><span class="fl-chip fl-neutral">Not submitted</span>
          <span class="fl-meta">Original records · Separate delivery</span>
          <span class="fl-action">Confirm delivery of raw records</span>
        </div>
      </div>
    </div>`,
    steps: [[0,"Review the returned pH results."],[.2,"Confirm the revised results for the same three samples."],[.41,"Version 3 now awaits lead review."],[.7,"Raw records still need a separate submission."]],
    render(root,t) {
      const sent = t >= .34;
      const status = el(root,"result-state");
      write(status, sent ? "Awaiting lead review" : "Returned");
      flag(status,"wait",sent);
      flag(status,"return",!sent);
      write(el(root,"result-date"),sent ? "v3 · 16 Oct, 15:01 · 3 samples" : "v2 · 16 Oct, 14:38 · 3 samples");
      flag(el(root,"result"),"focus",sent && t < .69);
      flag(el(root,"raw"),"focus",t >= .69);
      status.style.opacity = sent ? .25+.75*progress(t,.34,.49) : 1;
      cursor(root,t,[[.34,".fl-send"],[.71,".fl-raw .fl-chip"]]);
    }
  });
  register("history", {
    html: `<div class="sheet fl">
      ${head("Test results","Coastal pH · Round 1","Awaiting review")}
      <div class="fl-disclosure"><span class="fl-chevron"></span>Submission versions and reviews</div>
      <div class="fl-list fl-drawer">
        <div class="fl-card fl-v3">
          <div class="fl-line"><div class="fl-version"><b>v3</b>15:01 <span class="fl-optional">· Morgan Lee</span></div><span class="fl-chip fl-wait">Pending</span></div>
          <div class="fl-meta">Sample list v2 · 3 samples</div>
          <span>No review decisions yet.</span>
        </div>
        <div class="fl-card fl-v2">
          <div class="fl-line"><div class="fl-version"><b>v2</b>14:38 <span class="fl-optional">· Morgan Lee</span></div><span class="fl-chip fl-return">Returned</span></div>
          <div class="fl-meta">Sample list v2 · 3 samples</div>
          <span>Alex Rivera · Package lead · 14:49</span>
          <span class="fl-feedback">Please verify the sample reference.</span>
        </div>
      </div>
    </div>`,
    steps: [[0,"Open the submission history."],[.28,"Compare two versions of the same sample list."],[.48,"The lead returned v2 to check a sample reference."],[.75,"Version 3 needs a fresh decision."]],
    render(root,t) {
      const open = progress(t,.16,.37);
      el(root,"chevron").style.transform = "rotate("+(-45+90*open)+"deg)";
      el(root,"drawer").style.clipPath = open===1 ? "none" : "inset(0 0 "+((1-open)*100)+"% 0)";
      el(root,"feedback").style.setProperty("--fl-underline",100*progress(t,.48,.66)+"%");
      flag(el(root,"v2"),"focus",t >= .43 && t < .75);
      flag(el(root,"v3"),"focus",t >= .75);
      cursor(root,t,[[.16,".fl-chevron"],[.48,".fl-feedback"],[.76,".fl-v3 .fl-chip"]]);
    }
  });
})();
