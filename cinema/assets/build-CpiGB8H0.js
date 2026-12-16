import{S as e,_ as t,d as n,f as r,g as i,i as a,m as o,n as s,o as c,p as l,r as u,y as d}from"./shell-LPiMUFbt.js";import{t as f}from"./film-nJ7l097A.js";c(`builds`);var p=document.getElementById(`main`),m=Number(new URLSearchParams(location.search).get(`no`))||198,h=n(m)||r[0];document.title=`Episode ${h.ep}: ${h.title} | Oxide`;var g=r.indexOf(h),_=r[(g-1+r.length)%r.length],v=r[(g+1)%r.length],y=e.testimonials.find(e=>e.who.includes(`No. ${h.no}`)),b=[[1.05,-2,0,1.16,2,-1],[1.16,2,0,1.05,-1,0],[1.05,0,-1,1.15,0,1],[1.14,-1,1,1.04,1,-1]],x=h.wip?[{label:`Act one`,name:`As found`,grade:`cold`},{label:`Act two`,name:`On the bench now`,grade:`ember`}]:[{label:`Act one`,name:`As found`,grade:`cold`},{label:`Act two`,name:`On the bench`,grade:`ember`},{label:`Act three`,name:`Details`,grade:`amber`},{label:`Act four`,name:`Delivered`,grade:`gold`}],S=[],C=0,w=(e,t,n,r=`dissolve`)=>S.push({ch:e,key:t,sub:n,tin:S.length?r:void 0,dur:5.2,kb:b[C++%4],alt:n});h.before.forEach((e,t)=>w(0,e,t===0?`${h.found}. ${h.years_dead} years without anyone coming back for it.`:`Bought for ${o(h.bought_kg)} kg of scrap.`)),h.bench.forEach((e,t)=>w(1,e,h.benchCaption(e),t===0?`dip`:`dissolve`)),h.wip?w(1,h.details[0],`Stripped to the shell and waiting for its new floors.`):(h.details.forEach((e,t)=>w(2,e,t===0?`${h.colour}. Matched to the paint that survived under the trim.`:`Every piece refinished in-house.`,t===0?`dip`:`dissolve`)),h.after.forEach((e,t)=>w(3,e,t===0?`${o(h.hours)} hours later. ${h.original_metal}% of the body is original steel.`:t===h.after.length-1?`Delivered ${h.delivered}.`:``,t===0?`dip`:`dissolve`))),S[0].card={k:`Episode ${h.ep}`,t:h.title},S[0].cardDur=3.6;var T=[...h.before.map(e=>({k:e,c:`${h.model}, as found`})),...h.bench.map(e=>({k:e,c:h.benchCaption(e)})),...h.details.map(e=>({k:e,c:`${h.model}, detail`})),...h.after.map(e=>({k:e,c:`${h.model}, finished`}))].filter((e,t,n)=>n.findIndex(t=>t.k===e.k)===t),E=h.wip?[[`Car`,`${h.model}, ${h.year}`],[`Found`,h.found],[`Years dead`,h.years_dead],[`Bought by weight`,`${o(h.bought_kg)} kg`],[`Hours so far`,`Counting`],[`Original metal`,`Measured when the shell is clean`],[`Colour`,h.colour],[`Delivery`,`Not yet`]]:[[`Car`,`${h.model}, ${h.year}`],[`Found`,h.found],[`Years dead`,h.years_dead],[`Bought by weight`,`${o(h.bought_kg)} kg`],[`Hours on the bench`,o(h.hours)],[`Original metal`,`${h.original_metal}%`],[`Colour`,h.colour],[`Delivered`,h.delivered]],D=`
  <p class="film__card-k">Up next: episode ${v.ep}</p>
  <p class="film__card-t" style="transform:none">${l(v.title)}</p>
  <div class="acts">
    <a class="btn btn--play" href="${i.episode(v.no)}">${u.play} Play next episode</a>
    <button class="btn btn--ghost" type="button" data-film-replay>${u.replay} Watch again</button>
  </div>`;p.innerHTML=`
<section class="ep-hero" aria-labelledby="ep-t">
  <div class="ep-hero__frame">
    <figure class="ph ep-hero__img"><img src="${t(h.poster,`md`)}" alt="${l(h.model)}${h.wip?`, as found`:`, finished`}" fetchpriority="high" decoding="async"></figure>
    <div class="ep-hero__shade" aria-hidden="true"></div>
    <div class="ep-hero__copy wrap">
      <p class="ep-hero__n"><span>Episode ${h.ep} of ${r.length}</span><span>No. ${h.no}</span><span>${h.seasonName}</span>${h.wip?`<span class="rec" style="margin:0"><span aria-hidden="true"></span>In production</span>`:``}</p>
      <h1 class="display ep-hero__t" id="ep-t">${l(h.title)}</h1>
      <p class="ep-hero__meta"><b>${l(h.model)}, ${h.year}</b><span>${h.wip?`Runtime still counting`:`Runtime ${o(h.hours)} hours, about ${h.months} months`}</span><span>${h.years_dead} years dead</span></p>
      <p class="lede ep-hero__syn">${l(h.story)}</p>
      <div class="acts"><a class="btn btn--play" href="#watch">${u.play} Play episode</a><a class="btn btn--ghost" href="#stills">Stills</a></div>
    </div>
  </div>
</section>

<section class="ep-film" id="watch" aria-label="Episode film">
  <div class="wrap"><div id="film"></div></div>
</section>

${h.wip?`
<section class="section--tight" aria-labelledby="prog-h">
  <div class="wrap ep-split">
    <div>
      <h2 class="h2" id="prog-h">Where it’s up to</h2>
      <p class="lede" style="margin-top:16px">${l(h.story)} We add to this episode every week while the car is on the bench.</p>
    </div>
    <ol class="progress">
      ${d.map((e,t)=>`<li class="${t<2?`done`:t===2?`now`:``}"><span>${l(e.name)}</span><span class="small">${t<2?`Done`:t===2?`Now`:l(e.hours)}</span></li>`).join(``)}
    </ol>
  </div>
</section>`:``}

<section class="section--tight" id="stills" aria-labelledby="st-h">
  <div class="wrap row-head"><div><h2 class="h2" id="st-h">Stills</h2><p class="small" style="margin-top:12px">${T.length} frames from this episode. Open any of them full screen.</p></div></div>
  <div class="wrap stills">
    ${T.map(e=>a(e.k,{alt:e.c,lb:`stills`,cap:e.c}).replace(`</figure>`,`<figcaption>${l(e.c)}</figcaption></figure>`)).join(``)}
  </div>
</section>

${y?`
<section class="section" aria-label="What the owner said">
  <figure class="wrap ep-quote" data-reveal>
    <blockquote class="review__q">${l(y.quote)}</blockquote>
    <figcaption class="small" style="margin-top:18px">${l(y.who)}</figcaption>
  </figure>
</section>`:``}

<section class="endcredits" aria-labelledby="ec-h">
  <div class="wrap">
    <h2 class="endcredits__t" id="ec-h">${l(h.model)}</h2>
    <dl>${E.map(([e,t])=>`<div data-reveal><dt>${e}</dt><dd>${l(String(t))}</dd></div>`).join(``)}</dl>
  </div>
</section>

<nav class="ep-nav" aria-label="More episodes">
  <a href="${i.episode(_.no)}">${a(_.poster,{size:`md`,alt:``})}<span class="c"><span class="k">Previous episode, ${_.ep}</span><span class="t">${l(_.title)}</span><span class="small">${l(_.model)}, ${_.year}</span></span></a>
  <a href="${i.episode(v.no)}">${a(v.poster,{size:`md`,alt:``})}<span class="c"><span class="k">Up next, episode ${v.ep}</span><span class="t">${l(v.title)}</span><span class="small">${l(v.model)}, ${v.year}</span></span></a>
</nav>
<div class="wrap section--tight" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px">
  <a class="link" href="builds.html">All episodes</a>
  <a class="link" href="${h.wip?`commission.html`:`sell.html`}">${h.wip?`Commission one like it`:`Sell us the next one`}</a>
</div>`;var O=f(document.getElementById(`film`),{shots:S,chapters:x,compact:!0,autoplay:!1,end:D,label:`Episode ${h.ep}`});p.querySelector(`a[href="#watch"]`).addEventListener(`click`,()=>O.play());var k=!1;new IntersectionObserver(e=>{e[0].isIntersecting&&!k&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(k=!0,O.play())},{threshold:.6}).observe(O.stage),s(p);