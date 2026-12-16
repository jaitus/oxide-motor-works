import{C as e,D as t,E as n,L as r,M as i,R as a,S as o,a as s,b as c,c as l,d as u,f as d,g as f,k as p,o as m,p as h,r as g,s as _,t as v,u as y,v as b,x,y as S}from"./shell-BWwy0soS.js";var C=l.find(e=>e.no===i.build),w=e=>l.find(t=>t.no===e),T=8,E=(e,t,n)=>`M${e+n*T} ${t-3} L${e} ${t} L${e+n*T} ${t+3}`,D=(e,t,n)=>`M${e-3} ${t+n*T} L${e} ${t} L${e+3} ${t+n*T}`,O=(e,t,n)=>`<path d="${e}" class="${t}" pathLength="1" data-g="${n}"/>`,ee=[O(`M8 358 H712`,`cl`,0),O(`M143 222 V470`,`cl`,0),O(`M537 214 V470`,`cl`,0),`<circle cx="143" cy="305" r="56" class="c" pathLength="1" data-g="0"/>`,`<circle cx="537" cy="293" r="57" class="c" pathLength="1" data-g="0"/>`,O(`M38 300 V492`,`c`,1),O(`M690 290 V492`,`c`,1),O(`M350 142 H714`,`c`,1),O(`M600 358 H714`,`c`,1),O(`M38 420 H143`,`k`,2),O(`M143 420 H537`,`k`,2),O(`M537 420 H690`,`k`,2),O(`M38 478 H690`,`k`,2),O(`M706 142 V358`,`k`,2),O(`M62 224 L112 118 H252`,`k`,3),O(`M40 294 L22 330 V522 H132`,`k`,3),O(`M537 293 L566 104 H424`,`k`,3)].join(``),te=[E(38,420,1),E(143,420,-1),E(143,420,1),E(537,420,-1),E(537,420,1),E(690,420,-1),E(38,478,1),E(690,478,-1),D(706,142,1),D(706,358,-1)].map(e=>`<path d="${e}" class="k ah"/>`).join(``),ne=[[62,224],[40,294],[537,293]].map(([e,t])=>`<circle class="dot" cx="${e}" cy="${t}" r="3"/>`).join(``),k=(e,t)=>`left:${e/720*100}%;top:${t/540*100}%`,A=(e,t,n,r=``)=>`<span class="sv-lab ${r}" style="${k(e,t)}"><span data-to="${n}">0</span></span>`,j=(e,t,n,r,i=``)=>`<span class="sv-call ${i}" style="${k(e,t)}"><b>${n}</b>${r}</span>`,re=`
<section class="survey" id="survey" aria-label="A finished car, surveyed">
  <div class="survey-pin">
    <div class="survey-copy">
      <h1 class="display">Dead classics, rebuilt by hand.</h1>
      <p class="lede">${u(m.brand.promise)} Every one is measured against the factory drawing before a single bolt turns, and again before it leaves.</p>
      <div class="revs" role="list" aria-label="Drawing revision">
        <span role="listitem" class="on" data-rev="0">Rev A, survey</span><span role="listitem" data-rev="1">Rev B, as found</span><span role="listitem" data-rev="2">Rev C, restored</span>
      </div>
      <div class="scroll-cue"><i></i>Scroll to revise the drawing</div>
    </div>
    <div class="survey-fig">
      <div class="sv-frame" id="svFrame">
        <img class="sv-img sv-cyan" src="${e(i.done,!0)}" srcset="${e(i.done)} 720w, ${e(i.done,!0)} 1800w" sizes="(min-width: 1000px) 58vw, 100vw" width="1800" height="1350" alt="A silver Triumph TR3 in profile, drawn as a cyanotype survey" fetchpriority="high">
        <img class="sv-img sv-found" src="${e(i.found)}" srcset="${e(i.found)} 720w, ${e(i.found,!0)} 1800w" sizes="(min-width: 1000px) 58vw, 100vw" width="1800" height="1208" alt="An abandoned vintage car rusting in the desert, as found">
        <img class="sv-img sv-done" src="${e(i.done)}" srcset="${e(i.done)} 720w, ${e(i.done,!0)} 1800w" sizes="(min-width: 1000px) 58vw, 100vw" width="1800" height="1350" alt="The same Triumph TR3, restored, in full colour">
        <svg class="sv-lines" viewBox="0 0 720 540" preserveAspectRatio="none" aria-hidden="true">${ee}${te}${ne}</svg>
        <div class="sv-labels" aria-hidden="true">
          ${A(90,420,640)}${A(340,420,2235)}${A(613,420,965)}${A(364,478,3840)}${A(706,250,1270,`v`)}
          ${j(114,118,`A`,`Headlamp<i>, 7 in.</i>`)}${j(28,522,`B`,`Grille and apron`)}${j(566,104,`C`,`Wire wheel<i>, 48 spokes</i>`,`r`)}
        </div>
      </div>
      <div class="tb t4" id="svTb">
        <div><span class="k">Drawing</span><span class="v">OX-TR3-GA</span></div>
        <div><span class="k">Car</span><span class="v">Triumph TR3, ${C.year}</span></div>
        <div class="hide-m"><span class="k">Scale</span><span class="v">1:20, mm</span></div>
        <div class="hide-m"><span class="k">Sheet</span><span class="v">1 of 3</span></div>
        <div class="wide"><span class="k" id="svK">Revision A</span><span class="v" id="svState">Survey of a finished car. Dimensions in millimetres.</span></div>
      </div>
    </div>
  </div>
</section>`,M=(e,t,n,r)=>`<div class="n rv"><b><span data-count="${e}"${r?` data-dec="${r}"`:``}>0</span>${t?`<small>${t}</small>`:``}</b><div class="dim"></div><p>${n}</p></div>`,ie=`
<section class="sec wrap" aria-label="Oxide in numbers">
  <div class="statement">
    <p class="h3 rv">We only work on cars someone else has given up on.</p>
    <p class="lede rv muted">Scrapyards, barns, back fields and riverbanks. We buy what's left by the kilo, take it down to the last of its ${d(m.brand.partsPerCar)} parts and put it back together, measured, logged and photographed at every step.</p>
  </div>
  <div class="nums">
    ${M(m.brand.carsRebuilt,``,`Cars rebuilt since `+m.brand.founded)}
    ${M(m.brand.avgHours,`h`,`Average hours of handwork in every car`)}
    ${M(m.brand.partsPerCar,``,`Parts per car, each numbered, bagged and logged`)}
    ${M(62,`%`,`Original body steel kept, on average`)}
    ${M(14,`mo`,`Current waiting list for a commission`)}
    ${M(1,``,`Car on the bench at a time, per team`)}
  </div>
</section>`,ae=n.parts.map((e,t)=>`
  <div class="xv-part${t===6?` xv-7`:``}" data-i="${t}">
    ${S(e.key,{lb:`explode`,cap:`${e.no}, ${e.name}`,sizes:`200px`})}
    <div class="cap"><b>${e.no}</b>${u(e.name)}</div>
  </div>`).join(``),N=`
<section class="xv" id="xv" aria-label="Exploded view">
  <div class="xv-pin">
    <div class="xv-head">
      <h2 class="h3">Exploded view. Every part off, every part back.</h2>
      <p class="mono">Fig. 2<br>Packard 120, 1939<br>${d(m.brand.partsPerCar)} parts, 7 shown</p>
    </div>
    <div class="xv-stage" id="xvStage">
      <svg class="xv-svg" id="xvSvg" aria-hidden="true"></svg>
      <div class="xv-car">${S(n.base,{lb:`explode`,cap:`No. 198, Packard 120 Convertible, delivered`,sizes:`(min-width: 900px) 40vw, 80vw`})}<div class="xv-tint"></div></div>
      ${ae}
    </div>
    <div class="xv-foot"><span id="xvState">Assembled</span><span>Part numbers from the parts log</span></div>
  </div>
</section>`,P=(e,t)=>`
  <a class="fb rv" href="${_(e)}" data-sheet="${u(y(e))}">
    ${S(h(e),{alt:e.model,sizes:t})}
    <div class="tb t4">
      <div><span class="k">Drawing</span><span class="v">${y(e)}</span></div>
      <div><span class="k">Year</span><span class="v">${e.year}</span></div>
      <div><span class="k">Hours</span><span class="v">${d(e.hours)}</span></div>
      <div><span class="k">Bought</span><span class="v">${d(e.bought_kg)} kg</span></div>
    </div>
    <h3>${u(e.model)}</h3>
    <div class="meta"><span>${u(e.found)}</span><span>${e.years_dead} years dead</span></div>
  </a>`,F=`
<section class="sec wrap" aria-label="Recent builds">
  <div class="sec-head split">
    <span class="coord">Register, latest sheets</span>
    <h2 class="h2">Recent builds, signed off and driven home.</h2>
    <p class="muted">Each car gets a drawing number when it arrives and keeps it for life. Eleven are delivered; one is on the bench now.</p>
  </div>
  <div class="feat">${t.map((e,t)=>P(w(e),t===0?`(min-width: 900px) 58vw, 100vw`:`(min-width: 900px) 40vw, 100vw`)).join(``)}</div>
  <p class="mt-m"><a class="lnk" href="builds.html">Open the full register, all ${l.length} sheets ${s}</a></p>
</section>`,oe=`
<section class="sec wrap" aria-label="As found and restored">
  <div class="sec-head split">
    <span class="coord">Fig. 3, before and after</span>
    <h2 class="h2">Same chassis number. Different century, nearly.</h2>
    <p class="muted">The gap between the two photographs is measured in hours. Every one of them is logged.</p>
  </div>
  <div class="pairs">
    ${p.map(e=>{let t=w(e);return`
    <div class="pair rv">
      <h3><a href="${_(t)}">No. ${t.no}, ${u(t.model)}</a></h3>
      ${S(t.before[0],{lb:`pairs`,cap:`No. ${t.no} as found: ${t.found}`,sizes:`(min-width: 900px) 40vw, 50vw`,fig:`As found, ${t.years_dead} years dead`})}
      <div class="mid"><p><span>Found</span><span>Delivered</span></p><div class="dim"></div><p><b><span data-count="${t.hours}">0</span> h</b><span>${t.original_metal}% original</span></p></div>
      ${S(h(t),{lb:`pairs`,cap:`No. ${t.no} restored, ${t.colour}`,sizes:`(min-width: 900px) 40vw, 50vw`,fig:`Restored, ${t.delivered}`})}
    </div>`}).join(``)}
  </div>
</section>`,se=`
<section class="sec wrap" aria-label="Process">
  <div class="sec-head split">
    <span class="coord">Routing, six sheets</span>
    <h2 class="h2">Six stages. Around ${d(m.brand.avgHours)} hours.</h2>
    <p class="muted">The order never changes. Recover it, strip it, save the metal, rebuild the mechanicals, paint and trim it, then drive it home.</p>
  </div>
  <div class="route">
    ${m.process.map(e=>`
    <a href="process.html#stage-${e.n}" class="rv" data-sheet="Process">
      <span class="num">${b(e.n)} / 06</span>
      ${S(e.photos[0],{alt:e.name,sizes:`(min-width: 1000px) 16vw, 72vw`})}
      <h3>${u(e.name)}</h3>
      <p>${u(e.line)}</p>
      <span class="num">${u(e.hours)}</span>
    </a>`).join(``)}
  </div>
  <p class="mt-m"><a class="lnk" href="process.html">See the process, sheet by sheet ${s}</a></p>
</section>`,ce=`
<section class="sec wrap" aria-label="What owners and sellers say">
  <div class="sec-head"><span class="coord">Inspection notes</span><h2 class="h2">Signed off by the people who know the car best.</h2></div>
  <div class="notes">
    ${m.testimonials.map((e,t)=>`
    <figure class="note rv"><span class="no">Note ${b(t+1)}</span>
      <q>${u(e.quote)}</q>
      <figcaption class="sig"><b>Signed</b><span>${u(e.who)}</span></figcaption>
    </figure>`).join(``)}
  </div>
</section>`,le=`
<section class="sec wrap" aria-label="From the journal">
  <div class="sec-head split"><span class="coord">Engineering notes</span><h2 class="h2">From the workshop journal.</h2><p class="muted">How the work is actually done, written by the people doing it.</p></div>
  <div class="jl three">
    ${m.journal.slice(0,3).map((e,t)=>`
    <a class="ji rv" href="journal.html?i=${t}" data-sheet="Journal">
      ${S(e.photo,{alt:e.title,sizes:`(min-width: 900px) 30vw, 100vw`})}
      <span class="mono">EN-${b(m.journal.length-t,3)}, ${new Date(e.date).toLocaleDateString(`en-GB`,{day:`numeric`,month:`long`,year:`numeric`})}</span>
      <h3>${u(e.title)}</h3><p>${u(e.excerpt)}</p>
    </a>`).join(``)}
  </div>
  <p class="mt-m"><a class="lnk" href="journal.html">All notes ${s}</a></p>
</section>`,ue=`
<section class="sec tight wrap" aria-label="Work with us">
  <div class="cta2">
    <a href="sell.html" class="rv">${S(`wreck_027`,{alt:`Two rusted trucks in long grass`,sizes:`(min-width: 900px) 50vw, 100vw`})}<span class="mono">Change request, sell</span><div class="in-cta"><h3>Sell us a wreck.</h3><p>At least scrap price by weight, often more. We collect at our own cost, anywhere a winch can reach.</p><span class="btn solid">Start a valuation ${s}</span></div></a>
    <a href="commission.html" class="rv">${S(`done_072`,{alt:`A Lancia Aurelia B20 GT`,sizes:`(min-width: 900px) 50vw, 100vw`})}<span class="mono">Change request, commission</span><div class="in-cta"><h3>Commission a car.</h3><p>Tell us the model. We find a wreck to start from and rebuild it for you. Waiting list about 14 months.</p><span class="btn solid">Describe your car ${s}</span></div></a>
  </div>
</section>`;g(`home`,re+ie+N+`<div class="rule"></div>`+F+oe+se+ce+le+ue);var I=o(),de=c(`#svFrame`),L=x(`.sv-lines [pathLength]`),R=x(`.sv-lines .ah, .sv-lines .dot`),z=x(`.sv-lab`),B=x(`.sv-call`);function V(){x(`[data-to]`,de).forEach(e=>{let t={v:0},n=+e.dataset.to;I?e.textContent=d(n):a.to(t,{v:n,duration:1.4,ease:`power3.out`,onUpdate:()=>{e.textContent=d(Math.round(t.v))}})})}if(I)V();else{L.forEach(e=>{let t=f(e)||2e3;a.set(e,{strokeDasharray:`${t} ${t}`,strokeDashoffset:t})}),a.set([...R,...z,...B],{opacity:0});let e=a.timeline({delay:.5,onComplete:()=>a.set(L,{clearProps:`strokeDasharray,strokeDashoffset`})});[0,1,2,3].forEach((t,n)=>{e.to(L.filter(e=>e.dataset.g==t),{strokeDashoffset:0,duration:t===0?1.3:1,ease:`power2.inOut`,stagger:.07},n*.55)}),e.to(R,{opacity:1,duration:.4,stagger:.02},1.9).to(z,{opacity:1,duration:.4,stagger:.06,onStart:V},1.7).to(B,{opacity:1,duration:.5,stagger:.12},2.3).from(`.survey-copy .display`,{y:40,opacity:0,duration:1.2,ease:`expo.out`},0).from(`.survey-copy .lede, .revs, .scroll-cue, #svTb`,{y:20,opacity:0,duration:1,ease:`expo.out`,stagger:.08},.3)}var H=[[`Revision A`,`Survey of a finished car. Dimensions in millimetres.`],[`Revision B`,`As found: ${C.found}, ${C.years_dead} years dead. Bought for ${d(C.bought_kg)} kg of scrap.`],[`Revision C`,`Restored to the drawing: ${d(C.hours)} hours of handwork, ${C.original_metal}% original metal.`]],U=0,et=e=>{e!==U&&(U=e,x(`.revs span`).forEach((t,n)=>t.classList.toggle(`on`,n===e)),c(`#svK`).textContent=H[e][0],c(`#svState`).textContent=H[e][1])};a.matchMedia().add({ok:`(prefers-reduced-motion: no-preference)`},()=>{let e=c(`.sv-lines`);a.timeline({scrollTrigger:{trigger:`#survey`,start:`top top`,end:`+=170%`,pin:`.survey-pin`,scrub:.6,anticipatePin:1,onUpdate:e=>et(e.progress<.28?0:e.progress<.64?1:2)}}).to(`.sv-found`,{opacity:1,duration:.3,ease:`none`},.12).to([e,`.sv-labels`],{opacity:.22,duration:.25,ease:`none`},.12).to(`.sv-found`,{opacity:0,duration:.3,ease:`none`},.55).to(`.sv-done`,{opacity:1,duration:.3,ease:`none`},.55).to([e,`.sv-labels`],{opacity:1,duration:.25,ease:`none`},.6).to({},{duration:.15})});var W=c(`#xvStage`),G=c(`.xv-car`,W),K=x(`.xv-part`,W),q=c(`#xvSvg`),tt=[[0,0],[0,1],[.5,0],[1,0],[1,1],[.5,1],[1,1]],J=c(`.xv-tint`,W);Object.assign(J.style,{position:`absolute`,inset:`0`,background:`#2a6fc4`,mixBlendMode:`color`,opacity:`0`,pointerEvents:`none`});var Y=c(`.xv-car .ph img`,W),X=null;function Z(){X?.scrollTrigger?.kill(),X?.kill();let e=W.clientWidth,t=W.clientHeight,r=e<700;q.setAttribute(`viewBox`,`0 0 ${e} ${t}`);let i=G.offsetWidth,o=G.offsetHeight,s=(e-i)/2,l=(t-o)/2,u=``,d=K.map((a,c)=>{let d=n.parts[c],f=r&&c===6;a.style.display=f?`none`:``;let p=a.offsetWidth,m=a.offsetHeight,h=s+d.at[0]*i,g=l+d.at[1]*o,_=r?tt[c]:d.to,v=_[0]*(e-p),y=_[1]*(t-m),b=v+p/2,x=y+p/2<g?y+p:y;return f||(u+=`<line x1="${h}" y1="${g}" x2="${b}" y2="${x}" pathLength="1" data-i="${c}"/><circle cx="${h}" cy="${g}" r="3" data-i="${c}"/>`),{el:a,ax:h,ay:g,tx:v,ty:y,pw:p,hidden:f}});q.innerHTML=u;let f=x(`line`,q),p=x(`circle`,q);f.forEach(e=>{let t=Math.ceil(Math.hypot(e.x2.baseVal.value-e.x1.baseVal.value,e.y2.baseVal.value-e.y1.baseVal.value))+2;e.dataset.l=t}),d.forEach(e=>a.set(e.el,{x:e.ax-e.pw/2,y:e.ay-e.pw/2,scale:.2,opacity:0})),f.forEach(e=>a.set(e,{strokeDasharray:`${e.dataset.l} ${e.dataset.l}`,strokeDashoffset:+e.dataset.l})),a.set(p,{opacity:0});let m=d.filter(e=>!e.hidden);if(I){m.forEach(e=>a.set(e.el,{x:e.tx,y:e.ty,scale:1,opacity:1})),a.set(f,{strokeDasharray:`none`}),a.set(p,{opacity:1}),c(`#xvState`).textContent=`Exploded`;return}(X=a.timeline({scrollTrigger:{trigger:`#xv`,start:`top top`,end:`+=220%`,pin:`.xv-pin`,scrub:.7,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:e=>{c(`#xvState`).textContent=e.progress<.08?`Assembled`:e.progress<.62?`Exploded, parts numbered`:e.progress<.92?`Reassembling`:`Assembled, signed off`}}})).to(J,{opacity:.7,duration:.25},.02).to(Y,{filter:`grayscale(1) contrast(1.08)`,duration:.25},.02).to(p,{opacity:1,duration:.05,stagger:.02},.05),m.forEach((e,t)=>{X.to(e.el,{x:e.tx,y:e.ty,scale:1,opacity:1,duration:.32,ease:`power2.out`},.06+t*.025)}),X.to(f,{strokeDashoffset:0,duration:.3,ease:`power2.out`,stagger:.025},.06).to({},{duration:.2});let h=.62;m.forEach((e,t)=>{X.to(e.el,{x:e.ax-e.pw/2,y:e.ay-e.pw/2,scale:.2,opacity:0,duration:.28,ease:`power2.in`},h+t*.02)}),X.to(f,{strokeDashoffset:(e,t)=>+t.dataset.l,duration:.26,ease:`power2.in`,stagger:.02},h).to(p,{opacity:0,duration:.05},.88).to(J,{opacity:0,duration:.2},.8200000000000001).to(Y,{filter:`grayscale(0) contrast(1)`,duration:.2},.8200000000000001)}a.set(Y,{filter:`grayscale(0) contrast(1)`}),requestAnimationFrame(()=>{Z(),r.refresh()});var Q,$=window.innerWidth;window.addEventListener(`resize`,()=>{window.innerWidth!==$&&($=window.innerWidth,clearTimeout(Q),Q=setTimeout(()=>{Z(),r.refresh()},250))}),v();