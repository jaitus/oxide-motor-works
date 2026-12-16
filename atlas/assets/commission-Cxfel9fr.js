import{_ as e,a as t,b as n,f as r,h as i,i as a,n as o,s,t as c,u as l,x as u}from"./common-DHXVDlfe.js";import{n as d,t as f}from"./map-bP3C8g-k.js";var p=n(`[data-root]`);p.innerHTML=`
<section class="page-head">
  <div class="wrap">
    <p class="tag">Waiting list about 14 months</p>
    <h1 class="h1" style="margin-top:18px;max-width:12ch">Commission a car</h1>
    <p class="lede">Name the car you want. We find a wreck to start from, somewhere on the map, and rebuild it for you by hand. You get photographs every week and a logbook at the end.</p>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <ol class="steps3 rv">
      <li><b>Tell us the car</b><p>Model, years, colour if you have one in mind. Or start from a car we have built before.</p></li>
      <li><b>We find the wreck</b><p>Callum searches barns, fields and yards. You see where it was found before we buy it.</p></li>
      <li><b>We rebuild it</b><p>10 to 16 months, 2,200 to 3,900 hours. Photographs from the bench every week.</p></li>
      <li><b>It comes home</b><p>Two hundred road miles of testing, then delivery with its bound logbook.</p></li>
    </ol>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap formwrap">
    <form class="form" data-form novalidate>
      <fieldset>
        <legend>The car you want</legend>
        <div class="field"><span class="lab" id="start-l">Start from one of ours <small>(optional)</small></span>
          <div class="opts" role="group" aria-labelledby="start-l">
            ${r.filter(e=>!e.wip).map(e=>`<label><input type="radio" name="like" value="${i(e.model)}"><span>${i(e.model.replace(` saloon`,``))}</span></label>`).join(``)}
          </div>
        </div>
        <div class="field" data-f="model"><label for="model">Make and model</label><input id="model" name="model" placeholder="For example, Mercedes-Benz 190 SL" required><span class="field__err">Tell us which car, or pick one above.</span></div>
        <div class="row2">
          <div class="field"><label for="years">Years</label><input id="years" name="years" placeholder="1955 to 1962"></div>
          <div class="field"><label for="colour">Colour</label><input id="colour" name="colour" placeholder="Original, or tell us"></div>
        </div>
        <div class="field"><span class="lab" id="b-l">Budget</span>
          <div class="opts" role="radiogroup" aria-labelledby="b-l">
            ${[`Under £90,000`,`£90,000 to £150,000`,`£150,000 to £250,000`,`Over £250,000`,`Talk it through`].map((e,t)=>`<label><input type="radio" name="budget" value="${e}" ${t===4?`checked`:``}><span>${e}</span></label>`).join(``)}
          </div>
        </div>
        <div class="row2">
          <div class="field"><label for="when">When would you like it?</label>
            <select id="when" name="when"><option>No rush</option><option>Within 18 months</option><option>Within two years</option><option>For a particular date</option></select></div>
          <div class="field"><label for="use">How will you use it?</label>
            <select id="use" name="use"><option>Weekends and summer</option><option>Touring, long distances</option><option>Shows and concours</option><option>Every day</option></select></div>
        </div>
      </fieldset>
      <fieldset>
        <legend>You</legend>
        <div class="row2">
          <div class="field" data-f="name"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required><span class="field__err">So we know who to ask for.</span></div>
          <div class="field" data-f="contact"><label for="contact">Email or phone</label><input id="contact" name="contact" autocomplete="email" required><span class="field__err">An email address or a phone number, please.</span></div>
        </div>
        <div class="field"><label for="notes">Anything else? <small>(optional)</small></label><textarea id="notes" name="notes" placeholder="A car you remember, a colour you saw once, a date that matters"></textarea></div>
      </fieldset>
      <div><button class="btn btn--rust" type="submit">Send the brief</button></div>
    </form>
    <aside class="aside">
      <div class="routebox" style="height:340px"><div data-map></div><div class="routebox__legend"><span class="mapchip">Your wreck could come from anywhere on this map</span></div></div>
      <div class="done" data-done hidden tabindex="-1">
        <h3 class="h3">Your brief is ready</h3>
        <p data-done-text></p>
        <dl data-done-list></dl>
        <p style="font-size:14px">This site is a demonstration, so nothing has been sent anywhere. In the workshop, Ruth would reply within a week with a first idea of cost and where we might find a car.</p>
      </div>
    </aside>
  </div>
</section>
<section class="sec sec--paper">
  <div class="wrap">
    <div class="sec__head rv"><h2 class="h2">What a commission looks like at the end</h2><p class="lede">The same kinds of cars we have built for others, on the road again.</p></div>
    <div class="gal">${[[`done_066`,`Mercedes-Benz 190 SL`],[`done_103`,`Rolls-Royce Silver Cloud`],[`done_074`,`Lancia Aurelia`],[`done_111`,`Porsche 356`],[`done_117`,`Porsche 356 1600`],[`done_075`,`Lancia Aurelia B12`]].map(([t,n])=>e(t,{group:`mosaic`,cap:n,sizes:`(min-width: 900px) 33vw, 100vw`})).join(``)}</div>
  </div>
</section>`,c();var m=new f(n(`[data-map]`),{dots:!0});d(m,{scale:.7}),m.el.classList.add(`map--quiet`),m.addMarker({lon:l.lon,lat:l.lat,html:o(`Oxide`),cls:`mk--home`}),r.forEach(e=>m.addMarker({lon:e.lon,lat:e.lat,html:a(e),cls:`is-dim`}));var h=()=>m.fitPlaces([...r,l],24,2);m.set(h()),m.onResize=()=>m.set(h());var g=n(`[data-form]`);u(`[name="like"]`).forEach(e=>e.addEventListener(`change`,()=>{g.model.value=e.value,g.model.closest(`.field`).classList.remove(`is-bad`)})),g.addEventListener(`submit`,e=>{e.preventDefault();let t=[],r=(e,r)=>{n(`[data-f="${e}"]`).classList.toggle(`is-bad`,!r),r||t.push(e)};r(`model`,g.model.value.trim().length>2),r(`name`,g.name.value.trim().length>1);let a=g.contact.value.trim();if(r(`contact`,/\S+@\S+\.\S+/.test(a)||a.replace(/\D/g,``).length>=7),t.length){g.elements[t[0]].focus();return}n(`[data-done-text]`).textContent=`Thanks, ${g.name.value.trim().split(` `)[0]}. Here is the brief as we would read it.`,n(`[data-done-list]`).innerHTML=[[`Reference`,`OX-C-${Math.floor(1e3+Math.random()*9e3)}`],[`Car`,i(g.model.value.trim())],[`Years`,i(g.years.value.trim()||`Open`)],[`Colour`,i(g.colour.value.trim()||`Original`)],[`Budget`,i(g.querySelector(`[name="budget"]:checked`).value)],[`Timing`,i(g.when.value)]].map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``);let o=n(`[data-done]`);o.hidden=!1,o.focus({preventScroll:!0}),o.scrollIntoView({behavior:`smooth`,block:`center`})}),u(`.field input`).forEach(e=>e.addEventListener(`input`,()=>e.closest(`.field`).classList.remove(`is-bad`))),s(document),t(document);