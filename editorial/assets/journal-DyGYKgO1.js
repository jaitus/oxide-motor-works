import{O as e,_ as t,b as n,d as r,h as i,k as a,l as o,m as s,o as c,p as l,r as u,t as d,v as f}from"./main-CxnPYag6.js";import{t as p}from"./parts-CT4JwZHp.js";var m=e.journal,h=new URLSearchParams(location.search).get(`i`),g=h===null?null:Math.min(m.length-1,Math.max(0,Number(h)||0));function _(){let[e,...n]=m;return`
  <header class="pg-head sec-s" data-hero="light">
    <div class="wrap g12 pg-head-g">
      <p class="no pg-kick" data-r>Notes from the bench</p>
      <h1 class="d-xxl" data-split="now">Columns</h1>
      <p class="lede pg-dek" data-r>Six people write here between jobs, about the jobs. A crankshaft, a week of chrome, a river, a price, a colour and a spreadsheet.</p>
    </div>
  </header>

  <section class="jl wrap" aria-label="Latest column">
    <a class="jl-lead g12" href="journal.html?i=0">
      <div class="jl-ph ph" data-wipe>${s(e.photo,{big:!0,sizes:`(min-width: 900px) 60vw, 100vw`,alt:``})}</div>
      <div class="jl-t">
        <p class="label">${c(e.date)}</p>
        <h2 class="d-l">${e.title}</h2>
        <p class="lede">${e.excerpt}</p>
        <p class="small muted">By ${t[0].author}, ${f[t[0].author].role}. ${r(t[0].blocks)} minute read.</p>
        <span class="cta">Read the column</span>
      </div>
    </a>
  </section>

  <section class="jl-cols wrap sec-s" aria-label="More columns">
    <ol class="jl-grid">
      ${n.map((e,n)=>`
        <li data-r><a class="jl-item" href="journal.html?i=${n+1}">
          <div class="ph jl-iph">${s(e.photo,{sizes:`(min-width: 900px) 30vw, 100vw`,alt:``})}</div>
          <p class="label">${c(e.date)}</p>
          <h2 class="d-s">${e.title}</h2>
          <p class="muted">${e.excerpt}</p>
          <p class="small">${t[n+1].author}</p>
        </a></li>`).join(``)}
    </ol>
  </section>`}function v(e,t,n){return e.p?`<p data-r>${e.p}</p>`:e.quote?`<blockquote class="pq art-pq" data-r><span class="q" aria-hidden="true">“</span>${e.quote}</blockquote>`:e.img?`<figure class="art-f art-${e.size}">
      <button type="button" class="ph${e.size===`full`?` par`:``}" ${e.size===`full`?`data-par="8"`:`data-wipe`} ${i(n,e.img,e.cap)} aria-label="Enlarge: ${l(e.cap)}">${s(e.img,{big:e.size!==`inset`,sizes:e.size===`inset`?`(min-width: 900px) 30vw, 100vw`:`100vw`,alt:e.cap})}</button>
      <figcaption${e.size===`full`?` class="wrap"`:``}>${e.cap}</figcaption>
    </figure>`:``}function y(){let a=m[g],o=t[g],l=`col-${g}`,u=e.builds.find(e=>e.no===o.build);document.title=`${a.title}, Columns, Oxide`;let d=(g-1+m.length)%m.length,h=(g+1)%m.length,_=!0,y=o.blocks.map(e=>e.p&&_?(_=!1,`<p class="dropcap art-lead" data-r>${e.p}</p>`):v(e,g,l)).join(``);return`
  <article class="art">
    <header class="art-head" data-hero="light">
      <div class="wrap g12 art-head-g">
        <p class="art-kick"><a class="lnk" href="journal.html">Columns</a><span class="muted">${c(a.date)}</span></p>
        <h1 class="d-xl art-title" data-split="now">${a.title}</h1>
        <p class="lede art-dek">${a.excerpt}</p>
        <p class="small art-by">${function(e){let n=t[e],r=f[n.author];return`By <a class="lnk" href="workshop.html#${r.id}">${n.author}</a>, ${r.role}`}(g)}. ${r(o.blocks)} minute read.</p>
      </div>
    </header>
    <figure class="art-hero">
      <button type="button" class="ph" ${i(l,a.photo,a.title)} aria-label="Enlarge the opening photograph">${s(a.photo,{eager:!0,big:!0,sizes:`100vw`,alt:a.title})}</button>
    </figure>
    <div class="art-body wrap">${y}</div>
    <footer class="art-foot wrap">
      <div class="art-author">
        <p class="label">About the author</p>
        <p class="d-s">${o.author} looks after ${f[o.author].role} at Oxide.</p>
        <p>${p(`workshop.html#${f[o.author].id}`,`Meet ${f[o.author].short}`)}</p>
      </div>
      ${u?`<a class="art-rel" href="build.html?no=${u.no}">
        <div class="ph">${s(u.delivered?u.after[0]:u.before[0],{sizes:`(min-width: 900px) 30vw, 100vw`,alt:``})}</div>
        <p class="label">The car in this column</p>
        <p class="d-s">No. ${u.no}: ${n[u.no].title}</p>
        <p class="small muted">${u.model}, ${u.year}</p>
      </a>`:``}
    </footer>
  </article>
  <nav class="pn pn-col" aria-label="More columns">
    ${[[`Previous column`,d],[`Next column`,h]].map(([e,n])=>`
      <a class="pn-a" href="journal.html?i=${n}" data-label="Columns">
        <div class="ph pn-ph">${s(m[n].photo,{sizes:`(min-width: 900px) 50vw, 100vw`,alt:``})}</div>
        <div class="pn-t"><span class="label">${e}</span><span class="d-m">${m[n].title}</span><span class="small">${t[n].author}</span></div>
      </a>`).join(``)}
  </nav>
  <p class="wrap pn-all">${p(`journal.html`,`All six columns`)}</p>`}d({page:`journal`,render:()=>g===null?_():y(),after:function(e){if(u||g===null)return;let t=o(`.art-hero img`,e);a.fromTo(o(`.art-hero .ph`,e),{clipPath:`inset(0 6% 0 6%)`},{clipPath:`inset(0 0% 0 0%)`,ease:`none`,scrollTrigger:{trigger:`.art-hero`,start:`top 85%`,end:`top 20%`,scrub:!0}}),a.fromTo(t,{scale:1.12},{scale:1,ease:`none`,scrollTrigger:{trigger:`.art-hero`,start:`top bottom`,end:`bottom top`,scrub:!0}})}});