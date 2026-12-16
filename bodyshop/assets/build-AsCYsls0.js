import{A as e,C as t,S as n,a as r,b as i,c as a,g as o,m as s,n as c,o as l,p as u,r as d,s as f,t as p,y as m}from"./shell-BivTHgtk.js";import{t as h}from"./db-KfBt6PbC.js";import{i as g,t as _}from"./ui-CuHiHxXW.js";d();var v=document.getElementById(`main`),y=parseInt(g(`no`),10),b=f[y]||f[198];document.title=`No. ${b.no} ${b.model} | Oxide`;var x=b.idx,S=a[(x-1+a.length)%a.length],C=a[(x+1)%a.length],w=b.stages.reduce((e,t)=>e+t.h,0)||1,T=o().filter(e=>e.car===b.no),E=Math.round(b.bought_kg*u),D=b.wip?2026:b.delivered-1,O={198:`The car came out of the wood in two pieces: the body on the winch, the chassis on a trailer behind it. Every panel below the waistline was cut back to bright metal and remade.`,204:`The field had kept the shape and taken the floors. New floor pans, sills and battery box were shaped here; the doors, lids and roof are the car it was built as.`,211:`It arrived as half a car with no front clip. The missing panels were shaped over bucks taken from a surviving sister car, then matched to the old ones by hand.`,216:`The tree came out with a chainsaw before the car came out with the winch. The front chassis legs were straightened on the jig and the rear floor was replaced whole.`,219:`The roof took the weight when the garage fell. It was pulled back to shape on a buck, and the hydraulic system was rebuilt from every pipe to every sphere.`,223:`Spiders rot from the bottom up. This one had no sills, no floors and half a boot floor, but the bonnet, doors and boot lid were good enough to keep.`,227:`The hay kept the sun off and the damp in. The body came back from 66% original steel; the leather was patterned from the one seat that survived.`,230:`Thirty-eight years in a field took the floors, the sills and most of the inner wings. The V6 needed new liners and pistons, and a crankshaft made from a forging.`,233:`Sand had got into the engine, the gearbox and every hinge. The body was almost perfect. The mechanical side was the longest strip we have done.`,236:`Someone had started this car and stopped. We found half the parts in boxes, half on the car, and a few in the garden. Everything was logged before we started again.`,240:`A winter half under water fills every seam with silt. Each one was opened, cleaned, treated and closed again before a single new panel went on.`,244:`It came off the fence line on a flatbed in October. The strip is done, every part is bagged and logged, and the shell is on the jig waiting for new floors.`},k=b.wip?s[2]:null,A=b.wip?[]:[...b.after,...b.extra],j=b.details;v.innerHTML=`
  <header class="bd-head${b.wip?` is-wip`:``}">
    <div class="ph-grid" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="ph-meta mono">
      <a href="./builds.html">Builds</a>
      <span>Dossier ${b.idx+1} of ${a.length}</span>
      <span>${b.wip?`<span class="led"></span> On the bench now`:`Delivered ${b.delivered}`}</span>
    </div>
    <div class="bd-title">
      <p class="bd-no" aria-hidden="true">${b.no}</p>
      <div>
        <h1 class="bd-model" data-split><span class="sr-only">No. ${b.no}, </span>${m(b.model)}</h1>
        <p class="bd-sub">${b.year}. ${m(b.found)}. ${b.wip?`Work in progress.`:m(b.colour)+`.`}</p>
      </div>
      <span class="bd-stamp mono">${b.wip?`In work`:`Delivered`}</span>
    </div>
  </header>
  <figure class="bd-hero" data-clip>
    <button type="button" class="bd-hero-btn" ${t(`hero`,b.hero,`No. ${b.no} ${b.model}${b.wip?`, as found`:`, delivered `+b.delivered}`)}>${n(b.hero,{size:`full`,alt:`No. ${b.no} ${b.model}${b.wip?` as found`:` as delivered`}`,eager:!0})}</button>
    ${b.wip?`<div class="bd-tape" aria-hidden="true"><span>Work in progress</span><span>Work in progress</span><span>Work in progress</span></div>`:``}
  </figure>

  <section class="bd-spec light" aria-labelledby="spec-title">
    <h2 class="sr-only" id="spec-title">Specification</h2>
    <dl class="spec">
      <div><dt class="mono">Year</dt><dd>${b.year}</dd></div>
      <div class="w2"><dt class="mono">Found</dt><dd class="sm">${m(b.found)}</dd></div>
      <div><dt class="mono">Years dead</dt><dd><b data-count="${b.years_dead}">${b.years_dead}</b></dd></div>
      <div><dt class="mono">Bought by weight</dt><dd><b data-count="${b.bought_kg}">${i(b.bought_kg)}</b><small>kg</small></dd></div>
      <div><dt class="mono">Hours</dt><dd>${b.wip?`<b>197</b><small>so far</small>`:`<b data-count="${b.hours}">${i(b.hours)}</b><small>h</small>`}</dd></div>
      <div><dt class="mono">Original metal</dt><dd>${b.wip?`<span class="sm">Counted at the end</span>`:`<b data-count="${b.original_metal}">${b.original_metal}</b><small>%</small><span class="meter"><i style="width:${b.original_metal}%"></i></span>`}</dd></div>
      <div><dt class="mono">Colour</dt><dd class="sm">${m(b.colour)}</dd></div>
      <div><dt class="mono">Delivered</dt><dd>${b.wip?`<span class="sm">Not yet</span>`:b.delivered}</dd></div>
    </dl>
  </section>

  <section class="bd-story light" aria-labelledby="story-title">
    <div class="bd-story-in">
      <p class="sh-no">File notes</p>
      <h2 class="d-m" id="story-title" data-split>${b.wip?`On the bench`:`The story`}</h2>
      <div class="copy">
        <p class="bd-lead">${m(b.story)}</p>
        <p>${m(O[b.no]||``)}</p>
        <p>We paid ${i(E)} euros for it: ${i(b.bought_kg)} kg at the scrap index of ${u.toFixed(2)} euros per kilo, and collected it ourselves. ${b.wip?`The next stage is ${k.name.toLowerCase()}: ${k.line.charAt(0).toLowerCase()+k.line.slice(1)}`:`It left with a bound book of ${i(T.length*140)} photographs and every log entry from the rebuild.`}</p>
      </div>
    </div>
  </section>

  <section class="bd-found on-ink" aria-labelledby="found-title">
    <div class="sh"><p class="sh-no">As found</p><h2 class="d-l" id="found-title" data-split>Where it died</h2><p class="lede">${m(b.found)}, ${b.years_dead} years after anyone last drove it. Photographed in place before anything moved.</p></div>
    <div class="bd-found-grid n${b.before.length}">
      ${b.before.map((e,r)=>`<button type="button" class="ph-frame" ${t(`found`,e,`No. ${b.no} as found, photo ${r+1}`)}>${n(e,{size:r===0?`full`:`sm`,alt:`No. ${b.no} as found, photo ${r+1}`})}<figcaption>In ${String(r+1).padStart(2,`0`)}</figcaption></button>`).join(``)}
    </div>
    ${b.wip?``:`
    <div class="ba" aria-label="Before and after comparison">
      <div class="ba-stage" id="ba">
        <div class="ba-a">${n(b.after[0],{size:`full`,alt:`No. ${b.no} delivered`})}</div>
        <div class="ba-b">${n(b.before[0],{size:`full`,alt:`No. ${b.no} as found`})}</div>
        <div class="ba-line"><span class="mono">Drag</span></div>
        <span class="ba-l mono">As found</span><span class="ba-r mono">Delivered</span>
      </div>
      <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Compare as found with delivered">
    </div>`}
  </section>

  <section class="bd-hours" aria-labelledby="hours-title">
    <div class="sh"><p class="sh-no">Hours by stage</p><h2 class="d-l" id="hours-title" data-split>${b.wip?`197 hours in`:i(b.hours)+` hours`}</h2>
      <p class="lede">${b.wip?`Recovered and stripped. Every hour after this goes into metal, then the mechanical rebuild, then paint and trim.`:`Logged on the bench from the day it was winched out to the day it went home. Started ${D}, delivered ${b.delivered}.`}</p></div>
    <ol class="hl">
      ${s.map((e,t)=>{let n=b.stages[t],r=b.wip?n.h/200*100:n.h/w*100;return`<li class="hl-row st-${n.state}">
          <span class="hl-n">${String(e.n).padStart(2,`0`)}</span>
          <span class="hl-name">${e.name}<small class="mono">${n.state===`done`?`Complete`:n.state===`next`?`Next`:`Queued`}</small></span>
          <span class="hl-bar"><i style="--w:${Math.max(r,n.h?1.2:0).toFixed(2)}%"></i><em class="mono">Typical ${e.hours}</em></span>
          <span class="hl-h"><b>${n.h?i(n.h):`0`}</b><small class="mono">h</small></span>
        </li>`}).join(``)}
    </ol>
  </section>

  ${A.length?`
  <section class="bd-gal on-ink" aria-labelledby="gal-title">
    <div class="sh"><p class="sh-no">As delivered</p><h2 class="d-l" id="gal-title" data-split>The finished car</h2><p class="lede">${m(b.colour)}. ${b.original_metal}% of the body is the steel it left the factory with.</p></div>
    <div class="gal-grid">
      ${A.map((e,r)=>`<button type="button" class="ph-frame g${r%5}" ${t(`gal`,e,`No. ${b.no} ${b.model}, delivered, photo ${r+1}`)}>${n(e,{size:r===0?`full`:`sm`,alt:`No. ${b.no} ${b.model}, photo ${r+1}`})}</button>`).join(``)}
    </div>
  </section>`:``}

  <section class="bd-det light" aria-labelledby="det-title">
    <div class="sh"><p class="sh-no">Details</p><h2 class="d-l" id="det-title" data-split>${b.wip?`What is left`:`Close up`}</h2><p class="lede">${b.wip?`What the strip found under the dirt. Everything here is numbered and bagged.`:`The parts that took the longest, photographed after the final fit.`}</p></div>
    <div class="det-grid">
      ${j.map((e,r)=>`<button type="button" class="ph-frame" ${t(`det`,e,`No. ${b.no} detail ${r+1}`)}>${n(e,{size:`full`,alt:`No. ${b.no} detail ${r+1}`})}<figcaption>Detail ${String(r+1).padStart(2,`0`)}</figcaption></button>`).join(``)}
      ${b.work.slice(0,4-j.length>0?4-j.length:1).map(e=>`<button type="button" class="ph-frame" ${t(`det`,e,`No. ${b.no} on the bench`)}>${n(e,{alt:`No. ${b.no} on the bench`})}<figcaption>Bench</figcaption></button>`).join(``)}
    </div>
  </section>

  <section class="db" id="parts" aria-labelledby="parts-title">
    <div class="sh"><p class="sh-no">Parts list</p><h2 class="d-l" id="parts-title" data-split>${T.length} records</h2><p class="lede">Every record from this car's log that has a photograph. Filter by stage or by part, and tap one to see where the crop came from.</p></div>
    <div id="dbRoot"></div>
  </section>

  <nav class="bd-pn" aria-label="Other builds">
    <a href="./build.html?no=${S.no}" class="pn-cell">
      <span class="mono">Previous build</span><b>${S.no}</b><span class="pn-m">${m(S.model)}</span>
      <span class="pn-img">${n(S.hero,{alt:``})}</span>
    </a>
    <a href="./build.html?no=${C.no}" class="pn-cell r">
      <span class="mono">Next build</span><b>${C.no}</b><span class="pn-m">${m(C.model)}</span>
      <span class="pn-img">${n(C.hero,{alt:``})}</span>
    </a>
  </nav>
  <div class="bd-cta">${_(`./builds.html`,`All builds`,`dark`)} ${b.wip?_(`./commission.html`,`Commission a car`):_(`./sell.html`,`Sell us your wreck`)}</div>`,h(document.getElementById(`dbRoot`),{parts:T,carFilter:!1,id:`bd`});var M=document.getElementById(`ba`);if(M){let t=document.querySelector(`.ba-range`),n=e=>M.style.setProperty(`--p`,`${e}%`);n(50),t.addEventListener(`input`,()=>n(t.value));let i=!1,a=e=>{let r=M.getBoundingClientRect(),i=Math.min(100,Math.max(0,(e.clientX-r.left)/r.width*100));t.value=i,n(i)};if(M.addEventListener(`pointerdown`,e=>{i=!0,M.setPointerCapture(e.pointerId),a(e)}),M.addEventListener(`pointermove`,e=>{i&&a(e)}),M.addEventListener(`pointerup`,()=>{i=!1}),!r){let r={v:85};e.to(r,{v:50,duration:1.4,ease:`expo.inOut`,onUpdate:()=>{n(r.v),t.value=r.v},scrollTrigger:{trigger:M,start:`top 75%`,once:!0}})}}r||(e.from(`.hl-bar i`,{scaleX:0,transformOrigin:`left`,duration:1.2,ease:`expo.out`,stagger:.08,scrollTrigger:{trigger:`.hl`,start:`top 80%`,once:!0}}),e.from(`.bd-no`,{yPercent:40,opacity:0,duration:1.1,ease:`expo.out`,delay:.15})),c(),p(),l();