import{A as e,E as t,O as n,S as r,a as i,b as a,c as o,k as s,n as c,o as l,r as u,t as d,y as f}from"./shell-BivTHgtk.js";import{a as p,n as m,r as h}from"./ui-CuHiHxXW.js";u();var g=document.getElementById(`main`),_=o.filter(e=>!e.wip),v=[...new Set(o.map(e=>e.make))].sort(),y=[...new Set(o.map(e=>e.decade))].sort(),b=_.reduce((e,t)=>e+t.hours,0);g.innerHTML=`
  ${h({tone:`conc`,meta:[`Release log`,`${o.length} records`,`Read ${p()}`],title:`Every<br> build`,lede:`Eleven cars delivered and one on the bench. Each was bought as scrap from somewhere it had been left to die, then rebuilt here from the bare shell. Open any record for its full dossier.`,stats:[[`Delivered`,_.length,_.length],[`On the bench`,1,1],[`Hours logged`,a(b),b]]})}
  <section class="bl light" aria-label="Builds">
    <div class="bl-console">
      <div class="bl-row"><span class="db-lab mono">Make</span><div class="chips scroll-s" data-k="make" role="group" aria-label="Filter by make"><button class="chip is-on" data-v="all" aria-pressed="true">All makes</button>${v.map(e=>`<button class="chip" data-v="${e}" aria-pressed="false">${e}</button>`).join(``)}</div></div>
      <div class="bl-row"><span class="db-lab mono">Decade</span><div class="chips" data-k="decade" role="group" aria-label="Filter by decade"><button class="chip is-on" data-v="all" aria-pressed="true">All</button>${y.map(e=>`<button class="chip" data-v="${e}" aria-pressed="false">${e}</button>`).join(``)}</div></div>
      <div class="bl-row"><span class="db-lab mono">Status</span><div class="chips" data-k="status" role="group" aria-label="Filter by status"><button class="chip is-on" data-v="all" aria-pressed="true">All</button><button class="chip" data-v="Delivered" aria-pressed="false">Delivered</button><button class="chip" data-v="On the bench" aria-pressed="false">On the bench</button></div></div>
      <div class="bl-row"><span class="db-lab mono">Sort</span><div class="chips" data-k="sort" role="group" aria-label="Sort"><button class="chip is-on" data-v="no" aria-pressed="true">Build no.</button><button class="chip" data-v="year" aria-pressed="false">Year made</button><button class="chip" data-v="hours" aria-pressed="false">Hours</button><button class="chip" data-v="original_metal" aria-pressed="false">Original metal</button><button class="chip" data-v="years_dead" aria-pressed="false">Years dead</button></div></div>
      <p class="bl-ro mono" aria-live="polite">Showing <b id="blCount">12</b> of 12</p>
    </div>
    <div class="bl-list" id="blList">
      ${o.map(e=>`
      <a class="br${e.wip?` is-wip`:``}" href="./build.html?no=${e.no}" data-no="${e.no}" data-img="${t(e.hero,`sm`)}">
        <span class="br-no">${e.no}</span>
        <span class="br-car"><b>${f(e.model)}</b><span class="mono">${e.year}, ${f(e.colour.toLowerCase())}</span></span>
        <span class="br-found">${f(e.found)}</span>
        <dl class="br-spec mono">
          <div><dt>Dead</dt><dd>${e.years_dead} yrs</dd></div>
          <div><dt>Bought</dt><dd>${a(e.bought_kg)} kg</dd></div>
          <div><dt>Hours</dt><dd>${e.wip?`197 so far`:a(e.hours)}</dd></div>
          <div><dt>Original</dt><dd>${e.wip?`tbc`:e.original_metal+`%`}</dd></div>
        </dl>
        <span class="br-thumbs">
          <figure>${r(e.before[0],{alt:`No. ${e.no} as found`})}<figcaption class="mono">In</figcaption></figure>
          ${e.wip?`<figure class="lt-wait"><span class="mono">On the bench</span></figure>`:`<figure>${r(e.after[0],{alt:`No. ${e.no} delivered`})}<figcaption class="mono">Out</figcaption></figure>`}
        </span>
        <span class="br-status mono">${e.wip?`<span class="led"></span>On the bench`:`Delivered ${e.delivered}`}</span>
      </a>`).join(``)}
    </div>
    <p class="db-empty mono" id="blEmpty" hidden>No builds match. Clear a filter.</p>
  </section>
  <section class="bl-sheet on-ink" aria-labelledby="sheet-title">
    <div class="sh"><p class="sh-no">Contact sheet</p><h2 class="d-l" id="sheet-title" data-split>As found, as delivered</h2><p class="lede">The first photograph we took of each car, next to the last. Tap any frame to see it full size.</p></div>
    <div class="sheet-grid">
      ${o.map(e=>`
        <div class="sheet-pair">
          <button class="ph-frame" type="button" data-lb="sheet" data-full="${t(e.before[0],`full`)}" data-key="${e.before[0]}" data-cap="No. ${e.no} ${f(e.model)}, as found: ${f(e.found.toLowerCase())}">${r(e.before[0],{alt:`No. ${e.no} as found`})}<figcaption>${e.no} in</figcaption></button>
          ${e.wip?`<button class="ph-frame" type="button" data-lb="sheet" data-full="${t(e.before[1],`full`)}" data-key="${e.before[1]}" data-cap="No. ${e.no} on the bench">${r(e.before[1],{alt:`No. ${e.no} on the bench`})}<figcaption>${e.no} bench</figcaption></button>`:`<button class="ph-frame" type="button" data-lb="sheet" data-full="${t(e.after[0],`full`)}" data-key="${e.after[0]}" data-cap="No. ${e.no} ${f(e.model)}, delivered ${e.delivered}">${r(e.after[0],{alt:`No. ${e.no} delivered`})}<figcaption>${e.no} out</figcaption></button>`}
        </div>`).join(``)}
    </div>
  </section>`;var x={make:`all`,decade:`all`,status:`all`,sort:`no`},S=document.getElementById(`blList`),C=[...S.children],w=document.getElementById(`blCount`),T=document.getElementById(`blEmpty`);function E(t){let r=t&&!i?s.getState(C):null,a=C.slice().sort((e,t)=>{let n=o.find(t=>t.no==e.dataset.no),r=o.find(e=>e.no==t.dataset.no);return x.sort===`no`?n.no-r.no:(r[x.sort]||0)-(n[x.sort]||0)}),c=0;a.forEach(e=>{let t=o.find(t=>t.no==e.dataset.no),n=(x.make===`all`||t.make===x.make)&&(x.decade===`all`||t.decade===x.decade)&&(x.status===`all`||t.status===x.status);e.classList.toggle(`is-hidden`,!n),n&&c++,S.appendChild(e)}),w.textContent=c,T.hidden=c>0,r&&s.from(r,{duration:.7,ease:`power3.inOut`,absolute:!0,stagger:.03,onEnter:t=>e.fromTo(t,{opacity:0,y:20},{opacity:1,y:0,duration:.5}),onLeave:t=>e.to(t,{opacity:0,duration:.3}),onComplete:()=>n.refresh()})}if(document.querySelectorAll(`.bl-console .chips`).forEach(e=>m(e,t=>{x[e.dataset.k]=t,E(!0)})),matchMedia(`(hover: hover) and (pointer: fine)`).matches&&!i){let t=document.createElement(`div`);t.className=`br-preview`,t.innerHTML=`<img src="${C[0].dataset.img}" alt="">`,document.body.appendChild(t);let n=t.firstChild,r=e.quickTo(t,`x`,{duration:.5,ease:`power3`}),i=e.quickTo(t,`y`,{duration:.5,ease:`power3`});S.addEventListener(`pointermove`,e=>{r(e.clientX+24),i(e.clientY-90)}),C.forEach(r=>{r.addEventListener(`pointerenter`,()=>{n.src=r.dataset.img,e.to(t,{opacity:1,scale:1,duration:.3})}),r.addEventListener(`pointerleave`,()=>e.to(t,{opacity:0,scale:.9,duration:.25}))})}c(),d(),i||e.from(`.br`,{y:40,opacity:0,duration:.7,ease:`expo.out`,stagger:.05,delay:.3}),l();