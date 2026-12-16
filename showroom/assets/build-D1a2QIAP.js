import{A as e,C as t,D as n,E as r,F as i,I as a,M as o,N as s,O as c,T as l,b as u,c as d,d as f,f as p,i as m,j as h,k as g,n as _,p as v,r as y,s as b,t as x,w as S,x as C}from"./shell-fi722XA8.js";import{n as w,r as T}from"./gl-bOTAhBnH.js";/* empty css              */var E=matchMedia(`(prefers-reduced-motion: reduce)`).matches,D=(e,t,n)=>Math.min(Math.max(e,t),n);function O(e,t,n,{onState:r}={}){let i=e.querySelector(`.melt-gl`),a=new w(i);if(!a.ok)return e.classList.add(`no-gl`),k(e,r);let o={p:0,v:0,holding:!1,time:0,intro:0,visible:!0,running:!1},s=!1,c=()=>{let e=i.getBoundingClientRect();a.resize(e.width,e.height,{x:0,y:0,w:e.width,h:e.height,feather:0,shade:.25})};Promise.all([T(t.src),T(n.src)]).then(([r,i])=>{a.addTexture(`A`,r,t,1800),a.addTexture(`B`,i,n,1800),s=!0,c(),e.classList.add(`gl-ready`),o.intro=1,d()}).catch(()=>k(e,r));let l=0;function u(i){let s=Math.min((i-(l||i))/1e3,.05);l=i,o.time+=s;let c=+!!o.holding;if(E)o.p+=(c-o.p)*Math.min(1,s*8);else{let e=o.holding?24:32,t=2*Math.sqrt(e);o.v+=(-e*(o.p-c)-t*o.v)*s,o.p=D(o.p+o.v*s,0,1.02)}!o.holding&&o.p<.0015&&(o.p=0,o.v=0),a.render({a:`A`,b:`B`,metaA:t,metaB:n,p:D(o.p,0,1),melt:1,flow:[0,-1],intro:1,time:o.time,calm:+!!E,zoomA:1.03,zoomB:1.03,px:0,py:0,dim:0}),e.style.setProperty(`--r`,D(o.p,0,1).toFixed(3)),r?.(o.p>.5),(o.holding||o.p>0||Math.abs(o.v)>.001)&&o.visible?requestAnimationFrame(u):(o.running=!1,l=0)}function d(){s&&!o.running&&(o.running=!0,requestAnimationFrame(u))}let f=0,p=0,m=0,h=t=>{t.button>0||(p=t.clientX,m=t.clientY,clearTimeout(f),f=setTimeout(()=>{o.holding=!0,e.classList.add(`is-holding`),d()},140))},g=()=>{clearTimeout(f),o.holding&&(o.holding=!1,e.classList.remove(`is-holding`),d())};i.addEventListener(`pointerdown`,h),i.addEventListener(`pointermove`,e=>{!o.holding&&Math.hypot(e.clientX-p,e.clientY-m)>8&&clearTimeout(f)}),[`pointerup`,`pointercancel`,`pointerleave`].forEach(e=>i.addEventListener(e,g)),i.addEventListener(`contextmenu`,e=>e.preventDefault());let _=e.querySelector(`.melt-btn`);_?.addEventListener(`keydown`,t=>{t.key!==` `&&t.key!==`Enter`||t.repeat||(t.preventDefault(),o.holding=!0,e.classList.add(`is-holding`),d())}),_?.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&g()}),_?.addEventListener(`pointerdown`,e=>{e.preventDefault(),o.holding=!0,d()}),_?.addEventListener(`pointerup`,g),_?.addEventListener(`pointerleave`,g),addEventListener(`resize`,()=>{c(),o.p=o.p||0,s&&(o.running=!1,d())}),new IntersectionObserver(([e])=>{o.visible=e.isIntersecting,o.visible&&d()}).observe(e)}function k(e,t){let n=e.querySelector(`.melt-gl`),r=n=>{e.classList.toggle(`is-holding`,n),t?.(n)};n.addEventListener(`pointerdown`,()=>r(!0)),[`pointerup`,`pointercancel`,`pointerleave`].forEach(e=>n.addEventListener(e,()=>r(!1)))}var A=new URLSearchParams(location.search),j=u(A.get(`no`))||f[0],M=f.indexOf(j),N=f[(M-1+f.length)%f.length],P=f[(M+1)%f.length];document.title=`Lot ${j.no}, ${j.year} ${j.model}. Oxide`,m({page:`lots`,run:`Lot ${j.no} of ${f.length}`});var F=p.process.map(e=>e.name),I=[`Done, 2026`,`Done, 3,912 parts logged`,`Under way: new floors`,`Waiting`,`Waiting`,`Waiting`],L=j.done?[...j.after.slice(1),...j.details,...j.plates||[]]:[...j.details,`work_044`,`work_051`],R=[`w`,`l`,`r`,`c`,`l2`,`r2`],z=(e,t)=>j.after.includes(e)?t===0?`As delivered, ${j.delivered}. ${j.colour}.`:`No. ${j.no} as delivered. ${j.colour}.`:j.details.includes(e)?j.done?`Detail. The standard the brightwork and trim on No. ${j.no} were finished to.`:`Detail, as found. The cab, the glass, sixty years of weather.`:j.before.includes(e)?`As found. ${j.found}.`:j.done?`Reference. A sister car we studied for No. ${j.no}: ${v[e]?.title.replace(/\.(jpe?g|JPG|jpeg)$/i,``).replace(/[_]/g,` `).replace(/\s*\(.*?\)\s*/g,` `).trim()}.`:e===`work_044`?`The ramp it is waiting for. Saloons go up here once the floors are in.`:`Panel work under way in the metal shop, the stage No. 244 is in now.`,B=j.stages?Math.max(...j.stages):1,V={src:r(j.hero),...t(j.hero),fx:j.fx??.5,fy:j.fy??.55},H={src:r(j.wreck),...t(j.wreck),fx:j.wfx??.5,fy:j.wfy??.55},U=[...new Set([j.hero,j.wreck,...j.before,...j.after,...L])];x(`#main`).innerHTML=`
  <section class="b-head wrap">
    <p class="ph-k"><span>Lot ${j.no}</span><span>${j.done?`Delivered ${j.delivered}`:`In preparation, on the bench now`}</span></p>
    <h1 class="b-title"><span class="display b-no">${j.no}</span><span class="b-name">${j.year} ${S(j.model)}</span></h1>
    <div class="b-sum" data-rv>
      <p>${S(j.story)}</p>
      <p class="dim">${S(j.found)}. Dead for ${j.years_dead} years. Bought for ${l(j.bought_kg)} kg of scrap.</p>
    </div>
  </section>

  <section class="melt" id="melt" aria-label="Lot ${j.no}, press and hold to see it ${j.done?`as found`:`inside`}">
    <div class="melt-gl">
      <img class="melt-a" src="${r(j.hero)}" alt="${S(`${j.year} ${j.model}${j.done?`, as delivered`:`, as found`}`)}" fetchpriority="high" style="object-position:${(j.fx??.5)*100}% ${(j.fy??.55)*100}%">
      <img class="melt-b" src="${s(j.wreck)}" alt="" loading="lazy" style="object-position:${(j.wfx??.5)*100}% ${(j.wfy??.55)*100}%">
    </div>
    <div class="melt-cap wrap">
      <span class="pl-no">Plate I</span>
      <span class="pl-cap" id="melt-cap">${j.done?`As delivered, ${j.delivered}. ${S(j.colour)}.`:`As found. ${S(j.found)}.`}</span>
      <button class="melt-btn" type="button"><span class="hint-ring" aria-hidden="true"></span><span id="melt-hint">Press and hold to see it ${j.done?`as found`:`inside`}</span></button>
      <span class="pl-cr" id="melt-cr">${S(C(j.hero))}</span>
    </div>
  </section>

  <section class="wrap b-note">
    <div class="b-note-text" data-rv>
      <p class="dim b-k">Catalogue note</p>
      ${(j.note||[]).map(e=>`<p>${S(e)}</p>`).join(``)}
    </div>
    <div class="b-part" data-rv>
      <p class="dim b-k">Particulars</p>
      <dl class="rows">
        <div class="row"><dt>Year</dt><dd>${j.year}</dd></div>
        <div class="row"><dt>Make and model</dt><dd>${S(j.model)}</dd></div>
        <div class="row"><dt>Colour</dt><dd>${S(j.colour)}</dd></div>
        <div class="row"><dt>Found</dt><dd>${S(j.found)}</dd></div>
        <div class="row"><dt>Years dead</dt><dd>${j.years_dead}</dd></div>
        <div class="row"><dt>Bought by weight</dt><dd>${l(j.bought_kg)} kg</dd></div>
        <div class="row"><dt>Hours by hand</dt><dd>${j.done?l(j.hours):`Logging`}</dd></div>
        <div class="row"><dt>Original metal kept</dt><dd>${j.done?j.original_metal+`%`:`Measured after blasting`}</dd></div>
        <div class="row"><dt>Parts logged</dt><dd>${l(j.parts)}${j.done?``:` so far`}</dd></div>
        <div class="row"><dt>Delivered</dt><dd>${j.done?j.delivered:`Not yet`}</dd></div>
      </dl>
    </div>
  </section>

  <section class="b-prov" aria-label="Provenance">
    <div class="wrap sec-head" data-rv><p>Provenance</p><p class="dim">As found</p></div>
    <div class="wrap b-prov-top">
      <p class="display b-years" data-rv>${j.years_dead}</p>
      <div class="b-prov-text" data-rv>
        <p class="dim">Years dead before we found it</p>
        <p>${S(j.found)}. ${j.done?`We paid scrap price for ${l(j.bought_kg)} kg of ${S(j.model.split(` `)[0])} and collected it ourselves.`:`We paid scrap price for ${l(j.bought_kg)} kg and collected it ourselves.`} Every recovery is photographed in place before anything moves; these are those photographs.</p>
      </div>
    </div>
    <div class="b-prov-plates ${j.before.length>1?`is-multi`:``}">
      ${j.before.map((e,t)=>b(e,{no:h(2+t),cap:t===0?`As found. ${j.found}.`:`As found, inside.`,group:`lot`,cls:t===0?`plate--full`:``,size:t===0?`100vw`:`(max-width: 760px) 100vw, 50vw`})).join(``)}
    </div>
  </section>

  <section class="wrap b-cond" aria-label="Condition report">
    <div class="sec-head" data-rv><p>Condition report</p><p class="dim">${j.done?`At delivery`:`Updated weekly`}</p></div>
    <div class="b-cond-grid">
      <div class="b-metal" data-rv>
        <p class="display">${j.done?`${j.original_metal}<span class="pct">%</span>`:`–`}</p>
        <p class="dim">${j.done?`Of the body is original steel. The rest was shaped by hand to the factory pattern.`:`Original metal is measured once the shell has been blasted. Expected to be about 60%.`}</p>
        ${j.done?`<div class="meter" aria-hidden="true"><i style="--v:${j.original_metal/100}"></i></div>`:``}
      </div>
      <div class="b-hours" data-rv>
        <p class="dim b-k">${j.done?`Hours by stage, ${l(j.hours)} in all`:`Where the rebuild stands`}</p>
        <ol class="stages">
          ${F.map((t,n)=>`<li class="stage-row">
            <span class="dim">${e(n+1)}</span><span>${t}</span>
            ${j.done?`<span class="bar" aria-hidden="true"><i style="--v:${j.stages[n]/B}"></i></span><span class="num">${l(j.stages[n])} h</span>`:`<span class="bar" aria-hidden="true"><i style="--v:${n<2?1:n===2?.35:0}"></i></span><span class="num">${I[n]}</span>`}
          </li>`).join(``)}
        </ol>
      </div>
    </div>
  </section>

  <section class="b-plates" aria-label="Plates">
    <div class="wrap sec-head" data-rv><p>Plates</p><p class="dim">Select any plate to enlarge it</p></div>
    <div class="wrap plate-grid">
      ${L.map((e,t)=>b(e,{no:h(2+j.before.length+t),cap:z(e,t+1),group:`lot`,cls:`pg-`+R[t%R.length],size:`(max-width: 760px) 100vw, 60vw`})).join(``)}
    </div>
  </section>

  <section class="wrap b-details" aria-label="Details">
    <div class="sec-head" data-rv><p>Details</p><p class="dim">Lot ${j.no}</p></div>
    <div class="b-det-grid">
      <div data-rv>
        <p class="dim b-k">The logbook</p>
        <p>${j.done?`No. ${j.no} left the yard with a bound logbook of ${l(j.parts)} part entries and the photographs that go with them, from the recovery to two hundred miles of road testing.`:`No. ${j.no} will leave with its logbook when it is finished. It stands at ${l(j.parts)} part entries today.`}</p>
        <p class="links"><a class="link arrow" href="commission.html">Commission a car like this</a><a class="link arrow" href="sell.html">Consign a wreck</a></p>
      </div>
      <div data-rv>
        <p class="dim b-k">Photographs in this entry</p>
        <ul class="b-credits">${U.map(e=>`<li><a href="${v[e].page}" target="_blank" rel="noopener">${S(o(e))}</a>, <a href="${c(v[e].license)}" target="_blank" rel="noopener license">${v[e].license}</a></li>`).join(``)}</ul>
      </div>
    </div>
  </section>

  <nav class="b-pn" aria-label="Other lots">
    ${[[N,`Previous lot`],[P,`Next lot`]].map(([e,t])=>`
      <a class="pn" href="${g(e)}">
        <span class="pn-img">${n(e.hero,{size:`(max-width: 760px) 100vw, 50vw`,alt:``,fx:(e.fx??.5)*100,fy:(e.fy??.55)*100})}</span>
        <span class="pn-k">${t}</span>
        <span class="display pn-no">${e.no}</span>
        <span class="pn-t">${e.year} ${S(e.model)}</span>
      </a>`).join(``)}
  </nav>
  <p class="wrap b-all"><a class="link arrow" href="builds.html">All twelve lots</a></p>`;var W=x(`#melt`);O(W,V,H,{onState:e=>{W._f!==e&&(W._f=e,x(`#melt-cap`).textContent=e?j.done?`As found. ${j.found}. Dead for ${j.years_dead} years.`:`As found, inside.`:j.done?`As delivered, ${j.delivered}. ${j.colour}.`:`As found. ${j.found}.`,x(`#melt-cr`).textContent=C(e?j.wreck:j.hero),x(`#melt-hint`).textContent=e?`Release to restore`:`Press and hold to see it ${j.done?`as found`:`inside`}`)}}),_(`.meter i, .bar i`).forEach(e=>{if(d)return e.classList.add(`on`);i.create({trigger:e,start:`top 90%`,once:!0,onEnter:()=>e.classList.add(`on`)})}),d||a.from(`.b-no`,{yPercent:40,autoAlpha:0,duration:1.4,ease:`ios`,delay:.1}),y(x(`#main`));