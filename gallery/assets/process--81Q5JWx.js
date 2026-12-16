import{C as e,S as t,a as n,f as r,h as i,n as a,w as o}from"./common-B3fgkDKD.js";var s=document.querySelector(`[data-main]`),c=t.process,l={1:[`wreck_019`,`wreck_029`],2:[`work_043`,`detail_029`],3:[`work_016`,`work_020`],4:[`work_033`,`detail_034`],5:[`detail_020`,`detail_013`],6:[`done_116`,`done_129`]},u={1:16,2:160,3:1150,4:650,5:750,6:40},d=Math.max(...Object.values(u));s.innerHTML=`
<section class="page-top wrap pr-head">
  <p class="room-tag"><b>The process</b><span>Six rooms, about 3,100 hours</span></p>
  <h1 class="h1">Six rooms,<br>one car at a time.</h1>
  <div class="pr-head__cols">
    <p class="lead">Every car goes through the same six rooms in the same order. Nothing is skipped, and nothing moves on until the room before it is finished.</p>
    <ol class="pr-index label">
      ${c.map(e=>`<li><a href="#stage-${e.n}"><span class="no">${e.n}</span><b>${e.name}</b><span>${e.hours}</span></a></li>`).join(``)}
    </ol>
  </div>
</section>

<section class="hz" data-hz aria-label="The six rooms">
  <div class="hz__track" data-track>
    ${c.map((e,t)=>`
    <article class="hz__room" id="stage-${e.n}" aria-labelledby="st-${e.n}">
      <div class="hz__text">
        <p class="hz__n" aria-hidden="true">${String(e.n).padStart(2,`0`)}</p>
        <p class="room-tag"><b>Room ${e.n} of 6</b><span>${e.hours}</span></p>
        <h2 class="h2" id="st-${e.n}">${e.name}</h2>
        <p class="lead">${r(e.line)}</p>
        <p class="muted">${r(e.detail)}</p>
      </div>
      <div class="hz__hang hz__hang--${t%3}">
        ${[...e.photos,...l[e.n]].map((t,n)=>`<figure class="hz__f hz__f--${n}">${i(t,{lb:`stage-${e.n}`,sizes:n===0?`(max-width: 900px) 92vw, 34vw`:`(max-width: 900px) 44vw, 17vw`})}</figure>`).join(``)}
      </div>
    </article>`).join(``)}
  </div>
  <div class="hz__progress" aria-hidden="true"><i data-bar></i></div>
</section>

<section class="room wrap ledger" aria-labelledby="ledger-h">
  <h2 class="h2" id="ledger-h" data-reveal>Where the hours go</h2>
  <p class="muted measure" data-reveal>Typical hours per room on one of our cars. Metal takes the longest, because every panel we can save is saved.</p>
  <ul class="ledger__list">
    ${c.map(e=>`<li data-reveal><span class="ledger__name">${e.n}. ${e.name}</span><span class="ledger__bar"><i style="--w:${Math.max(1.5,u[e.n]/d*100)}%"></i></span><span class="ledger__h">${e.hours}</span></li>`).join(``)}
  </ul>
</section>

<section class="room wrap pr-end">
  <div class="pr-end__img hang" data-reveal>${i(`done_098`,{lb:`end`,sizes:`(max-width: 700px) 92vw, 50vw`})}</div>
  <div>
    <h2 class="h2" data-reveal>Every car leaves with its own book.</h2>
    <p class="lead" data-reveal>A bound record of the photographs and log entries from its rebuild, from the day we winched it out to the last road test.</p>
    <div class="pr-end__ctas">
      <a class="btn btn--ink" href="./builds.html">See the finished cars</a>
      <a class="btn" href="./sell.html">Sell us a wreck</a>
    </div>
  </div>
</section>`,a();var f=o.matchMedia();f.add(`(min-width: 901px) and (prefers-reduced-motion: no-preference)`,()=>{let e=s.querySelector(`[data-hz]`),t=s.querySelector(`[data-track]`),n=s.querySelector(`[data-bar]`),r=()=>t.scrollWidth-window.innerWidth,i=o.to(t,{x:()=>-r(),ease:`none`,scrollTrigger:{trigger:e,start:`top top`,end:()=>`+=`+r(),pin:!0,scrub:.6,invalidateOnRefresh:!0,anticipatePin:1,onUpdate:e=>n.style.transform=`scaleX(${e.progress})`}});t.querySelectorAll(`.hz__f`).forEach((e,t)=>{o.fromTo(e,{x:40+t%3*30},{x:-(40+t%3*30),ease:`none`,scrollTrigger:{trigger:e,containerAnimation:i,start:`left right`,end:`right left`,scrub:!0}})});let a=[...s.querySelectorAll(`.pr-index a`)],c=e=>{e.preventDefault();let n=+e.currentTarget.getAttribute(`href`).split(`-`)[1],a=t.children[n-1],o=i.scrollTrigger.start+Math.min(a.offsetLeft,r());window.__lenis?window.__lenis.scrollTo(o,{duration:1.4}):window.scrollTo({top:o,behavior:`smooth`})};return a.forEach(e=>e.addEventListener(`click`,c)),()=>a.forEach(e=>e.removeEventListener(`click`,c))}),f.add(`(max-width: 900px), (prefers-reduced-motion: reduce)`,()=>{s.querySelectorAll(`.hz__room`).forEach(e=>{n||o.from(e.querySelectorAll(`.hz__text > *, .hz__f`),{y:30,opacity:0,duration:.9,stagger:.07,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 80%`,once:!0}})})}),location.hash.startsWith(`#stage-`)&&window.addEventListener(`load`,()=>{setTimeout(()=>{let e=s.querySelector(`.pr-index a[href="${location.hash}"]`);e&&window.innerWidth>900?e.click():document.querySelector(location.hash)?.scrollIntoView()},150)});var p=s.querySelectorAll(`.ledger__bar i`);n||o.from(p,{scaleX:0,transformOrigin:`left`,duration:1.4,ease:`power3.out`,stagger:.08,scrollTrigger:{trigger:`.ledger__list`,start:`top 85%`}}),e.refresh();