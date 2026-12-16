import{D as e,_ as t,d as n,f as r,s as i,u as a,v as o,w as s,y as c}from"./core-Q2bb0Y_c.js";/* empty css              */var l=s.brand,u=[[`Appointments`,`Visits are by appointment, so someone can stop work and show you round. Most visits take about an hour.`],[`What to wear`,`Boots. The floor is concrete, the yard is gravel and there is always something sharp on the ground.`],[`Getting here`,`Old Tannery Yard is the last gate on Tannery Lane, past the timber merchant. Unit 4 has the green roller door.`],[`Parking`,`Room for three cars in front of Unit 4. If you are delivering a wreck on a trailer, tell us and we will clear the yard.`],[`Access`,`The workshop is on one level with a wide door. The parts store is up a flight of steps; we can bring things down.`],[`Bring`,`Photographs of any car you are thinking of selling or commissioning, and any paperwork you have. Old logbooks are gold.`]];document.getElementById(`main`).innerHTML=`
  <header class="phead wrap">
    <h1 class="phead__t">Visit</h1>
    <div class="phead__row"><p>${i(l.address)}. ${i(l.hours)}. ${i(l.visits)}, and wear boots.</p></div>
  </header>

  <section class="wrap vmap" aria-label="How to find Unit 4">
    <div class="map" role="img" aria-label="A street plan: Tannery Lane runs north from the High Street, past the timber merchant, to Old Tannery Yard. Unit 4 is the last unit on the yard, beside the river.">
      <span class="map__river"></span>
      <span class="map__road map__road--high"><i>High Street</i></span>
      <span class="map__road map__road--lane"><i>Tannery Lane</i></span>
      <span class="map__road map__road--mill"><i>Mill Road</i></span>
      <span class="map__block map__block--timber"><i>Timber merchant</i></span>
      <span class="map__block map__block--yard"><i>Old Tannery Yard</i></span>
      <span class="map__unit"><b>Unit 4</b><i>Oxide</i></span>
      <span class="map__label map__label--river">River</span>
      <span class="map__label map__label--station">Station, 12 minutes on foot</span>
      <span class="map__n" aria-hidden="true">N</span>
    </div>
    <dl class="vcard">
      <div><dt>Address</dt><dd>${i(l.address)}<br>Tannery Lane</dd></div>
      <div><dt>Workshop hours</dt><dd>${i(l.hours)}</dd></div>
      <div><dt>Visits</dt><dd>${i(l.visits)}</dd></div>
      <div><dt>Collections</dt><dd>${i(l.collection)}</dd></div>
    </dl>
  </section>

  <section class="section wrap vinfo">
    <div class="shead"><h2>Before<br>you come</h2><p>A working workshop, not a showroom. You will see cars in pieces, and you will be shown round by whoever made them.</p></div>
    <dl class="vinfo__list" data-reveal-stagger>${u.map(([e,t])=>`<div><dt>${e}</dt><dd>${i(t)}</dd></div>`).join(``)}</dl>
  </section>

  <section class="section vgal">
    <div class="wrap"><div class="shead"><h2>What you will see</h2><p>On a normal week: a car on the jig, one in paint, one on the ramp and a lot of numbered bags.</p></div></div>
    <div class="vgal__grid wrap">
      ${o.visitGrid.map((e,t)=>`<figure class="vgal__f vgal__f--${t}">${a(e,{alt:c[e]||`A detail in the workshop`,sizes:`(max-width: 760px) 100vw, 33vw`,lb:`visit`,cap:c[e]||`In the workshop.`})}</figure>`).join(``)}
    </div>
  </section>

  <section class="formsec wrap" id="book">
    <div class="formsec__head">
      <h2 class="formsec__t">Ask for a visit</h2>
      <p>Pick a day and tell us who is coming. This page keeps everything on your device; nothing is sent.</p>
    </div>
    <form class="bform" novalidate>
      <div class="vform__grid">
        <div class="field"><label for="v-name">Your name</label><input id="v-name" name="name" required autocomplete="name"></div>
        <div class="field"><label for="v-date">Preferred day</label><input id="v-date" name="date" type="date" required></div>
        <div class="field"><label for="v-people">People</label><select id="v-people" name="people"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>
        <div class="field"><label for="v-why">Reason</label><select id="v-why" name="why"><option>Just to look</option><option>Thinking of selling a car</option><option>Thinking of commissioning</option><option>Checking on my build</option></select></div>
        <div class="field field--wide cform__go"><button class="btn btn--solid" type="submit">Ask for this day</button><p class="est__err" role="alert" hidden></p></div>
      </div>
    </form>
    <div class="done" hidden tabindex="-1"></div>
  </section>`,r({page:`visit.html`}),n();var d=document.getElementById(`v-date`);d.min=new Date(Date.now()+864e5).toISOString().slice(0,10);var f=document.querySelector(`.bform`);f.addEventListener(`submit`,e=>{e.preventDefault();let t=f.querySelector(`.est__err`),n=[...f.querySelectorAll(`[required]`)].filter(e=>!e.value.trim()||!e.checkValidity());if(n.length){t.hidden=!1,t.textContent=`Please check: ${n.map(e=>f.querySelector(`label[for="${e.id}"]`).textContent.toLowerCase()).join(`, `)}.`,n[0].focus();return}let r=Object.fromEntries(new FormData(f)),a=new Date(r.date).toLocaleDateString(`en-GB`,{weekday:`long`,day:`numeric`,month:`long`}),o=document.querySelector(`.done`);o.innerHTML=`<p class="done__k">Pencilled in.</p><h3 class="done__t">${i(a)}, ${i(r.people)} ${r.people===`1`?`person`:`people`}.</h3><p>${i(r.why)}. This page is a concept and has not sent anything; in the real workshop we would confirm the time by phone. Wear boots.</p><button type="button" class="btn" data-again>Pick another day</button>`,f.hidden=!0,o.hidden=!1,o.focus(),o.querySelector(`[data-again]`).onclick=()=>{f.reset(),o.hidden=!0,f.hidden=!1}}),t||e.from(`.map > *`,{opacity:0,scale:.96,stagger:.05,duration:.9,ease:`expo.out`,delay:.2});