import{D as e,T as t,_ as n,a as r,b as i,c as a,f as o,g as s,h as c,i as l,m as u,n as d,p as f,s as p,t as m,u as h,y as g}from"./common-DHXVDlfe.js";import{i as _,n as v,r as y,t as b}from"./map-bP3C8g-k.js";var x=i(`[data-root]`),S=Number(new URLSearchParams(location.search).get(`no`))||198,C=f(S)||o[0],w=o.indexOf(C),T=o[(w-1+o.length)%o.length],E=o[(w+1)%o.length];document.title=`No. ${C.no}, ${C.year} ${C.model}: Oxide`,document.querySelector(`meta[name="description"]`).setAttribute(`content`,`${C.model}, found: ${C.found}. ${C.story}`);var D=t.process.map(e=>e.name),O=C.wip?[`We found it ${C.found.toLowerCase().replace(/^fence line/,`on a fence line`)}, where it had stood for ${C.years_dead} years. It came home on the winch truck, ${s(C.miles)} miles by road and sea, and weighed in at ${s(C.bought_kg)} kg, which is what we paid for.`,`Right now it is stripped to the shell. Every part that came off is bagged, tagged and photographed, and the floors are cut out ready for new steel. This page fills in as the car moves through the workshop.`]:[`We found it ${C.found.charAt(0).toLowerCase()+C.found.slice(1)}. It had been dead for ${C.years_dead} years and we bought it at ${s(C.bought_kg)} kg, scrap price by weight, then winched it onto the truck for the ${s(C.miles)} mile trip back to Unit 4.`,`${s(C.hours)} hours later it left the workshop in ${C.colour.toLowerCase()}, with ${C.original_metal}% of its original body steel and a bound logbook of every photograph and part taken along the way. It was delivered in ${C.delivered}.`],k=[[`Year`,C.year],[`Found`,`<span style="font-family:var(--f);font-size:.8em;letter-spacing:-.01em;font-weight:560">${c(C.place)}</span>`],[`Years dead`,C.years_dead],[`Bought at`,`${s(C.bought_kg)} <small>kg</small>`],[`Hours`,C.wip?`<small>In progress</small>`:s(C.hours)],[`Original metal`,C.wip?`<small>To be measured</small>`:`${C.original_metal}%`],[`Colour`,`<span style="font-family:var(--f);font-size:.8em;font-weight:560;letter-spacing:-.01em">${c(C.colour)}</span>`],[`Delivered`,C.delivered?C.delivered:`<small>On the bench</small>`]],A=C.hero,j=C.wip?`<section class="sec sec--paper">
      <div class="wrap">
        <div class="sec__head rv">
          <h2 class="h2">On the bench now</h2>
          <p class="lede">Stage 2 of 6. The shell is stripped and the floors are next. Here is where it stands this week.</p>
        </div>
        <ol class="wip rv">${D.map((e,t)=>`<li class="${t<1?`is-done`:t===1?`is-now`:``}">${t+1}. ${e}</li>`).join(``)}</ol>
        <div class="gal" style="margin-top:40px">
          ${[...C.details,...C.before.slice(1)].map(e=>n(e,{group:`bench`,cap:`No. ${C.no}, ${C.model}, in the workshop`})).join(``)}
        </div>
      </div>
    </section>`:`<section class="sec">
      <div class="wrap">
        <div class="sec__head sec__head--split rv">
          <div><h2 class="h2">After</h2><p class="lede" style="margin-top:16px">${c(C.model)} in ${c(C.colour.toLowerCase())}, delivered ${C.delivered}.</p></div>
          <span class="tag tag--ink">${C.after.length+C.details.length} photographs</span>
        </div>
        <div class="gal">
          ${C.after.map((e,t)=>n(e,{group:`after`,cap:`${C.model}, rebuilt${t===0?`, ${C.colour.toLowerCase()}`:``}`,sizes:`(min-width: 900px) 33vw, 100vw`})).join(``)}
        </div>
        <h3 class="h3" style="margin:56px 0 20px">Details</h3>
        <div class="detail-row">
          ${C.details.map(e=>n(e,{group:`after`,cap:`${C.model}, detail`,sizes:`(min-width: 900px) 25vw, 50vw`})).join(``)}
        </div>
      </div>
    </section>`;x.innerHTML=`
<section class="bhero">
  <div data-hero-map></div>
  <figure class="bhero__photo">
    ${g(A,{alt:`${C.model}${C.wip?` as found`:`, rebuilt`}`,sizes:`(min-width: 860px) 36vw, 100vw`,eager:!0,high:!0})}
    <figcaption><span>${C.wip?`As found`:`Rebuilt, ${c(C.colour)}`}</span><span class="mono">${C.wip?`${C.years_dead} years dead`:`Delivered ${C.delivered}`}</span></figcaption>
  </figure>
  <div class="bhero__card">
    <p class="tag">No. ${C.no}${C.wip?`, on the bench now`:``}</p>
    <h1 class="h1">${C.year} ${c(C.model)}</h1>
    <p class="bhero__place">${c(C.found)}<br><span class="mono">${u(C.lat,C.lon,3)}</span></p>
    <div class="stage__meta" style="margin-top:14px"><span class="mapchip">${s(C.miles)} mi home</span><span class="mapchip">${C.years_dead} years dead</span><span class="mapchip">${C.wip?`On the bench`:`${s(C.hours)} h`}</span></div>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    <dl class="trip rv">${k.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>
  </div>
</section>

<section class="sec" style="padding-top:clamp(24px,4vw,48px)">
  <div class="wrap">
    <div class="sec__head rv">
      <h2 class="h2">As found</h2>
      <p class="lede">${c(C.found)}, after ${C.years_dead} years. Photographed in place before anything was moved.</p>
    </div>
    <div class="found">
      ${C.before.map(e=>n(e,{group:`found`,cap:`No. ${C.no} as found: ${C.found}`,sizes:`(min-width: 900px) 80vw, 100vw`})).join(``)}
    </div>
  </div>
</section>

<section class="sec sec--paper">
  <div class="wrap story">
    <p class="story__quote rv">${c(C.story)}</p>
    <div class="body rv" style="--d:.1s">${O.map(e=>`<p>${c(e)}</p>`).join(``)}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec__head sec__head--split rv">
      <div><h2 class="h2">The route home</h2><p class="lede" style="margin-top:16px">${s(C.miles)} miles from ${c(C.place)} to Unit 4, as the crow flies.</p></div>
    </div>
    <div class="routebox rv">
      <div data-route-map></div>
      <div class="routebox__legend"><span class="mapchip">${u(C.lat,C.lon,2)}</span><span class="scalebar" data-scale><i></i><span></span></span></div>
    </div>
    <ol class="legs">
      <li><b>Found</b><span>${c(C.found)}. Photographed, measured and bought at ${s(C.bought_kg)} kg.</span></li>
      <li><b>${s(C.miles)} miles home</b><span>Winched onto the truck and brought back at our cost${C.region===`na`?`, with a container crossing of the Atlantic`:``}.</span></li>
      <li><b>Unit 4, Old Tannery Yard</b><span>${C.wip?`On the bench now, stage 2 of 6.`:`${s(C.hours)} hours of work, then delivered in ${C.delivered}.`}</span></li>
    </ol>
  </div>
</section>

${j}

<section class="sec sec--tight">
  <div class="wrap">
    <nav class="pn" aria-label="More builds">
      <a href="./build.html?no=${T.no}"><div class="pn__img">${g(T.hero,{alt:``,sizes:`120px`})}</div><div><small>Previous, No. ${T.no}</small><b>${c(T.model)}</b></div></a>
      <a href="./build.html?no=${E.no}"><div class="pn__img">${g(E.hero,{alt:``,sizes:`120px`})}</div><div><small>Next, No. ${E.no}</small><b>${c(E.model)}</b></div></a>
    </nav>
    <p style="margin-top:28px;text-align:center"><a class="link" href="./builds.html">Back to all twelve builds</a></p>
  </div>
</section>`,m();var M=innerWidth<861,N=new b(i(`[data-hero-map]`),{dots:!1});v(N),N.addMarker({lon:h.lon,lat:h.lat,html:d(),cls:`mk--home`}),N.addMarker({lon:C.lon,lat:C.lat,html:l(C),cls:`is-active ${C.wip?`mk--wip`:``}`});var P=N.setRoute(`r`,_(C,h),{t:0,width:3}),F=()=>M?{top:20,right:0,bottom:70,left:0}:{top:90,right:Math.min(innerWidth*.36,520)+50,bottom:(i(`.bhero__card`)?.offsetHeight||280)+50,left:30},I=()=>N.under(F(),()=>N.fit([...P.pts,y(h.lon,h.lat)],M?40:60,2.4));N.insets=F(),N.set(N.viewAt(C.lon,C.lat,260)),N.onResize=()=>{N.insets=F(),N.set(I())},setTimeout(()=>{N.flyTo(I(),{duration:2200}),e.to(P,{t:1,duration:a.matches?0:2.2,delay:.4,ease:`power2.inOut`,onUpdate:()=>N.requestRender()})},a.matches?0:500);var L=new b(i(`[data-route-map]`),{dots:!0});v(L),L.addMarker({lon:h.lon,lat:h.lat,html:d(`Unit 4`),cls:`mk--home`}),L.addMarker({lon:C.lon,lat:C.lat,html:l(C),cls:`is-active ${C.wip?`mk--wip`:``}`});var R=L.setRoute(`r`,_(C,h),{t:0,width:3}),z=()=>L.fit([...R.pts,y(h.lon,h.lat)],M?40:80,2.4);L.set(z()),L.onResize=()=>L.set(z());var B=i(`[data-scale]`);L.onRender=()=>{let e=L.scale();B.firstElementChild.style.width=`${e.px.toFixed(0)}px`,B.lastElementChild.textContent=e.label},new IntersectionObserver((t,n)=>{t[0].isIntersecting&&(n.disconnect(),e.to(R,{t:1,duration:a.matches?0:2.4,ease:`power2.inOut`,onUpdate:()=>L.requestRender()}))},{threshold:.4}).observe(i(`.routebox`)),p(document),r(document);