import{C as e,S as t,a as n,i as r,l as i,m as a,n as o,o as s,p as c,w as l,y as u}from"./shell-LPiMUFbt.js";import{r as d}from"./components-BY4wtZbB.js";s(`process`);var f=document.getElementById(`main`),p=[`one`,`two`,`three`,`four`,`five`,`six`],m=[`teal`,``,``,`warm`,`warm`,``],h={1:{h:`Where they turn up`,p:`Fields, fence lines, barns and back rows. Every one of these was photographed where it stood before it was moved.`,keys:t.wrecks_extra,alt:`A wreck where it was found`},3:{h:`Measured, then remade`,p:`Original parts go back on wherever they measure in tolerance. The rest is made again to the factory drawing.`,keys:[`work_043`,`work_020`,`detail_032`,`detail_017`,`detail_013`,`detail_020`],alt:`Parts and details on the bench`,tall:!1},5:{h:`The small things`,p:`Lamps, badges, wheels and switches. Each one stripped, cleaned, re-plated or remade before it goes back on.`,keys:[`detail_001`,`detail_002`,`detail_004`,`detail_005`,`detail_006`,`detail_010`,`detail_012`,`wirewheel`,`detail_027`,`detail_030`,`detail_034`],alt:`Restored detail`,tall:!0}};f.innerHTML=`
${d({key:`sparks`,grade:`warm`,k:`How it’s made`,title:`Six chapters, every car`,lede:`From the field to the road takes about ${a(i.avgHours)} hours and ${a(i.partsPerCar)} numbered parts. This is the order it always happens in.`,alt:`Sparks from a grinder in a dark workshop`,extra:`<nav class="toc" aria-label="Chapters">${u.map((e,t)=>`<a class="chip" style="display:inline-flex;align-items:center" href="#stage-${e.n}">${t+1}. ${c(e.name)}</a>`).join(``)}</nav>`})}
${u.map((e,t)=>`
<section class="stage" id="stage-${e.n}" aria-labelledby="st-${e.n}">
  <div class="stage__pin">
    <div class="stage__imgs ${m[t]?`grade-${m[t]}`:``}">
      ${e.photos.map((t,n)=>r(t,{size:`md`,alt:`${e.name}, photo ${n+1}`})).join(``)}
    </div>
    <div class="stage__shade" aria-hidden="true"></div>
    <p class="stage__count" aria-hidden="true">Chapter ${e.n} of 6</p>
    <div class="stage__copy wrap">
      <p class="stage__k"><span>Chapter ${p[t]}</span><span>Runtime ${c(e.hours)}</span></p>
      <h2 class="stage__t" id="st-${e.n}">${c(e.name)}</h2>
      <p class="stage__line">${c(e.line)}</p>
      <p class="stage__detail">${c(e.detail)}</p>
    </div>
  </div>
  <div class="stage__space" aria-hidden="true"></div>
</section>
${h[e.n]?`
<section class="stage-extra" aria-labelledby="ex-${e.n}">
  <div class="wrap row-head"><div><h3 class="h3" id="ex-${e.n}">${h[e.n].h}</h3><p class="small" style="margin-top:10px;max-width:56ch">${h[e.n].p}</p></div></div>
  <div class="reel ${h[e.n].tall?`reel--tall`:``}" tabindex="0" aria-label="${c(h[e.n].h)} photos">
    ${h[e.n].keys.map(t=>r(t,{alt:h[e.n].alt,lb:`ex${e.n}`,cap:h[e.n].alt})).join(``)}
  </div>
</section>`:``}`).join(``)}

<section class="section" aria-labelledby="pc-h">
  <div class="wrap" style="display:grid;gap:22px;justify-items:start">
    <h2 class="h2" id="pc-h" style="max-width:16ch">Every car leaves with its own book.</h2>
    <p class="lede">A bound copy of every photograph and log entry from its rebuild, from the first frame in the field to the last road mile.</p>
    <div class="acts" style="margin-top:8px"><a class="btn btn--play" href="builds.html">Watch the episodes</a><a class="btn btn--ghost" href="sell.html">Sell us a wreck</a></div>
  </div>
</section>`,o(f),n?f.querySelectorAll(`.stage__imgs .ph`).forEach((e,t)=>{t%3&&(e.style.display=`none`)}):(f.querySelectorAll(`.stage`).forEach(e=>{let t=[...e.querySelectorAll(`.stage__imgs .ph`)],n=t.map(e=>e.querySelector(`img`)),r=e.querySelector(`.stage__copy`),i=l.timeline({scrollTrigger:{trigger:e,start:`top top`,end:`bottom bottom`,scrub:.6}});i.fromTo(n[0],{scale:1.04},{scale:1.16,xPercent:-2,ease:`none`,duration:1},0),t.slice(1).forEach((e,t)=>{let r=.35+t*.33;i.to(e,{opacity:1,duration:.14,ease:`none`},r),i.fromTo(n[t+1],{scale:1.14,xPercent:t%2?-2:2},{scale:1.04,xPercent:0,ease:`none`,duration:.5},r)}),l.from(r.children,{y:40,opacity:0,stagger:.08,duration:1,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 70%`}})}),window.addEventListener(`load`,()=>e.refresh()));