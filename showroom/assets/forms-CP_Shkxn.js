import{D as e,I as t,T as n,c as r,d as i,f as a,i as o,k as s,n as c,r as l,s as u,t as d,u as f,w as p}from"./shell-fi722XA8.js";/* empty css              */var m=document.body.dataset.form;o({page:m===`sell`?`consign`:`commission`,run:m===`sell`?`Consign a wreck`:`Commission a car`});var h=(e,t,n=``,r=`input`)=>r===`textarea`?`<label class="field"><span>${t}</span><textarea name="${e}" rows="3" ${n}></textarea></label>`:`<label class="field"><span>${t}</span><input name="${e}" ${n}></label>`,g=(e,t,n)=>`<fieldset class="opts"><legend>${t}</legend><div class="opt-list">${n.map((t,n)=>`<label class="opt"><input type="radio" name="${e}" value="${p(t)}"${n===0?` checked`:``}><span>${p(t)}</span></label>`).join(``)}</div></fieldset>`,_=[[`Complete but tired`,1.25],[`Rolling shell`,1.1],[`Parts and panels`,.9],[`Mostly rust`,.75]],v=.19,y=e=>e<1945?1250:e<1960?1150:1050,b=`
  <form class="enq" id="enq" novalidate>
    <div class="enq-cols">
      ${h(`make`,`Make`,`required autocomplete="off" placeholder="Lancia"`)}
      ${h(`model`,`Model`,`autocomplete="off" placeholder="Aurelia B20"`)}
      ${h(`year`,`Year, roughly`,`inputmode="numeric" maxlength="4" required placeholder="1955"`)}
      ${h(`where`,`Where it is now`,`required placeholder="Field behind the house, Piedmont"`)}
    </div>
    ${g(`condition`,`Condition`,_.map(e=>e[0]))}
    ${g(`access`,`How we would reach it`,[`Hard ground`,`Soft ground or field`,`Inside a building`,`Near water`])}
    <div class="upload">
      <label class="up-btn link arrow" for="photos">Add photographs</label>
      <input id="photos" name="photos" type="file" accept="image/*" multiple class="sr">
      <p class="dim">Previews stay in this browser. Nothing is uploaded.</p>
      <div class="up-grid" id="up-grid"></div>
    </div>
    <div class="enq-cols">
      ${h(`name`,`Your name`,`required autocomplete="name"`)}
      ${h(`email`,`Email`,`type="email" required autocomplete="email"`)}
    </div>
    ${h(`note`,`Anything else we should know`,``,`textarea`)}
    <div class="val" id="val" aria-live="polite">
      <p class="dim">Indicative floor</p>
      <p class="display val-n" id="val-n">£0</p>
      <p id="val-t" class="dim">Fill in the year and condition to see the least we would pay.</p>
    </div>
    <p class="form-err" id="err" role="alert"></p>
    <button class="link arrow enq-send" type="submit">Ask for a valuation</button>
    <p class="form-fine">This page sends nothing. Your details and photographs stay in this browser tab.</p>
  </form>`,x=`
  <form class="enq" id="enq" novalidate>
    <div class="enq-cols">
      ${h(`car`,`The car you want`,`required placeholder="Porsche 356 B Cabriolet"`)}
      ${h(`years`,`Years you would accept`,`placeholder="1959 to 1963"`)}
      ${h(`colour`,`Colour, if you know it`,`placeholder="Its original colour"`)}
      ${h(`when`,`When you would like it`,`placeholder="Spring 2028"`)}
    </div>
    ${g(`budget`,`Budget for the rebuild`,[`Under £150,000`,`£150,000 to £250,000`,`Over £250,000`,`Not sure yet`])}
    ${g(`updates`,`How often you would like photographs`,[`Weekly`,`Monthly`,`At each stage`])}
    <div class="enq-cols">
      ${h(`name`,`Your name`,`required autocomplete="name"`)}
      ${h(`email`,`Email`,`type="email" required autocomplete="email"`)}
    </div>
    ${h(`note`,`Anything else`,``,`textarea`)}
    <p class="form-err" id="err" role="alert"></p>
    <button class="link arrow enq-send" type="submit">Begin a commission</button>
    <p class="form-fine">This page sends nothing. Your note stays in this browser tab.</p>
  </form>`,S=`
  <section class="wrap faq" aria-label="Questions">
    <div class="sec-head" data-rv><p>Questions</p><p class="dim">Asked most often</p></div>
    <div class="faq-list">
      ${a.faq.map(e=>`<details class="qa" data-rv><summary><span>${p(e.q)}</span><i aria-hidden="true"></i></summary><p>${p(e.a)}</p></details>`).join(``)}
    </div>
  </section>`,C=[[`wreck_017`,`We find a dead one`,`You tell us the car. We look in barns, fields and scrapyards until we find one worth saving. You see it as found before we buy it.`],[`work_037`,`We rebuild it`,`Six stages, about three thousand hours. You get photographs as often as you like and can visit the bench by appointment.`],[`done_054`,`You take it home`,`Two hundred road miles of testing, then the car is yours, with its bound logbook.`]];d(`#main`).innerHTML=m===`sell`?`
  <section class="ph">
    <p class="ph-k"><span>Consign a wreck</span><span>We pay at least scrap weight</span></p>
    <h1 class="display">Consign</h1>
    <div class="ph-intro" data-rv>
      <p>Tell us what is left of it and where it sits. We pay at least what the steel is worth, often more if the car is rare or complete, and we collect it ourselves: ${f.collection.toLowerCase()}.</p>
      <p class="dim">You will see the least we would pay as you fill this in. We confirm the real figure once we have seen the car.</p>
    </div>
  </section>
  ${u(`wreck_019`,{cap:`A truck in the snow in Colorado. Cars like this are why the form asks how we would reach it.`,group:`sell`,cls:`plate--full`})}
  <section class="wrap enq-wrap">
    <div class="enq-side" data-rv>
      <p class="dim">How it works</p>
      <ol class="enq-steps"><li>You send the details and a few photographs.</li><li>We reply within two days with an indicative figure.</li><li>Callum comes to look, weighs it and pays on the spot.</li><li>We photograph it where it lies, then winch it out.</li></ol>
      <div class="enq-side-img">${e(`wreck_023`,{size:`(max-width: 900px) 100vw, 30vw`,alt:`A rusting pickup beside a house`})}</div>
    </div>
    ${b}
  </section>
  ${S}
  <section class="wrap sold" aria-label="Wrecks we have bought">
    <div class="sec-head" data-rv><p>Bought from people like you</p><p class="dim">And what became of them</p></div>
    <div class="sold-grid">
      ${i.filter(e=>e.done).slice(0,6).map(t=>`<a class="sold-a" href="${s(t)}" data-rv><span class="sold-img">${e(t.wreck,{size:`(max-width: 760px) 50vw, 16vw`,alt:``})}${e(t.hero,{size:`(max-width: 760px) 50vw, 16vw`,alt:``,cls:`sold-after`})}</span><span>${n(t.bought_kg)} kg</span><span class="dim">Lot ${t.no}, ${t.year} ${p(t.short)}</span></a>`).join(``)}
    </div>
  </section>`:`
  <section class="ph">
    <p class="ph-k"><span>Commission a car</span><span>Waiting list about 14 months</span></p>
    <h1 class="display">Commission</h1>
    <div class="ph-intro" data-rv>
      <p>Tell us the car you want. We find a dead one, buy it by weight and rebuild it for you by hand, keeping as much of its original steel as can be saved.</p>
      <p class="dim">A rebuild takes between 2,200 and 3,900 hours, usually ten to sixteen months from the day the car reaches the yard.</p>
    </div>
  </section>
  ${u(`olds`,{cap:`A 1954 Oldsmobile at a show. We will rebuild almost anything from 1920 to 1975, as long as it is dead.`,group:`comm`,cls:`plate--full`})}
  <section class="wrap comm-steps" aria-label="How a commission works">
    <div class="sec-head" data-rv><p>How a commission works</p><p class="dim">Three parts</p></div>
    <div class="cs-grid">
      ${C.map((e,t)=>`<div class="cs" data-rv>${u(e[0],{cap:e[2],group:`comm`,size:`(max-width: 760px) 100vw, 33vw`,cr:!1})}<p class="cs-h"><span class="dim">0${t+1}</span> ${e[1]}</p></div>`).join(``)}
    </div>
  </section>
  <section class="wrap enq-wrap">
    <div class="enq-side" data-rv>
      <p class="dim">What we ask</p>
      <ol class="enq-steps"><li>The car, and the years you would accept.</li><li>A rough budget, so we know what is realistic.</li><li>How often you want photographs. Some owners want them weekly.</li></ol>
      <div class="enq-side-img">${e(`done_124`,{size:`(max-width: 900px) 100vw, 30vw`,alt:`A green Triumph TR3`})}</div>
    </div>
    ${x}
  </section>
  ${S}`;var w=d(`#enq`),T=d(`#err`);if(m===`sell`){let e=d(`#up-grid`),t=[],r=()=>{e.innerHTML=t.map((e,t)=>`<figure class="up"><img src="${e.url}" alt="Your photograph ${t+1}"><button type="button" class="link" data-rm="${t}">Remove</button></figure>`).join(``),e.querySelectorAll(`img`).forEach(e=>e.classList.add(`is-in`))};d(`#photos`).addEventListener(`change`,e=>{[...e.target.files].slice(0,12-t.length).forEach(e=>t.push({url:URL.createObjectURL(e)})),e.target.value=``,r()}),e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-rm]`);n&&(URL.revokeObjectURL(t[+n.dataset.rm].url),t.splice(+n.dataset.rm,1),r())});let i=()=>{let e=parseInt(w.year.value,10),t=_.find(e=>e[0]===w.condition.value)||_[0];if(!e||e<1900||e>1990){d(`#val-n`).textContent=`£0`,d(`#val-t`).textContent=`Fill in the year and condition to see the least we would pay.`;return}let r=Math.round(y(e)*(t[1]>1?1:t[1]+.1)/10)*10,i=Math.round(r*v*t[1]/10)*10;d(`#val-n`).textContent=`£`+n(i),d(`#val-t`).textContent=`About ${n(r)} kg at this week’s scrap price, adjusted for condition. Rare or complete cars are worth more and we will say so.`};w.addEventListener(`input`,i),w.addEventListener(`change`,i)}w.addEventListener(`submit`,e=>{e.preventDefault();let n=c(`[required]`,w);n.forEach(e=>e.closest(`.field`).classList.remove(`bad`));let i=n.filter(e=>!e.value.trim()||e.type===`email`&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value.trim()));if(i.forEach(e=>e.closest(`.field`).classList.add(`bad`)),i.length){T.textContent=i.length===1&&i[0].type===`email`?`That email address looks incomplete.`:`Please fill in: ${i.map(e=>e.closest(`.field`).querySelector(`span`).textContent.toLowerCase()).join(`, `)}.`,i[0].focus();return}T.textContent=``;let a=w.name.value.trim().split(/\s+/)[0],o=m===`sell`?`${w.year.value} ${w.make.value} ${w.model.value}`.trim():w.car.value.trim(),s=document.createElement(`div`);s.className=`enq-done`,s.setAttribute(`tabindex`,`-1`),s.innerHTML=`<p class="display">Noted.</p>
    <p>Thank you, ${p(a)}. ${m===`sell`?`In the real yard we would reply within two days about the ${p(o)}, with a figure and a date for Callum to come and look.`:`In the real yard we would reply within a week about the ${p(o)}, with the first places we would look.`}</p>
    <p class="dim">Nothing was sent. This is a concept site, and your details stayed in this browser tab.</p>
    <p class="links"><button class="link arrow" type="button" id="again">Start again</button><a class="link arrow" href="builds.html">See the lots</a></p>`,t.to(w,{autoAlpha:0,y:-16,duration:r?0:.5,ease:`ios`,onComplete:()=>{w.hidden=!0,w.after(s),s.focus({preventScroll:!0}),t.fromTo(s.children,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:r?0:.9,ease:`ios`,stagger:.07}),s.querySelector(`#again`).addEventListener(`click`,()=>{w.reset(),s.remove(),w.hidden=!1,t.set(w,{clearProps:`all`}),w.dispatchEvent(new Event(`input`))})}})}),l(d(`#main`));