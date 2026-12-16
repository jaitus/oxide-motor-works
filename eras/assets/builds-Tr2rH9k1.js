import{C as e,D as t,E as n,_ as r,c as i,d as a,f as o,h as s,l as c,m as l,n as u,p as d,r as f,s as p,u as m,x as h}from"./core-Q2bb0Y_c.js";/* empty css              */var g=[...new Set(f.map(s))].sort(),_=f.filter(e=>!d(e)),v=1936,y=e=>((e-v)/34*100).toFixed(2);function b(t){let n=d(t);return`
  <article class="trow" id="no-${t.no}" data-era="${e(t.year)}" data-no="${t.no}" data-decade="${e(t.year)}" data-make="${p(s(t))}" data-status="${n?`wip`:`done`}" data-year="${t.year}" data-hours="${t.hours}">
    <a class="trow__media" href="${u(t)}" data-year="${t.year}">
      ${m(c(t),{alt:`${t.model}, ${n?`as found`:`after the rebuild`}`,sizes:`(max-width: 760px) 100vw, 40vw`})}
      ${n?``:`<span class="trow__before">${m(t.before[0],{alt:`${t.model}, as found`,sizes:`(max-width: 760px) 100vw, 40vw`})}</span>`}
      ${n?`<span class="trow__flag">On the bench now</span>`:``}
    </a>
    <div class="trow__txt">
      <p class="trow__year">${t.year}</p>
      <h2 class="trow__model"><a href="${u(t)}" data-year="${t.year}">${p(t.model)}</a></h2>
      <p class="trow__no">No. ${t.no}</p>
      <p class="trow__found">${p(t.found)}. ${p(t.story)}</p>
      ${l(t)}
      <dl class="trow__facts">
        <div><dt>Dead for</dt><dd>${t.years_dead} years</dd></div>
        <div><dt>Bought at</dt><dd>${i(t.bought_kg)} kg</dd></div>
        <div><dt>${n?`Status`:`Hours`}</dt><dd>${n?`Stripped`:i(t.hours)}</dd></div>
        <div><dt>${n?`Due`:`Delivered`}</dt><dd>${n?`2027`:t.delivered}</dd></div>
      </dl>
    </div>
  </article>`}document.getElementById(`main`).innerHTML=`
  <header class="phead wrap">
    <h1 class="phead__t">The timeline</h1>
    <div class="phead__row">
      <p>Twelve rebuilds, placed on the year they were built. ${_.length} are back on the road; one is on the bench now. Together they spent ${i(f.reduce((e,t)=>e+t.years_dead,0))} years dead.</p>
      ${function(){let t={},n=f.map(n=>{let r=(t[n.year]=(t[n.year]||0)+1)-1;return`<a class="axis__dot axis__dot--${e(n.year)}" href="#no-${n.no}" style="left:${y(n.year)}%;--row:${r}" title="${p(n.model)}, ${n.year}"><span class="vh">${p(n.model)}, ${n.year}</span></a>`}).join(``),r=[1940,1945,1950,1955,1960,1965,1970].map(e=>`<span style="left:${y(e)}%">${e}</span>`).join(``);return`<div class="axis" aria-label="Where each car sits on the timeline">
    <div class="axis__band axis__band--30s" style="left:0;width:${y(1950)}%"></div>
    <div class="axis__band axis__band--50s" style="left:${y(1950)}%;width:${y(1960)-y(1950)}%"></div>
    <div class="axis__band axis__band--60s" style="left:${y(1960)}%;width:${100-y(1960)}%"></div>
    ${r}${n}</div>`}()}
    </div>
  </header>

  <div class="filters wrap" role="group" aria-label="Filter and sort builds">
    <div class="filters__dec" role="radiogroup" aria-label="Decade">
      <button type="button" aria-pressed="true" data-f="all">All</button>
      <button type="button" aria-pressed="false" data-f="30s" class="f30">1930s</button>
      <button type="button" aria-pressed="false" data-f="50s" class="f50">1950s</button>
      <button type="button" aria-pressed="false" data-f="60s" class="f60">1960s</button>
    </div>
    <label class="filters__sel"><span>Make</span>
      <select data-make><option value="">All makes</option>${g.map(e=>`<option>${p(e)}</option>`).join(``)}</select>
    </label>
    <label class="filters__sel"><span>Status</span>
      <select data-status><option value="">Any</option><option value="done">Delivered</option><option value="wip">On the bench</option></select>
    </label>
    <label class="filters__sel"><span>Order</span>
      <select data-sort><option value="year">Year built</option><option value="no">Build number</option><option value="hours">Most hours</option><option value="dead">Longest dead</option></select>
    </label>
    <p class="filters__count" aria-live="polite"></p>
  </div>

  <div class="timeline" data-mode="year">
    ${[`30s`,`50s`,`60s`].map(function(t){let n=f.filter(n=>e(n.year)===t);return`
  <section class="dec dec--${t}" data-era="${t}" data-dec="${t}">
    <header class="dec__head">
      <h2 class="dec__t">${h[t].short}</h2>
      <p class="dec__m">${h[t].mood}</p>
      <p class="dec__c">${n.length} ${n.length===1?`car`:`cars`}</p>
    </header>
    <div class="dec__rows">${n.map(b).join(``)}</div>
  </section>`}).join(``)}
    <div class="flat wrap" hidden></div>
    <p class="empty wrap" hidden>No builds match. <button type="button" data-reset class="textlink">Clear the filters</button></p>
  </div>

  <section class="section wrap bench">
    <div class="shead"><h2>Got one<br>for the timeline?</h2><p>Every car here started as somebody else's problem. If you have a dead classic in a barn or a field, we would like to see it.</p></div>
    <p><a class="btn btn--solid" href="./sell.html">Sell us a wreck</a></p>
  </section>`,o({page:`builds.html`}),a();var x=e=>document.querySelector(e),S={dec:`all`,make:``,status:``,sort:`year`},C=[...document.querySelectorAll(`.trow`)],w=x(`.flat`),T=x(`.filters__count`);function E(){let e=e=>(S.dec===`all`||e.dataset.decade===S.dec)&&(!S.make||e.dataset.make===S.make)&&(!S.status||e.dataset.status===S.status),i=C.filter(e),a=S.sort===`year`;if(document.querySelector(`.timeline`).dataset.mode=a?`year`:`flat`,a)document.querySelectorAll(`.dec`).forEach(e=>{let t=e.querySelector(`.dec__rows`);C.filter(t=>t.dataset.decade===e.dataset.dec).sort((e,t)=>e.dataset.year-t.dataset.year||e.dataset.no-t.dataset.no).forEach(e=>t.appendChild(e)),e.hidden=!i.some(t=>t.dataset.decade===e.dataset.dec)}),w.hidden=!0;else{let e={no:e=>+e.dataset.no,hours:e=>-e.dataset.hours,dead:e=>-f.find(t=>t.no===+e.dataset.no).years_dead}[S.sort];[...C].sort((t,n)=>e(t)-e(n)).forEach(e=>w.appendChild(e)),document.querySelectorAll(`.dec`).forEach(e=>e.hidden=!0),w.hidden=!1}C.forEach(t=>t.hidden=!e(t)),x(`.empty`).hidden=i.length>0,T.textContent=`${i.length} of ${C.length} builds`,document.querySelectorAll(`.axis__dot`).forEach(e=>{let t=document.getElementById(e.getAttribute(`href`).slice(1));e.classList.toggle(`is-off`,t.hidden)}),r||t.fromTo(i,{opacity:0,y:24},{opacity:1,y:0,duration:.6,stagger:.04,ease:`expo.out`,clearProps:`transform,opacity`}),n.refresh()}document.querySelectorAll(`[data-f]`).forEach(e=>e.addEventListener(`click`,()=>{S.dec=e.dataset.f,document.querySelectorAll(`[data-f]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),E()})),x(`[data-make]`).addEventListener(`change`,e=>(S.make=e.target.value,E())),x(`[data-status]`).addEventListener(`change`,e=>(S.status=e.target.value,E())),x(`[data-sort]`).addEventListener(`change`,e=>(S.sort=e.target.value,E())),x(`[data-reset]`).addEventListener(`click`,()=>{Object.assign(S,{dec:`all`,make:``,status:``,sort:`year`}),x(`[data-make]`).value=``,x(`[data-status]`).value=``,x(`[data-sort]`).value=`year`,document.querySelectorAll(`[data-f]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.f===`all`))),E()});var D=new URLSearchParams(location.search).get(`decade`);D&&h[D]?document.querySelector(`[data-f="${D}"]`)?.click():E(),r||C.forEach(e=>{t.from(e.querySelector(`.trow__media`),{clipPath:`inset(0 0 100% 0)`,duration:1.1,ease:`expo.out`,scrollTrigger:{trigger:e,start:`top 85%`,once:!0}})});