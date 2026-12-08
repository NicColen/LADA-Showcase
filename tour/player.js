"use strict";

// Every scene derives its entire visual state from a fraction of its duration.
// A seek, a replay and an ordinary frame all go through the same renderer.
const operations = new Map();
function register(id, operation) { operations.set(id, operation); }
function sceneStyles(css) {
  const style=document.createElement("style");
  style.textContent=css;
  document.head.append(style);
}
function progress(t, start, end) {
  const u=Math.max(0,Math.min(1,(t-start)/(end-start)));
  return u*u*(3-2*u);
}
function cursor(root,t,points,ripples=true) {
  const pointer=root.querySelector(".tracer");
  const next=points.findIndex(([at])=>at>=t);
  const last=points.length-1;
  const i=next<0?last:next;
  const [at,selector]=points[i];
  const origin=root.getBoundingClientRect();
  function center(key) {
    const rect=root.querySelector(key).getBoundingClientRect();
    return [rect.left-origin.left+rect.width/2,rect.top-origin.top+rect.height/2];
  }
  const dest=center(selector);
  const start=i?center(points[i-1][1]):[origin.width*.72,origin.height*.82];
  const u=progress(t,Math.max(i?points[i-1][0]+.025:0,at-.14),at);
  const [x,y]=dest.map((value,k)=>start[k]+(value-start[k])*u);
  pointer.style.transform="translate("+x+"px,"+y+"px)";
  pointer.style.opacity=progress(t,0,.035)*(1-progress(t,points[last][0]+.045,Math.max(.985,points[last][0]+.1)));
  const age=t-(next<0?points[last][0]:i?points[i-1][0]:-1);
  const wave=progress(age,0,.078);
  pointer.firstElementChild.style.opacity=ripples?1-wave:0;
  pointer.firstElementChild.style.transform="scale("+(.15+wave)+")";
  pointer.lastElementChild.style.transform="scale("+(1-.18*(1-progress(age,0,.04)))+")";
}

function createPlayer() {
  // The original screen tour remains available if an offline copy lacks a script.
  if (!all.every(item=>operations.has(item[0]))) return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const stage=get("stage"), slider=get("seek"), playButton=get("play");
  const duration=9, total=all.length*duration;
  const hasReplay=typeof capturedScenes!=="undefined" && all.every(item=>capturedScenes.has(item[0]));
  const preferred=new URL(location.href).searchParams.get("mode");
  let format=reduce.matches || preferred==="screens" ? "screens" : preferred==="animation" || !hasReplay ? "animate" : "replay";
  let active=format!=="screens", playing=active, time=0, mounted=-1, lastTick=null, frame=0;
  const operation=()=> (format==="replay"?capturedScenes:operations).get(all[mounted][0]);
  let visible=true, previousBeat=-1;
  const clock=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
  const indexAt=s=>Math.min(all.length-1,Math.floor(s/duration));
  const pointer='<div class="tracer" aria-hidden="true"><i></i><svg width="24" height="28" viewBox="0 0 24 28" fill="#123c35" stroke="white" stroke-width="1.8" stroke-linejoin="round"><path d="M3 2l18 13-8 .8 4.4 8-4.7 2.2-4-8L3 23Z"/></svg></div>';
  slider.max=total;
  get("replay").hidden=!hasReplay;
  get("modes").hidden=false;
  function setMode() {
    get("player").hidden=!active;
    canvas.hidden=active;
    for (const name of ["replay","animate","screens"]) get(name).setAttribute("aria-pressed",String(name===format));
    get("player").classList.toggle("captured",format==="replay");
  }
  function buttonState() {
    const label=playing?"Pause tour":time>=total?"Replay tour":"Play tour";
    playButton.title=label;
    playButton.setAttribute("aria-label",label);
    get("glyph").setAttribute("d",playing?"M4 3h4v14H4zM12 3h4v14h-4z":"M5 2L18 10 5 18Z");
  }
  function render() {
    const op=operation();
    const t=Math.min(1,Math.max(0,time/duration-mounted));
    op.render(stage,t);
    if (format==="replay" && t>.62 && mounted+1<all.length) capturedScenes.get(all[mounted+1][0]).prepare();
    let beat=0;
    while (beat+1<op.steps.length && op.steps[beat+1][0]<=t) beat++;
    if (beat!==previousBeat) {
      previousBeat=beat;
      get("beat").textContent=(beat+1)+" / "+op.steps.length;
      get("line").textContent=op.steps[beat][1].replace(/\.$/,"");
    }
    const value=(Math.floor(time*10)/10).toFixed(1);
    if (slider.dataset.last!==value) {
      slider.dataset.last=value;
      slider.value=value;
      slider.style.setProperty("--played",100*time/total+"%");
      const position=clock(time)+" / "+clock(total);
      get("elapsed").textContent=position;
      slider.setAttribute("aria-valuetext",all[mounted][1]+", "+position);
    }
  }
  function mount(index,fromPlayer) {
    if (!fromPlayer) {
      time=index*duration;
      lastTick=null;
      delete stage.dataset.selected;
    }
    if (mounted!==index) {
      mounted=index;
      previousBeat=-1;
      delete stage.dataset.selected;
      delete stage.dataset.waiting;
      stage.innerHTML=operation().html+pointer;
      stage.setAttribute("aria-label",all[index][1]+(format==="replay"?" screen replay":" simulation"));
    }
    render();
    buttonState();
  }
  function move(seconds) {
    time=Math.min(total,Math.max(0,seconds));
    const index=indexAt(time);
    if (index!==mounted) show(all[index],true,true);
    else render();
  }
  function tick(now) {
    frame=0;
    if (!playing || !visible || document.hidden) return;
    if (lastTick===null || stage.dataset.waiting) lastTick=now;
    // Limit DOM updates on high-refresh screens. Long stalls never skip a scene.
    if (now-lastTick>=1000/30-1) {
      move(time+Math.min(200,now-lastTick)*Number(get("speed").value)/1000);
      lastTick=now;
    }
    if (time>=total) pause();
    else frame=requestAnimationFrame(tick);
  }
  function schedule() {
    lastTick=null;
    if (frame) cancelAnimationFrame(frame);
    frame=playing && active && visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function pause() { playing=false; schedule(); buttonState(); }
  function play() {
    if (!active) return;
    if (stage.dataset.selected) previousBeat=-1;
    delete stage.dataset.selected;
    if (time>=total) move(0);
    playing=true;
    buttonState();
    schedule();
  }
  function mode(next) {
    if (next===format) return;
    pause();
    format=next;
    active=format!=="screens";
    mounted=-1;
    stage.replaceChildren();
    delete stage.dataset.waiting;
    const url=new URL(location.href);
    if (next==="replay") url.searchParams.delete("mode");
    else url.searchParams.set("mode",next==="animate"?"animation":"screens");
    if (location.protocol!=="file:") history.replaceState(null,"",url);
    setMode();
    show(scene,false);
    if (active) play();
  }
  for (const name of ["replay","animate","screens"]) get(name).onclick=()=>mode(name);
  playButton.onclick=()=>playing?pause():play();
  get("again").onclick=()=>{
    delete stage.dataset.selected;
    move(mounted*duration);
    play();
  };
  slider.addEventListener("input",()=>{
    pause();
    delete stage.dataset.selected;
    move(Number(slider.value));
    buttonState();
  });
  slider.addEventListener("pointerdown",pause);
  function choose(event) {
    const target=event.target.closest("[data-individual]");
    if (!target) return;
    pause();
    stage.dataset.selected=target.dataset.individual;
    if (scene[0]==="view-b") individual=Number(target.dataset.individual);
    move((mounted+1)*duration-.05);
    get("line").textContent="Bird "+target.dataset.individual+" selected. Inspect its position and box size";
  }
  stage.addEventListener("click",choose);
  stage.addEventListener("focusin",event=>{
    if (event.target.closest("[data-individual]")) pause();
  });
  stage.addEventListener("keydown",event=>{
    if (event.target.closest("[data-individual]") && ["Enter"," "].includes(event.key)) {
      event.preventDefault();
      choose(event);
    }
  });
  document.addEventListener("visibilitychange",schedule);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      schedule();
    }).observe(get("player"));
  }
  reduce.addEventListener("change",()=>{ if (reduce.matches) pause(); });
  setMode();
  schedule();
  return {get active(){ return active; }, get format(){ return format; },
    get focus(){ return operation().focus; }, mount, play, pause};
}
