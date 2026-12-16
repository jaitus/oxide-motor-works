import{a as e,f as t,h as n,l as r,n as i,w as a}from"./common-B3fgkDKD.js";import{n as o,t as s}from"./forms-BsavD-5n.js";var c=document.querySelector(`[data-main]`);c.innerHTML=`
<section class="page-top wrap enq-head">
  <p class="room-tag"><b>Commission a car</b><span>About 14 months on the list</span></p>
  <h1 class="h1">Name the car.<br>We find the wreck.</h1>
  <p class="lead">Tell us the model you want. We find a car someone has given up on, buy it by weight, and rebuild it for you with the same 3,000 or so hours we give every car. You get photographs every week.</p>
</section>

<section class="wrap enq" aria-label="Commission form">
  <div class="enq__main">
    <ol class="steps label" aria-label="How a commission works">
      <li><b>1. Enquiry</b><span>This form, then a call.</span></li>
      <li><b>2. The search</b><span>We find candidate wrecks and send you photographs.</span></li>
      <li><b>3. The bench</b><span>10 to 16 months, with weekly photographs.</span></li>
      <li><b>4. Delivery</b><span>200 road miles of testing, then the book and the keys.</span></li>
    </ol>
    <form class="form" data-form>
      <div class="field">
        <label for="car">The car you want<small>Make and model, or the feeling of it</small></label>
        <div><input class="input" id="car" name="car" required placeholder="Lancia Aurelia B20 GT" data-msg="Tell us what car you have in mind."></div>
        <p class="err" data-err="car"></p>
      </div>
      <div class="field">
        <span class="field__l" id="era-l">Era</span>
        <div class="choices" role="radiogroup" aria-labelledby="era-l">${[`1930s`,`1940s`,`1950s`,`1960s`,`1970s`,`Not sure yet`].map((e,t)=>`<label class="choice"><input type="radio" name="era" value="${e}" ${t===2?`checked`:``}><span>${e}</span></label>`).join(``)}</div>
      </div>
      <div class="field">
        <label for="colour">Colour<small>Original colours only</small></label>
        <div><input class="input" id="colour" name="colour" placeholder="Grigio Fumo"></div>
      </div>
      <div class="field">
        <label for="budget">Budget</label>
        <div><select class="select" id="budget" name="budget">${[`Under £120,000`,`£120,000 to £200,000`,`£200,000 to £300,000`,`Over £300,000`,`Rather discuss`].map(e=>`<option>${e}</option>`).join(``)}</select></div>
      </div>
      <div class="field">
        <span class="field__l" id="use-l">How it will be used</span>
        <div class="choices" role="radiogroup" aria-labelledby="use-l">${[`Driven often`,`Weekends`,`Long tours`,`Kept and shown`].map((e,t)=>`<label class="choice"><input type="radio" name="use" value="${e}" ${t===0?`checked`:``}><span>${e}</span></label>`).join(``)}</div>
      </div>
      <div class="field">
        <label for="name">Your name</label>
        <div><input class="input" id="name" name="name" required autocomplete="name" data-msg="We need a name to reply to."></div>
        <p class="err" data-err="name"></p>
      </div>
      <div class="field">
        <label for="email">Email</label>
        <div><input class="input" id="email" name="email" type="email" required autocomplete="email" data-msg="We need an email address to reply to."></div>
        <p class="err" data-err="email"></p>
      </div>
      <div class="field">
        <label for="phone">Phone<small>Optional</small></label>
        <div><input class="input" id="phone" name="phone" type="tel" autocomplete="tel"></div>
      </div>
      <div class="field">
        <label for="notes">Tell us more<small>Why this car, any history you are after</small></label>
        <div><textarea class="textarea" id="notes" name="notes"></textarea></div>
      </div>
      <div class="form__submit">
        <button class="btn btn--ink" type="submit">Join the list</button>
        <p class="form__note">Your enquiry stays on this device for this visit. Nothing is sent from this page.</p>
      </div>
    </form>
    <div class="confirm" data-confirm hidden tabindex="-1"></div>
  </div>
  <aside class="enq__side" aria-label="Recent commissions">
    <div class="enq__hang enq__hang--2">
      ${[`done_087`,`done_035`,`done_123`,`done_078`].map(e=>`<figure>${n(e,{lb:`com`,sizes:`(max-width: 900px) 44vw, 16vw`})}</figure>`).join(``)}
    </div>
    <p class="label"><span>Recent commissions from the current hang.</span></p>
    <ul class="com-list label">
      ${r.filter(e=>e.delivered).slice(-5).reverse().map(e=>`<li><a href="./build.html?no=${e.no}"><b>No. ${e.no}</b><span>${t(e.model)}, ${e.year}</span></a></li>`).join(``)}
    </ul>
  </aside>
</section>`,i();var l=c.querySelector(`[data-form]`);s(l,{onValid:n=>{let r=c.querySelector(`[data-confirm]`);r.innerHTML=`
      <p class="label"><b>Commission ${o(`C`)}</b><span>Kept on this device</span></p>
      <h2 class="h2">You are on the list, ${t(String(n.get(`name`)).split(` `)[0])}.</h2>
      <p class="lead">A ${t(n.get(`car`))}, ${t(String(n.get(`era`)).toLowerCase())}${n.get(`colour`)?`, in ${t(n.get(`colour`))}`:``}, to be ${t(String(n.get(`use`)).toLowerCase())}.</p>
      <p class="muted">Ruth will write to ${t(n.get(`email`))} within a week to talk it through. The search for a wreck starts once we have spoken.</p>
      <div class="form__submit"><a class="btn" href="./process.html">How we will build it</a><button type="button" class="textlink" data-again>Start another enquiry</button></div>`,l.hidden=!0,r.hidden=!1,r.focus(),e||a.from(r,{y:20,opacity:0,duration:.8,ease:`power3.out`}),r.querySelector(`[data-again]`).addEventListener(`click`,()=>{l.reset(),r.hidden=!0,l.hidden=!1,l.querySelector(`input`).focus()})}});