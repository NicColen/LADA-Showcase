(function () {
  "use strict";

  // Both views reuse the same hand-drawn shore and the same two foreground birds.
  // The wider view shows a third bird beyond the right edge of the first crop.
  function shore() {
    let seed=27545;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    let water="", reeds="";
    for (let i=0;i<200;i++) {
      const x=Math.round(random()*1300)-25, y=Math.round(40+random()*517);
      water+=`<path d="M${x} ${y}h${Math.round(9+random()*78)}" stroke="${i%3?"#fffce5":"#508689"}" opacity=".29"/>`;
    }
    for (const [x,y] of [[0,565],[1280,554],[1162,587],[71,607]]) {
      for (let i=0;i<13;i++) {
        const base=Math.round(x+random()*86-43), dx=Math.round(random()*90-45);
        reeds+=`<path d="M${base} ${y}l${dx} -${Math.round(random()*75+26)}L${base+11} ${y+1}Z" fill="${["#486b55","#76846b","#7a8661","#cab685"][i%4]}" opacity=".72"/>`;
      }
    }
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <linearGradient id="flock-water" x2="0" y2="1"><stop stop-color="#77adaf"/><stop offset=".33" stop-color="#add1ce"/><stop offset=".75" stop-color="#cfddd0"/><stop offset="1" stop-color="#e2d5b7"/></linearGradient>
      <linearGradient id="flock-chest" x2=".25" y2="1"><stop stop-color="#fff9e8"/><stop offset=".7" stop-color="#fffbea"/><stop offset="1" stop-color="#c4c3aa"/></linearGradient>
      <linearGradient id="flock-wing" x2=".9" y2=".6"><stop stop-color="#3b3d35"/><stop offset="1" stop-color="#8d7855"/></linearGradient>
      <g id="flock-bird">
        <g fill="#516d67"><ellipse cx="142" cy="189" rx="119" ry="6" opacity=".19"/><ellipse cx="135" cy="189" rx="71" ry="3" opacity=".5"/></g>
        <g stroke-linejoin="round" stroke-linecap="round" fill="none">
        <path d="M114 114l-12 30 22 42 12 3m-12-3-11 3" stroke="#504c35" stroke-width="4.2"/>
        <path d="M138 114l4 29 30 44 16 1m-16-1-10 3" stroke="#69613c" stroke-width="4.7"/>
        <path d="M143 145l29 41" stroke="#b6a470" stroke-width="1.6"/></g>
        <path fill="#403f36" d="M96 66L1 84l34 13 56-1z"/>
        <path fill="url(#flock-chest)" d="M8 87L68 71 135 51Q177 47 188 24Q203 0 227 14Q246 23 243 39L231 55C219 70 222 95 184 119Q119 151 54 101Z"/>
        <path fill="#806c50" d="M13 86L92 56Q168 44 188 22Q204 1 229 15Q241 22 243 32Q211 17 186 43Q204 33 230 36L216 52Q193 56 184 77L176 95Q165 75 155 75L57 95Z"/>
        <path fill="#b39873" d="M190 58Q212 64 234 48Q223 63 215 82L197 93 185 85L182 99 175 92Z"/>
        <path fill="#322e26" d="M191 42L213 32 244 34 288 44 244 41 229 38 210 38Z"/>
        <path fill="#fcf5df" d="M188 38Q216 14 241 30Q214 24 188 38"/>
        <circle cx="221" cy="32" r="6.3" fill="#e4c995"/><circle cx="221" cy="32" r="5.2" fill="#15241f"/><circle cx="223" cy="30" r="1.6" fill="#fff"/>
        <path fill="url(#flock-wing)" d="M13 86Q92 38 148 54Q181 64 152 87Q112 108 13 86Z"/>
        <g fill="none" stroke-linecap="round" stroke="#c4a776" stroke-width="2"><path d="M36 85L85 72M54 89L108 74M76 92L129 79M99 94L145 82M61 73L105 61M123 61q9 6 14 2M137 69q6 4 10 2M109 70q8 4 12 2"/></g>
        <path fill="none" stroke="#f7f7d9" stroke-width="2.8" stroke-linecap="round" d="M61 190h40m31 2h43m13-5h22m-182 8h48"/>
      </g>
      <g id="flock-shore">
      <path fill="url(#flock-water)" d="M0 0H1280V620H0Z"/>
      <path fill="#678e8b" d="M0 0h1280v31Q942 36 850 27Q685 48 475 42Q184 26 0 55Z"/>
      <path fill="#86b8b6" d="M0 46L502 80 182 111 0 104Z"/>
      <path fill="#dfd3b5" d="M1280 45L787 89 1165 98 937 119 1280 118Z"/>
      <path fill="#8cb4aa" opacity=".52" d="M0 301l542 26L0 403ZM1280 261L878 288l402 8Z"/>
      <path fill="#cabea1" d="M0 471l355 40-93 10 447 37L1280 506v114H0Z"/>
      <path fill="#a6bfb0" d="M0 497l439 58-258-13L0 552ZM1280 450l-175 40-365 50 270 5 270-36Z"/>
<g stroke-width="2.5" stroke-linecap="round">${water}</g>
<use href="#flock-bird" transform="translate(100 235) scale(1.03)"/>
<use href="#flock-bird" transform="translate(452 141) scale(.89)"/>
<use href="#flock-bird" transform="translate(1142 202) scale(-1.045 1.045)"/>
${reeds}</g></defs></svg>`;
  }
  const art=shore();
  const crop=wide=>`<svg aria-hidden="true" viewBox="${wide?"0 0 1280 620":"0 92 810 392"}"><use href="#flock-shore"/></svg>`;
  const previews=`<div class="bird-previews">${[false,true].map(wide=>`<div class="bird-preview">${crop(wide)}<span>${wide?"B":"A"}</span></div>`).join("")}</div>`;

  sceneStyles(`
    .sheet.bird { position:relative; gap:clamp(9px,2cqi,14px); padding:clamp(12px,3cqi,20px); overflow:hidden; font-size:14px; line-height:1.35; font-variant-numeric:tabular-nums }
    .bird .sheet-head { gap:6px }
    .bird .sheet-title { letter-spacing:-.02em; font-size:clamp(16px,3cqi,19px); line-height:1.22 }
    .bird .sheet-sub { margin-top:3px; color:#536e66 }
    .bird .bird-chip { color:#165e49; border-radius:6px; background:#e4f2ea; padding:5px 9px; font-size:12px; font-weight:650; white-space:nowrap; flex:none }
    .bird .bird-pending { background:#fcf1d8; color:#825610 }
    .bird-tabs { display:flex; align-items:center; gap:6px }
    .bird-tabs span,.bird-add { padding:6px 10px; font-size:13px; font-weight:550; background:white; border:1px solid #c5dbcf; border-radius:7px; color:#3c6557 }
    .bird-tabs .bird-on,.bird-add.bird-on { background:#16644e; border-color:#16644e; color:white }
    .bird-stack { display:flex; flex-direction:column; gap:10px; flex:1; min-height:0; overflow:hidden }
    .bird-entry { display:flex; flex-direction:column; gap:8px; flex:1; min-height:0; overflow:hidden; justify-content:center; border:1px solid #caddd2; border-radius:10px; padding:9px 14px }
    .bird-entry.bird-open { border-color:#79ad96; background:#f5faf7 }
    .bird-entry strong { display:block; font-weight:680; font-size:16px }
    .bird-entry i { display:block; color:#537068; font-size:13px; margin-top:3px }
    .bird-entry .sheet-head { align-items:flex-start }
    .bird-meta { border-top:1px solid #dde9e2; padding-top:9px; display:flex; align-items:center; justify-content:space-between; gap:5px; font-size:13px }
    .bird-link { color:#106349; font-weight:650; text-decoration:underline; text-underline-offset:3px; white-space:nowrap }
    .bird-previews { display:flex; gap:9px; justify-content:center; min-height:0 }
    .bird-preview { position:relative; flex:1; max-width:270px; border-radius:6px; overflow:hidden; background:#d6e6df }
    .bird-preview svg { display:block; width:100%; height:100% }
    .bird-preview span { position:absolute; inset:5px auto auto 5px; font-size:11px; font-weight:650; min-width:18px; padding:2px 4px; background:#103c34d9; text-align:center; color:white; border-radius:4px }
    .bird-stack .bird-previews { flex:none; overflow:hidden }
    .bird-count { display:flex; align-items:stretch; gap:18px; flex:1; min-height:0 }
    .bird-count .bird-previews { flex-direction:column; flex:0 0 39%; justify-content:center }
    .bird-count .bird-preview { flex:0 1 auto; aspect-ratio:1280/620; width:100%; align-self:center }
    .bird-form { display:flex; flex-direction:column; justify-content:center; gap:14px; flex:1; min-width:0 }
    .bird-input { font-size:13px; color:#305347; font-weight:650 }
    .bird-value { background:white; border:1px solid #c1d8cb; font-size:14px; font-weight:400; color:#153e33; border-radius:6px; padding:9px 11px; min-height:38px; margin-top:5px }
    .bird-number { width:35%; min-width:62px }
    .bird-note { min-height:78px }
    .bird-writing { border-color:#2b8063; box-shadow:0 0 0 2px #bfe4d0 }
    .bird-writing:after { content:""; display:inline-block; height:1em; border-right:1.5px solid #137157; vertical-align:text-bottom }
    .bird-submit { padding:10px 12px; font-weight:650; background:#17684f; color:white; border-radius:7px; text-align:center; font-size:13px }
    .bird-submit.bird-pending { background:#fbf0d8; color:#80520a }
    .bird-toolbar { display:flex; align-items:center; justify-content:space-between; gap:5px; font-size:13px; font-weight:600 }
    .bird-slots { display:flex; align-items:center; gap:5px }
    .bird-slot { display:grid; place-items:center; width:29px; height:29px; background:#eff6f1; color:#225943; border-radius:6px; border:1px solid #acc9b8 }
    .bird-slot.bird-on { background:#206347; color:white; border-color:#206347 }
    .bird-gallery { display:grid; place-items:center; flex:1; min-height:0; background:#eaf1ec; border-radius:9px; overflow:hidden; container-type:size }
    .stage[data-selected] .tracer { visibility:hidden }
    .bird-photo { position:relative; width:min(100cqw,206.45cqh); aspect-ratio:1280/620 }
    .bird-photo svg { width:100%; height:100%; display:block }
    .bird-area { position:absolute; background:none; border:none; padding:0; min-width:0; min-height:0; cursor:pointer; touch-action:manipulation; border-radius:2px; color:#186c49 }
    .bird-area:hover,.bird-area:focus-visible { outline:2px solid #fff; box-shadow:0 0 0 4px #16634f; outline-offset:0; background:#e6fcf12e }
    .bird-box { position:absolute; display:block; top:0; left:0; border:2px solid currentColor; background:#3071460c }
    .bird-box.bird-edit { color:#9d570b; border-color:#ffcc62; outline:1px solid #8f5209; background:#e9a32e1a }
    .bird-box.bird-edit:before,.bird-box.bird-edit:after { content:""; position:absolute; width:6px; height:6px; background:#fff6dc; border:1px solid #79470d; border-radius:50%; transform:translate(-50%,-50%) }
    .bird-box.bird-edit:before { left:0; top:0 }
    .bird-box.bird-edit:after { top:100%; left:100% }
    .bird-id { position:absolute; top:0; left:0; transform:translate(-2px,-115%); font-size:12px; font-weight:650; line-height:17px; border-radius:3px; padding:0 5px; color:white; background:#195b41 }
    .bird-edit .bird-id { background:#8e530e }
    .bird-box .bird-tip { position:absolute; width:2px; height:2px; bottom:-2px; right:-2px }
    .bird-reading { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:13px; color:#46665e; min-height:26px }
    .bird-reading b { color:#174e3c; font-weight:650 }
    .bird-coords { display:flex; gap:12px; font:12px/1.35 ui-monospace,monospace }
    @container(max-width:560px) {
      .bird-tabs span,.bird-add { font-size:12px; padding:5px 7px }
      .bird-entry { padding:10px; gap:6px }
      .bird-entry strong { font-size:14px }
      .bird .bird-chip { padding:4px 6px; font-size:12px }
      .bird-meta { font-size:12px; padding-top:6px }
      .bird-entry i { font-size:12px }
      .bird-count { flex-direction:column; gap:9px }
      .bird-count .bird-previews { flex-direction:row; flex:1; max-height:98px }
      .bird-count .bird-preview { flex:1; width:auto; height:100%; max-width:none; aspect-ratio:auto }
      .bird-form { gap:8px; flex:none }
      .bird-value { padding:6px 8px; min-height:32px; margin-top:3px; font-size:13px }
      .bird-note { min-height:55px }
      .bird-submit { padding:8px 10px }
      .bird-coords { gap:7px }
      .bird-reading .bird-origin { display:none }
      .bird-id { font-size:11px; line-height:15px; padding:0 4px }
    }
    @container(max-width:380px) {
      .bird .sheet-head .sheet-title { font-size:15px }
      .bird .bird-extras { display:none }
      .bird-entry .sheet-head { gap:4px }
      .bird-tabs span { padding:5px 6px }
      .bird-source { font-size:12px }
      .bird-slots { gap:4px }
      .bird-slot { width:24px; height:25px }
      .bird-number { min-height:31px }
      .bird-reading { font-size:12px }
      .bird-count .bird-previews { max-height:72px }
      .bird-count .bird-preview { max-width:49% }
    }
  `);

  const card=(name,latin,site,first)=>`
    <div class="bird-entry">
      <div class="sheet-head">
        <div><strong>${name}</strong><i>${latin}</i></div><span class="bird-chip bird-pending">Pending</span>
      </div>
      <div class="bird-meta"><span>${site}</span><span class="bird-link">View records</span></div>
      ${first?previews:""}
    </div>`;
  register("queue", {
    html:`<div class="sheet bird">${art}
      <div class="sheet-head"><div><div class="sheet-title">Identification review</div><div class="sheet-sub">North Inlet Survey · Birds</div></div><span class="bird-chip bird-total">5 items</span></div>
      <div class="bird-tabs"><span>All 5</span><span>Pending 3</span><span>Approved 2</span></div>
      <div class="bird-stack">${card("Common Sandpiper","Actitis hypoleucos","Low tide at North Inlet",true)}
        ${card("Little Egret","Egretta garzetta","Salt marsh transect",false)}</div>
    </div>`,
    steps:[[0,"Filter the identification queue"],[.2,"Find the pending sandpiper record"],[.5,"Open the low-tide observation"],[.78,"Compare the two views of the flock"]],
    render(root,t) {
      const filtered=t>=.2, opening=progress(t,.5,.72);
      const [all,pending]=root.querySelectorAll(".bird-tabs span");
      all.classList.toggle("bird-on",!filtered);
      pending.classList.toggle("bird-on",filtered);
      root.querySelector(".bird-total").textContent=filtered?"3 items":"5 items";
      const [first,second]=root.querySelectorAll(".bird-entry");
      first.classList.toggle("bird-open",t>=.48);
      second.style.flexGrow=1-opening;
      second.style.opacity=1-opening;
      second.style.paddingBlock=9*(1-opening)+"px";
      second.style.borderWidth=opening===1?"0":"1px";
      const stack=root.querySelector(".bird-stack");
      stack.style.gap=(1-opening)*10+"px";
      stack.style.transform=`translateY(${Math.sin(progress(t,.2,.36)*Math.PI)*6}px)`;
      const pair=first.querySelector(".bird-previews");
      pair.style.height=opening*45+"%";
      pair.style.opacity=opening;
      pair.style.marginTop=-(1-opening)*8+"px";
      cursor(root,t,[[.2,".bird-tabs span:nth-child(2)"],[.5,".bird-entry:first-child .bird-link"],[.8,".bird-preview:last-child"]]);
    }
  });

  const note="Two views of the same flock. Three birds in total.";
  register("count", {
    html:`<div class="sheet bird">${art}
      <div class="sheet-head"><div><div class="sheet-title">Count correction</div><div class="sheet-sub">Common Sandpiper</div></div><span class="bird-chip">5 recorded</span></div>
      <div class="bird-count">${previews}
        <div class="bird-form">
          <div class="bird-input">Proposed count<div class="bird-value bird-number"></div></div>
          <div class="bird-input">Notes<div class="bird-value bird-note"></div></div>
          <div class="bird-submit"></div>
        </div>
      </div>
    </div>`,
    steps:[[0,"Check both views of the same flock"],[.16,"Enter three birds in the proposed count"],[.37,"Explain why the images overlap"],[.83,"Send the correction for review"]],
    render(root,t) {
      const number=root.querySelector(".bird-number"), notes=root.querySelector(".bird-note"), submit=root.querySelector(".bird-submit");
      number.classList.toggle("bird-writing",t>=.16&&t<.37);
      number.textContent=t>=.24?"3":"";
      notes.classList.toggle("bird-writing",t>=.37&&t<.83);
      notes.textContent=note.slice(0,Math.max(0,Math.floor((t-.38)/.37*note.length)));
      submit.textContent=t>=.83?"3 birds · Pending review":"Submit count correction";
      submit.classList.toggle("bird-pending",t>=.83);
      cursor(root,t,[[.16,".bird-number"],[.37,".bird-note"],[.83,".bird-submit"]]);
    }
  });

  // Pixel coordinates of the original annotation editor. View A starts 92 px lower.
  const boxes=[[92,229,311,212],[446,136,268,184],[834,197,314,218]];
  function editor(wide) {
    const W=wide?1280:810, H=wide?620:392;
    const regions=boxes.slice(0,wide?3:2).map(([x,y,w,h])=>[x,wide?y:y-92,w,h]);
    const windows=wide?[[.12,.27],[.38,.53],[.64,.79]]:[[.15,.4],[.57,.83]];
    const areas=regions.map(([x,y,w,h],i)=>`
      <span class="bird-area" role="button" tabindex="0" data-individual="${i+1}" aria-label="Select bird ${i+1}"
        style="left:${100*x/W}%;top:${100*y/H}%;width:${100*w/W}%;height:${100*h/H}%">
        <span class="bird-box"><span class="bird-id">${i+1}</span><span class="bird-tip"></span></span>
      </span>`).join("");
    return {
      html:`<div class="sheet bird">${art}
        <div class="sheet-head"><div class="sheet-title">Common Sandpiper</div><span class="bird-chip">3 birds<span class="bird-extras"> recorded</span></span></div>
        <div class="bird-toolbar"><span class="bird-source">View ${wide?"B":"A"}<span class="bird-extras"> · Low tide</span></span>
          <div class="bird-slots">${regions.map((_,i)=>`<span class="bird-slot">${i+1}</span>`).join("")}</div>
          <span class="bird-add">+ Add individual</span>
        </div>
        <div class="bird-gallery"><div class="bird-photo" style="aspect-ratio:${W}/${H}">${crop(wide)}${areas}</div></div>
        <div class="bird-reading"><b></b><div class="bird-coords"><span class="bird-origin"></span><span class="bird-size"></span></div></div>
      </div>`,
      steps:wide?
        [[0,"Draw the first box in the wider view"],[.3,"Mark the second bird"],[.56,"Add the bird facing left"],[.86,"Select the middle bird to inspect its box"]]:
        [[0,"Draw a box around the first bird"],[.43,"Add the second visible bird"],[.84,"Keep the field count at three birds"]],
      render(root,t) {
        const chosen=Number(root.dataset.selected)||0;
        const areas=root.querySelectorAll(".bird-area"), slots=root.querySelectorAll(".bird-slot");
        const add=root.querySelector(".bird-add");
        const done=windows.filter(([,end])=>t>=end).length;
        const active=chosen||(wide&&t>=.88?2:windows.filter(([start])=>t>=start-.07).length);
        add.classList.toggle("bird-on",windows.some(([start])=>t>=start-.07&&t<start));
        areas.forEach((area,i)=>{
          const [start,end]=windows[i], fraction=progress(t,start,end);
          const box=area.querySelector(".bird-box"), edit=active===i+1;
          area.setAttribute("aria-pressed",String(edit));
          box.style.visibility=fraction>0?"visible":"hidden";
          box.style.width=box.style.height=fraction*100+"%";
          box.classList.toggle("bird-edit",edit);
          box.querySelector(".bird-id").style.visibility=fraction>.2?"visible":"hidden";
          slots[i].style.visibility=t>=start-.07?"visible":"hidden";
          slots[i].classList.toggle("bird-on",edit);
        });
        root.querySelector(".bird-reading b").textContent=done+" "+(done===1?"box":"boxes")+" in view";
        const [x,y,w,h]=regions[active-1]||[0,0,0,0];
        const fraction=active?progress(t,...windows[active-1]):0;
        root.querySelector(".bird-origin").textContent=fraction?`X ${x}  Y ${y}`:"";
        root.querySelector(".bird-size").textContent=fraction?`${Math.round(w*fraction)} × ${Math.round(h*fraction)} px`:"";
        if (chosen) return;
        const stops=windows.flatMap(([start,end],i)=>{
          const tip=`[data-individual="${i+1}"] .bird-tip`;
          return [[start-.07,".bird-add"],[start,tip],[end,tip]];
        });
        if (wide) stops.push([.88,'[data-individual="2"]']);
        cursor(root,t,stops,false);
      }
    };
  }
  register("view-a",editor(false));
  register("view-b",editor(true));
})();
