import{D as e,_ as t,b as n,d as r,f as i,l as a,n as o,p as s,r as c,s as l,u,v as d}from"./core-Q2bb0Y_c.js";/* empty css              */var f=[`work_016`,`wreck_016`,`work_051`,`done_135`],p=c.filter(e=>!s(e)).sort((e,t)=>t.delivered-e.delivered||t.no-e.no).slice(0,8);document.getElementById(`main`).innerHTML=`
  <header class="fhero fhero--c" data-dark-hero>
    <figure class="fhero__ph">${u(d.commissionHero,{alt:`A red Alfa Romeo Giulietta Spider prototype on display`,eager:!0,full:!0,sizes:`100vw`})}</figure>
    <div class="fhero__in wrap">
      <h1 class="phead__t">Commission<br>a car</h1>
      <p>Tell us the car you want. We find a wreck to start from and rebuild it by hand, for you. The waiting list is about fourteen months.</p>
    </div>
  </header>

  <section class="section wrap csteps">
    <div class="shead"><h2>How it works</h2><p>From the first message to the keys, ten to sixteen months for the rebuild, plus the time it takes to find the right wreck.</p></div>
    <ol class="csteps__list">
      ${n.map((e,t)=>`
        <li class="cstep" data-reveal>
          <span class="cstep__ph">${u(f[t],{alt:``,sizes:`(max-width: 760px) 100vw, 25vw`})}</span>
          <span class="cstep__n">${e.n}</span>
          <h3>${e.t}</h3>
          <p>${l(e.d)}</p>
        </li>`).join(``)}
    </ol>
  </section>

  <section class="formsec wrap" id="brief">
    <div class="formsec__head">
      <h2 class="formsec__t">Your brief</h2>
      <p>The more you tell us, the better the first conversation. This page keeps everything on your device; nothing is sent.</p>
    </div>
    <form class="cform" data-form="commission" novalidate>
      <div class="vform__grid">
        <div class="field field--wide">
          <label for="c-model">The car you want</label>
          <input id="c-model" name="model" required placeholder="For example, Lancia Aurelia B20 GT">
        </div>
        <fieldset class="field field--wide">
          <legend>Decade</legend>
          <div class="decs">
            <label class="decs__c decs__c--30s"><input type="radio" name="decade" value="1930s"><span>1930s</span></label>
            <label class="decs__c decs__c--40s"><input type="radio" name="decade" value="1940s"><span>1940s</span></label>
            <label class="decs__c decs__c--50s"><input type="radio" name="decade" value="1950s" checked><span>1950s</span></label>
            <label class="decs__c decs__c--60s"><input type="radio" name="decade" value="1960s"><span>1960s</span></label>
          </div>
        </fieldset>
        <div class="field">
          <label for="c-colour">Colour</label>
          <input id="c-colour" name="colour" placeholder="Original, or tell us">
        </div>
        <div class="field">
          <label for="c-budget">Budget</label>
          <select id="c-budget" name="budget">
            <option>Under £150,000</option><option selected>£150,000 to £250,000</option><option>£250,000 to £400,000</option><option>Over £400,000</option>
          </select>
        </div>
        <div class="field">
          <label for="c-when">When would you like it?</label>
          <select id="c-when" name="when"><option>As soon as it is right</option><option>Within two years</option><option>No hurry</option></select>
        </div>
        <div class="field">
          <label for="c-use">How will it be used?</label>
          <select id="c-use" name="use"><option>Weekends and summer</option><option>Every day</option><option>Rallies and tours</option><option>Shows</option></select>
        </div>
        <div class="field">
          <label for="c-name">Your name</label>
          <input id="c-name" name="name" required autocomplete="name">
        </div>
        <div class="field">
          <label for="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autocomplete="email">
        </div>
        <div class="field field--wide">
          <label for="c-notes">Anything else</label>
          <textarea id="c-notes" name="notes" placeholder="A car you remember, a colour you saw once, a route you want to drive"></textarea>
        </div>
        <div class="field field--wide cform__go">
          <button class="btn btn--solid" type="submit">Submit the brief</button>
          <p class="est__err" role="alert" hidden></p>
        </div>
      </div>
    </form>
    <div class="done" hidden tabindex="-1"></div>
  </section>

  <section class="section wrap crecent">
    <div class="shead"><h2>Recently<br>delivered</h2><p>Every one of these started as a wreck somebody else had given up on.</p></div>
    <div class="crecent__grid" data-reveal-stagger>
      ${p.map(e=>`<a class="crecent__c" href="${o(e)}" data-year="${e.year}">${u(a(e),{alt:`${e.model} after the rebuild`,sizes:`(max-width: 760px) 50vw, 25vw`})}<span>${l(e.model)}<em>${e.delivered}</em></span></a>`).join(``)}
    </div>
  </section>

  <section class="section wrap cdetail">
    <div class="shead"><h2>What you choose</h2><p>Colour, leather, the wood, the gauges. Matched to the original, or to the one you remember.</p></div>
    <div class="closeup__grid">
      ${d.commissionGrid.map((e,t)=>`<figure class="closeup__f closeup__f--${t%5}">${u(e,{alt:`A detail from a finished car`,sizes:`(max-width: 760px) 50vw, 25vw`,lb:`choose`,cap:`A detail from a finished car.`})}</figure>`).join(``)}
    </div>
  </section>`,i({page:`commission.html`}),r();var m=document.querySelector(`.cform`);m.addEventListener(`submit`,n=>{n.preventDefault();let r=m.querySelector(`.est__err`),i=[...m.querySelectorAll(`[required]`)].filter(e=>!e.value.trim()||!e.checkValidity());if(m.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),i.length){i.forEach(e=>e.setAttribute(`aria-invalid`,`true`)),r.hidden=!1,r.textContent=`Please check: ${i.map(e=>m.querySelector(`label[for="${e.id}"]`).textContent.toLowerCase()).join(`, `)}.`,i[0].focus();return}r.hidden=!0;let a=Object.fromEntries(new FormData(m)),o=document.querySelector(`.done`);o.innerHTML=`
    <p class="done__k">Thank you, ${l(a.name.split(` `)[0])}.</p>
    <h3 class="done__t">${l(a.model)}, ${l(a.decade)}${a.colour?`, in ${l(a.colour)}`:``}.</h3>
    <p>Budget ${l(a.budget.toLowerCase())}; ${l(a.when.toLowerCase())}; for ${l(a.use.toLowerCase())}. This page is a concept and has not sent anything. In the real workshop Ruth would reply within a week to say yes or no, and why.</p>
    <button type="button" class="btn" data-again>Start another brief</button>`,m.hidden=!0,o.hidden=!1,o.focus(),t||e.from(o.children,{y:30,opacity:0,stagger:.08,duration:.8,ease:`expo.out`}),o.querySelector(`[data-again]`).onclick=()=>{m.reset(),o.hidden=!0,m.hidden=!1,m.querySelector(`input`).focus()}});