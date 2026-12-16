import{S as e,a as t,f as n,h as r,m as i,n as a,w as o}from"./common-B3fgkDKD.js";import{n as s,t as c}from"./forms-BsavD-5n.js";var l=document.querySelector(`[data-main]`),u=[`Complete, not running`,`Mostly complete`,`Shell and some parts`,`Shell only`,`Half a car`],d=[`wreck_007`,`wreck_017`,`wreck_038`,`p356-found`,`wreck_016`,`found-sedan2`],f={"Complete, not running":1,"Mostly complete":.92,"Shell and some parts":.7,"Shell only":.55,"Half a car":.45};l.innerHTML=`
<section class="page-top wrap enq-head">
  <p class="room-tag"><b>Sell your wreck</b><span>An enquiry to the collection</span></p>
  <h1 class="h1">Offer us<br>a dead car.</h1>
  <p class="lead">Tell us what it is and where it is. We pay at least scrap price by weight, often more if the car is rare or complete, and we collect at our own cost from anywhere a winch can reach.</p>
</section>

<section class="wrap enq" aria-label="Valuation form">
  <div class="enq__main">
    <form class="form" data-form>
      <div class="field">
        <label for="make">Make<small>For example Jaguar, Lancia, Ford</small></label>
        <div><input class="input" id="make" name="make" required autocomplete="off" data-msg="Tell us the make, even a guess."></div>
        <p class="err" data-err="make"></p>
      </div>
      <div class="field">
        <label for="model">Model<small>If you know it</small></label>
        <div><input class="input" id="model" name="model" autocomplete="off"></div>
      </div>
      <div class="field">
        <label for="year">Year<small>Roughly is fine</small></label>
        <div><input class="input" id="year" name="year" type="number" inputmode="numeric" min="1900" max="1995" placeholder="1958"></div>
        <p class="err" data-err="year"></p>
      </div>
      <div class="field">
        <span class="field__l" id="cond-l">Condition</span>
        <div class="choices" role="radiogroup" aria-labelledby="cond-l">
          ${u.map((e,t)=>`<label class="choice"><input type="radio" name="condition" value="${e}" ${t===2?`checked`:``}><span>${e}</span></label>`).join(``)}
        </div>
      </div>
      <div class="field">
        <label for="weight">Rough weight<small>In kilos, if you have one</small></label>
        <div><input class="input" id="weight" name="weight" type="number" inputmode="numeric" min="200" max="4000" placeholder="1000"></div>
        <p class="err" data-err="weight"></p>
      </div>
      <div class="field">
        <label for="where">Where it is<small>Town or area, and what it is sitting in</small></label>
        <div><input class="input" id="where" name="where" required placeholder="Barn near Hereford" data-msg="Tell us roughly where the car is."></div>
        <p class="err" data-err="where"></p>
      </div>
      <div class="field">
        <span class="field__l">Photographs<small>They stay on your device until we speak</small></span>
        <div>
          <label class="drop" data-drop>
            <input type="file" accept="image/*" multiple data-file class="sr">
            <span class="drop__t"><b>Add photographs</b><span>Drop them here or choose from your device. Wide shots and the chassis plate help most.</span></span>
          </label>
          <ul class="drop__list" data-previews aria-live="polite"></ul>
        </div>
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
        <label for="notes">Anything else<small>History, how long it has sat, access</small></label>
        <div><textarea class="textarea" id="notes" name="notes"></textarea></div>
      </div>
      <div class="form__submit">
        <button class="btn btn--ink" type="submit">Send for valuation</button>
        <p class="form__note">This page keeps your enquiry on your device for this visit. Nothing is uploaded or sent until a person from Oxide calls you back.</p>
      </div>
    </form>
    <div class="confirm" data-confirm hidden tabindex="-1"></div>
  </div>

  <aside class="enq__side" aria-label="Guide price">
    <div class="guide-price" data-guide>
      <p class="label"><b>Scrap-weight floor</b><span>Updates as you fill in the form</span></p>
      <p class="guide-price__n" data-price>From £150</p>
      <p class="label"><span data-price-note>A guide only, based on scrap price by weight. We never pay less than this, and often more.</span></p>
    </div>
    <div class="enq__hang">
      ${d.map(e=>`<figure>${r(e,{lb:`sell`,sizes:`(max-width: 900px) 44vw, 14vw`})}</figure>`).join(``)}
    </div>
    <p class="label"><span>Cars we have bought by weight. Every one of them is now on the road.</span></p>
  </aside>
</section>

<section class="room wrap faq" aria-labelledby="faq-h">
  <h2 class="h2" id="faq-h" data-reveal>Questions sellers ask</h2>
  <div class="faq__list">
    ${e.faq.map((e,t)=>`<details class="faq__i" ${t===0?`open`:``}><summary><span>${n(e.q)}</span><i aria-hidden="true"></i></summary><div class="faq__a"><p>${n(e.a)}</p></div></details>`).join(``)}
  </div>
</section>`,a();var p=l.querySelector(`[data-form]`),m=l.querySelector(`[data-price]`),h=.22;function g(){let e=new FormData(p),t=+e.get(`weight`)||1e3,n=e.get(`condition`),r=Math.max(120,Math.round(t*h*(f[n]||.7)/10)*10);m.textContent=`From £${i(r)}`}p.addEventListener(`input`,g),p.addEventListener(`change`,g),g();var _=l.querySelector(`[data-previews]`),v=l.querySelector(`[data-file]`),y=l.querySelector(`[data-drop]`),b=[];function x(){_.innerHTML=b.map((e,t)=>`<li><img src="${e.url}" alt="Your photograph ${t+1}"><button type="button" data-rm="${t}" aria-label="Remove photograph ${t+1}">Remove</button></li>`).join(``)}function S(e){[...e].filter(e=>e.type.startsWith(`image/`)).slice(0,12-b.length).forEach(e=>b.push({f:e,url:URL.createObjectURL(e)})),x()}v.addEventListener(`change`,()=>{S(v.files),v.value=``}),[`dragenter`,`dragover`].forEach(e=>y.addEventListener(e,e=>{e.preventDefault(),y.classList.add(`is-over`)})),[`dragleave`,`drop`].forEach(e=>y.addEventListener(e,e=>{e.preventDefault(),y.classList.remove(`is-over`)})),y.addEventListener(`drop`,e=>S(e.dataTransfer.files)),_.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm]`);t&&(URL.revokeObjectURL(b[+t.dataset.rm].url),b.splice(+t.dataset.rm,1),x())}),c(p,{onValid:e=>{let r=l.querySelector(`[data-confirm]`),i=[e.get(`year`),e.get(`make`),e.get(`model`)].filter(Boolean).join(` `);r.innerHTML=`
      <p class="label"><b>Enquiry ${s(`W`)}</b><span>Kept on this device</span></p>
      <h2 class="h2">Thank you, ${n(String(e.get(`name`)).split(` `)[0])}.</h2>
      <p class="lead">We have your ${n(i)} down as ${n(String(e.get(`condition`)||``).toLowerCase())}, at ${n(e.get(`where`))}, with ${b.length} photograph${b.length===1?``:`s`}.</p>
      <p class="muted">${m.textContent} is the floor. Callum or Ruth will reply to ${n(e.get(`email`))} within two working days to talk about the car and arrange to see it.</p>
      <div class="form__submit"><a class="btn" href="./builds.html">See what we made of others</a><button type="button" class="textlink" data-again>Offer another car</button></div>`,p.hidden=!0,r.hidden=!1,r.focus(),t||o.from(r,{y:20,opacity:0,duration:.8,ease:`power3.out`}),r.querySelector(`[data-again]`).addEventListener(`click`,()=>{p.reset(),b=[],x(),g(),r.hidden=!0,p.hidden=!1,p.querySelector(`input`).focus()})}});