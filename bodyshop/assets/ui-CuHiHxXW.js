import{y as e}from"./shell-BivTHgtk.js";function t({tone:e=``,meta:t=[],title:n,lede:r=``,stats:i=[],side:a=``}){return`
  <header class="ph ${e}">
    <div class="ph-grid" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="ph-meta mono">${t.map(e=>`<span>${e}</span>`).join(``)}</div>
    <h1 class="ph-title" data-split>${n}</h1>
    <div class="ph-row">
      ${r?`<p class="lede">${r}</p>`:`<span></span>`}
      ${i.length?`<dl class="ph-stats">${i.map(([e,t,n])=>`<div><dt class="mono">${e}</dt><dd><b ${n==null?``:`data-count="${n}"`}>${t}</b></dd></div>`).join(``)}</dl>`:a}
    </div>
  </header>`}var n=(t,n,r=``)=>`<a class="btn ${r}" href="${t}"><span>${e(n)}</span><i aria-hidden="true">&#9654;</i></a>`,r=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},i=e=>new URLSearchParams(location.search).get(e);function a(e,t){e.addEventListener(`click`,n=>{let r=n.target.closest(`.chip`);r&&(e.querySelectorAll(`.chip`).forEach(e=>{let t=e===r;e.classList.toggle(`is-on`,t),e.setAttribute(`aria-pressed`,t)}),t(r.dataset.v,r))})}export{r as a,i,a as n,t as r,n as t};