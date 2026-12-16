import{E as e,O as t,T as n,_ as r,c as i,g as a,h as o,k as s,l as c,m as l,r as u,t as d,u as f}from"./main-CxnPYag6.js";import{i as p,r as m,t as h}from"./parts-CT4JwZHp.js";var g={work_051:`Welding a new panel in`,work_037:`An engine, laid out and measured`,workshop:`The booth end of the workshop`,detail_016:`Leather and walnut`,wreck_033:`A recovery, before anything moves`,work_038:`Parts, numbered`};function _(e,t){let a=n[e.name],[s,...c]=e.name.split(` `),u=r.findIndex(t=>t.author===e.name);return`
  <article class="pf ${t%2?`dark`:``}" id="${a.id}" aria-labelledby="pf-${a.id}">
    <div class="wrap g12 pf-g${t%2?` rev`:``}">
      <header class="pf-head">
        <p class="num pf-i" aria-hidden="true">${i(t+1)}</p>
        <h2 class="pf-name" id="pf-${a.id}" data-split><span>${s}</span> <span class="it">${c.join(` `)}</span></h2>
        <p class="pf-role">${e.role}<span class="muted">, since ${a.since}</span></p>
      </header>
      <figure class="pf-fig">
        <button type="button" class="ph duo" data-wipe ${o(`people`,a.photo,g[a.photo])} aria-label="Enlarge: ${g[a.photo]}">${l(a.photo,{sizes:`(min-width: 900px) 34vw, 100vw`,alt:g[a.photo]})}</button>
        <figcaption>${g[a.photo]}.</figcaption>
      </figure>
      <div class="pf-body">
        <p class="pf-line d-m it" data-r>${e.line}</p>
        <p class="pf-bio" data-r>${a.bio}</p>
        ${u>=0?`<p data-r class="pf-col">${h(`journal.html?i=${u}`,`Read ${s}’s column`)}</p>`:``}
      </div>
    </div>
  </article>`}d({page:`workshop`,render:function(){let r=t.history_bw;return`
  <header class="wk-open" data-hero="dark">
    <div class="wk-ph ph">${l(`workshop`,{eager:!0,big:!0,sizes:`100vw`,alt:`A car body on stands in the workshop, a mechanic working underneath`})}</div>
    <div class="wk-shade"></div>
    <div class="wk-txt wrap">
      <p class="no">People</p>
      <h1 class="d-xxl" data-split="now">Six people, one car at a time</h1>
      <p class="lede">Unit 4, Old Tannery Yard. A panel beater, an engine builder, a painter, a trimmer, a recovery driver and the person who knows where every part is.</p>
    </div>
  </header>

  <nav class="wk-index sec-s wrap" aria-label="The six">
    <ol>
      ${t.team.map((e,t)=>`<li data-r><a href="#${n[e.name].id}"><span class="num">${i(t+1)}</span><span class="wk-n">${e.name}</span><span class="muted small">${e.role}</span></a></li>`).join(``)}
    </ol>
  </nav>

  ${t.team.map(_).join(``)}

  <section class="hist wine sec" aria-labelledby="hist-h">
    <div class="wrap g12">
      <header class="hist-head">
        <p class="no" data-r>History</p>
        <h2 class="d-xl" id="hist-h" data-split>Why we do this</h2>
        <div class="prose" data-r>
          <p>A hundred years ago, a car was built by hand in a shed by people who could also mend it. When something wore out, it was rebuilt. Nobody threw away a chassis because a bearing had gone.</p>
          <p>Most classic cars that die now die for the opposite reason: the job looks too big, so nobody starts it. We start it. We buy the car for what it weighs, and we work to the standard of the people in these photographs.</p>
        </div>
      </header>
      <div class="hist-ph">
        ${r.map((e,t)=>`
          <figure class="hp hp-${t}" data-r>
            <button type="button" class="ph bw" ${o(`archive`,e,a[e])} aria-label="Enlarge archive photograph">${l(e,{sizes:`(min-width: 900px) 34vw, 100vw`,alt:a[e]})}</button>
            <figcaption>${a[e]}</figcaption>
          </figure>`).join(``)}
      </div>
      <ol class="tl">
        ${e.map(e=>`<li class="tl-i" data-r><span class="num tl-y">${e.y}</span><div><h3 class="d-s">${e.t}</h3><p class="muted">${e.d}</p></div></li>`).join(``)}
      </ol>
    </div>
  </section>

  ${p([{n:t.brand.carsRebuilt,label:`Cars rebuilt`},{n:t.brand.founded,label:`Founded`,raw:!0},{n:6,label:`People`},{n:1,label:`Car at a time`}],`dark`,`The workshop in numbers`)}

  ${m(t.testimonials,``)}

  <section class="sec-s wrap next-step">
    <p class="d-m" data-r>Come and see it for yourself. Wear boots.</p>
    <div class="back-ctas" data-r>${h(`visit.html`,`Plan a visit`)}${h(`process.html`,`How we work`)}</div>
  </section>`},after:function(e){let t=c(`[data-count="2009"]`,e);t&&(t.removeAttribute(`data-count`),t.textContent=`2009`),u||(s.fromTo(c(`.wk-ph img`,e),{scale:1.15},{scale:1,duration:2.4,ease:`expo.out`}),s.to(c(`.wk-ph`,e),{yPercent:16,ease:`none`,scrollTrigger:{trigger:`.wk-open`,start:`top top`,end:`bottom top`,scrub:!0}}),f(`.pf-i`,e).forEach(e=>s.from(e,{xPercent:-20,opacity:0,duration:1.4,ease:`expo.out`,scrollTrigger:{trigger:e,start:`top 85%`,once:!0}})))}});