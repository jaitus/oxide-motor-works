import{C as e,F as t,b as n,c as r,d as i,f as a,h as o,l as s,m as c,p as l,r as u,s as d,t as f,u as p,x as m,y as h}from"./shell-BWwy0soS.js";var g=[...new Set(r.map(o))].sort(),_=[...new Set(r.map(s))].sort(),v=r.filter(e=>!c(e)),y=v.reduce((e,t)=>e+t.hours,0),b=r.reduce((e,t)=>e+t.bought_kg,0),x=(e,t)=>`<div class="fgroup" role="group" aria-label="Filter by ${e}"><span>${e}</span><button class="chip" data-f="${e}" data-v="" aria-pressed="true">All</button>${t.map(t=>`<button class="chip" data-f="${e}" data-v="${i(t)}" aria-pressed="false">${i(t)}</button>`).join(``)}</div>`,S=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Drawing register.</h1>
      <p class="lede">Every car we take on gets a drawing number on the day it arrives. This is the register: ${v.length} delivered, ${r.length-v.length} on the bench now.</p>
    </div>
    <div class="tb">
      <div><span class="k">Sheets</span><span class="v">${r.length}</span></div>
      <div><span class="k">Makes</span><span class="v">${g.length}</span></div>
      <div><span class="k">Bought, total</span><span class="v">${a(b)} kg</span></div>
      <div><span class="k">Hours, delivered cars</span><span class="v">${a(y)} h</span></div>
      <div class="wide"><span class="k">Note</span><span class="v">Select a row to open the car's drawing set.</span></div>
    </div>
  </div>
</section>
<section class="wrap" aria-label="Register">
  <div class="filters">
    ${x(`Make`,g)}
    ${x(`Decade`,_)}
    ${x(`Status`,[`Delivered`,`On the bench`])}
  </div>
  <div class="reg-tools">
    <span id="regCount" aria-live="polite"></span>
    <label>Sort <select id="sort"><option value="no">Drawing number</option><option value="year">Year built</option><option value="hours">Hours</option><option value="kg">Kilos bought</option><option value="dead">Years dead</option></select></label>
    <div class="views" role="group" aria-label="View"><button data-view="table" aria-pressed="true">Table</button><button data-view="sheets" aria-pressed="false">Sheets</button></div>
  </div>
  <div id="reg"></div>
</section>
<section class="sec wrap" aria-label="On the yard">
  <div class="sec-head split">
    <span class="coord">Not yet numbered</span>
    <h2 class="h2">On the yard, waiting for a bench.</h2>
    <p class="muted">These were bought by the kilo and are parked under cover until a team is free. They don't get a drawing number until the first part comes off.</p>
  </div>
  <div class="yard">${t.map((e,t)=>h(e,{lb:`yard`,cap:`On the yard, waiting. Lot ${String.fromCharCode(65+t)}`,sizes:`(min-width: 900px) 33vw, 50vw`})).join(``)}</div>
</section>
<div class="reg-prev" id="prev" aria-hidden="true"><div class="ph in"><img src="${e(l(r[0]))}" alt="" width="720" height="540"></div></div>`;u(`builds`,S);var C={Make:``,Decade:``,Status:``,sort:`no`,view:`table`},w=new URLSearchParams(location.search);w.get(`make`)&&(C.Make=w.get(`make`));function T(e){let t=c(e);return`<a class="reg-row" href="${d(e)}" data-sheet="${p(e)}" data-hero="${l(e)}">
    ${h(l(e),{alt:e.model,sizes:`130px`})}
    <div class="mb">
      <span class="c-no">${p(e)}</span>
      <span class="c-car">${i(e.model)}</span>
      <span class="d">${e.year}</span>
      <span class="c-found">${i(e.found)}</span>
      <span class="d">${a(e.bought_kg)} kg</span>
      <span class="d">${t?`Logging`:a(e.hours)+` h`}</span>
      <span class="d"><span class="st ${t?`wip`:``}">${t?`On the bench`:`Delivered `+e.delivered}</span></span>
      <span class="c-fig"><span>${e.year}</span><span>${a(e.bought_kg)} kg</span><span>${t?`On the bench`:a(e.hours)+` h`}</span>${t?`<span class="st wip">In progress</span>`:``}</span>
    </div>
  </a>`}function E(e){let t=c(e);return`<a class="fb" href="${d(e)}" data-sheet="${p(e)}">
    ${h(l(e),{alt:e.model,sizes:`(min-width: 1100px) 31vw, (min-width: 640px) 48vw, 100vw`})}
    <div class="tb t4">
      <div><span class="k">Drawing</span><span class="v">${p(e)}</span></div>
      <div><span class="k">Year</span><span class="v">${e.year}</span></div>
      <div><span class="k">Hours</span><span class="v">${t?`Logging`:a(e.hours)}</span></div>
      <div><span class="k">Status</span><span class="v">${t?`Bench`:e.delivered}</span></div>
    </div>
    <h3>${i(e.model)}</h3>
    <div class="meta"><span>${i(e.found)}</span></div>
  </a>`}var D={no:(e,t)=>e.no-t.no,year:(e,t)=>e.year-t.year,hours:(e,t)=>t.hours-e.hours,kg:(e,t)=>t.bought_kg-e.bought_kg,dead:(e,t)=>t.years_dead-e.years_dead};function O(){let e=r.filter(e=>(!C.Make||o(e)===C.Make)&&(!C.Decade||s(e)===C.Decade)&&(!C.Status||(C.Status===`Delivered`?!c(e):c(e)))).sort(D[C.sort]);n(`#regCount`).textContent=`${e.length} of ${r.length} sheets`;let t=n(`#reg`);e.length?(t.innerHTML=C.view===`table`?`<div class="reg" role="list"><div class="reg-head" aria-hidden="true"><span>Drawing</span><span>Photo</span><span>Car</span><span>Year</span><span>Found</span><span>Bought</span><span>Hours</span><span>Status</span></div>${e.map(T).join(``)}</div>`:`<div class="sheets-grid">${e.map(E).join(``)}</div>`,f(t),m(`.chip`).forEach(e=>e.setAttribute(`aria-pressed`,String(C[e.dataset.f]===e.dataset.v))),m(`.views button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.view===C.view)))):t.innerHTML=`<p class="empty">No sheets match. Clear a filter to see more.</p>`}if(m(`.chip`).forEach(e=>e.addEventListener(`click`,()=>{C[e.dataset.f]=e.dataset.v,O()})),n(`#sort`).addEventListener(`change`,e=>{C.sort=e.target.value,O()}),m(`.views button`).forEach(e=>e.addEventListener(`click`,()=>{C.view=e.dataset.view,O()})),O(),f(),window.matchMedia(`(pointer: fine) and (min-width: 1000px)`).matches){let t=n(`#prev`),r=n(`img`,t),i=!1;document.addEventListener(`pointermove`,n=>{let a=n.target.closest(`.reg-row`);if(!a){i&&=(t.classList.remove(`on`),!1);return}let o=a.dataset.hero;r.src.endsWith(`${o}-sm.webp`)||(r.src=e(o));let s=Math.min(n.clientX+28,window.innerWidth-370),c=Math.min(Math.max(n.clientY-130,80),window.innerHeight-280);t.style.transform=`translate(${s}px, ${c}px)`,i||=(t.classList.add(`on`),!0)},{passive:!0})}