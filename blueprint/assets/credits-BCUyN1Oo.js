import{I as e,d as t,r as n,t as r,y as i}from"./shell-BWwy0soS.js";var a=Object.keys(e).sort((t,n)=>(e[t].cat+t).localeCompare(e[n].cat+n)),o=[...new Set(a.map(t=>e[t].license))].sort(),s=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Photo credits.</h1>
      <p class="lede">Every photograph on this site is the work of the photographer named below, used under the licence shown. Oxide is a concept: the cars in these photographs belong to their owners and have no connection with the names and stories on this site.</p>
    </div>
    <div class="tb">
      <div><span class="k">Photographs</span><span class="v">${a.length}</span></div>
      <div><span class="k">Licences</span><span class="v">${o.length}</span></div>
      <div class="wide"><span class="k">Source</span><span class="v">Wikimedia Commons and other open collections</span></div>
    </div>
  </div>
</section>
<section class="wrap" aria-label="Credits list">
  ${Object.entries({wreck:`As found`,work:`Workshop and archive`,detail:`Details`,done:`Finished cars`}).map(([n,r])=>{let o=a.filter(t=>e[t].cat===n);return o.length?`<h2 class="h3 mt-l" style="margin-bottom:18px">${r} <span class="mono muted">${o.length}</span></h2>
    <div class="cred">${o.map(n=>{let r=e[n];return`<div class="cred-row">
        ${i(n,{sizes:`72px`,alt:r.title,lb:`credits`,cap:r.title})}
        <span class="key">${t(n)}</span>
        <span class="t">${t(r.title)}</span>
        <span class="a">${t(r.artist)}</span>
        <span class="l">${r.licenseUrl?`<a href="${r.licenseUrl}" target="_blank" rel="noopener">${t(r.license)}</a>`:t(r.license)}</span>
        <span class="l"><a href="${t(r.page)}" target="_blank" rel="noopener">Source</a></span>
      </div>`}).join(``)}</div>`:``}).join(``)}
</section>`;n(`credits`,s),r();