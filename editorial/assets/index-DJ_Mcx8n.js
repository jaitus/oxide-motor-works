import{D as e,O as t,b as n,c as r,h as i,i as a,k as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h,x as g}from"./main-CxnPYag6.js";import{i as _,n as v,r as y,t as b}from"./parts-CT4JwZHp.js";var x=e=>t.builds.find(t=>t.no===e);function S(){return`
  <div class="cv">
    <div class="cv-img">${c(`packard`,{eager:!0,big:!0,sizes:`100vw`,alt:`The 1939 Packard 120 Convertible, cream over maroon, rebuilt as No. 198`})}</div>
    <div class="cv-shade"></div>
    <div class="cv-top">
      <p class="cv-mast"><span>OXIDE</span></p>
      <div class="cv-strap"><span>${t.brand.tagline}</span><span>Issue ${g.no}, ${g.season}</span></div>
    </div>
    <div class="cv-lines">
      <a class="cv-lead" href="build.html?no=198">
        <span class="cv-kick">Cover story</span>
        <span class="cv-title">Forty winters in a wood</span>
        <span class="cv-sub">The 1939 Packard that came back, 61% of it original steel</span>
      </a>
      <ul class="cv-more">
        <li><a href="build.html?no=230"><b>3,890 hours</b>The longest build we have done</a></li>
        <li><a href="journal.html?i=0"><b>Fourteen steps</b>Making a crankshaft from a forging</a></li>
        <li><a href="build.html?no=227"><b>Under the hay</b>A 190 SL and the one seat that survived</a></li>
      </ul>
    </div>
    <p class="cv-scroll" aria-hidden="true">Scroll to open the issue</p>
  </div>`}var C=[{pg:`06`,title:`Forty winters in a wood`,dek:`Cover story. A 1939 Packard pulled nose-first out of a Pennsylvania wood.`,href:`build.html?no=198`,img:`found-sedan2`,cap:`No. 198, as found`},{pg:`14`,title:`Twelve features`,dek:`Every car we have brought back lately, and the Studebaker on the bench now.`,href:`builds.html`,img:`done_034`,cap:`No. 223, Giulietta Spider`},{pg:`38`,title:`How a car comes back`,dek:`The process in six stages and about 3,100 hours.`,href:`process.html`,img:`sparks`,cap:`Metal, stage three`},{pg:`52`,title:`The six`,dek:`People. Who does what at Unit 4, and why.`,href:`workshop.html`,img:`work_051`,cap:`Welding a new panel in`},{pg:`60`,title:`Columns`,dek:`A crankshaft from a forging, a week of chrome and a 356 in a river.`,href:`journal.html`,img:`work_037`,cap:`Tomasz’s bench`},{pg:`72`,title:`Reader services`,dek:`Sell us a wreck, or commission a car built from one.`,href:`services.html`,img:`wreck_022`,cap:`A truck in a field, waiting`},{pg:`78`,title:`Visit`,dek:`Unit 4, Old Tannery Yard. By appointment. Wear boots.`,href:`visit.html`,img:`workshop`,cap:`The workshop floor`}];function w(e,t){let r=x(e),a=n[e];return`
  <article class="sp sec ${[``,`dark`,`paper2`][t%3]}">
    <div class="wrap g12 sp-g${t%2?` rev`:``}">
      <a class="sp-media" href="build.html?no=${e}" aria-label="Read the feature: ${d(a.title)}">
        <div class="ph sp-ph" data-wipe>${c(r.after[0],{big:!0,sizes:`(min-width: 900px) 62vw, 100vw`,alt:`${r.model}, rebuilt in ${r.colour.toLowerCase()}`})}</div>
      </a>
      <div class="sp-text">
        <p class="no sp-no" data-r>No. ${e}</p>
        <h3 class="d-l" data-split>${a.title}</h3>
        <p class="sp-model" data-r>${r.model}, ${r.year}</p>
        <p class="lede" data-r>${a.dek}</p>
        <dl class="sp-stats" data-r>
          <div><dt class="label">Hours</dt><dd class="num">${p(r.hours)}</dd></div>
          <div><dt class="label">Original metal</dt><dd class="num">${r.original_metal}%</dd></div>
          <div><dt class="label">Years dead</dt><dd class="num">${r.years_dead}</dd></div>
        </dl>
        <div data-r>${b(`build.html?no=${e}`,`Read the feature`)}</div>
      </div>
      <figure class="sp-inset" data-r>
        <button type="button" class="ph" ${i(`found-`+e,r.before[0],`No. ${e} as found: ${r.found}`)} aria-label="Enlarge: No. ${e} as found">${c(r.before[0],{sizes:`(min-width: 900px) 22vw, 50vw`,alt:`${r.model} as found`})}</button>
        <figcaption>As found. ${r.found}.</figcaption>
      </figure>
    </div>
  </article>`}m({page:`home`,render:function(){let n=t.journal,i=t.process;return`
  <section class="cover" id="cover" data-hero="dark" aria-label="Cover">
    <div class="cv-under">
      <div class="ed wrap">
        <p class="label">From the editor</p>
        <p class="ed-text">Every car in this issue was given up on. Somebody parked it meaning to come back, and didn’t. We bought each one by the kilo and rebuilt it by hand, one at a time.</p>
        <p class="ed-sign"><span class="no">Ruth Okafor</span><span class="muted">Founder, panel beater</span></p>
      </div>
    </div>
    <div class="cv-half l">${S()}</div>
    <div class="cv-half r" aria-hidden="true" inert>${S()}</div>
  </section>

  <section class="contents sec" id="contents" aria-labelledby="ct-h">
    <div class="wrap g12">
      <header class="ct-head">
        <h2 class="d-xxl" id="ct-h" data-split>Contents</h2>
        <p class="lede muted" data-r>Issue ${g.no}. Twelve cars, six stages, six people and the columns they wrote between jobs.</p>
      </header>
      <ol class="ct-list">
        ${C.map(e=>`
          <li data-r><a class="ct-item" href="${e.href}" data-img="${e.img}">
            <span class="num ct-pg">${e.pg}</span>
            <span class="ct-t"><span class="ct-title">${e.title}</span><span class="ct-dek muted">${e.dek}</span></span>
            <span class="ct-thumb ph">${c(e.img,{sizes:`96px`,alt:``})}</span>
          </a></li>`).join(``)}
      </ol>
      <figure class="ct-fig">
        <div class="ct-figs ph">
          ${C.map((e,t)=>c(e.img,{sizes:`40vw`,alt:e.cap,cls:t===0?`on`:``,big:!0})).join(``)}
        </div>
        <figcaption class="ct-cap">${C[0].cap}</figcaption>
      </figure>
    </div>
  </section>

  <section class="lr-head dark sec-s" aria-label="Long reads">
    <div class="wrap lr-wrap">
      <h2 class="d-xxl" data-split>Long reads</h2>
      <p class="lede muted" data-r>Three features from this issue. The rest are in the <a class="lnk" href="builds.html">back catalogue</a>.</p>
    </div>
  </section>
  ${[230,219,227].map(w).join(``)}

  ${_([{n:t.brand.carsRebuilt,label:`Cars rebuilt since `+t.brand.founded},{n:t.brand.avgHours,label:`Hours, on average, per car`},{n:t.brand.partsPerCar,label:`Parts logged per car`},{n:62,suffix:`%`,label:`Original steel kept, on average`}])}

  ${v({id:`where-they-die`,title:`Where they die`,dek:`A photo essay. Fields, fence lines, deserts and yards. Every one of these is somebody’s plan for later.`,group:`where`,items:t.wrecks_extra.map(t=>({key:t,cap:e[t]||`As found`})),end:`<p class="d-m">If one of these is yours, we would like to hear about it.</p><p style="margin-top:20px">${b(`services.html#sell`,`Sell us a wreck`)}</p>`})}

  <section class="stages sec" aria-labelledby="st-h">
    <div class="wrap">
      <div class="stages-head">
        <h2 class="d-xl" id="st-h" data-split>Six stages</h2>
        <p class="lede muted" data-r>From the riverbank to the road, in about 3,100 hours. The full explainer is a feature of its own.</p>
      </div>
      <ol class="st-list">
        ${i.map(e=>`
          <li data-r><a class="st-row" href="process.html#stage-${e.n}">
            <span class="num st-n">${r(e.n)}</span>
            <span class="st-name">${e.name}</span>
            <span class="st-line">${e.line}</span>
            <span class="st-h label">${e.hours}</span>
            <span class="st-img ph" aria-hidden="true">${c(e.photos[0],{sizes:`(min-width: 900px) 22vw, 30vw`,alt:``})}</span>
          </a></li>`).join(``)}
      </ol>
      <p class="st-more" data-r>${b(`process.html`,`Read the process`)}</p>
    </div>
  </section>

  ${y(t.testimonials,`paper2`)}

  <section class="cols-t sec" aria-labelledby="cols-h">
    <div class="wrap">
      <div class="cols-head">
        <h2 class="d-xl" id="cols-h" data-split>Columns</h2>
        <p class="lede muted" data-r>Written at the bench, between jobs, by the people doing them.</p>
      </div>
      <div class="cols-grid">
        ${n.slice(0,3).map((e,t)=>`
          <article class="colt" data-r>
            <a href="journal.html?i=${t}" class="colt-a">
              <div class="ph colt-ph">${c(e.photo,{sizes:`(min-width: 900px) 30vw, 100vw`,alt:``})}</div>
              <p class="label">${u(e.date)}</p>
              <h3 class="d-s">${e.title}</h3>
              <p class="muted">${e.excerpt}</p>
            </a>
          </article>`).join(``)}
      </div>
      <p data-r>${b(`journal.html`,`All six columns`)}</p>
    </div>
  </section>

  <section class="back dark" aria-labelledby="back-h">
    <div class="back-ph ph par" data-par="10">${c(`wreck_022`,{big:!0,sizes:`100vw`,alt:`An old truck standing in a fenced field`})}</div>
    <div class="back-in wrap">
      <p class="label">Back page</p>
      <h2 class="d-xl" id="back-h" data-split>Something dead behind the barn?</h2>
      <p class="lede">We pay at least scrap price by weight, and we collect at our own cost from anywhere a winch can reach. Or tell us what you would like to drive, and we will find a wreck to start from.</p>
      <div class="back-ctas">${b(`services.html#sell`,`Sell us a wreck`)}${b(`services.html#commission`,`Commission a car`)}</div>
    </div>
  </section>`},after:function(e){h(`.cv-mast span`,e).forEach(e=>l(e,Math.max(120,window.innerHeight*.34)));let t=h(`.ct-figs img`,e),n=s(`.ct-cap`,e);if(h(`.ct-item`,e).forEach((e,r)=>{let i=()=>{t.forEach((e,t)=>e.classList.toggle(`on`,t===r)),n.textContent=C[r].cap};e.addEventListener(`mouseenter`,i),e.addEventListener(`focus`,i)}),f)return;let r=s(`.cover`,e);r.classList.add(`opening`);let i=s(`.cv-half.l`,r),c=s(`.cv-half.r`,r);o.timeline({scrollTrigger:{trigger:r,start:`top top`,end:`+=110%`,scrub:.6,pin:!0,anticipatePin:1}}).to(i,{xPercent:-50,ease:`power2.in`},0).to(c,{xPercent:50,ease:`power2.in`},0).to(h(`.cv-img img`,r),{scale:1.12,ease:`none`},0).fromTo(s(`.ed`,r),{scale:.9,opacity:.2},{scale:1,opacity:1,ease:`power1.out`},.15),h(`.cv-half`,r).forEach(e=>{o.from(s(`.cv-mast span`,e),{yPercent:40,opacity:0,duration:1.6,ease:`expo.out`,delay:.25}),o.from(h(`.cv-lines > *, .cv-strap`,e),{y:30,opacity:0,duration:1.3,ease:`expo.out`,stagger:.08,delay:.5}),o.from(s(`.cv-img img`,e),{scale:1.15,duration:2.4,ease:`expo.out`})}),a.refresh()}});