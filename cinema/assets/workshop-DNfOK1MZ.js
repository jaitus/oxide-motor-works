import{S as e,d as t,g as n,h as r,i,l as a,m as o,n as s,o as c,p as l,u}from"./shell-LPiMUFbt.js";import{r as d}from"./components-BY4wtZbB.js";c(`workshop`);var f=document.getElementById(`main`);f.innerHTML=`
${d({key:`workshop`,k:`The crew`,title:`Six people, one bench at a time`,lede:`Oxide started in ${a.founded} in a single lock-up with one welder. It is still small on purpose: one car gets finished before the next one starts.`,alt:`A mechanic kneeling at a car in a cluttered workshop`})}

<section class="section" aria-labelledby="crew-h">
  <div class="wrap">
    <div class="row-head"><div><h2 class="h2" id="crew-h">In order of appearance</h2><p class="small" style="margin-top:12px">Nobody here poses for portraits. These are their benches instead.</p></div></div>
    <div class="crew">
      ${u.map((e,t)=>`
      <div class="crew__row" data-reveal>
        <p class="crew__role">${l(e.role)}</p>
        <div><h3 class="crew__name">${l(e.name)}</h3><p class="crew__line">${l(e.line)}</p></div>
        <div class="crew__still">${i(e.still,{alt:e.stillCaption,lb:`crew`,cap:`${e.stillCaption}. ${e.name}’s bench.`})}<p class="cap">${l(e.stillCaption)}</p></div>
      </div>`).join(``)}
    </div>
  </div>
</section>

<section class="section archive" aria-labelledby="ar-h">
  <div class="wrap">
    <div class="row-head"><div><h2 class="h2" id="ar-h">Archive footage</h2><p class="lede" style="margin-top:16px">Why we do this. A hundred years ago every car was built by hand, and every one that broke was fixed by hand. Nobody threw a car away because it was old.</p></div></div>
    <div class="archive__grid">
      ${r.map((e,t)=>`<figure class="archive__item" data-reveal style="--d:${t%2*.08}s">${i(e.key,{size:`md`,alt:e.line,lb:`archive`,cap:e.line}).replace(/<figure class="ph/,`<div class="ph`).replace(/<\/figure>$/,`</div>`)}<figcaption><b>${e.year}</b>${l(e.line)}</figcaption></figure>`).join(``)}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="hist-h">
  <div class="wrap story-grid">
    <div data-reveal>
      <h2 class="h2" id="hist-h">From one lock-up to the Tannery Yard</h2>
      <div class="prose" style="margin-top:24px">
        <p>Ruth Okafor bought her first wreck for its scrap weight in ${a.founded}. It was a rusted saloon nobody else would quote for, and she rebuilt it in a rented lock-up with one welder and a borrowed English wheel.</p>
        <p>Tomasz joined in 2012 and has rebuilt every engine since. Lena came for the paint, Dev for the leather, Callum for the winch truck and Ana Lucía to keep track of the ${o(a.partsPerCar)} numbered bags that each car turns into.</p>
        <p>We moved into ${l(a.address)} when the lock-up could no longer hold a car and its parts at the same time. ${a.carsRebuilt} cars later, we still only work on cars somebody else has given up on.</p>
      </div>
    </div>
    <div data-reveal style="--d:.1s;display:grid;gap:10px">
      ${i(`work_044`,{size:`md`,alt:`A saloon raised on a two-post lift in the workshop`,lb:`hist`,cap:`A saloon up on the lift`,ratio:`4/3`})}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${i(`work_016`,{alt:`An old hand tool`,lb:`hist`,cap:`Hand tools, most older than the cars`,ratio:`1`})}
        ${i(`work_033`,{alt:`Hands working on an engine`,lb:`hist`,cap:`Hands on the castings`,ratio:`1`})}
      </div>
    </div>
  </div>
</section>

<section class="stats section--tight" aria-label="Oxide in numbers">
  <div class="wrap stats__grid">
    ${[[o(a.carsRebuilt),`cars rebuilt`],[a.founded,`the year it started`],[`6`,`people, no more`],[`14`,`months on the waiting list`]].map(([e,t])=>`<div class="stat" data-reveal><span class="stat__n">${e}</span><span class="stat__l">${t}</span></div>`).join(``)}
  </div>
</section>

<section class="section reviews" aria-labelledby="rv-h">
  <div class="wrap">
    <h2 class="h2" id="rv-h" style="margin-bottom:clamp(32px,5vw,64px)">The people we did it for</h2>
    ${e.testimonials.map((e,r)=>{let a=Number(e.who.match(/No\. (\d+)/)[1]),o=t(a);return`<figure class="review ${r%2?`review--flip`:``}" data-reveal>
        <a class="review__img" href="${n.episode(a)}" aria-label="Episode ${o.ep}: ${l(o.title)}">${i(o.after[1]||o.after[0],{size:`md`,alt:o.model,ratio:`2.39`})}</a>
        <div class="review__copy"><blockquote class="review__q">${l(e.quote)}</blockquote><figcaption class="small">${l(e.who)}</figcaption></div>
      </figure>`}).join(``)}
  </div>
</section>

<section class="section--tight">
  <div class="wrap" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">
    <p class="h3" style="max-width:24ch">Come and see the bench. Wear boots.</p>
    <div class="acts" style="margin:0"><a class="btn btn--play" href="visit.html">Plan a visit</a><a class="btn btn--ghost" href="commission.html">Commission a car</a></div>
  </div>
</section>`,s(f);