import{c as e,f as t,i as n,l as r,n as i,o as a,p as o,s}from"./shell-LPiMUFbt.js";import{i as c,r as l,t as u}from"./components-BY4wtZbB.js";a(`builds`);var d=document.getElementById(`main`),f=[...new Set(t.map(e=>e.make))].sort(),p=t.reduce((e,t)=>e+t.hours,0);d.innerHTML=`
${l({key:`done_083`,k:`Oxide, the series`,title:`Episodes`,lede:`Twelve rebuilds, each one its own episode: where the car was found, what it took, and the day it left. ${new Intl.NumberFormat(`en-GB`).format(p)} hours of runtime so far.`,alt:`A finished Lancia Aurelia B20 GT`})}
<section class="section--tight" aria-label="All episodes">
  <div class="filters" role="group" aria-label="Filter episodes">
    <div class="wrap filters__row" data-f="season"><span class="filters__label">Season</span>
      <button class="chip" type="button" aria-pressed="true" data-v="all">All seasons</button>
      ${s.map(e=>`<button class="chip" type="button" aria-pressed="false" data-v="${e.id}">${e.name}</button>`).join(``)}
    </div>
    <div class="wrap filters__row" data-f="make"><span class="filters__label">Make</span>
      <button class="chip" type="button" aria-pressed="true" data-v="all">All makes</button>
      ${f.map(e=>`<button class="chip" type="button" aria-pressed="false" data-v="${o(e)}">${o(e)}</button>`).join(``)}
    </div>
    <div class="wrap filters__row" data-f="status"><span class="filters__label">Status</span>
      <button class="chip" type="button" aria-pressed="true" data-v="all">Everything</button>
      <button class="chip" type="button" aria-pressed="false" data-v="done">Delivered</button>
      <button class="chip" type="button" aria-pressed="false" data-v="wip">In production</button>
      <span class="count" aria-live="polite" style="margin-left:auto;padding-left:16px;flex:none"></span>
    </div>
  </div>
  <div class="wrap grid-eps" id="grid"></div>
  <p class="wrap lede" id="empty" hidden style="padding-block:40px">No episode matches that. <button class="link" type="button" id="reset">Clear the filters</button></p>
</section>

<section class="section" id="back-catalogue" aria-labelledby="bc-h">
  <div class="wrap row-head">
    <div>
      <h2 class="h2" id="bc-h">The back catalogue</h2>
      <p class="small" style="margin-top:12px;max-width:52ch">${r.carsRebuilt} cars since ${r.founded}. These went home before we started filming each rebuild as an episode.</p>
    </div>
  </div>
  <div class="wrap backgrid">
    ${e.map(e=>`<div data-reveal>${n(e.key,{alt:e.line,lb:`back`,cap:e.line,ratio:`3/2`})}<p class="cap">${o(e.line)}</p></div>`).join(``)}
  </div>
</section>`;var m=document.getElementById(`grid`),h={season:`all`,make:`all`,status:`all`},g=new URLSearchParams(location.search);[`season`,`make`,`status`].forEach(e=>{g.get(e)&&(h[e]=g.get(e))});function _(){let e=t.filter(e=>(h.season===`all`||e.season===h.season)&&(h.make===`all`||e.make===h.make)&&(h.status===`all`||h.status===`wip`===e.wip));m.innerHTML=s.map(t=>[t,e.filter(e=>e.season===t.id)]).filter(([,e])=>e.length).map(([e,t])=>`<h2 class="season-h">${e.name} <span class="small">${t.length} episode${t.length>1?`s`:``}</span></h2>${t.map(e=>c(e)).join(``)}`).join(``),document.getElementById(`empty`).hidden=e.length>0,d.querySelector(`.count`).textContent=`${e.length} of ${t.length}`,d.querySelectorAll(`.filters__row`).forEach(e=>{e.querySelectorAll(`.chip`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.v===h[e.dataset.f])))}),u(m)}d.querySelectorAll(`.filters__row`).forEach(e=>{e.addEventListener(`click`,t=>{let n=t.target.closest(`.chip`);if(!n)return;h[e.dataset.f]=n.dataset.v;let r=new URL(location.href);Object.entries(h).forEach(([e,t])=>t===`all`?r.searchParams.delete(e):r.searchParams.set(e,t)),history.replaceState(null,``,r),_()})}),document.getElementById(`reset`).addEventListener(`click`,()=>{Object.keys(h).forEach(e=>h[e]=`all`),history.replaceState(null,``,location.pathname),_()}),_(),i(d);