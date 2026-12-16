import{f as e,g as t,h as n,i as r,o as i,x as a}from"./shell-CJ7LUWwM.js";import{i as o}from"./media-BFKBbP8H.js";import{n as s,r as c,t as l}from"./forms-Dsa-eKpZ.js";var u=document.getElementById(`main`),d=a.brand;u.innerHTML=`
  <header class="hero">
    <div class="hero__bg"><span class="ph">${n(o.hero,{full:!0,eager:!0,sizes:`100vw`})}</span></div>
    <div class="wrap">
      <h1 data-r>Come and see the shop.</h1>
      <p class="lede" data-r>Whatever is on the bench, you can stand next to it. ${e(d.visits)}, so we can put the kettle on and the grinder off.</p>
    </div>
  </header>

  <section class="sec wrap vinfo">
    <div class="vinfo__addr" data-r>
      <p class="tag">Address</p>
      <p class="vinfo__big">Unit 4,<br />Old Tannery Yard</p>
      <p class="vinfo__s">Go through the yard gates and past the bale stacks. We are the last unit on the left, with the lamp over the door.</p>
    </div>
    <dl class="spec" data-r>
      <div><dt>Open</dt><dd>${e(d.hours)}</dd></div>
      <div><dt>Visits</dt><dd>${e(d.visits)}</dd></div>
      <div><dt>Wear</dt><dd>Boots. The floor is steel filings and oil.</dd></div>
      <div><dt>Parking</dt><dd>In the yard, beside the winch truck</dd></div>
      <div><dt>Visits last</dt><dd>About an hour</dd></div>
      <div><dt>Collection</dt><dd>${e(d.collection)}</dd></div>
    </dl>
  </section>

  <section class="sec wrap">
    <div class="map" role="img" aria-label="Plan of the way in: through the yard gates off Tannery Lane, past the bale stacks, Unit 4 is the last unit on the left.">
      <span class="map__road map__road--h" style="top:22%"><b>Tannery Lane</b></span>
      <span class="map__road map__road--h map__road--thin" style="top:78%"><b>Canal towpath</b></span>
      <span class="map__road map__road--v" style="left:18%"><b>Mill Street</b></span>
      <span class="map__road map__road--v map__road--thin" style="left:86%"><b>Station Road</b></span>
      <span class="map__yard"><b>Old Tannery Yard</b></span>
      <span class="map__gate"><b>Gates</b></span>
      <span class="map__bales">${`<i></i>`.repeat(9)}<b>Bales</b></span>
      <span class="map__unit" style="left:30%">1</span>
      <span class="map__unit" style="left:42%">2</span>
      <span class="map__unit" style="left:54%">3</span>
      <span class="map__unit map__unit--us" style="left:66%">4<em>Oxide</em></span>
      <span class="map__station"><b>Station, 12 minutes on foot</b></span>
    </div>
    <ul class="vdirs">
      <li data-r><strong>On foot</strong><span>Twelve minutes from the station. Left out of the station, along Station Road, right onto Tannery Lane.</span></li>
      <li data-r><strong>By car</strong><span>Turn off Mill Street onto Tannery Lane. The yard gates are on the right after the canal bridge.</span></li>
      <li data-r><strong>Delivering a car</strong><span>Ring ahead. We will open the double gates and meet you with the forklift.</span></li>
    </ul>
  </section>

  <section class="sec wrap sellform">
    <div class="sellform__side" data-r>
      <h2 class="sellform__h">Book a visit.</h2>
      <p class="lede">Pick a day and we will confirm a time. Bring the person who keeps saying they want to restore a car one day.</p>
    </div>
    <div class="sellform__main" data-r>
      <form class="form" id="visit" novalidate>
        <div class="form__row">
          <label class="field"><span>Your name</span><input name="name" type="text" autocomplete="name" required /></label>
          <label class="field"><span>Phone or email</span><input name="contact" type="text" autocomplete="email" required /></label>
        </div>
        <div class="form__row">
          <label class="field"><span>Day you would like</span><input name="day" type="date" required /></label>
          <label class="field"><span>How many of you</span>
            <select name="people"><option>1</option><option selected>2</option><option>3</option><option>4</option><option value="5+">5 or more</option></select>
          </label>
        </div>
        <fieldset class="field"><legend>Mostly interested in</legend>
          <div class="choices">
            <label><input type="radio" name="why" value="the car on the bench" checked /><span>The car on the bench</span></label>
            <label><input type="radio" name="why" value="selling a wreck" /><span>Selling a wreck</span></label>
            <label><input type="radio" name="why" value="a commission" /><span>A commission</span></label>
          </div>
        </fieldset>
        <p class="form__error" role="alert" hidden>Fill in your name, a way to reach you and a day.</p>
        <button class="form__send" type="submit">Ask for a visit</button>
      </form>
      ${c(`Book another visit`)}
    </div>
  </section>

  <section class="sec">
    <div class="wrap sec__head" data-r><h2>Inside.</h2><p>What you will walk past on the way to the bench.</p></div>
    <div class="strip" data-r>${o.strip.map(e=>t(e,`inside`,{sizes:`(min-width: 900px) 26rem, 72vw`})).join(``)}</div>
  </section>
`,i({active:`visit`}),r();var f=document.querySelector(`input[name="day"]`),p=new Date;p.setDate(p.getDate()+1),f.min=p.toISOString().slice(0,10),s(document.getElementById(`visit`),{required:[`name`,`contact`,`day`],message:e=>{let t=new Date(e.get(`day`)+`T12:00:00`).toLocaleDateString(`en-GB`,{weekday:`long`,day:`numeric`,month:`long`}),n=new Date(e.get(`day`)+`T12:00:00`).getDay()===0;return{title:`Thanks, ${l(e.get(`name`))}. ${t} it is${n?`, or the Monday after: we are shut on Sundays`:``}.`,text:`On the live site this is where we would confirm a time for ${e.get(`people`)} and tell you what is on the bench that week.`}}});