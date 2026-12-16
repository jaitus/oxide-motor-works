import{S as e,_ as t,a as n,f as r,g as i,i as a,n as o,o as s,r as c,s as l,u,y as d}from"./shell-u8G78YD-.js";var f=[`work_051`,`work_044`,`detail_029`,`detail_020`,`wreck_029`,`work_038`],p=[`m-quarter`,`m-circle`,`m-semi`,`m-square`,`m-bar`,`m-diamond`],m=[`red`,`ink`,`white`,`ink`,`white`,`red`],h=e=>e.split(` `).filter(e=>/^[A-Z]/.test(e)).map(e=>e[0]).slice(0,2).join(``),g={work_001:`A concours d’élégance at the Parc des Princes, Paris, 1925.`,work_002:`A Bugatti bodied by La Carrosserie Profilée, Paris, 1925.`,work_039:`Rebuilding an engine in the desert, in the early twenties.`,work_040:`Jimmy Murphy’s car, Indianapolis, 1920.`,work_041:`Eddie Miller at the Tacoma Speedway, 1920.`,work_042:`Jimmy Murphy at the Tacoma Speedway, 1920.`},_=`
<section class="ph wh">
  ${o(12)}
  <div class="g">
    <h1 class="ph__h" style="--s:1/10">Six people<span class="tred">.</span><br>One car at a time.</h1>
    <p class="ph__p" style="--s:10/13">${u(l.address)}. A lock-up with one welder in ${l.founded}; four bays, a paint booth and a jig today.</p>
  </div>
</section>
<div class="wh__pic m-bars" data-wipe="down">${a(`workshop`,{sm:!1,eager:!0,alt:`The Oxide workshop floor, with a car on stands`,lb:`floor`,cap:`The workshop floor.`})}</div>

<section class="sec wn" aria-labelledby="wn-h">
  <div class="g">
    <h2 id="wn-h" class="h2" style="--s:1/8" data-split>A small shop, by choice.</h2>
    <p class="lead" style="--s:8/13" data-reveal>We could take on more cars. We don’t, because the work only stays this good when the same six people touch every part of every car.</p>
  </div>
  <dl class="g wn__t">
    <div class="wn__c red" style="--s:1/4;--sm:1/4"><dt>Founded</dt><dd>${l.founded}</dd></div>
    <div class="wn__c ink" style="--s:4/7;--sm:4/7"><dt>Cars rebuilt</dt><dd data-count="${l.carsRebuilt}">${l.carsRebuilt}</dd></div>
    <div class="wn__c white" style="--s:7/10;--sm:1/4"><dt>Average hours a car</dt><dd data-count="${l.avgHours}">${r(l.avgHours)}</dd></div>
    <div class="wn__c red" style="--s:10/13;--sm:4/7"><dt>Parts logged a car</dt><dd data-count="${l.partsPerCar}">${r(l.partsPerCar)}</dd></div>
  </dl>
</section>

<section class="sec team" aria-labelledby="team-h">
  <div class="g">
    <h2 id="team-h" class="h2" style="--s:1/8" data-split>The crew.</h2>
    <p style="--s:8/13" class="team__p" data-reveal>No portraits. They would rather you looked at the cars. Each of them gets a poster instead.</p>
  </div>
  <ul class="g team__grid">
    ${i.map((e,t)=>`
    <li class="tp ${m[t]} tp--${t}" style="--s:${t%3*4+1}/${t%3*4+5}" data-reveal>
      <span class="tp__ini" aria-hidden="true">${h(e.name)}</span>
      <span class="tp__pic ${p[t]}">${a(f[t],{alt:``})}</span>
      <span class="tp__n">${String(t+1).padStart(2,`0`)}</span>
      <h3 class="tp__name">${u(e.name)}</h3>
      <p class="tp__role">${u(e.role)}</p>
      <p class="tp__line">${u(e.line)}</p>
    </li>`).join(``)}
  </ul>
</section>

<section class="sec hist ink" aria-labelledby="hist-h">
  ${o(12)}
  <div class="g hist__g">
    <h2 id="hist-h" class="h2" style="--s:1/9" data-split>A hundred years ago, a car was a thing you mended.</h2>
    <div class="hist__t" style="--s:1/6">
      <p>The first cars were built by hand and kept going by hand. When something broke at the roadside you took it apart, made the piece and drove home. Coachbuilders shaped bodies over wooden bucks. Mechanics rebuilt engines in the desert with what they had in the truck.</p>
      <p>Somewhere along the way, that changed. Cars became things you replaced. The ones that broke got pushed behind barns and into hedges, and the knowledge of how to make them right again went into fewer and fewer heads.</p>
      <p>Oxide exists because Ruth thought that was a waste: of the cars, and of the skill. Every car we rebuild is made the way these were. By hand, over bucks, from the drawing.</p>
    </div>
    <ul class="hist__pics" style="--s:6/13">
      ${d.history_bw.map((e,t)=>`<li class="hist__p hist__p--${t}"><span class="m-circle bw">${a(e,{alt:g[e],lb:`archive`,cap:g[e]})}</span></li>`).join(``)}
    </ul>
  </div>
</section>

<section class="sec floor" aria-labelledby="floor-h">
  <div class="g">
    <h2 id="floor-h" class="h2" style="--s:1/8" data-split>On the floor this month.</h2>
    <p class="lead" style="--s:8/13" data-reveal>Engines on stands, panels on the wheel, a Rolls-Royce interior in pieces and a Studebaker on the jig.</p>
  </div>
  <div class="g floor__grid">
    ${[`sparks`,`workshop`,`work_033`,`engine`,`detail_016`,`work_043`].map((e,t)=>`<span class="floor__f floor__f--${t}">${a(e,{sm:t!==0,alt:`Work on the workshop floor`,lb:`floor`,cap:`On the workshop floor.`})}</span>`).join(``)}
  </div>
</section>

<section class="sec tq red" aria-labelledby="tq-h">
  <div class="g"><h2 id="tq-h" class="h2" style="--s:1/9" data-split>The people we bought from, and built for.</h2></div>
  <ul class="g tq__grid">
    ${t.map((e,t)=>`<li class="tq__c tq__c--${t}" style="--s:${t%2?`7/13`:`1/7`}" data-reveal>
      <span class="tq__n">${String(t+1).padStart(2,`0`)}</span>
      <blockquote><p>${u(e.quote)}</p></blockquote>
      <p class="tq__who">${u(e.who)}</p>
    </li>`).join(``)}
  </ul>
</section>

<section class="sec wcta" aria-label="Visit">
  <div class="g">
    <p class="h2" style="--s:1/8" data-split>Come and see. Wear boots.</p>
    <p style="--s:8/13" class="wcta__p" data-reveal>${u(l.hours)}. ${u(l.visits)}.<br><a class="btn btn--ink" href="visit.html">Plan a visit</a></p>
  </div>
</section>`;c(`workshop`,_),n(()=>{s||(e.utils.toArray(`.hist__p`).forEach((t,n)=>e.from(t,{scale:0,duration:1.2,ease:`expo.out`,delay:n*.08,scrollTrigger:{trigger:`.hist__pics`,start:`top 80%`,once:!0}})),e.utils.toArray(`.hist__p`).forEach((t,n)=>e.to(t,{yPercent:(n%2?-1:1)*12,ease:`none`,scrollTrigger:{trigger:`.hist`,start:`top bottom`,end:`bottom top`,scrub:!0}})))});