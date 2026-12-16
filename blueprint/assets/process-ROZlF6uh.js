import{L as e,R as t,S as n,a as r,b as i,d as a,f as o,n as s,o as c,r as l,t as u,v as d,x as f,y as p}from"./shell-BWwy0soS.js";var m=[16,160,1150,650,750,40],h=m.reduce((e,t)=>e+t,0),g=[[`Recovery, photographed in place`,`Winching out`,`Loaded and strapped`],[`Engine bay on arrival`,`Parts laid out for the log`,`Engine internals, numbered`],[`Welding new steel in`,`Panel work on the body`,`Chassis and running gear`],[`Engine rebuilt on the bench`,`Measuring for tolerance`,`Original detail, kept`],[`Paint and trim shop`,`Interior, re-trimmed`,`Spare wheel and cover`],[`Delivered`,`Road test`,`Home with its logbook`]],_=c.process.map((e,t)=>`
<article class="sheet" id="stage-${e.n}" aria-labelledby="st-${e.n}">
  <div>
    <div class="sh-no"><b>${d(e.n)}</b><span>Sheet ${d(e.n)} of 06</span></div>
    <h2 id="st-${e.n}">${a(e.name)}</h2>
    <p class="line">${a(e.line)}</p>
    <p class="detail">${a(e.detail)}</p>
    <span class="hrs"><b>${a(e.hours)}</b>per car</span>
  </div>
  <div class="pics">${e.photos.map((n,r)=>p(n,{lb:`process`,cap:`Sheet ${d(e.n)}, ${e.name}: ${g[t][r]}`,sizes:r?`(min-width: 1000px) 25vw, 50vw`:`(min-width: 1000px) 50vw, 100vw`})).join(``)}</div>
</article>`).join(``),v=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Six sheets, one car.</h1>
      <p class="lede">Every rebuild follows the same routing, in the same order, with every hour logged. A car moves to the next sheet only when the last one is signed off.</p>
    </div>
    <div class="tb">
      <div><span class="k">Stages</span><span class="v">6</span></div>
      <div><span class="k">Typical total</span><span class="v">${o(c.brand.avgHours)} h</span></div>
      <div><span class="k">Parts logged</span><span class="v">${o(c.brand.partsPerCar)}</span></div>
      <div><span class="k">Road test</span><span class="v">200 miles</span></div>
    </div>
  </div>
  <div class="ps-total rv">
    <div class="bar" role="img" aria-label="Share of hours by stage">${c.process.map((e,t)=>`<span style="flex:${m[t]}" title="${a(e.name)}"></span>`).join(``)}</div>
    <div class="legend">${c.process.map((e,t)=>`<span>${d(e.n)} ${a(e.name)}, ${Math.max(1,Math.round(m[t]/h*100))}%</span>`).join(``)}</div>
  </div>
</section>
<section class="hz" id="hz" aria-label="The six stages">
  <div class="hz-track" id="hzTrack">${_}</div>
  <div class="ps-rail" id="psRail" aria-hidden="true">${c.process.map(e=>`<span data-n="${e.n}"><i></i>${d(e.n)} ${a(e.name)}</span>`).join(``)}</div>
  <div class="hz-prog" aria-hidden="true"><span id="hzNow">Sheet 01</span><div class="t"><i id="hzBar"></i></div><span>06</span></div>
</section>
<section class="sec wrap" aria-label="Recoveries">
  <div class="sec-head split">
    <span class="coord">Sheet 01, appendix</span>
    <h2 class="h2">Where they come from.</h2>
    <p class="muted">Every recovery is photographed in place before anything moves. A few from the archive: fields, yards, fence lines and back gardens.</p>
  </div>
  <div class="wall">${c.wrecks_extra.map(e=>p(e,{lb:`recoveries`,cap:`Recovery, photographed in place`,sizes:`(min-width: 900px) 25vw, 50vw`})).join(``)}</div>
</section>
<section class="sec wrap" aria-label="Parts">
  <div class="sec-head split">
    <span class="coord">Sheet 02, appendix</span>
    <h2 class="h2">Tagged, bagged, photographed.</h2>
    <p class="muted">Around ${o(c.brand.partsPerCar)} parts per car. Each gets a number and a photograph before it's cleaned, so we always know how it went back.</p>
  </div>
  <div class="tags">${c.details_extra.map((e,t)=>`<figure class="rv">${p(e,{lb:`parts`,cap:`Part reference ${d(t+1,3)}`,sizes:`(min-width: 1100px) 16vw, (min-width: 700px) 33vw, 50vw`})}<figcaption><b>${d(t+1,3)}</b> ${a(function(e){let t={wirewheel:`Wire wheel`,work_043:`Bonnet detail`,work_020:`Gear, salvaged`,detail_017:`Reference car, paint`,detail_020:`Dashboard`,detail_027:`Interior trim`,detail_030:`Reference car, white`,detail_032:`Front wheel and hub`,detail_034:`Hub spinner`,detail_013:`Headlamp and grille`};return t[e]?t[e]:/detail_0(0|1)/.test(e)?`Lamp`:`Detail`}(e))}</figcaption></figure>`).join(``)}</div>
  <p class="mt-m"><a class="lnk" href="journal.html?i=5">How the parts log works ${r}</a></p>
</section>`;l(`process`,v),u();var y=t.matchMedia();y.add(`(min-width: 1000px) and (prefers-reduced-motion: no-preference)`,()=>{let n=i(`#hz`),r=i(`#hzTrack`);n.classList.add(`on`);let a=()=>r.scrollWidth-window.innerWidth,o=t.to(r,{x:()=>-a(),ease:`none`,scrollTrigger:{trigger:n,start:`top top`,end:()=>`+=`+a(),pin:!0,scrub:.8,invalidateOnRefresh:!0,anticipatePin:1,onUpdate:e=>{i(`#hzBar`).style.transform=`scaleX(${e.progress})`,i(`#hzNow`).textContent=`Sheet ${d(Math.min(6,Math.floor(e.progress*5.999)+1))}`}}}),c=location.hash.match(/stage-(\d)/);return c&&requestAnimationFrame(()=>{e.refresh();let t=o.scrollTrigger,n=t.start+(c[1]-1)/5*(t.end-t.start);s?s.scrollTo(n,{immediate:!0}):window.scrollTo(0,n)}),()=>n.classList.remove(`on`)}),(!window.matchMedia(`(min-width: 1000px)`).matches||n())&&location.hash.match(/stage-(\d)/)&&setTimeout(()=>i(location.hash)?.scrollIntoView(),60),y.add(`(max-width: 999px), (prefers-reduced-motion: reduce)`,()=>{let r=i(`#psRail`),a=f(`span`,r),o=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target.id.split(`-`)[1];a.forEach(e=>e.classList.toggle(`on`,e.dataset.n===t));let n=a.find(e=>e.dataset.n===t);n&&r.scrollTo({left:n.offsetLeft-24,behavior:`smooth`})})},{rootMargin:`-40% 0px -55% 0px`});f(`.sheet`).forEach(e=>o.observe(e));let s=e.create({trigger:`#hz`,start:`top 60%`,end:`bottom 40%`,toggleClass:{targets:r,className:`show`}}),c=n()?[]:f(`.sheet .pics .ph:first-child img`).map(e=>t.fromTo(e,{scale:1.15,yPercent:-6},{scale:1.02,yPercent:6,ease:`none`,scrollTrigger:{trigger:e.closest(`.ph`),start:`top bottom`,end:`bottom top`,scrub:!0}}));return()=>{o.disconnect(),s.kill(),c.forEach(e=>e.scrollTrigger?.kill())}});