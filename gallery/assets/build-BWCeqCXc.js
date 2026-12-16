import{S as e,a as t,b as n,c as r,f as i,h as a,l as o,m as s,n as c,p as l,r as u,u as d,w as f}from"./common-B3fgkDKD.js";var p=document.querySelector(`[data-main]`),m=parseInt(u.get(`no`),10),h=r[m]||r[198],g=o.indexOf(h),_=o[(g-1+o.length)%o.length],v=o[(g+1)%o.length],y=!h.delivered,b=[...h.after,...l[h.no]||[]],x=u.get(`from`),S=y?h.before[0]:b.includes(x)?x:b[0],C=b.filter(e=>e!==S);document.title=`No. ${h.no}, ${h.model}, Oxide`,document.querySelector(`meta[name="description"]`).content=`${h.model}, ${h.year}. ${h.story}`;var w=document.createElement(`link`);w.rel=`preload`,w.as=`image`,w.href=`img/${S}.webp`,w.fetchPriority=`high`,document.head.appendChild(w);var T=e.testimonials.find(e=>e.who.includes(`No. ${h.no}`)),E=[[`Year`,h.year],[`Found`,h.found],[`Years dead`,`${h.years_dead} years`],[`Bought by weight`,`${s(h.bought_kg)} kg`],[`Hours`,y?`Counting`:s(h.hours)],[`Original metal`,y?`To be measured`:`${h.original_metal}%`],[`Colour`,h.colour],[`Delivered`,y?`On the bench now`:h.delivered]],D=y?[]:h.before.map((e,t)=>[e,C[t]||S]),O=e.process.map((e,t)=>({...e,state:t<2?`done`:t===2?`now`:`next`}));if(p.innerHTML=`
<article class="solo">
  <header class="solo__head page-top wrap">
    <p class="room-tag"><b>Room ${h.no}</b><span>${g+1} of ${o.length} in the current hang</span></p>
    <h1 class="h1 solo__title">${i(h.model)}</h1>
    <div class="solo__meta">
      <p class="solo__year">${h.year}</p>
      <p class="label"><span>${y?`<i class="dot dot--open"></i>On the bench now`:`<i class="dot"></i>Delivered ${h.delivered}`}</span></p>
    </div>
  </header>

  <figure class="solo__hero wrap">
    <button class="lb-trigger" type="button" data-lb="room" data-key="${S}" aria-label="Enlarge the main photograph">
      <img class="ph solo__hero-img" src="img/${S}.webp" srcset="img/${S}-sm.webp 720w, img/${S}.webp 1800w" sizes="100vw" alt="${i(d(S).title)}" fetchpriority="high" decoding="async">
    </button>
    <figcaption class="label solo__herocap"><b>${i(h.model)}, ${h.year}</b><span>${y?`As found. ${i(h.found)}.`:`${i(h.colour)}. Delivered ${h.delivered}.`}</span></figcaption>
  </figure>

  <section class="solo__intro room wrap">
    <div class="walltext">
      <p class="walltext__lead" data-reveal>${i(h.story)}</p>
      ${(n[h.no]||[]).map(e=>`<p data-reveal>${i(e)}</p>`).join(``)}
    </div>
    <dl class="specs label" data-reveal>
      ${E.map(([e,t])=>`<div><dt>${e}</dt><dd>${i(t)}</dd></div>`).join(``)}
    </dl>
  </section>

  ${y?``:`<section class="metal wrap" aria-label="How much of the car is original">
      <div class="metal__bar" data-reveal><i style="--v:${h.original_metal}%"></i></div>
      <div class="metal__nums">
        <p><b>${h.original_metal}%</b><span>original steel kept</span></p>
        <p><b>${s(h.hours)}</b><span>hours on the bench</span></p>
        <p><b>${s(h.bought_kg)} kg</b><span>bought by weight</span></p>
        <p><b>${h.years_dead}</b><span>years dead before we found it</span></p>
      </div>
    </section>`}

  ${D.length?`<section class="room pairs wrap" aria-labelledby="pairs-h">
      <h2 class="h2" id="pairs-h" data-reveal>Then, and now</h2>
      ${D.map(([e,t])=>`
      <div class="pairs__row">
        <figure data-reveal>${a(e,{lb:`room`,sizes:`(max-width: 700px) 92vw, 44vw`})}<figcaption class="label"><b>As found</b><span>${i(h.found)}, after ${h.years_dead} years</span></figcaption></figure>
        <figure data-reveal>${a(t,{lb:`room`,sizes:`(max-width: 700px) 92vw, 44vw`})}<figcaption class="label"><b>Delivered ${h.delivered}</b><span>${i(h.colour)}</span></figcaption></figure>
      </div>`).join(``)}
    </section>`:``}

  ${y?`<section class="room found wrap" aria-labelledby="found-h">
      <h2 class="h2" id="found-h" data-reveal>As it came in</h2>
      <div class="found__grid">
        ${[...h.before,...h.details].map((e,t)=>`<figure class="found__f found__f--${t}" data-reveal>${a(e,{lb:`room`,sizes:`(max-width: 700px) 92vw, 46vw`})}<figcaption class="label"><b>${t===0?`Fence line, Wyoming`:t<h.before.length?`As found`:`Detail`}</b><span>${i(d(e).sub)}</span></figcaption></figure>`).join(``)}
      </div>
    </section>
    <section class="room bench wrap" aria-labelledby="bench-h">
      <h2 class="h2" id="bench-h" data-reveal>Where it is now</h2>
      <ol class="bench__list">
        ${O.map(e=>`<li class="bench__i is-${e.state}" data-reveal>
          <div class="bench__ph hang">${a(e.photos[0],{sizes:`(max-width: 700px) 40vw, 14vw`})}</div>
          <div class="label"><span class="no">Room ${e.n}</span><b>${e.name}</b><span>${e.state===`done`?`Done`:e.state===`now`?`In progress: new floors next`:`Next. ${e.hours}`}</span></div>
        </li>`).join(``)}
      </ol>
      <p class="bench__note muted">You can see the Studebaker on the bench by appointment. <a class="textlink" href="./visit.html">Plan a visit</a></p>
    </section>`:``}

  ${C.length?`<section class="room salon wrap" aria-labelledby="salon-h">
      <h2 class="h2" id="salon-h" data-reveal>The finished car</h2>
      <div class="salon__hang salon__hang--${Math.min(C.length,5)}">
        ${C.map((e,t)=>`<figure class="salon__f" data-reveal>${a(e,{lb:`room`,sizes:`(max-width: 700px) 92vw, 34vw`})}<figcaption class="label"><b>Plate ${t+2}</b><span>${i(h.colour)}</span></figcaption></figure>`).join(``)}
      </div>
    </section>`:``}

  ${!y&&h.details.length?`<section class="room details wrap" aria-labelledby="det-h">
      <div class="details__text">
        <h2 class="h2" id="det-h" data-reveal>Up close</h2>
        <p class="muted" data-reveal>Every detail on the car was taken off, numbered, photographed and either saved or remade to the factory drawing.</p>
      </div>
      <div class="details__imgs">
        ${h.details.map(e=>`<figure data-reveal>${a(e,{lb:`room`,sizes:`(max-width: 700px) 92vw, 30vw`})}<figcaption class="label"><b>Detail</b><span>${i(h.model)}</span></figcaption></figure>`).join(``)}
      </div>
    </section>`:``}

  ${T?`<section class="room solo__quote wrap"><figure data-reveal><blockquote>${i(T.quote)}</blockquote><figcaption class="label"><span>${i(T.who)}</span></figcaption></figure></section>`:``}

  <nav class="rooms wrap" aria-label="Other rooms">
    ${[[_,`Previous room`,`<svg class="arr" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M15 6H2M6.5 1.5 2 6l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`],[v,`Next room`,`<svg class="arr" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`]].map(([e,t,n],r)=>`
    <a class="rooms__a rooms__a--${r}" href="./build.html?no=${e.no}">
      <div class="rooms__ph">${a(e.after[0]||e.before[0],{sizes:`(max-width: 700px) 40vw, 22vw`})}</div>
      <div class="label"><span>${r===0?n:``}${t}${r===1?n:``}</span><b>No. ${e.no}</b><span>${i(e.model)}, ${e.year}</span></div>
    </a>`).join(``)}
    <a class="rooms__all textlink" href="./builds.html">All builds</a>
  </nav>
</article>`,c(),!t){f.from(`.solo__title`,{yPercent:18,opacity:0,duration:1.2,ease:`power3.out`}),f.from(`.solo__hero`,{y:40,opacity:0,duration:1.3,ease:`power3.out`,delay:.1});let e=document.querySelector(`.metal__bar i`);e&&f.fromTo(e,{scaleX:0},{scaleX:1,duration:1.6,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 88%`}});let t=document.querySelector(`.solo__hero-img`);f.to(t,{yPercent:6,ease:`none`,scrollTrigger:{trigger:`.solo__hero`,start:`top top`,end:`bottom top`,scrub:!0}})}