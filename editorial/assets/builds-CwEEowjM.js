import{O as e,S as t,b as n,h as r,i,k as a,l as o,m as s,p as c,r as l,s as u,t as d,u as f,w as p}from"./main-CxnPYag6.js";import{t as m}from"./parts-CT4JwZHp.js";var h=e.builds,g=e=>`${Math.floor(e/10)*10}s`,_=[...new Set(h.map(e=>t(e.model)))],v=[...new Set(h.map(e=>g(e.year)))].sort(),y={make:`all`,decade:`all`,status:`all`,sort:`no`},b=[`a`,`b`,`c`,`d`,`e`,`f`,`g`];function x(e,t){let r=!e.delivered,i=r?e.before[0]:e.after[0],a=r?e.before[1]:e.before[0],o=n[e.no];return`
  <li class="bi bp-${b[t%b.length]}">
    <a class="bi-a" href="build.html?no=${e.no}">
      <div class="bi-ph ph">
        ${s(i,{sizes:`(min-width: 900px) 50vw, 100vw`,alt:r?`${e.model} as found, now on the bench`:`${e.model}, rebuilt`})}
        <div class="bi-before">${s(a,{sizes:`(min-width: 900px) 50vw, 100vw`,alt:``})}<span class="bi-tag">${r?`Stripped to the shell`:`As found`}</span></div>
        ${r?``:`<span class="bi-mini ph" aria-hidden="true">${s(a,{sizes:`80px`,alt:``})}</span>`}
      </div>
      <div class="bi-body">
        <span class="num bi-no">${e.no}</span>
        <div class="bi-txt">
          <h2 class="bi-title">${o.title}</h2>
          <p class="bi-model">${e.model}, ${e.year}</p>
          <p class="bi-meta muted">${r?`<span class="dot"></span>On the bench now`:`${u(e.hours)} hours, ${e.original_metal}% original, delivered ${e.delivered}`}</p>
        </div>
      </div>
    </a>
  </li>`}function S(e,t,n=e=>e){return`<div class="flt-row" role="group" aria-label="${e}">
    <span class="flt-lab">${e}</span>
    <div class="flt-opts">
      ${[`all`,...t].map(t=>`<button type="button" class="flt-b" data-k="${e.toLowerCase()}" data-v="${t}" aria-pressed="${t===`all`}">${t===`all`?`All`:n(t)}</button>`).join(``)}
    </div>
  </div>`}function C(e=!0){let n=o(`.bgrid`),r=h.filter(e=>(y.make===`all`||t(e.model)===y.make)&&(y.decade===`all`||g(e.year)===y.decade)&&(y.status===`all`||(y.status===`bench`?!e.delivered:!!e.delivered))),s={no:e=>e.no,year:e=>e.year,hours:e=>-e.hours,metal:e=>-e.original_metal,dead:e=>-e.years_dead}[y.sort];r=[...r].sort((e,t)=>s(e)-s(t));let c=()=>{n.innerHTML=r.map(x).join(``),o(`.bempty`).hidden=r.length>0,o(`.flt-count`).textContent=r.length===h.length?`Showing all twelve`:`Showing ${r.length} of ${h.length}`,e&&!l?a.fromTo(f(`.bi`,n),{y:50,opacity:0},{y:0,opacity:1,duration:.9,ease:`expo.out`,stagger:.06,onComplete:()=>i.refresh()}):i.refresh()};e&&!l&&n.children.length?a.to(n.children,{opacity:0,y:-20,duration:.25,stagger:.02,onComplete:c}):c()}d({page:`builds`,render:function(){return`
  <header class="pg-head sec-s" data-hero="light">
    <div class="wrap g12 pg-head-g">
      <p class="no pg-kick" data-r>The back catalogue</p>
      <h1 class="d-xxl" data-split="now">Twelve features</h1>
      <p class="lede pg-dek" data-r>Eleven cars that somebody gave up on and we brought back, and one on the bench now. Each has its own long read: where we found it, what it weighed and how many hours it took.</p>
    </div>
  </header>

  <section class="flt wrap" aria-label="Filter and sort">
    ${S(`Make`,_)}
    ${S(`Decade`,v)}
    ${S(`Status`,[`delivered`,`bench`],e=>e===`bench`?`On the bench`:`Delivered`)}
    <div class="flt-row flt-sort">
      <label class="flt-lab" for="sort">Sort</label>
      <select id="sort" class="inp flt-sel">
        <option value="no">By feature number</option>
        <option value="year">By year built</option>
        <option value="hours">By hours</option>
        <option value="metal">By original metal</option>
        <option value="dead">By years dead</option>
      </select>
      <p class="flt-count" aria-live="polite"></p>
    </div>
  </section>

  <section class="wrap bgrid-wrap" aria-label="Features">
    <ol class="bgrid"></ol>
    <div class="bempty" hidden>
      <p class="d-m">Nothing matches all of that.</p>
      <button type="button" class="btn flt-reset">Show all twelve</button>
    </div>
  </section>

  <section class="gone sec dark" aria-labelledby="gone-h">
    <div class="wrap">
      <div class="gone-head">
        <h2 class="d-xl" id="gone-h" data-split>Gone home</h2>
        <p class="lede muted" data-r>A gallery of the cars we photograph after delivery, at shows, hill climbs and on the road. Tap any to see it large.</p>
      </div>
      <ul class="gone-grid">
        ${p.map((e,t)=>`
          <li class="gg gg-${t%6}" data-r>
            <button type="button" class="ph" ${r(`gone`,e.key,e.cap)} aria-label="Enlarge: ${c(e.cap)}">${s(e.key,{sizes:`(min-width: 900px) 30vw, 50vw`,alt:e.cap})}</button>
            <p class="cap">${e.cap}</p>
          </li>`).join(``)}
      </ul>
    </div>
  </section>

  <section class="sec-s wrap next-step">
    <p class="d-m" data-r>Want the next one to be yours?</p>
    <div class="back-ctas" data-r>${m(`services.html#commission`,`Commission a car`)}${m(`services.html#sell`,`Sell us a wreck`)}</div>
  </section>`},after:function(){let e=new URLSearchParams(location.search);[`make`,`decade`,`status`].forEach(t=>{e.get(t)&&(y[t]=e.get(t))}),f(`.flt-b`).forEach(e=>{e.setAttribute(`aria-pressed`,String(y[e.dataset.k]===e.dataset.v)),e.addEventListener(`click`,()=>{y[e.dataset.k]=e.dataset.v,f(`.flt-b[data-k="${e.dataset.k}"]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),C()})}),o(`#sort`).addEventListener(`change`,e=>{y.sort=e.target.value,C()}),o(`.flt-reset`).addEventListener(`click`,()=>{Object.assign(y,{make:`all`,decade:`all`,status:`all`}),f(`.flt-b`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.v===`all`))),C()}),C(!l)}});