import{C as e,f as t,g as n,h as r,i,l as a,m as o,o as s,r as c,u as l,v as u,x as d}from"./shell-CJ7LUWwM.js";import{t as f}from"./articles-Cd-ACa6Q.js";var p=document.getElementById(`main`),m=d.journal,h=u(`i`),g=h===null?-1:Number(h),_=e=>e.body.filter(e=>e.t===`p`).map(e=>e.text).join(` `).split(/\s+/).length,v=e=>Math.max(2,Math.round(_(e)/210));g>=0&&m[g]?b(g):y();function y(){let[e,...n]=m,a=f[0];p.innerHTML=`
  <header class="hero hero--plain wrap">
    <h1 data-r>Journal.</h1>
    <p class="lede" data-r>Notes from the shop floor. How we pulled a car out of a river, how a crank gets made, why we pay by the kilo. Written by whoever did the work.</p>
  </header>

  <section class="wrap jfeat" data-r>
    <a class="jfeat__a" href="journal.html?i=0">
      <span class="ph">${r(e.photo,{sizes:`(min-width: 900px) 60vw, 100vw`,full:!0})}</span>
      <span class="jfeat__txt">
        <span class="jmeta">${l(e.date)}, ${t(a.author)}, ${v(a)} min read</span>
        <span class="jfeat__t">${t(e.title)}</span>
        <span class="jfeat__x">${t(e.excerpt)}</span>
        <span class="ul jfeat__go">Read it</span>
      </span>
    </a>
  </section>

  <section class="wrap sec">
    <ol class="jlist">
      ${n.map((e,n)=>{let i=f[n+1];return`<li data-r><a class="jrow" href="journal.html?i=${n+1}">
          <span class="ph">${r(e.photo,{sizes:`(min-width: 900px) 30vw, 100vw`})}</span>
          <span class="jrow__txt">
            <span class="jmeta">${l(e.date)}, ${t(i.author)}, ${v(i)} min read</span>
            <span class="jrow__t">${t(e.title)}</span>
            <span class="jrow__x">${t(e.excerpt)}</span>
          </span>
        </a></li>`}).join(``)}
    </ol>
  </section>`,s({active:`journal`}),i()}function b(u){let d=m[u],h=f[u],g=h.build?a(h.build):null,_=m[(u-1+m.length)%m.length],y=m[(u+1)%m.length];document.title=`${d.title}, Oxide journal`,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,d.excerpt);let b=h.body.map(e=>e.t===`p`?`<p data-r>${t(e.text)}</p>`:e.t===`h`?`<h2 data-r>${t(e.text)}</h2>`:e.t===`quote`?`<blockquote class="art__pull" data-r><p>${t(e.text)}</p></blockquote>`:e.t===`img`?`<figure class="art__fig" data-r>${n(e.key,`art`,{caption:e.caption,sizes:`(min-width: 1100px) 62rem, 100vw`})}<figcaption class="cap">${t(e.caption)}</figcaption></figure>`:``).join(``);p.innerHTML=`
  <article class="art">
    <header class="art__head">
      <div class="art__hero">${n(d.photo,`art`,{caption:d.title,sizes:`100vw`,eager:!0})}</div>
      <div class="wrap art__title">
        <p class="jmeta"><a class="ul" href="journal.html">Journal</a>, ${l(d.date)}</p>
        <h1>${t(d.title)}</h1>
        <p class="jmeta">By ${t(h.author)}. ${v(h)} minute read.</p>
      </div>
    </header>
    <div class="art__body wrap">
      <p class="art__stand" data-r>${t(h.standfirst)}</p>
      ${b}
    </div>
  </article>

  ${g?`<aside class="wrap sec">
    <a class="art__build" href="build.html?no=${g.no}" data-r>
      <span class="ph">${r(o(g),{sizes:`(min-width: 900px) 40vw, 100vw`})}</span>
      <span class="art__build-t"><span class="jmeta">The car in this story</span><span class="art__build-n num">No. ${g.no}</span><span>${g.year} ${t(g.model)}</span><span class="ul">See the whole build</span></span>
    </a>
  </aside>`:``}

  <nav class="wrap sec pn" aria-label="More from the journal">
    ${[[`Previous`,_,(u-1+m.length)%m.length],[`Next`,y,(u+1)%m.length]].map(([e,n,i])=>`<a class="pn__item" href="journal.html?i=${i}">
        <span class="ph">${r(n.photo,{sizes:`(min-width: 900px) 40vw, 50vw`})}</span>
        <span class="pn__lab">${e}</span>
        <span class="pn__model pn__model--t">${t(n.title)}</span>
      </a>`).join(``)}
  </nav>
  <p class="wrap" style="margin-top:2.4rem"><a class="ul" href="journal.html">All journal entries</a></p>`,s({active:`journal`}),i(),c||e.to(`.art__hero .ph`,{yPercent:14,ease:`none`,scrollTrigger:{trigger:`.art__head`,start:`top top`,end:`bottom top`,scrub:!0}})}