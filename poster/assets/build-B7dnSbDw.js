import{S as e,a as t,c as n,f as r,h as i,i as a,l as o,n as s,o as c,r as l,u}from"./shell-u8G78YD-.js";import{n as d,r as f,t as p}from"./posters-BI-_O-kI.js";var m=new URLSearchParams(location.search).get(`no`),h=n(m)||o[0],g=h.index,_=o[(g-1+o.length)%o.length],v=o[(g+1)%o.length],y=p[g%p.length],b=d[g%d.length];document.title=`No. ${h.no}, ${h.model}. Oxide`;var x={circle:[`circle(36% at 50% 50%)`,`circle(75% at 50% 50%)`],quarter:[`circle(80% at 100% 100%)`,`circle(150% at 100% 100%)`],vbars:[`inset(0% 30% 0% 30%)`,`inset(0% 0% 0% 0%)`],hbars:[`inset(28% 0% 28% 0%)`,`inset(0% 0% 0% 0%)`],semi:[`circle(48% at 50% 100%)`,`circle(125% at 50% 100%)`],diamond:[`polygon(50% 4%, 80% 50%, 50% 96%, 20% 50%)`,`polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)`],arch:[`inset(4% 30% 0% 30% round 999px 999px 0px 0px)`,`inset(0% 0% 0% 0% round 0px 0px 0px 0px)`],ring:[`circle(30% at 50% 50%)`,`circle(75% at 50% 50%)`],tri:[`polygon(100% 0%, 100% 100%, 0% 100%)`,`polygon(100% -100%, 100% 100%, -100% 100%)`],slant:[`polygon(34% 0%, 76% 0%, 66% 100%, 24% 100%)`,`polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)`],steps:[`polygon(0% 100%, 0% 66%, 33% 66%, 33% 33%, 66% 33%, 66% 0%, 100% 0%, 100% 100%)`,`polygon(0% 100%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 100% 0%, 100% 100%)`],bench:[`inset(12% 12% 12% 12%)`,`inset(0% 0% 0% 0%)`]},S=(e,t)=>`No. ${h.no}, ${h.model}. ${t}`,C=h.wip?[[`Year`,h.year,`big`],[`Found`,h.found,``],[`Years dead`,h.years_dead,`big`],[`Bought by weight`,`${r(h.bought_kg)} kg`,`big`],[`Hours so far`,`Counting`,``],[`Original metal`,`Being measured`,``],[`Colour`,h.colour,``],[`Delivered`,`Not yet`,``]]:[[`Year`,h.year,`big`],[`Found`,h.found,``],[`Years dead`,h.years_dead,`big`],[`Bought by weight`,`${r(h.bought_kg)} kg`,`big`],[`Hours of hand work`,r(h.hours),`big`],[`Original metal`,`${h.original_metal}%`,`big bar`],[`Colour`,h.colour,``],[`Delivered`,h.delivered,`big`]],w=h.wip?`It came to us from a ${h.found.toLowerCase().replace(/,.*$/,``)} in ${h.found.split(`, `)[1]||`the field`}, after ${h.years_dead} years without moving. We bought ${r(h.bought_kg)} kg of it at scrap price. Every part that came off is bagged, numbered and photographed, and the shell is on the jig. Floors come next.`:`It came to us after ${h.years_dead} years without moving, and we paid for ${r(h.bought_kg)} kg of it at scrap price. ${r(h.hours)} hours later it left in ${h.colour.toLowerCase()}, with ${h.original_metal}% of its body still the steel it was built with, and a bound book of every photograph taken along the way.`,T=h.before,E=h.wip?[]:h.after,D=`
<article class="bd pt-${b}-page">
  <header class="bd-hero">
    ${s(12)}
    <div class="g bd-hero__g">
      <p class="bd-hero__no" style="--s:1/6"><small>No.</small>${h.no}</p>
      <div class="bd-hero__t" style="--s:7/13">
        ${h.wip?`<p class="bd-flag">On the bench now</p>`:``}
        <h1 class="bd-hero__h">${u(h.model)}</h1>
        <dl class="mini">
          <div><dt>Built</dt><dd>${h.year}</dd></div>
          <div><dt>Found</dt><dd>${u(h.found)}</dd></div>
          <div><dt>${h.wip?`Status`:`Delivered`}</dt><dd>${h.wip?u(h.status):h.delivered}</dd></div>
        </dl>
      </div>
    </div>
    <div class="bd-hero__frame" data-shape="${y}">
      <div class="bd-hero__img${h.wip?` duo`:``}" style="clip-path:${x[y][0]}">
        ${a(h.hero,{sm:!1,eager:!0,alt:S(h.hero,h.wip?`As it is now, on the bench.`:`As delivered.`),lb:`build`,cap:S(h.hero,h.wip?`On the bench.`:`As delivered.`)})}
      </div>
    </div>
  </header>

  <section class="sec specs" aria-labelledby="specs-h">
    <div class="g">
      <h2 id="specs-h" class="h2" style="--s:1/7" data-split>The numbers.</h2>
      <p class="lead" style="--s:8/13" data-reveal>${u(h.story)}</p>
    </div>
    <dl class="specs__t">
      ${C.map(([e,t,n])=>`
      <div class="g specs__row ${n}" data-reveal>
        <dt style="--s:1/4">${e}</dt>
        <dd style="--s:4/13">${u(t)}${n.includes(`bar`)?`<span class="specs__bar" aria-hidden="true"><i style="--p:${h.original_metal/100}"></i></span>`:``}</dd>
      </div>`).join(``)}
    </dl>
  </section>

  <section class="sec found ink" aria-labelledby="found-h">
    ${s(12)}
    <div class="g found__g">
      <div class="found__t" style="--s:1/5">
        <h2 id="found-h" class="h2" data-split>As found.</h2>
        <p class="found__where">${u(h.found)}.</p>
        <p class="found__dead"><span>${h.years_dead}</span> years dead</p>
      </div>
      <div class="found__main" style="--s:5/13">
        <span class="m-bars found__bars duo" data-wipe="down">${a(T[0],{sm:!1,alt:S(T[0],`As found.`),lb:`build`,cap:S(T[0],`As found.`)})}</span>
      </div>
      ${T.slice(1).map((e,t)=>`<div class="found__more" style="--s:${t%2?`9/13`:`5/9`}"><span class="m-circle duo duo--hover">${a(e,{alt:S(e,`As found.`),lb:`build`,cap:S(e,`As found.`)})}</span></div>`).join(``)}
    </div>
  </section>

  <section class="sec story" aria-label="The story">
    <div class="g">
      <p class="story__q" style="--s:1/2" aria-hidden="true">“</p>
      <p class="story__big" style="--s:2/12" data-split>${u(h.story)}</p>
      <p class="story__more" style="--s:6/12" data-reveal>${u(w)}</p>
    </div>
  </section>

  ${h.wip?`
  <section class="sec bench red" aria-labelledby="bench-h">
    ${s(12)}
    <div class="g">
      <h2 id="bench-h" class="h2" style="--s:1/8" data-split>Where it is now.</h2>
      <p class="lead" style="--s:8/13" data-reveal>Stage 2 of 6 is done. The shell is stripped and on the jig, waiting for new floors. Photographs go up here as the work happens.</p>
    </div>
    <ol class="g bench__stages">
      ${i.map(e=>`
      <li class="bench__st ${e.n<3?`is-done`:e.n===3?`is-next`:``}" style="--s:${(e.n-1)*2+1}/${(e.n-1)*2+3};--sm:${(e.n-1)%2*3+1}/${(e.n-1)%2*3+4}">
        <span class="bench__n">${e.n}</span>
        <span class="bench__name">${e.name}</span>
        <span class="bench__s">${e.n<3?`Done`:e.n===3?`Next`:u(e.hours)}</span>
      </li>`).join(``)}
    </ol>
    <div class="g bench__more">
      ${h.details.map(e=>`<span class="m-quarter bench__pic" style="--s:1/5">${a(e,{alt:S(e,`On the bench.`),lb:`build`,cap:S(e,`On the bench.`)})}</span>`).join(``)}
      <div style="--s:6/13" class="bench__cta">
        <p class="h3">Not spoken for yet.</p>
        <p>If you want this Champion when it is done, you can commission it now and choose the colour.</p>
        <p><a class="btn btn--ink" href="commission.html">Commission this car</a></p>
      </div>
    </div>
  </section>`:`
  <section class="sec done" aria-labelledby="done-h">
    <div class="g done__head">
      <h2 id="done-h" class="h2" style="--s:1/8" data-split>As delivered.</h2>
      <p class="lead" style="--s:8/13" data-reveal>${u(h.colour)}. ${h.delivered}. ${h.original_metal}% original steel.</p>
    </div>
    <div class="g done__grid">
      ${E.map((e,t)=>{let n=[`1/9`,`9/13`,`1/5`,`5/13`][t%4];return`<figure class="done__f done__f--${t%4}" style="--s:${n}" data-wipe="${t%2?`left`:`up`}">${a(e,{sm:t%4!=0&&t%4!=3,alt:S(e,`As delivered.`),lb:`build`,cap:S(e,`As delivered.`)})}</figure>`}).join(``)}
      ${E.length%2?`<div class="done__block red" style="--s:9/13"><p class="done__big">${r(h.hours)}</p><p>hours, from ${r(h.bought_kg)} kg of scrap to the road.</p></div>`:``}
    </div>
  </section>

  <section class="sec dets ink" aria-labelledby="dets-h">
    <div class="g">
      <h2 id="dets-h" class="h2" style="--s:1/7" data-split>Details.</h2>
      <p style="--s:8/13" class="dets__p" data-reveal>The small things that take the longest: brightwork, gauges, leather and wheels, each one taken apart and remade or saved.</p>
    </div>
    <div class="g dets__grid">
      ${[...h.details,...h.extra,...h.more].map((e,t)=>`<span class="dets__item ${[`m-circle`,`m-square`,`m-quarter`,`m-semi`,`m-diamond`,`m-arch`][t%6]}" style="--s:${t%4*3+1}/${t%4*3+4};--sm:${t%2*3+1}/${t%2*3+4}" data-reveal>${a(e,{alt:S(e,`Detail.`),lb:`build`,cap:S(e,`Detail.`)})}</span>`).join(``)}
    </div>
  </section>`}

  <section class="sec gal" aria-labelledby="gal-h">
    <div class="g">
      <h2 id="gal-h" class="h3" style="--s:1/7">Every photograph of No. ${h.no}</h2>
      <p style="--s:7/13" class="gal__p">${h.all.length} photographs. Open any of them full size; swipe or use the arrow keys to move through.</p>
    </div>
    <ul class="g gal__grid">
      ${h.all.map((e,t)=>`<li>${a(e,{alt:S(e,`Photograph ${t+1}.`),lb:`gallery`,cap:S(e,`Photograph ${t+1} of ${h.all.length}.`)})}</li>`).join(``)}
    </ul>
  </section>

  <nav class="sec pn" aria-label="Other builds">
    <div class="g pn__g">
      <div class="pn__col" style="--s:1/6;--sm:1/4">
        <p class="pn__h">Previous build</p>
        ${f(_)}
      </div>
      <div class="pn__mid" style="--s:6/8">
        <a class="link" href="builds.html">All builds</a>
      </div>
      <div class="pn__col" style="--s:8/13;--sm:4/7">
        <p class="pn__h">Next build</p>
        ${f(v)}
      </div>
    </div>
  </nav>
</article>`;l(`builds`,D),t(()=>{if(c)return;let t=document.querySelector(`.bd-hero__img`);e.fromTo(t,{scale:.96},{scale:1,duration:1.4,ease:`expo.out`}),e.to(t,{clipPath:x[y][1],ease:`none`,scrollTrigger:{trigger:`.bd-hero__frame`,start:`top 75%`,end:`bottom 70%`,scrub:.5}}),e.from(`.bd-hero__no`,{yPercent:30,opacity:0,duration:1.2,ease:`expo.out`,delay:.2}),e.from(`.bd-hero__t > *`,{y:30,opacity:0,duration:1,ease:`expo.out`,stagger:.08,delay:.35}),document.querySelectorAll(`.specs__bar i`).forEach(t=>e.from(t,{scaleX:0,duration:1.4,ease:`power3.out`,scrollTrigger:{trigger:t,start:`top 90%`,once:!0}}))});