import{C as e,S as t,f as n,g as r,h as i,i as a,l as o,m as s,o as c,p as l,r as u,s as d,v as f,x as p,y as m}from"./shell-CJ7LUWwM.js";import{t as h}from"./articles-Cd-ACa6Q.js";var g=document.getElementById(`main`),_=o(f(`no`)||198);_?v(_):(document.title=`Build not found, Oxide`,g.innerHTML=`
    <header class="hero hero--plain wrap">
      <h1>There is no build with that number.</h1>
      <p class="lede">It may still be in a barn somewhere. The twelve we have on record are all on the builds page.</p>
      <p style="margin-top:2rem"><a class="go" href="builds.html">See all twelve builds</a></p>
    </header>`,c({active:`builds`}));function v(o){let f=!o.delivered,_=d.indexOf(o),v=d[(_-1+d.length)%d.length],y=d[(_+1)%d.length],b=`${o.year} ${o.model}`;document.title=`No. ${o.no}, ${b}, Oxide`,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,`${b}. ${o.story}`);let x=f?o.before[0]:s(o),S=o.found.charAt(0).toLowerCase()+o.found.slice(1),C=h.findIndex(e=>e.build===o.no),w=[[`Year`,o.year],[`Found`,o.found],[`Years dead`,o.years_dead],[`Bought by weight`,`${l(o.bought_kg)} kg`],[`Hours`,f?`Counting`:l(o.hours)],[`Original metal`,f?`To be measured`:`${o.original_metal}%`],[`Colour`,o.colour],[`Delivered`,f?o.status:o.delivered]],T=f?`It came in on the trailer this autumn and went straight onto the bench. The glass, trim and running gear are off and in the log. The shell is next: the floors have rusted through, so they will be cut out and remade by hand before anything else goes back on.`:`It took ${l(o.hours)} hours to rebuild. ${o.original_metal}% of the body is the steel it left the factory with; the rest was cut out, shaped by hand and welded in. It is finished in ${o.colour.toLowerCase()} and went home in ${o.delivered} with its logbook: every photograph, every log entry and every one of around 4,800 parts on record.`,E=f?null:m(o.hours),D=(e,t)=>`No. ${o.no} as found. ${o.found}.`,O=()=>`No. ${o.no}, ${b}, ${o.colour.toLowerCase()}`,k=()=>`No. ${o.no}, detail`;if(g.innerHTML=`
  <header class="bhero">
    <div class="bhero__bg">${r(x,`b`,{caption:f?D(x):O(),sizes:`100vw`,eager:!0,cls:f?`ph--dead`:``})}</div>
    <div class="bhero__txt wrap">
      <p class="bhero__status">${f?`On the bench now`:`Delivered ${o.delivered}`}</p>
      <h1 class="bhero__no num">No. ${o.no}</h1>
      <p class="bhero__model">${n(b)}</p>
    </div>
  </header>

  <section class="wrap bintro">
    <div class="bintro__story" data-r>
      <p class="bintro__lead">${n(o.story)}</p>
      <p>${n(`${o.model} No. ${o.no} was found ${S}. It had been dead for ${o.years_dead} years. We bought it by weight, ${l(o.bought_kg)} kg at scrap price or better, and collected it ourselves.`)}</p>
      <p>${n(T)}</p>
      ${C>=0?`<p><a class="ul" href="journal.html?i=${C}">Read the journal entry: ${n(p.journal[C].title)}</a></p>`:``}
    </div>
    <dl class="spec" data-r>
      ${w.map(([e,t])=>`<div><dt>${e}</dt><dd>${n(t)}</dd></div>`).join(``)}
    </dl>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r>
      <h2>As found.</h2>
      <p>${n(o.found)}, after ${o.years_dead} years. Photographed in place before anything moved.</p>
    </div>
    <div class="bfound bfound--${Math.min(o.before.length,3)}">
      ${o.before.map((e,t)=>`<figure data-r>${r(e,`b`,{caption:D(e,t),sizes:`(min-width: 900px) 50vw, 100vw`,cls:`ph--dead`})}</figure>`).join(``)}
    </div>
  </section>

  <section class="sec wrap">
    ${f?`<div class="sec__head" data-r><h2>Where it is now.</h2><p>Stage 2 of 6. We update this page as it moves along the shop.</p></div>
      <ol class="stages">
        ${p.process.map(e=>`<li class="${e.n<2?`is-done`:e.n===2?`is-now`:``}" data-r>
            <span class="num">${e.n}</span><strong>${e.name}</strong><span>${e.n<2?`Done`:e.n===2?`Under way`:e.hours}</span></li>`).join(``)}
      </ol>`:`<div class="sec__head" data-r><h2>${l(o.hours)} hours.</h2><p>Where the time went, stage by stage. Metal always takes the most.</p></div>
      <div class="hbar" data-r role="img" aria-label="Hours by stage: ${E.map(e=>`${e.name} ${l(e.h)}`).join(`, `)}">
        ${E.map(e=>`<div class="hbar__seg" style="--w:${e.h/o.hours*100}%"><i></i><span class="hbar__name">${e.name}</span><span class="hbar__h">${l(e.h)} h</span></div>`).join(``)}
      </div>`}
  </section>

  ${o.after.length?`<section class="sec wrap">
    <div class="sec__head" data-r><h2>Rebuilt.</h2><p>${n(o.colour)}. ${o.original_metal}% original steel.</p></div>
    <div class="bafter">
      ${o.after.map(e=>`<figure data-r>${r(e,`b`,{caption:O(),sizes:`(min-width: 900px) 50vw, 100vw`})}</figure>`).join(``)}
    </div>
  </section>`:``}

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>${f?`On the bench.`:`Up close.`}</h2><p>${f?`What is left of the cabin, before it comes out.`:`The parts people never photograph took the longest.`}</p></div>
    <div class="bdetail">
      ${o.details.map(e=>`<figure data-r>${r(e,`b`,{caption:k(),sizes:`(min-width: 900px) 33vw, 50vw`})}</figure>`).join(``)}
    </div>
  </section>

  <nav class="sec wrap pn" aria-label="More builds">
    ${[[`Previous`,v],[`Next`,y]].map(([e,t])=>`<a class="pn__item" href="build.html?no=${t.no}">
        <span class="ph">${i(s(t),{sizes:`(min-width: 900px) 40vw, 50vw`})}</span>
        <span class="pn__lab">${e}</span>
        <span class="pn__no num">No. ${t.no}</span>
        <span class="pn__model">${t.year} ${n(t.model)}</span>
      </a>`).join(``)}
  </nav>
  <p class="wrap" style="margin-top:2.4rem"><a class="ul" href="builds.html">All twelve builds</a></p>
  `,c({active:`builds`}),a(),u)document.querySelector(`.hbar`)?.classList.add(`is-on`);else{e.to(`.bhero__bg .ph`,{yPercent:12,ease:`none`,scrollTrigger:{trigger:`.bhero`,start:`top top`,end:`bottom top`,scrub:!0}});let n=document.querySelector(`.hbar`);n&&t.create({trigger:n,start:`top 85%`,once:!0,onEnter:()=>n.classList.add(`is-on`)})}}