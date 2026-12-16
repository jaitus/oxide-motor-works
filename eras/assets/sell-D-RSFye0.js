import{D as e,S as t,_ as n,c as r,d as i,f as a,h as o,r as s,s as c,u as l,v as u,w as d}from"./core-Q2bb0Y_c.js";/* empty css              */var f=[{id:`small`,label:`Small sports car or roadster`,kg:780},{id:`coupe`,label:`Coupé or convertible`,kg:1050},{id:`saloon`,label:`Saloon or estate`,kg:1250},{id:`large`,label:`Large saloon or limousine`,kg:1900}],p=.22,m=[...new Set([...s.map(o),`Austin`,`Bentley`,`BMW`,`Buick`,`Cadillac`,`Ford`,`Jaguar`,`Lotus`,`MG`,`Peugeot`,`Renault`,`Rover`,`Volvo`])].sort(),h=[[`Tell us`,`Fill in what you know. A guess at the year is fine.`,`wreck_021`],[`We look`,`Callum calls you within a week, and comes to see it if it is worth a look.`,`wreck_029`],[`We pay`,`Scrap price by weight on the day, or more, in writing before we move it.`,`wreck_032`],[`We collect`,`At our own cost, from ${d.brand.collection.toLowerCase()}.`,`wreck_034`]];document.getElementById(`main`).innerHTML=`
  <header class="fhero" data-dark-hero>
    <figure class="fhero__ph">${l(u.sellHero,{alt:`A rusted truck in snow in front of mountains`,eager:!0,full:!0,sizes:`100vw`})}</figure>
    <div class="fhero__in wrap">
      <h1 class="phead__t">Sell us<br>a wreck</h1>
      <p>We pay at least scrap price by weight, often more if the car is rare or complete. We collect at our own cost. Nobody else will quote for it? Good.</p>
    </div>
  </header>

  <section class="steps wrap section" aria-label="How selling works">
    <ol class="steps__list" data-reveal-stagger>
      ${h.map(([e,t,n],r)=>`<li><span class="steps__ph">${l(n,{alt:``,sizes:`(max-width: 760px) 50vw, 22vw`})}</span><span class="steps__n">0${r+1}</span><h2>${e}</h2><p>${c(t)}</p></li>`).join(``)}
    </ol>
  </section>

  <section class="formsec wrap" id="value">
    <div class="formsec__head">
      <h2 class="formsec__t">What is it worth?</h2>
      <p>Tell us about the car and we will show you the scrap figure we start from. Nothing is sent anywhere from this page; it is a guide while you decide.</p>
    </div>
    <form class="vform" data-form="sell" novalidate>
      <div class="vform__grid">
        <div class="field">
          <label for="s-make">Make</label>
          <input id="s-make" name="make" list="makes" required autocomplete="off" placeholder="For example, Jaguar">
          <datalist id="makes">${m.map(e=>`<option value="${c(e)}">`).join(``)}</datalist>
        </div>
        <div class="field">
          <label for="s-model">Model</label>
          <input id="s-model" name="model" placeholder="For example, Mark IX">
        </div>
        <div class="field">
          <label for="s-year">Year, roughly</label>
          <input id="s-year" name="year" type="number" inputmode="numeric" min="1900" max="1995" required placeholder="1959">
          <span class="hint">Between 1900 and 1995.</span>
        </div>
        <div class="field">
          <label for="s-body">Body</label>
          <select id="s-body" name="body">${f.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}</select>
        </div>
        <fieldset class="field field--wide">
          <legend>Condition</legend>
          <div class="cond">
            ${t.map((e,t)=>`<label class="cond__c"><input type="radio" name="condition" value="${e.id}"${t===2?` checked`:``}><span class="cond__t">${e.label}</span><span class="cond__d">${e.note}</span></label>`).join(``)}
          </div>
        </fieldset>
        <div class="field field--wide">
          <label for="s-where">Where is it?</label>
          <input id="s-where" name="where" required placeholder="Town, region and what it is in: barn, field, garage, river">
        </div>
        <div class="field field--wide">
          <span class="field__lab" id="s-ph-l">Photographs</span>
          <label class="drop" for="s-photos">
            <input id="s-photos" type="file" accept="image/*" multiple aria-labelledby="s-ph-l">
            <span class="drop__t">Add photographs</span>
            <span class="drop__d">All four sides, the interior, under the bonnet. They stay on your device; nothing is uploaded.</span>
          </label>
          <ul class="previews" aria-label="Chosen photographs"></ul>
        </div>
        <div class="field">
          <label for="s-name">Your name</label>
          <input id="s-name" name="name" required autocomplete="name">
        </div>
        <div class="field">
          <label for="s-contact">Phone or email</label>
          <input id="s-contact" name="contact" required autocomplete="email">
        </div>
        <div class="field field--wide">
          <label for="s-notes">Anything else</label>
          <textarea id="s-notes" name="notes" placeholder="History, how long it has been there, whether it rolls"></textarea>
        </div>
      </div>
      <aside class="est" aria-live="polite">
        <p class="est__l">Scrap figure we start from</p>
        <p class="est__v">£<span data-est>0</span></p>
        <p class="est__w">About <span data-kg>0</span> kg at £${p.toFixed(2)} a kilo, adjusted for condition.</p>
        <p class="est__n">We often pay more for rare or complete cars, and we say why. We never pay less.</p>
        <button class="btn btn--solid est__go" type="submit">Get a valuation</button>
        <p class="est__err" role="alert" hidden></p>
      </aside>
    </form>
    <div class="done" hidden tabindex="-1"></div>
  </section>

  <section class="section wrap faq">
    <div class="shead"><h2>Questions</h2><p>What people ask before they sell us a car. If yours is not here, ask Callum when he calls.</p></div>
    <div class="faq__list">
      ${d.faq.map((e,t)=>`<details${t===0?` open`:``}><summary>${c(e.q)}</summary><p>${c(e.a)}</p></details>`).join(``)}
    </div>
  </section>

  <section class="strip" aria-label="Cars we have collected">
    <div class="strip__row">
      ${[...u.sellGrid,`wreck_027`,`wreck_023`,`wreck_028`,`wreck_020`].map(e=>`<figure>${l(e,{alt:`A vehicle left in the open, rusting`,sizes:`(max-width: 760px) 70vw, 26vw`,lb:`sellstrip`,cap:`The kind of car we come for.`})}</figure>`).join(``)}
    </div>
  </section>`,a({page:`sell.html`}),i();var g=document.querySelector(`.vform`),_=g.querySelector(`[data-est]`),v=g.querySelector(`[data-kg]`),y=0;function b(){let i=f.find(e=>e.id===g.body.value),a=t.find(e=>e.id===(g.querySelector(`[name=condition]:checked`)?.value||`shell`)),o=Number(g.year.value)||0,s=o>=1900&&o<=1995?o<1950?1.15:o<1970?1.08:1:1,c=Math.round(i.kg*(a.id===`pieces`?.8:1)),l=Math.round(c*p*a.factor*s/5)*5;v.textContent=r(c);let u={v:y};n?_.textContent=r(l):e.to(u,{v:l,duration:.6,ease:`power2.out`,onUpdate:()=>_.textContent=r(Math.round(u.v))}),y=l}g.addEventListener(`input`,b),g.addEventListener(`change`,b),b();var x=new Map,S=g.querySelector(`.previews`);g.querySelector(`#s-photos`).addEventListener(`change`,e=>{[...e.target.files].forEach(e=>{if(!e.type.startsWith(`image/`)||x.size>=12)return;let t=`${e.name}-${e.size}-${e.lastModified}`;if(x.has(t))return;let n=URL.createObjectURL(e);x.set(t,n);let r=document.createElement(`li`);r.innerHTML=`<img src="${n}" alt="${c(e.name)}"><button type="button" aria-label="Remove ${c(e.name)}">Remove</button>`,r.querySelector(`button`).onclick=()=>{URL.revokeObjectURL(n),x.delete(t),r.remove()},S.appendChild(r)}),e.target.value=``}),g.addEventListener(`submit`,t=>{t.preventDefault();let r=g.querySelector(`.est__err`),i=[...g.querySelectorAll(`[required]`)].filter(e=>!e.value.trim()||!e.checkValidity());if(g.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),i.length){i.forEach(e=>e.setAttribute(`aria-invalid`,`true`)),r.hidden=!1,r.textContent=`Please fill in: ${i.map(e=>g.querySelector(`label[for="${e.id}"]`).textContent.toLowerCase()).join(`, `)}.`,i[0].focus();return}r.hidden=!0;let a=document.querySelector(`.done`),o=Object.fromEntries(new FormData(g));a.innerHTML=`
    <p class="done__k">Noted, ${c(o.name.split(` `)[0])}.</p>
    <h3 class="done__t">A ${c(o.year)} ${c(o.make)}${o.model?` ${c(o.model)}`:``}, ${c(o.where)}.</h3>
    <p>Our starting figure is <b>£${_.textContent}</b>, with ${x.size} photograph${x.size===1?``:`s`} attached on your side. This page is a concept and has not sent anything; in the real workshop, Callum would call you within a week.</p>
    <button type="button" class="btn" data-again>Value another car</button>`,g.hidden=!0,a.hidden=!1,a.focus(),n||e.from(a.children,{y:30,opacity:0,stagger:.08,duration:.8,ease:`expo.out`}),a.querySelector(`[data-again]`).onclick=()=>{g.reset(),x.forEach(e=>URL.revokeObjectURL(e)),x.clear(),S.innerHTML=``,a.hidden=!0,g.hidden=!1,b(),g.querySelector(`input`).focus()}});