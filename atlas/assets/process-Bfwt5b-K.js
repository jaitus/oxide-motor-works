import{D as e,E as t,S as n,T as r,_ as i,a,b as o,c as s,f as c,g as l,h as u,i as d,n as f,s as p,t as m,u as h,x as g}from"./common-DHXVDlfe.js";import{i as _,n as v,t as y}from"./map-bP3C8g-k.js";var b=o(`[data-root]`),x=r.process,S={1:{text:`Callum drives the winch truck. Most recoveries take a day; the worst took three, and one involved a swimming pool. Before we touch anything the car is photographed from every side exactly where it sits, and those photographs become the first pages of its logbook.`,extra:[`wreck_016`,`wreck_019`,`wreck_020`]},2:{text:`Ana Lucía runs the parts log. Bolts go in bags, bags go in numbered crates, and every crate has a line in the log. Nothing is thrown away until it has been measured against the factory drawing.`,extra:[`detail_001`,`detail_005`]},3:{text:`Ruth cuts the rot back until the metal shines. New panels are rolled on the English wheel and beaten over wooden bucks made for each car, so a replacement wing has the same crown as the one that rusted away.`,extra:[`work_016`,`work_020`]},4:{text:`Tomasz strips each engine to the bare block and crank. Parts that measure inside the factory tolerance go back in. Parts that don't are remade to the original drawing, sometimes from a raw forging.`,extra:[`detail_032`,`wirewheel`]},5:{text:`Lena matches colour from paint hidden under the trim, where sixty years of sun never reached. Dev stitches every seat on a 1950s Adler machine. Chrome is stripped and re-plated; wood is re-veneered.`,extra:[`detail_020`,`detail_013`]},6:{text:`Two hundred miles of road testing, on every kind of road within a morning of the yard. Then the car goes home with its logbook: a bound book of every photograph and every entry made during the rebuild.`,extra:[`done_015`,`detail_030`]}};b.innerHTML=`
<section class="page-head">
  <div class="wrap">
    <p class="tag">Stage 1 to stage 6</p>
    <h1 class="h1" style="margin-top:18px;max-width:13ch">From the winch to the road</h1>
    <p class="lede">Every car takes the same route through the workshop. Six stages, around 3,100 hours, one car at a time. Here is the itinerary.</p>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap itin">
    <aside class="itin__nav" aria-label="Stages">
      <div style="position:relative"><span class="itin__fill" aria-hidden="true"></span><ol>
        ${x.map(e=>`<li><a href="#stage-${e.n}" data-nav="${e.n}"><b>${e.name}</b><small>${u(e.hours)}</small></a></li>`).join(``)}
      </ol></div>
      <p class="itin__total">Average total <b>3,100 h</b><br>About 4,800 parts per car</p>
    </aside>
    <div data-stages>
      ${x.map(e=>`
      <article class="stage" id="stage-${e.n}" data-stage="${e.n}">
        <div class="stage__head">
          <span class="stage__n">Stage ${e.n} of 6</span>
          <h2 class="h2">${e.name}</h2>
          <p class="stage__line">${u(e.line)}</p>
          <div class="stage__meta"><span class="mapchip">${u(e.hours)}</span>${e.n===1?`<span class="mapchip">${l(n)} miles for the last 12 cars</span>`:``}${e.n===2?`<span class="mapchip">4,800 parts</span>`:``}${e.n===5?`<span class="mapchip">14 coats</span>`:``}${e.n===6?`<span class="mapchip">200 road miles</span>`:``}</div>
        </div>
        ${e.n===1?`<div class="recmap rv"><div data-recmap></div><div class="recmap__note"><span class="mapchip">Twelve recent recoveries, drawn home as you scroll</span></div></div>`:``}
        <div class="stage__pics">
          ${e.photos.map((t,n)=>i(t,{group:`stage-${e.n}`,cap:`${e.name}: ${n===0?e.line:e.detail}`,sizes:n===0?`(min-width: 960px) 40vw, 100vw`:`(min-width: 960px) 25vw, 50vw`})).join(``)}
        </div>
        <div class="stage__detail">
          <div class="body"><p>${u(e.detail)}</p><p>${u(S[e.n].text)}</p></div>
        </div>
        <div class="detail-row" style="margin-top:22px;grid-template-columns:repeat(${S[e.n].extra.length},1fr)">
          ${S[e.n].extra.map(t=>i(t,{group:`stage-${e.n}`,cap:`${e.name}`,sizes:`(min-width: 960px) 20vw, 33vw`})).join(``)}
        </div>
      </article>`).join(``)}
    </div>
  </div>
</section>
<section class="sec sec--night">
  <div class="wrap two">
    <div class="rv">
      <h2 class="h2">See it at the end of the route</h2>
      <p class="lede" style="margin-top:18px">Eleven delivered cars and one on the bench now, each with its own logbook of photographs.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:28px">
        <a class="btn btn--rust" href="./builds.html">Browse the builds</a>
        <a class="btn btn--ghost-light" href="./build.html?no=244">The car on the bench</a>
      </div>
    </div>
    <div class="rv" style="--d:.1s">${i(`done_046`,{group:`end`,cap:`Alfa Romeo Giulietta Spider, back on the road`,sizes:`(min-width: 860px) 45vw, 100vw`})}</div>
  </div>
</section>`,m();var C=new y(o(`[data-recmap]`),{dots:!0});v(C),C.el.classList.add(`map--quiet`),C.addMarker({lon:h.lon,lat:h.lat,html:f(`Unit 4`),cls:`mk--home`});var w=c.map(e=>(C.addMarker({lon:e.lon,lat:e.lat,html:d(e),cls:e.wip?`mk--wip`:``}),C.setRoute(e.no,_(e,h),{t:0,width:2,alpha:.9}))),T=()=>C.fitPlaces([...c,h],innerWidth<700?20:50,2);C.set(T()),C.onResize=()=>C.set(T());var E=e=>{w.forEach((t,n)=>{let r=n/w.length*.6;t.t=Math.max(0,Math.min(1,(e-r)/.4))}),C.requestRender()};s.matches?E(1):t.create({trigger:`.recmap`,start:`top 85%`,end:`bottom 35%`,scrub:.6,onUpdate:e=>E(e.progress)});var D=o(`.itin__fill`);t.create({trigger:`[data-stages]`,start:`top 40%`,end:`bottom 60%`,onUpdate:t=>e.set(D,{scaleY:t.progress})});var O=g(`[data-nav]`);g(`[data-stage]`).forEach(e=>{let n=Number(e.dataset.stage);t.create({trigger:e,start:`top 45%`,end:`bottom 45%`,onToggle:e=>{e.isActive&&O.forEach(e=>{let t=Number(e.dataset.nav);e.classList.toggle(`is-on`,t===n),e.classList.toggle(`is-past`,t<n),t===n&&innerWidth<961&&e.scrollIntoView({inline:`center`,block:`nearest`,behavior:`smooth`})})}})}),p(document),a(document);