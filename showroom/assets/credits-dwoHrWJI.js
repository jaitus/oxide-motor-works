import{M as e,N as t,O as n,P as r,i,r as a,t as o,w as s}from"./shell-fi722XA8.js";/* empty css              */i({page:`credits`,run:`Photograph credits`});var c={wreck:`As found`,work:`Work and archive`,detail:`Details`,done:`Finished cars`},l=e=>e.replace(/\.(jpe?g|png|webp)$/i,``).replace(/_/g,` `);o(`#main`).innerHTML=`
  <section class="ph">
    <p class="ph-k"><span>Credits</span><span>${r.length} photographs</span></p>
    <h1 class="display">Credits</h1>
    <div class="ph-intro" data-rv>
      <p>Every photograph on this site comes from Wikimedia Commons and is used under the licence its author chose. They are cropped and colour graded for the layout; none show cars or people connected with Oxide, which is a concept. Thank you to every photographer listed here.</p>
      <p class="dim">Each entry links to the original file page and to the licence.</p>
    </div>
  </section>
  ${Object.entries(c).map(([i,a])=>{let o=r.filter(e=>e.cat===i);return`<section class="wrap cr-sec" aria-label="${a}">
      <div class="sec-head"><p>${a}</p><p class="dim">${o.length}</p></div>
      <ol class="cr-list">
        ${o.map(r=>`<li class="cr">
          <span class="cr-img"><img src="${t(r.key)}" alt="" loading="lazy" decoding="async" width="${r.w}" height="${r.h}"></span>
          <span class="cr-t"><a href="${r.page}" target="_blank" rel="noopener">${s(l(r.title))}</a></span>
          <span class="cr-a">${s(e(r.key))}</span>
          <span class="cr-l"><a href="${n(r.license)}" target="_blank" rel="noopener license">${s(r.license)}</a></span>
        </li>`).join(``)}
      </ol>
    </section>`}).join(``)}`,a(o(`#main`));