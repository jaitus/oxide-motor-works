import{C as e,D as t,_ as n,a as r,c as i,d as a,f as o,g as s,i as c,l,m as u,n as d,o as f,p,r as m,s as h,t as g,u as _,w as v}from"./core-Q2bb0Y_c.js";/* empty css              */var y=c(s().get(`no`))||c(198),b=e(y.year),x=p(y),S=f(y),C=m.indexOf(y),w=m[(C-1+m.length)%m.length],T=m[(C+1)%m.length];document.title=`No. ${y.no}, ${y.model} (${y.year}) | Oxide`;var E=[16,160,1150,650,750,40],D=E.reduce((e,t)=>e+t,0),O=E.map(e=>Math.round(e/D*y.hours)),k=g(y),A=r(y),j=x?y.before[0]:l(y),M=x?[`${y.found}. ${y.story}`,`It came to us weighing ${i(y.bought_kg)} kilograms on the yard scale, after ${y.years_dead} years standing in the open. We paid scrap price for it and collected it ourselves.`,`The strip is finished: every part has been numbered, bagged and photographed. Next the rotten floors come out, and new steel goes in, shaped by hand. Colour is still to be decided; Lena is looking for original paint under the trim.`]:[`${y.found}. ${y.story}`,`We bought it for scrap weight, ${i(y.bought_kg)} kilograms on the yard scale. It had been dead for ${y.years_dead} years, since about ${S}, and it looked it.`,`The rebuild took ${i(y.hours)} hours across all six stages. ${y.original_metal}% of the body is the steel it left the factory with; the rest was made here, by hand, to the factory pattern. It went home in ${y.colour.charAt(0).toLowerCase()+y.colour.slice(1)} in ${y.delivered}, with its bound logbook.`],N=[[`Build`,`No. ${y.no}`],[`Model`,y.model],[`Year built`,y.year],[`Found`,y.found],[`Years dead`,`${y.years_dead}`],[`Bought by weight`,`${i(y.bought_kg)} kg`],[`Hours`,x?`In progress`:i(y.hours)],[`Original metal`,x?`Being assessed`:`${y.original_metal}%`],[`Colour`,y.colour],[`Delivered`,x?`Due 2027`:y.delivered]],P=[...k.map(e=>[e,`${y.model}, after the rebuild`]),...A.map(e=>[e,`${y.model}, detail`])];x&&P.unshift(...y.before.slice(1).map(e=>[e,`${y.model}, as found`])),document.getElementById(`main`).innerHTML=`
  <section class="bh bh--${b}" data-era="${b}">
    <div class="bh__deco" aria-hidden="true"></div>
    <div class="bh__in">
      <p class="bh__no">No. ${y.no}${x?`, on the bench now`:``}</p>
      <h1 class="bh__t">${h(y.model)}</h1>
      <p class="bh__year">${y.year}</p>
      <figure class="bh__ph">${_(j,{alt:`${y.model}${x?`, as found`:`, after the rebuild`}`,eager:!0,full:!0,sizes:`(max-width: 760px) 100vw, 70vw`,lb:`hero`,cap:`No. ${y.no}, ${y.model}`})}</figure>
      <p class="bh__line">${h(y.story)}</p>
    </div>
  </section>

  <section class="lifeband wrap" data-reveal>
    <dl class="lifeband__nums">
      <div><dt>Built</dt><dd>${y.year}</dd></div>
      <div><dt>Left for dead</dt><dd>${S}</dd></div>
      <div><dt>Years dead</dt><dd>${y.years_dead}</dd></div>
      <div><dt>${x?`Due back`:`Back on the road`}</dt><dd>${x?`2027`:y.delivered}</dd></div>
    </dl>
    ${u(y,{labels:!1})}
    <div class="lifeband__scale" aria-hidden="true"><span>1930</span><span>1950</span><span>1970</span><span>1990</span><span>2010</span><span>2026</span></div>
  </section>

  <section class="found section">
    <div class="wrap found__grid">
      <div class="found__txt">
        <h2 class="found__t">As found</h2>
        <p class="found__where">${h(y.found)}</p>
        <p class="found__big"><b>${y.years_dead}</b> years without anyone turning the key.</p>
      </div>
      <div class="found__ph">
        ${y.before.map((e,t)=>`<figure class="found__f found__f--${t}">${_(e,{alt:`${y.model} as found, ${t+1} of ${y.before.length}`,sizes:`(max-width: 760px) 100vw, 50vw`,lb:`found`,cap:`${y.model} as found. ${y.found}.`})}</figure>`).join(``)}
      </div>
    </div>
  </section>

  ${x?``:`
  <section class="compare section wrap" data-reveal>
    <h2 class="vh">Before and after</h2>
    <div class="cmp" style="--p:50%">
      <div class="cmp__a">${_(l(y),{alt:`${y.model} after the rebuild`,sizes:`(max-width: 760px) 100vw, 90vw`})}<span>${y.delivered}</span></div>
      <div class="cmp__b">${_(y.before[0],{alt:`${y.model} as found`,sizes:`(max-width: 760px) 100vw, 90vw`})}<span>As found</span></div>
      <span class="cmp__handle" aria-hidden="true"></span>
      <label class="vh" for="cmp">Drag to compare the car as found with the car today</label>
      <input id="cmp" class="cmp__range" type="range" min="0" max="100" value="50">
    </div>
    <p class="cmp__cap">Drag across: as found on the left, today on the right.</p>
  </section>`}

  <section class="story section">
    <div class="wrap story__grid">
      <h2 class="story__t">The story</h2>
      <div class="story__body">${M.map((e,t)=>`<p${t===0?` class="story__first"`:``}>${h(e)}</p>`).join(``)}</div>
    </div>
  </section>

  <section class="log section wrap">
    <div class="shead"><h2>${x?`Where it is now`:`Where the hours went`}</h2><p>${x?`Recovered and stripped. The long part starts next.`:`${i(y.hours)} hours in total. Metal always takes the most.`}</p></div>
    <ol class="log__list">
      ${v.process.map((e,t)=>{let n=!x||t<2,r=x&&t===2,a=x?n?100:0:Math.max(2,O[t]/Math.max(...O)*100);return`<li class="log__row${n?` is-done`:``}${r?` is-now`:``}">
          <span class="log__n">0${e.n}</span>
          <span class="log__name">${e.name}</span>
          <span class="log__bar"><i style="--w:${a}%"></i></span>
          <span class="log__h">${x?n?`Done`:r?`Next`:`To come`:`${i(O[t])} h`}</span>
        </li>`}).join(``)}
    </ol>
    <p class="log__more"><a class="textlink" href="./process.html">What happens at each stage</a></p>
  </section>

  <section class="gal section">
    <div class="wrap">
      <div class="shead"><h2>${x?`On the bench`:`Back on the road`}</h2><p>${P.length} photographs. Tap any of them to look closer; swipe or use the arrow keys to move through.</p></div>
      <div class="gal__grid">
        ${P.map(([e,t],n)=>`<figure class="gal__f gal__f--${n%7}">${_(e,{alt:t,sizes:`(max-width: 760px) 100vw, 40vw`,lb:`gallery`,cap:t})}</figure>`).join(``)}
      </div>
    </div>
  </section>

  <section class="specs section wrap" data-era="${b}">
    <h2 class="specs__t">Specification</h2>
    <dl class="specs__list">${N.map(([e,t])=>`<div><dt>${e}</dt><dd>${h(t)}</dd></div>`).join(``)}</dl>
  </section>

  <nav class="pn" aria-label="Previous and next on the timeline">
    ${[[`Earlier`,w],[`Later`,T]].map(([t,n])=>`
      <a class="pn__a" href="${d(n)}" data-era="${e(n.year)}" data-year="${n.year}">
        ${_(l(n),{alt:``,sizes:`(max-width: 760px) 100vw, 50vw`})}
        <span class="pn__l">${t} on the timeline</span>
        <span class="pn__t">${h(n.model)}</span>
        <span class="pn__y">${n.year}</span>
      </a>`).join(``)}
  </nav>`,o({page:`builds.html`}),a();var F=document.querySelector(`.cmp`);if(F){let e=F.querySelector(`.cmp__range`),r=e=>F.style.setProperty(`--p`,`${e}%`);if(e.addEventListener(`input`,()=>r(e.value)),!n){let n={v:86};t.to(n,{v:50,duration:1.6,ease:`expo.inOut`,scrollTrigger:{trigger:F,start:`top 70%`,once:!0},onUpdate:()=>{r(n.v),e.value=n.v}})}}n||(t.timeline({delay:.15}).from(`.bh__ph`,{clipPath:`inset(12% 12% 12% 12%)`,duration:1.4,ease:`expo.inOut`}).from(`.bh__t, .bh__year, .bh__no, .bh__line`,{y:50,opacity:0,stagger:.07,duration:1.1,ease:`expo.out`},.4),t.from(`.log__bar i`,{scaleX:0,transformOrigin:`left`,stagger:.08,duration:1.2,ease:`expo.out`,scrollTrigger:{trigger:`.log__list`,start:`top 80%`,once:!0}}),document.querySelectorAll(`.gal__f, .found__f`).forEach(e=>{t.from(e,{y:60,opacity:0,duration:1,ease:`expo.out`,scrollTrigger:{trigger:e,start:`top 92%`,once:!0}})}));var I=document.querySelector(`[data-nav]`),L=document.querySelector(`.bh`),R=()=>{L.getBoundingClientRect().bottom>70?I.dataset.era=b:delete I.dataset.era};window.addEventListener(`scroll`,R,{passive:!0}),R();