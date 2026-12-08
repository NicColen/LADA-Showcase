"use strict";

// Only the captured interface is drawn on the canvas. The pointer, camera
// and captions are playback aids. No application endpoints are involved.
const capturedScenes=new Map();
if (typeof captures!=="undefined") {
  const reels=new Map();
  function loadReel(name) {
    if (reels.has(name)) return reels.get(name);
    const image=new Image();
    image.decoding="async";
    image.src="actual/"+name+".webp";
    reels.set(name,image);
    if (reels.size>3) reels.delete(reels.keys().next().value);
    return image;
  }

  // Each tile is an unscaled 64px square from a browser capture. A seek
  // always resolves against the scene's first frame, never the current one.
  function drawFrame(canvas,image,frames,index) {
    if (canvas.dataset.frame===String(index)) return;
    const tile=64, columns=Math.ceil(canvas.width/tile), across=image.naturalWidth/tile;
    const ctx=canvas.getContext("2d",{alpha:false});
    const order=frames[0].slice();
    const diff=frames[index];
    if (index && !diff.full) for(let j=0;j<diff.length;j+=2) order[diff[j]]=diff[j+1];
    (diff.full||order).forEach((n,i)=>{
      ctx.drawImage(image,(n%across)*tile,Math.floor(n/across)*tile,tile,tile,
        (i%columns)*tile,Math.floor(i/columns)*tile,tile,tile);
    });
    canvas.dataset.frame=index;
  }

  function camera(cue,sw,sh,w,h,showFlock) {
    const [x,y,width,height]=cue.focus;
    const [px,py]=cue.pointer;
    const clamp=(a,lo,hi)=>Math.max(lo,Math.min(a,hi));
    const fit=Math.min(sw/(width+44),sh/(height+40));
    const broad=width>w*.82 && height>h*.65;
    // Portrait captures occupy a centered phone-width column. For a wide
    // desktop table on a phone, keep the active cell in the readable area.
    let scale=w<500?Math.min(1.22,sw/w,Math.max(.82,sh/(height+30))):
      Math.min(1.22,Math.max(fit,Math.min(sw/w,sh/h),sw<550 && !broad && !showFlock ? .70 : 0));
    if (broad && w>=500) scale=Math.min(sw/w,sh/h);
    const axis=(size,screen,center,point)=>{
      const extent=size*scale;
      if (extent<=screen) return (screen-extent)/2;
      const margin=Math.min(54,screen*.17);
      const preferred=clamp(screen/2-center*scale,margin-point*scale,screen-margin-point*scale);
      return clamp(preferred,screen-extent,0);
    };
    return [axis(w,sw,x+width/2,px),axis(h,sh,y+height/2,py),scale,px,py];
  }

  const birds=[[182,601,179,122],[386,547,154,106],[609,580,181,126]];
  const hotspots=birds.map(([x,y,w,h],i)=>'<button class="capture-bird" data-individual="'+(i+1)+
    '" aria-label="Select bird '+(i+1)+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px"></button>').join("");
  for (const [key,record] of Object.entries(captures)) {
    const {width:w,height:h,cues,frames,reel}=record;
    const steps=cues.filter((cue,i)=>!i||cue.caption!==cues[i-1].caption).map(cue=>[cue.at,cue.caption]);
    const prepare=()=>loadReel(reel);
    const op={
      prepare, steps, focus:cues[0].focus,
      html:'<div class="capture-window"><div class="capture-page" style="width:'+w+'px;height:'+h+'px">'+
        '<canvas width="'+w+'" height="'+h+'" role="img"></canvas>'+(key==="view-b"?hotspots:"")+
        '</div><span class="capture-loading" role="status">Loading LAMS screen…</span></div>',
      render(root,t) {
        const surface=root.querySelector(".capture-page"), canvas=surface.querySelector("canvas");
        const image=prepare();
        if (!image.complete || !image.naturalWidth) {
          surface.time=t;
          if (!surface.pending) {
            surface.pending=true;
            root.dataset.waiting="true";
            get("inspect").disabled=true;
            const ready=()=>{
              if (!surface.isConnected) return;
              if (image.naturalWidth) op.render(root,surface.time);
              else {
                movie?.pause();
                reels.delete(reel);
                root.querySelector(".capture-loading").textContent="Screen unavailable. Choose Animation or Screens to continue.";
              }
            };
            if (image.complete) queueMicrotask(ready);
            else {
              image.addEventListener("load",ready,{once:true});
              image.addEventListener("error",ready,{once:true});
            }
          }
          return;
        }
        if (!canvas.hasAttribute("data-frame")) {
          delete root.dataset.waiting;
          root.querySelector(".capture-loading").hidden=true;
          get("inspect").disabled=false;
        }
        let i=0;
        while (i+1<cues.length && cues[i+1].at<=t) i++;
        const cue=cues[i], next=cues[i+1]||cue;
        const chosen=Number(root.dataset.selected);
        const index=chosen && key==="view-b"?[11,12,10][chosen-1]:cue.frame;
        drawFrame(canvas,image,frames,index);
        op.focus=cue.focus;
        canvas.setAttribute("aria-label",chosen?"Individual "+chosen+" selected":cue.caption);
        const sw=root.clientWidth,sh=root.clientHeight;
        const view=step=>camera(step,sw,sh,w,h,key==="view-b" && step.at>=.64);
        const a=view(cue),b=view(next);
        const gap=next.at-cue.at;
        const u=gap?progress(t,next.at-Math.min(gap*.75,.105),next.at):0;
        const [left,top,scale,px,py]=a.map((v,j)=>v+(b[j]-v)*u);
        surface.style.transform="translate("+left+"px,"+top+"px) scale("+scale+")";
        const trace=root.querySelector(".tracer");
        trace.style.transform="translate("+(left+px*scale)+"px,"+(top+py*scale)+"px)";
        trace.style.opacity=chosen?0:progress(t,0,.035)*(1-progress(t,.94,1));
        const pulse=progress(t-cue.at,0,.068);
        trace.firstElementChild.style.opacity=cue.click?1-pulse:0;
        trace.firstElementChild.style.transform="scale("+(.1+pulse)+")";
        if (key==="view-b") {
          const active=chosen || (index===11?1:index===12?2:index>=1?3:2);
          surface.querySelectorAll("button").forEach((el,j)=>{
            el.setAttribute("aria-pressed",String(j+1===active));
            el.tabIndex=cue.at>=.54?0:-1;
          });
        }
      }
    };
    capturedScenes.set(key,op);
  }
}
