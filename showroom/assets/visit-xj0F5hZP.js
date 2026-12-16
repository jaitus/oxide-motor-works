import{I as e,c as t,i as n,r,s as i,t as a,u as o,w as s}from"./shell-fi722XA8.js";/* empty css              */n({page:`visit`,run:`Visit the yard`});var c=`
<svg class="map" viewBox="0 0 800 520" role="img" aria-label="Schematic map: Old Tannery Yard lies between the river and Tannery Lane, a twenty minute walk from the station.">
  <g fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">
    <path d="M0 420 C 160 380, 260 460, 420 410 S 680 350, 800 380" opacity=".55"/>
    <path d="M0 440 C 160 400, 260 480, 420 430 S 680 370, 800 400" opacity=".55"/>
    <path d="M60 0 L 140 520" opacity=".8"/>
    <path d="M0 160 L 800 210" opacity=".8"/>
    <path d="M140 300 L 520 330 L 760 0" opacity=".8"/>
    <path d="M520 330 L 560 520" opacity=".5"/>
    <path d="M300 0 L 340 200" opacity=".5"/>
    <rect x="420" y="250" width="120" height="62" opacity=".9"/>
    <path d="M440 250 v62 M470 250 v62 M500 250 v62" opacity=".35"/>
    <path d="M60 120 h 70 v 40 h -70 z" opacity=".6"/>
    <path d="M95 140 C 220 150, 380 200, 478 280" stroke-dasharray="3 5" opacity=".9"/>
  </g>
  <circle cx="478" cy="281" r="6" fill="currentColor"/>
  <circle cx="478" cy="281" r="16" fill="none" stroke="currentColor" opacity=".4"/>
  <g font-family="Geist Variable, sans-serif" font-size="12" fill="currentColor">
    <text x="492" y="240">Unit 4, Old Tannery Yard</text>
    <text x="150" y="112">Station</text>
    <text x="560" y="196" opacity=".7">Tannery Lane</text>
    <text x="600" y="420" opacity=".7">River</text>
    <text x="150" y="292" opacity=".7">Mill Road</text>
    <text x="236" y="180" opacity=".7">20 minutes on foot</text>
  </g>
</svg>`;a(`#main`).innerHTML=`
  <section class="ph">
    <p class="ph-k"><span>Visit</span><span>${o.visits}</span></p>
    <h1 class="display">Visit</h1>
    <div class="ph-intro" data-rv>
      <p>You are welcome at the yard by appointment, to see a car on the bench, look at a logbook or bring us a wreck. Wear boots. There is steel on the floor and oil on most things.</p>
    </div>
  </section>
  ${i(`workshop`,{cap:`The yard on a weekday. Visitors see the work as it is, not as it is staged.`,group:`visit`,cls:`plate--full`})}
  <section class="wrap v-grid">
    <div class="v-info" data-rv>
      <p class="dim">The yard</p>
      <dl class="rows">
        <div class="row"><dt>Address</dt><dd>${o.address}</dd></div>
        <div class="row"><dt>Open</dt><dd>${o.hours}</dd></div>
        <div class="row"><dt>Visits</dt><dd>${o.visits}</dd></div>
        <div class="row"><dt>Parking</dt><dd>In the yard, beside the winch truck</dd></div>
        <div class="row"><dt>On foot</dt><dd>Twenty minutes from the station</dd></div>
        <div class="row"><dt>Collection</dt><dd>${o.collection}</dd></div>
      </dl>
      <p class="links"><a class="link arrow" href="#book">Ask for a visit</a><a class="link arrow" href="sell.html">Bring us a wreck</a></p>
    </div>
    <figure class="v-map" data-rv>${c}<figcaption class="dim">Not to scale. From the station, follow Mill Road to the river, then Tannery Lane to the last gate on the left.</figcaption></figure>
  </section>
  <section class="wrap v-see" aria-label="What you will see">
    <div class="sec-head" data-rv><p>What you will see</p><p class="dim">About an hour</p></div>
    <div class="v-see-grid">
      ${[[`work_044`,`The ramp, and whatever is on it that week.`],[`work_051`,`The metal shop, where most of the hours go.`],[`detail_016`,`The trim room, with the Adler and the hides.`],[`wreck_027`,`The back of the yard, where the wrecks wait.`]].map(([e,t])=>`<div data-rv>${i(e,{cap:t,group:`visit`,size:`(max-width: 760px) 100vw, 25vw`,cr:!1})}</div>`).join(``)}
    </div>
  </section>
  <section class="wrap v-book" id="book" aria-label="Ask for a visit">
    <div class="sec-head" data-rv><p>Ask for a visit</p><p class="dim">We reply within two days</p></div>
    <form class="enq v-form" id="vform" novalidate data-rv>
      <div class="enq-cols">
        <label class="field"><span>Your name</span><input name="name" required autocomplete="name"></label>
        <label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email"></label>
        <label class="field"><span>A day that suits you</span><input name="day" type="date"></label>
        <label class="field"><span>What you would like to see</span><input name="see"></label>
      </div>
      <p class="form-err" id="verr" role="alert"></p>
      <button class="link arrow" type="submit">Ask for a visit</button>
      <p class="form-fine">This page sends nothing. Your request stays in this browser tab.</p>
    </form>
  </section>`;var l=a(`#vform`);l.addEventListener(`submit`,n=>{n.preventDefault();let r=l.name.value.trim()&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email.value.trim());[l.name,l.email].forEach(e=>e.closest(`.field`).classList.toggle(`bad`,!e.value.trim()||e.type===`email`&&!r)),r?(l.innerHTML=`<p class="display">Noted.</p><p>Thank you, ${s(l.name.value.trim().split(/\s+/)[0])}. In the real yard we would write back with a time. Nothing was sent; your request stayed in this browser tab.</p>`,t||e.from(l.children,{y:20,autoAlpha:0,duration:.9,ease:`ios`,stagger:.08})):a(`#verr`).textContent=`A name and a working email address, please.`}),r(a(`#main`));