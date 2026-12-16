import{S as e,a as t,f as n,h as r,m as i,n as a,o,u as s,w as c}from"./common-B3fgkDKD.js";var l=document.querySelector(`[data-main]`),u=[`work_051`,`work_037`,`detail_013`,`detail_016`,`wreck_030`,`work_038`],d=e.history_bw,f={work_001:[`Parc des Princes, Paris, 1925`,`A Bugatti with coachwork by La Carrosserie Profilée at the concours. Every panel shaped over a wooden buck.`],work_002:[`Parc des Princes, Paris, 1925`,`Amateur class, open four-seaters. The owner drove it there.`],work_039:[`Rebuilding an engine, 1920s`,`Head off, on the sand, with the tools in a canvas roll. No workshop for a hundred miles.`],work_040:[`Tacoma Speedway, 1920`,`Jimmy Murphy and his riding mechanic. The mechanic rode along because things broke.`],work_041:[`Tacoma Speedway, 1920`,`Eddie Miller on the board track. The cars were rebuilt between every race.`],work_042:[`Tacoma Speedway, 1920`,`Jimmy Murphy before the start. A year later he won the French Grand Prix.`]},p=e.wrecks_extra.filter(e=>![`wreck_011`,`wreck_027`,`wreck_030`,`wreck_033`].includes(e)).slice(0,12);if(l.innerHTML=`
<section class="page-top wrap ws-head">
  <p class="room-tag"><b>The workshop</b><span>Unit 4, Old Tannery Yard</span></p>
  <h1 class="h1">Six people,<br>one car.</h1>
  <div class="ws-head__grid">
    <div class="ws-head__img hang">${r(`workshop`,{lb:`ws`,eager:!0,sizes:`(max-width: 700px) 92vw, 58vw`})}</div>
    <div class="ws-head__text">
      <p class="lead">Oxide started in 2009 in a single lock-up with one welder. Today it is six people in a former tannery, still working on one car at a time.</p>
      <p class="muted">We do everything in-house apart from chrome plating and glass: metal, engines, paint, leather, wood and wiring. Every part is logged. Every car has a book.</p>
    </div>
  </div>
</section>

<section class="nums nums--plate" aria-label="The workshop in numbers">
  ${[[`2009`,`the year the first lock-up opened`],[i(e.brand.carsRebuilt),`cars rebuilt since`],[`6`,`people, and one winch truck`],[`14`,`months on the commission list`]].map(([e,t])=>`<div class="nums__i" data-reveal><b>${e}</b><span>${t}</span></div>`).join(``)}
</section>

<section class="room wrap team" aria-labelledby="team-h">
  <div class="sec-head">
    <h2 class="h2" id="team-h" data-reveal>The people</h2>
    <p class="muted team__note">No portraits. They would rather you looked at the work.</p>
  </div>
  <ol class="team__list" data-team>
    ${e.team.map((e,t)=>`
    <li class="team__p" data-reveal data-i="${t}">
      <span class="team__n">${String(t+1).padStart(2,`0`)}</span>
      <h3 class="team__name">${n(e.name)}</h3>
      <div class="team__meta label"><b>${n(e.role)}</b><span>${n(e.line)}</span></div>
      <div class="team__crop" aria-hidden="true">${r(u[t],{sizes:`(max-width: 700px) 40vw, 22vw`,alt:``})}</div>
    </li>`).join(``)}
  </ol>
  <div class="team__float" data-float aria-hidden="true">${u.map((e,t)=>`<img src="img/${e}-sm.webp" alt="" data-i="${t}" loading="lazy">`).join(``)}</div>
</section>

<section class="history" aria-labelledby="hist-h">
  <div class="wrap history__in">
    <div class="history__text">
      <p class="room-tag"><span>The history room</span><span>Archive photographs, 1920 to 1925</span></p>
      <h2 class="h2" id="hist-h" data-reveal>Why we do it this way</h2>
      <p class="lead" data-reveal>A hundred years ago a car was a thing people made with their hands, and kept going with their hands. The men in these photographs rebuilt engines in the desert and between races.</p>
      <p data-reveal>We are not nostalgic about it. We just think a car that someone gave up on deserves the same attention it got the day it was made. That takes about 3,100 hours, and we would rather spend them on one car than cut them short on three.</p>
    </div>
    <div class="history__hang">
      ${d.map((e,t)=>`<figure class="history__f history__f--${t}" data-reveal>${r(e,{lb:`history`,sizes:`(max-width: 700px) 92vw, 30vw`})}<figcaption class="label"><b>${f[e][0]}</b><span>${f[e][1]}</span></figcaption></figure>`).join(``)}
    </div>
  </div>
</section>

<section class="room wrap ws-quotes" aria-labelledby="wsq-h">
  <h2 class="h2" id="wsq-h" data-reveal>From the people we bought from, and built for</h2>
  <div class="quotes__grid">
    ${e.testimonials.map((e,t)=>`<figure class="quote quote--${t}" data-reveal><blockquote>${n(e.quote)}</blockquote><figcaption class="label"><span>${n(e.who)}</span></figcaption></figure>`).join(``)}
  </div>
</section>

<section class="room wrap yard" aria-labelledby="yard-h">
  <div class="sec-head">
    <h2 class="h2" id="yard-h" data-reveal>In the yard</h2>
    <p class="muted measure">Cars we have recovered or been offered, waiting for a slot on the bench. Some will be rebuilt. Some will give their parts to others.</p>
  </div>
  <div class="yard__grid">
    ${p.map(e=>`<figure data-reveal>${r(e,{lb:`yard`,sizes:`(max-width: 700px) 46vw, 22vw`})}<figcaption class="label"><b>${n(s(e).title)}</b><span>${n(s(e).sub.replace(/^As found\. /,``))}</span></figcaption></figure>`).join(``)}
  </div>
</section>

<section class="room wrap ws-cta">
  <h2 class="h2" data-reveal>Come and see the bench.</h2>
  <p class="lead" data-reveal>Visits are by appointment, Monday to Saturday. Wear boots.</p>
  <a class="btn btn--ink" href="./visit.html">Plan a visit</a>
</section>`,a(),!o&&!t){let e=l.querySelector(`[data-float]`),t=[...e.children],n=c.quickTo(e,`x`,{duration:.6,ease:`power3`}),r=c.quickTo(e,`y`,{duration:.6,ease:`power3`});l.querySelectorAll(`.team__p`).forEach(i=>{i.addEventListener(`mouseenter`,()=>{t.forEach(e=>e.classList.toggle(`is-on`,e.dataset.i===i.dataset.i)),e.classList.add(`is-on`)}),i.addEventListener(`mouseleave`,()=>e.classList.remove(`is-on`)),i.addEventListener(`mousemove`,e=>{n(e.clientX+24),r(e.clientY-90)})})}