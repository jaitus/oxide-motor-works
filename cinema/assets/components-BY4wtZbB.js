import{_ as e,a as t,g as n,m as r,p as i,t as a}from"./shell-LPiMUFbt.js";function o(t,{cls:a=``,headingLevel:o=3}={}){let s=(t.wip?[...t.before,...t.bench.slice(0,1)]:[t.before[0],...t.after]).filter((e,t,n)=>n.indexOf(e)===t).slice(0,5),c=`h${o}`;return`
  <article class="poster ${a}" data-reel="${s.join(`,`)}" data-season="${t.season}" data-make="${i(t.make)}" data-status="${t.wip?`wip`:`done`}">
    <a class="poster__link" href="${n.episode(t.no)}" aria-label="Episode ${t.ep}: ${i(t.title)}. ${i(t.model)}, ${t.year}.">
      <div class="poster__media">
        <img class="poster__base" src="${e(t.poster,`sm`)}" alt="${i(t.model)}${t.wip?`, as found`:`, finished`}" loading="lazy" decoding="async">
        <div class="poster__reel" aria-hidden="true"></div>
        <span class="poster__bar" aria-hidden="true"><i></i></span>
        ${t.wip?`<span class="poster__badge">In production</span>`:``}
        <span class="poster__ep" aria-hidden="true">${String(t.ep).padStart(2,`0`)}</span>
      </div>
      <div class="poster__info">
        <p class="poster__k small">Episode ${t.ep} <span class="poster__dot" aria-hidden="true"></span> No. ${t.no}</p>
        <${c} class="poster__t">${i(t.title)}</${c}>
        <p class="poster__m">${i(t.model)}, ${t.year}</p>
        <p class="poster__r small">${t.wip?`In production, on the bench now`:`Runtime ${r(t.hours)} hours`}</p>
        <p class="poster__syn small">${i(t.story)}</p>
      </div>
    </a>
  </article>`}var s=2100;function c(t){if(t._reel)return;let n=t.dataset.reel.split(`,`),r=t.querySelector(`.poster__reel`);r.children.length||(r.innerHTML=n.map(t=>`<img src="${e(t,`sm`)}" alt="" decoding="async">`).join(``));let i=[...r.children],a=t.querySelector(`.poster__bar i`),o=0,c=()=>{i.forEach((e,t)=>e.classList.toggle(`is-on`,t===o)),i[o].style.animation=`none`,i[o].offsetWidth,i[o].style.animation=``,o=(o+1)%i.length};t.classList.add(`is-previewing`),c(),a.style.transition=`none`,a.style.transform=`scaleX(0)`,requestAnimationFrame(()=>{a.style.transition=`transform ${s*i.length/1e3}s linear`,a.style.transform=`scaleX(1)`}),t._reel=setInterval(c,s)}function l(e){clearInterval(e._reel),e._reel=null,e.classList.remove(`is-previewing`),e.querySelectorAll(`.poster__reel img`).forEach(e=>e.classList.remove(`is-on`));let t=e.querySelector(`.poster__bar i`);t&&(t.style.transition=`none`,t.style.transform=`scaleX(0)`)}function u(e=document){let n=[...e.querySelectorAll(`.poster:not([data-pv])`)];if(n.forEach(e=>e.dataset.pv=`1`),t)return;if(a){n.forEach(e=>{let t;e.addEventListener(`pointerenter`,()=>{t=setTimeout(()=>c(e),260)}),e.addEventListener(`pointerleave`,()=>{clearTimeout(t),l(e)}),e.addEventListener(`focusin`,()=>c(e)),e.addEventListener(`focusout`,()=>l(e))});return}let r=new Set,i=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting?r.add(e.target):(r.delete(e.target),l(e.target))),{threshold:.6});n.forEach(e=>i.observe(e));let o=null,s=()=>{let e=innerHeight/2,t=innerWidth/2,n=null,i=1/0;r.forEach(r=>{if(r.offsetParent===null)return;let a=r.getBoundingClientRect(),o=Math.hypot(a.left+a.width/2-t,a.top+a.height/2-e);o<i&&(i=o,n=r)}),n!==o&&(o&&l(o),o=n,n&&c(n))},u,d=()=>{clearTimeout(u),u=setTimeout(s,180)};addEventListener(`scroll`,d,{passive:!0}),e.querySelectorAll(`.rail`).forEach(e=>e.addEventListener(`scroll`,d,{passive:!0})),setTimeout(s,600)}function d({key:t,title:n,lede:r=``,k:a=``,grade:o=``,alt:s=``,extra:c=``}){return`
  <section class="phero ${o?`grade-${o}`:``}">
    <div class="phero__frame">
      <figure class="ph phero__img"><img src="${e(t,`md`)}" alt="${i(s)}" fetchpriority="high" decoding="async"></figure>
      <div class="phero__shade" aria-hidden="true"></div>
      <div class="phero__copy wrap">
        ${a?`<p class="phero__k">${a}</p>`:``}
        <h1 class="display">${n}</h1>
        ${r?`<p class="lede">${r}</p>`:``}
        ${c}
      </div>
    </div>
  </section>`}function f(e,t){return`<div class="rail-wrap">
    <button class="rail__btn rail__btn--prev" type="button" aria-label="Scroll ${i(t)} left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" stroke="currentColor" stroke-width="1.5" fill="none"/></svg></button>
    <div class="rail" role="list" aria-label="${i(t)}" tabindex="0">${e}</div>
    <button class="rail__btn rail__btn--next" type="button" aria-label="Scroll ${i(t)} right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="1.5" fill="none"/></svg></button>
  </div>`}function p(e=document){e.querySelectorAll(`.rail-wrap`).forEach(e=>{let n=e.querySelector(`.rail`),r=e=>n.scrollBy({left:e*n.clientWidth*.8,behavior:t?`auto`:`smooth`});e.querySelector(`.rail__btn--prev`).addEventListener(`click`,()=>r(-1)),e.querySelector(`.rail__btn--next`).addEventListener(`click`,()=>r(1));let i=()=>{e.classList.toggle(`at-start`,n.scrollLeft<8),e.classList.toggle(`at-end`,n.scrollLeft+n.clientWidth>n.scrollWidth-8)};n.addEventListener(`scroll`,i,{passive:!0}),i()})}export{f as a,o as i,p as n,d as r,u as t};