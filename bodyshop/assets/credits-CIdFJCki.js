import{D as e,S as t,f as n,n as r,o as i,r as a,u as o,y as s}from"./shell-BivTHgtk.js";import{a as c,r as l}from"./ui-CuHiHxXW.js";a();var u=document.getElementById(`main`),d=e.slice().sort((e,t)=>e.cat.localeCompare(t.cat)||e.key.localeCompare(t.key)),f={wreck:`As found`,work:`Work and archive`,detail:`Details`,done:`Delivered`},p=e=>e.replace(/\s+/g,` `).trim();u.innerHTML=`
  ${l({tone:`conc`,meta:[`Photo credits`,`${d.length+1} photographs`,`Read ${c()}`],title:`Credits`,lede:`Every photograph on this site comes from Wikimedia Commons and is used under the licence shown. Photographs have been cropped, toned and in some cases mosaicked. Thank you to every photographer listed here.`})}
  <section class="cr light" aria-label="Credits">
    <div class="cr-filter chips" role="group" aria-label="Filter credits">
      <button class="chip is-on" data-v="all" aria-pressed="true">All</button>
      ${Object.entries(f).map(([e,t])=>`<button class="chip" data-v="${e}" aria-pressed="false">${t}</button>`).join(``)}
    </div>
    <ol class="cr-list">
      ${d.map(e=>{let r=n[e.license]?`<a href="${n[e.license]}" target="_blank" rel="noopener">${s(e.license)}</a>`:s(e.license);return`<li class="cr-row" data-cat="${e.cat}">
          <span class="cr-img">${t(e.key,{alt:``})}</span>
          <div class="cr-txt">
            <p class="cr-title">${s(p(e.title.replace(/\.(jpe?g|png)$/i,``)))}</p>
            <p class="cr-artist">${s(p(e.artist))}</p>
            <p class="cr-meta mono"><span>${r}</span><a href="${s(e.page)}" target="_blank" rel="noopener">Source page</a><span>${e.key}</span></p>
          </div>
        </li>`}).join(``)}
      <li class="cr-row" data-cat="done">
        <span class="cr-img">${t(`packard-m`,{alt:``})}</span>
        <div class="cr-txt"><p class="cr-title">Square crop of PACKARD 120 CONVERTIBLE COUPE (1939), used for the mobile mosaic</p><p class="cr-artist">${s(p(o.packard.artist))}</p>
        <p class="cr-meta mono"><span><a href="${n[o.packard.license]}" target="_blank" rel="noopener">${o.packard.license}</a></span><a href="${s(o.packard.page)}" target="_blank" rel="noopener">Source page</a><span>packard-m</span></p></div>
      </li>
    </ol>
  </section>`;var m=document.querySelector(`.cr-filter`);m.addEventListener(`click`,e=>{let t=e.target.closest(`.chip`);t&&(m.querySelectorAll(`.chip`).forEach(e=>{e.classList.toggle(`is-on`,e===t),e.setAttribute(`aria-pressed`,e===t)}),document.querySelectorAll(`.cr-row`).forEach(e=>{e.hidden=t.dataset.v!==`all`&&e.dataset.cat!==t.dataset.v}))}),r(),i();