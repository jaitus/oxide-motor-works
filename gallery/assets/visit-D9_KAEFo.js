import{h as e,n as t}from"./common-B3fgkDKD.js";var n=document.querySelector(`[data-main]`),r=[[`Monday`,`7am to 6pm`],[`Tuesday`,`7am to 6pm`],[`Wednesday`,`7am to 6pm`],[`Thursday`,`7am to 6pm`],[`Friday`,`7am to 6pm`],[`Saturday`,`7am to 6pm`],[`Sunday`,`Closed`]],i=(new Date().getDay()+6)%7;n.innerHTML=`
<section class="page-top wrap vi-head">
  <p class="room-tag"><b>Visit</b><span>By appointment only</span></p>
  <h1 class="h1">Opening hours</h1>
</section>

<section class="wrap vi" aria-label="Hours and address">
  <div class="vi__door">
    <p class="vi__brand">Oxide</p>
    <p class="vi__sub">Dead classics, rebuilt by hand.<br>Workshop and collection.</p>
    <table class="vi__hours">
      <caption class="sr">Opening hours</caption>
      <tbody>
        ${r.map(([e,t],n)=>`<tr${n===i?` class="is-today"`:``}><th scope="row">${e}${n===i?` <span class="vi__today">today</span>`:``}</th><td>${t}</td></tr>`).join(``)}
      </tbody>
    </table>
    <p class="vi__note">Visits by appointment. Wear boots.</p>
  </div>
  <div class="vi__info">
    <div class="vi__block">
      <h2 class="h3">Address</h2>
      <p>Unit 4, Old Tannery Yard<br>Through the brick arch, last door on the left.<br>The red dot on the door is us.</p>
    </div>
    <div class="vi__block">
      <h2 class="h3">Before you come</h2>
      <p>Write to us with the day you would like and what you would like to see: a car on the bench, the paint bay, or the yard. We keep visits to small groups so the work does not stop.</p>
      <p>The floor is concrete and sometimes wet. Closed shoes or boots, please.</p>
    </div>
    <div class="vi__block">
      <h2 class="h3">Getting here</h2>
      <p>Parking for two cars in the yard. Trailers and transporters by arrangement, since the arch is 3.2 metres high.</p>
    </div>
    <div class="vi__ctas">
      <a class="btn btn--ink" href="./commission.html">Ask about a visit</a>
      <a class="btn" href="./sell.html">Bring us a car</a>
    </div>
  </div>
</section>

<section class="room wrap plan" aria-labelledby="plan-h">
  <h2 class="h2" id="plan-h" data-reveal>Floor plan</h2>
  <p class="muted measure" data-reveal>The yard, as you would walk it from the arch. Not to scale.</p>
  <div class="plan__map" data-reveal role="img" aria-label="Plan of Old Tannery Yard. Enter through the brick arch from Tannery Lane. Units 1 to 3 on the right, the yard in the middle, Unit 4, Oxide, at the far end on the left.">
    <div class="plan__lane">Tannery Lane</div>
    <div class="plan__arch">Arch, 3.2 m</div>
    <div class="plan__u plan__u--1">Unit 1<span>Joinery</span></div>
    <div class="plan__u plan__u--2">Unit 2<span>Upholsterer</span></div>
    <div class="plan__u plan__u--3">Unit 3<span>Storage</span></div>
    <div class="plan__yard">The yard<span>Parking for two</span></div>
    <div class="plan__u plan__u--4"><i class="dot"></i>Unit 4, Oxide<span>Metal shop, mechanical bay, paint and trim</span></div>
    <div class="plan__river">Mill stream</div>
  </div>
</section>

<section class="room wrap vi-imgs" aria-label="Inside the workshop">
  <div class="vi-imgs__grid">
    ${[`workshop`,`work_044`,`sparks`,`work_051`,`detail_016`].map((t,n)=>`<figure class="vi-imgs__f vi-imgs__f--${n}" data-reveal>${e(t,{lb:`visit`,sizes:`(max-width: 700px) 92vw, 32vw`})}</figure>`).join(``)}
  </div>
</section>`,t();