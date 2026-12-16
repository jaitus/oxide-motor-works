import{_ as e,f as t,g as n,h as r,i,o as a,p as o,s,x as c}from"./shell-CJ7LUWwM.js";import{r as l}from"./media-BFKBbP8H.js";import{n as u,r as d,t as f}from"./forms-Dsa-eKpZ.js";var p=document.getElementById(`main`),m=[...new Set([...s.map(e),`Austin`,`Austin-Healey`,`BMW`,`Bristol`,`Buick`,`Cadillac`,`Daimler`,`Ford`,`Jensen`,`MG`,`Morris`,`Peugeot`,`Riley`,`Rover`,`Saab`,`Sunbeam`,`Volvo`])].sort(),h={small:820,mid:1150,large:1700},g={complete:1,incomplete:.85,shell:.55,parts:.35},_=.22;p.innerHTML=`
  <header class="hero">
    <div class="hero__bg"><span class="ph">${r(l.hero,{full:!0,eager:!0,sizes:`100vw`})}</span></div>
    <div class="wrap">
      <h1 data-r>Sell us your wreck.</h1>
      <p class="lede" data-r>Rust, rot, half missing, tree through the engine bay. We buy it by weight, at scrap price or better, and we collect it ourselves from ${t(c.brand.collection.toLowerCase())}.</p>
    </div>
  </header>

  <section class="sec wrap facts3">
    <div data-r><p class="num facts3__n">1</p><h2>Tell us where it is.</h2><p>A few details and a photo or two, if you can get close enough. Rough is fine.</p></div>
    <div data-r><p class="num facts3__n">2</p><h2>We come and weigh it.</h2><p>Callum brings the winch truck. We weigh it on the truck scale and pay you on the spot.</p></div>
    <div data-r><p class="num facts3__n">3</p><h2>Follow the rebuild.</h2><p>If you want to, we send you photographs while it is on the bench. Plenty of sellers come to see it finished.</p></div>
  </section>

  <section class="sec wrap sellform" id="form">
    <div class="sellform__side" data-r>
      <h2 class="sellform__h">What is it, and where?</h2>
      <p class="lede">Fill in what you know. The estimate updates as you go. It is our floor, not our offer: rare or complete cars get more.</p>
      <div class="est" aria-live="polite">
        <p class="est__k">Rough weight</p>
        <p class="est__v num" id="est-kg">1,150 kg</p>
        <p class="est__k">At scrap price, at least</p>
        <p class="est__v num est__v--big" id="est-gbp">£250</p>
        <p class="est__note" id="est-note">Collection is free, wherever it is.</p>
      </div>
    </div>
    <div class="sellform__main" data-r>
      <form class="form" id="sell" novalidate>
        <div class="form__row">
          <label class="field"><span>Your name</span><input name="name" type="text" autocomplete="name" required /></label>
          <label class="field"><span>Phone or email</span><input name="contact" type="text" autocomplete="email" required /></label>
        </div>
        <div class="form__row">
          <label class="field"><span>Make</span>
            <select name="make" required>
              <option value="">Choose a make</option>
              ${m.map(e=>`<option>${t(e)}</option>`).join(``)}
              <option value="Not sure">Not sure</option>
              <option value="Something else">Something else</option>
            </select>
          </label>
          <label class="field"><span>Model, if you know it</span><input name="model" type="text" placeholder="e.g. 190 SL, Champion, P4" /></label>
        </div>
        <div class="form__row">
          <label class="field"><span>Year, roughly</span><input name="year" type="number" inputmode="numeric" min="1900" max="1990" placeholder="1958" /></label>
          <label class="field"><span>Town or county it is in</span><input name="town" type="text" placeholder="e.g. near Hexham" required /></label>
        </div>
        <fieldset class="field"><legend>Size of car</legend>
          <div class="choices">
            <label><input type="radio" name="size" value="small" /><span>Small or two-seater</span></label>
            <label><input type="radio" name="size" value="mid" checked /><span>Saloon or coupé</span></label>
            <label><input type="radio" name="size" value="large" /><span>Large saloon or truck</span></label>
          </div>
        </fieldset>
        <fieldset class="field"><legend>Condition</legend>
          <div class="choices">
            <label><input type="radio" name="condition" value="complete" checked /><span>All there, just dead</span></label>
            <label><input type="radio" name="condition" value="incomplete" /><span>Bits missing</span></label>
            <label><input type="radio" name="condition" value="shell" /><span>Shell only</span></label>
            <label><input type="radio" name="condition" value="parts" /><span>Pieces</span></label>
          </div>
        </fieldset>
        <fieldset class="field"><legend>Where it is sitting</legend>
          <div class="choices">
            <label><input type="radio" name="where" value="in the barn" checked /><span>Barn or garage</span></label>
            <label><input type="radio" name="where" value="out in the field" /><span>Field or woods</span></label>
            <label><input type="radio" name="where" value="at the scrapyard" /><span>Scrapyard</span></label>
            <label><input type="radio" name="where" value="by the water" /><span>Riverbank</span></label>
            <label><input type="radio" name="where" value="" /><span>Somewhere else</span></label>
          </div>
        </fieldset>
        <div class="field">
          <span>Photos, if you have them</span>
          <label class="drop" id="drop">
            <input type="file" name="photos" accept="image/*" multiple />
            <span class="drop__t">Add photos</span>
            <span class="drop__h">They stay on your device in this preview. Up to 8.</span>
          </label>
          <ul class="thumbs" id="thumbs" aria-label="Chosen photos"></ul>
        </div>
        <label class="field"><span>Anything else (optional)</span><textarea name="notes" rows="3" placeholder="How long it has been there, what is left of it, how we get to it"></textarea></label>
        <p class="form__error" role="alert" hidden>Fill in your name, a way to reach you, the make and where it is.</p>
        <button class="form__send" type="submit">Send details</button>
      </form>
      ${d(`Tell us about another one`)}
    </div>
  </section>

  <section class="sec">
    <div class="wrap sec__head" data-r>
      <h2>Bought this year.</h2>
      <p>Some of these are on our shelves as parts cars. Some will be on the bench next year.</p>
    </div>
    <div class="strip" data-r>${l.bought.map(e=>n(e,`bought`,{sizes:`(min-width: 900px) 26rem, 72vw`,cls:`ph--dead`})).join(``)}</div>
  </section>

  <section class="sec wrap faqwrap">
    <div class="sec__head" data-r><h2>Questions people ask.</h2></div>
    <div class="faq" data-r>
      ${c.faq.map((e,n)=>`<details${n===0?` open`:``}><summary>${t(e.q)}</summary><p>${t(e.a)}</p></details>`).join(``)}
      <details><summary>Do I need the paperwork?</summary><p>It helps, but no. Plenty of our cars come with nothing. We check it is not stolen and handle the registration side ourselves.</p></details>
      <details><summary>What if it is under a tree, or in a river?</summary><p>We have pulled cars out of both. Tell us how to get to it and Callum will work out the rest.</p></details>
    </div>
  </section>
`,a({active:`sell`}),i();var v=document.getElementById(`sell`),y=document.getElementById(`est-kg`),b=document.getElementById(`est-gbp`),x=document.getElementById(`est-note`);function S(){let e=new FormData(v),t=Math.round((h[e.get(`size`)]||1150)*(g[e.get(`condition`)]||1)/10)*10,n=Math.max(60,Math.round(t*_/10)*10);y.textContent=`${o(t)} kg`,b.textContent=`£${o(n)}`;let r=e.get(`make`);x.textContent=[`Porsche`,`Mercedes-Benz`,`Alfa Romeo`,`Lancia`,`Rolls-Royce`,`Jaguar`,`Bristol`,`Jensen`,`Austin-Healey`].includes(r)?`A ${r} usually gets more than scrap. We will make you an offer once we have seen it.`:`Collection is free, wherever it is.`}v.addEventListener(`change`,S),S();var C=v.elements.photos,w=document.getElementById(`thumbs`),T=document.getElementById(`drop`),E=[];function D(){w.querySelectorAll(`img`).forEach(e=>URL.revokeObjectURL(e.src)),w.innerHTML=E.map((e,t)=>`<li><img src="${URL.createObjectURL(e)}" alt="Your photo ${t+1}" /><button type="button" data-i="${t}" aria-label="Remove photo ${t+1}">Remove</button></li>`).join(``),T.querySelector(`.drop__t`).textContent=E.length?`${E.length} photo${E.length>1?`s`:``} added. Add more`:`Add photos`}function O(e){E=[...E,...[...e].filter(e=>e.type.startsWith(`image/`))].slice(0,8),D()}C.addEventListener(`change`,()=>{O(C.files),C.value=``}),w.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-i]`);t&&(E.splice(Number(t.dataset.i),1),D())}),[`dragenter`,`dragover`].forEach(e=>T.addEventListener(e,e=>{e.preventDefault(),T.classList.add(`is-over`)})),[`dragleave`,`drop`].forEach(e=>T.addEventListener(e,()=>T.classList.remove(`is-over`))),T.addEventListener(`drop`,e=>{e.preventDefault(),O(e.dataTransfer.files)}),u(v,{required:[`name`,`contact`,`make`,`town`],message:e=>{let t=[e.get(`make`),e.get(`model`)].filter(e=>e&&e!==`Not sure`&&e!==`Something else`).join(` `),n=e.get(`where`);return{title:`Thanks, ${f(e.get(`name`))}. ${t?`The ${t}`:`Your car`}${n?` ${n}`:``} is on our list.`,text:`On the live site this is where we would confirm a call back within two working days, with ${E.length?`your ${E.length} photo${E.length>1?`s`:``} attached`:`a time to come and look`}. Our floor for it is ${b.textContent}.`}},onReset:()=>{E=[],D(),setTimeout(S)}});