import{A as e,C as t,S as n,a as r,l as i,n as a,o,r as s,y as c}from"./shell-BivTHgtk.js";import{a as l,r as u,t as d}from"./ui-CuHiHxXW.js";import{n as f,t as p}from"./term-CNnBGIYw.js";s();var m=document.getElementById(`main`),h=i.brand,g=[{id:`gate`,name:`Gate`,area:`gate`,photo:`wreck_027`,text:`Ring the bell on the post. Someone will walk down. The yard has a slope and the cobbles are loose.`},{id:`yard`,name:`Yard`,area:`yard`,photo:`wreck_033`,text:`Where the truck unloads. Cars wait here under covers until there is room on the bench. There is usually one waiting.`},{id:`strip`,name:`Bay A, strip`,area:`a`,photo:`engine`,text:`Every part comes off here and goes straight to the store with a number. No. 244 finished its strip here in November.`},{id:`metal`,name:`Bay B, metal`,area:`b`,photo:`sparks`,text:`The jig, the English wheel and the wooden bucks. No. 244 is on the jig now, waiting for floors.`},{id:`mech`,name:`Bay C, engines`,area:`c`,photo:`work_037`,text:`Engines, gearboxes and axles, rebuilt from the bare castings. There is an engine stand by the door where they run first.`},{id:`paint`,name:`Paint booth`,area:`paint`,photo:`workshop`,text:`Fourteen coats, flatted by hand between each. The door stays shut while the light is on.`},{id:`trim`,name:`Trim room`,area:`trim`,photo:`detail_016`,text:`Leather, wood and the 1950s Adler sewing machine. The quietest room in the building.`},{id:`store`,name:`Parts store`,area:`store`,photo:`work_038`,text:`Around 4,800 numbered bags per car, on numbered shelves. Ask Ana before touching anything.`},{id:`office`,name:`Office`,area:`office`,photo:`work_044`,text:`Kettle, logbooks, and the job board. Visits start and end here.`}];m.innerHTML=`
  ${u({tone:`conc`,meta:[`Site plan`,c(h.address),`Read ${l()}`],title:`Visit`,lede:`${c(h.address)}. ${c(h.hours)}. ${c(h.visits)}. Wear boots: it is a working shop and the floor is never clean.`,stats:[[`Open`,`Mon to Sat`,null],[`Hours`,`7am to 6pm`,null],[`Visits`,`Booked`,null]]})}
  <section class="plan on-ink" aria-labelledby="plan-title">
    <div class="sh"><p class="sh-no">Site plan, not to scale</p><h2 class="d-l" id="plan-title" data-split>Unit 4, Old Tannery Yard</h2><p class="lede">Tap a room to see it. A visit walks the building in the order a car does.</p></div>
    <div class="plan-wrap">
      <div class="plan-map" role="group" aria-label="Workshop plan">
        ${g.map(e=>`<button type="button" class="pm pm-${e.area}" data-id="${e.id}" aria-pressed="false"><span class="mono">${e.name}</span></button>`).join(``)}
        <span class="pm-here mono" aria-hidden="true">You are here</span>
        <span class="pm-north mono" aria-hidden="true">N</span>
        <span class="pm-road mono" aria-hidden="true">Tannery Lane</span>
      </div>
      <div class="plan-panel" aria-live="polite">
        <div class="pp-img"></div>
        <p class="pp-k mono">Room</p>
        <h3 class="pp-name"></h3>
        <p class="pp-text"></p>
      </div>
    </div>
  </section>
  <section class="vinfo light" aria-labelledby="vi-title">
    <h2 class="sr-only" id="vi-title">Visit information</h2>
    <dl class="vi-grid">
      <div><dt class="mono">Address</dt><dd>${c(h.address)}</dd><p>Through the arch off Tannery Lane, last unit on the left. The sign is yellow.</p></div>
      <div><dt class="mono">Hours</dt><dd>${c(h.hours)}</dd><p>Closed Sundays. The yard is locked outside these hours.</p></div>
      <div><dt class="mono">Visits</dt><dd>${c(h.visits)}</dd><p>About an hour. Children are welcome with an adult. No dogs on the shop floor.</p></div>
      <div><dt class="mono">Collection</dt><dd>${c(h.collection)}</dd><p>We send the truck to the car. You do not need to bring anything to us.</p></div>
      <div><dt class="mono">Parking</dt><dd>Two spaces by the gate</dd><p>More on Tannery Lane. Please leave the yard clear for the truck.</p></div>
      <div><dt class="mono">Bring</dt><dd>Boots</dd><p>The floor has oil, grit and metal swarf on it. Trainers will not survive.</p></div>
    </dl>
  </section>
  <section class="intake light" aria-labelledby="vf-title">
    <div class="intake-side">
      <h2 class="d-m" id="vf-title" data-split>Ask for a visit</h2>
      <div class="copy"><p>Pick a day and we will hold a slot. This form works on this screen only and sends nothing. To book for real, ring the shop during opening hours.</p></div>
      <div class="vis-photos">
        <button type="button" class="ph-frame" ${t(`visit`,`work_044`,`The shop floor on a quiet day`)}>${n(`work_044`,{alt:`The shop floor`})}</button>
        <button type="button" class="ph-frame" ${t(`visit`,`work_051`,`Metal work in Bay B`)}>${n(`work_051`,{alt:`Metal work in Bay B`})}</button>
      </div>
    </div>
    <form class="term" id="form" novalidate autocomplete="off">
      <div class="term-head mono"><span>Visit request</span><span>Unit 4</span><span>${l()}</span></div>
      <div class="term-body">
        <label class="tf"><span class="tf-n mono">01</span><span class="tf-l mono">Your name *</span><input name="name" type="text" required maxlength="60"></label>
        <label class="tf"><span class="tf-n mono">02</span><span class="tf-l mono">Day *</span><input name="day" type="date" required></label>
        <fieldset class="tf tf-set"><legend class="sr-only">Time</legend><span class="tf-n mono">03</span><span class="tf-l mono">Time</span>
          <div class="tchips">${[`Morning`,`Midday`,`Afternoon`].map((e,t)=>`<label><input type="radio" name="time" value="${e}"${t===0?` checked`:``}><span>${e}</span></label>`).join(``)}</div></fieldset>
        <fieldset class="tf tf-set"><legend class="sr-only">People</legend><span class="tf-n mono">04</span><span class="tf-l mono">People</span>
          <div class="tchips">${[`1`,`2`,`3`,`4`].map((e,t)=>`<label><input type="radio" name="ppl" value="${e}"${t===1?` checked`:``}><span>${e}</span></label>`).join(``)}</div></fieldset>
        <label class="tf"><span class="tf-n mono">05</span><span class="tf-l mono">Phone or email *</span><input name="contact" type="text" required maxlength="80"></label>
      </div>
      <div class="term-foot"><button type="submit" class="term-go">Hold a slot</button><p class="mono term-note">Nothing is sent. The slot prints on this screen only.</p></div>
      <pre class="term-out mono" id="out" aria-live="polite"></pre>
    </form>
  </section>
  <section class="cta-band" aria-labelledby="vc-title">
    <h2 class="d-l" id="vc-title" data-split>Bringing a wreck?</h2>
    <p class="lede">Do not. Tell us where it is and we will come and get it.</p>
    <div class="cta-btns">${d(`./sell.html`,`Sell us your wreck`,`dark`)} ${d(`./workshop.html`,`Meet the team`,`dark`)}</div>
  </section>`;var _=document.querySelector(`.plan-panel`),v=_.querySelector(`.pp-img`),y=(i,a=!0)=>{let o=g.find(e=>e.id===i);document.querySelectorAll(`.pm`).forEach(e=>{let t=e.dataset.id===i;e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,t)}),v.innerHTML=`<button type="button" class="ph-frame" ${t(`plan`,o.photo,o.name)}>${n(o.photo,{alt:o.name})}</button>`,_.querySelector(`.pp-name`).textContent=o.name,_.querySelector(`.pp-text`).textContent=o.text,a&&!r&&e.fromTo(_.children,{y:16,opacity:0},{y:0,opacity:1,duration:.5,ease:`expo.out`,stagger:.04})};document.querySelector(`.plan-map`).addEventListener(`click`,e=>{let t=e.target.closest(`.pm`);t&&y(t.dataset.id)}),y(`metal`,!1);var b=document.getElementById(`form`),x=new Date;x.setDate(x.getDate()+1),b.day.min=x.toISOString().slice(0,10);var S=p(document.getElementById(`out`),r);b.querySelectorAll(`input`).forEach(e=>e.addEventListener(`input`,()=>e.closest(`.tf`)?.classList.remove(`err`))),b.addEventListener(`submit`,e=>{e.preventDefault();let t=b.elements,n=[[`name`,`01 Name`],[`day`,`02 Day`],[`contact`,`05 Phone or email`]].filter(([e])=>!t[e].value.trim()),r=t.day.value&&new Date(t.day.value+`T12:00`).getDay()===0;if(n.length||r){n.forEach(([e])=>t[e].closest(`.tf`).classList.add(`err`)),r&&t.day.closest(`.tf`).classList.add(`err`),S([[`> Checking request`],...n.map(([,e])=>[`> Field ${e} is required`,`er`]),...r?[[`> The shop is closed on Sundays`,`er`]]:[],[`> Nothing held`]]);return}let i=new Date(t.day.value+`T12:00`).toLocaleDateString(`en-GB`,{weekday:`long`,day:`numeric`,month:`long`});S([[`> Holding a slot`],[`> ${f()}`],[`> Visitor ..... ${t.name.value.trim()}, party of ${t.ppl.value}`],[`> When ........ ${i}, ${t.time.value.toLowerCase()}`],[`> Bring ....... boots`],[`> Status ...... Held on this screen`,`ok`],[`> Nothing was sent. Ring the shop to confirm.`]])}),a(),o();