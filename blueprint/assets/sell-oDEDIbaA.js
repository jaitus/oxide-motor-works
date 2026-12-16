import{a as e,b as t,c as n,d as r,f as i,o as a,r as o,t as s,y as c}from"./shell-BWwy0soS.js";import{n as l,r as u}from"./forms-DD61o-GG.js";var d=[`Alfa Romeo`,`Aston Martin`,`Austin`,`Bentley`,`BMW`,`Buick`,`Cadillac`,`Chevrolet`,`Citroën`,`Ford`,`Jaguar`,`Lancia`,`Mercedes-Benz`,`MG`,`Packard`,`Peugeot`,`Porsche`,`Rambler`,`Rolls-Royce`,`Studebaker`,`Triumph`,`Volkswagen`],f=[[`A`,`Complete`,`All there, just dead`],[`B`,`Rolling`,`On its wheels, parts missing`],[`C`,`Shell`,`Body and chassis only`],[`D`,`Pieces`,`In more than one place`],[`E`,`Not sure`,`Under a tarp for years`]],p=[`Barn or shed`,`Field or garden`,`Garage`,`Scrapyard`,`Near water`,`Somewhere else`],m=n.map(e=>e.before[0]).filter((e,t,n)=>n.indexOf(e)===t),h=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Sell us a wreck.</h1>
      <p class="lede">${r(a.faq[0].a)} Fill in what you know below. If you don't know something, leave it: we'll come and look.</p>
    </div>
    <div class="tb">
      <div><span class="k">We pay</span><span class="v">Scrap price or better</span></div>
      <div><span class="k">Collection</span><span class="v">${r(a.brand.collection)}</span></div>
      <div><span class="k">Reply</span><span class="v">Within two working days</span></div>
      <div><span class="k">Cars bought</span><span class="v">${i(a.brand.carsRebuilt)}+</span></div>
    </div>
  </div>
</section>
<section class="wrap" aria-label="Valuation request">
  <div class="form-grid">
    <div class="side">
      <h2 class="h3">How the valuation works.</h2>
      <ol class="steps mt-s">
        <li><div><b>You describe it</b><span>Make, year, where it sits and a few photos if you have them.</span></div></li>
        <li><div><b>We quote scrap value first</b><span>The honest floor price, by weight, so you know the minimum.</span></div></li>
        <li><div><b>Then whether we can do better</b><span>Rare or complete cars earn more. We say why.</span></div></li>
        <li><div><b>We collect</b><span>Our truck, our winch, our cost. You get photographs of the rebuild if you'd like them.</span></div></li>
      </ol>
    </div>
    <div class="cr">
      <div class="cr-top"><div><span>Form</span>CR-S, sell</div><div><span>Revision</span>3</div><div><span>Sheet</span>1 of 1</div><div><span>To</span>Oxide recovery</div></div>
      <form id="sellForm" novalidate>
        <div class="cr-body">
          <div class="row2">
            <div class="fld" data-req="Tell us the make, even a guess."><label for="make">Make <small>required</small></label><input type="text" id="make" name="make" list="makes" autocomplete="off" placeholder="e.g. Jaguar"><datalist id="makes">${d.map(e=>`<option value="${r(e)}">`).join(``)}</datalist><span class="err"></span></div>
            <div class="fld"><label for="model">Model <small>if known</small></label><input type="text" id="model" name="model" placeholder="e.g. Mark IX"></div>
          </div>
          <div class="row2">
            <div class="fld" data-req="A year between 1900 and 1985, or your best guess."><label for="year">Year <small>required</small></label><input type="number" id="year" name="year" min="1900" max="1985" inputmode="numeric" placeholder="e.g. 1959"><span class="err"></span></div>
            <div class="fld" data-req="Roughly where is it?"><label for="loc">Where is it? <small>town or region</small></label><input type="text" id="loc" name="location" placeholder="e.g. Kent, UK"><span class="err"></span></div>
          </div>
          <div class="fld" data-req="Pick the closest condition.">
            <span class="lab">Condition <small>required</small></span>
            <div class="scale" role="radiogroup" aria-label="Condition">
              ${f.map(([e,t,n])=>`<label class="opt"><input type="radio" name="condition" value="${t}"><span><b>${e}</b>${t}<br>${n}</span></label>`).join(``)}
            </div>
            <span class="err"></span>
          </div>
          <div class="fld">
            <span class="lab">Where is it sitting?</span>
            <div class="opts">${p.map(e=>`<label class="opt"><input type="radio" name="site" value="${e}"><span>${e}</span></label>`).join(``)}</div>
          </div>
          <div class="fld" id="photos">
            <span class="lab">Photos <small>optional, up to 12</small></span>
            <div class="drop"><input type="file" accept="image/*" multiple aria-label="Add photos of the car"><p>Drop photos here or tap to choose</p><small>Previewed on this device only. Nothing is uploaded.</small></div>
            <span class="mono muted count"></span>
            <div class="thumbs"></div>
          </div>
          <div class="fld"><label for="notes">Anything else <small>optional</small></label><textarea id="notes" name="notes" placeholder="How long it's been there, what's missing, how to get to it."></textarea></div>
          <div class="row2">
            <div class="fld" data-req="We need a name to reply to."><label for="name">Your name <small>required</small></label><input type="text" id="name" name="name" autocomplete="name"><span class="err"></span></div>
            <div class="fld" data-req="Enter a valid email address."><label for="email">Email <small>required</small></label><input type="email" id="email" name="email" autocomplete="email" inputmode="email"><span class="err"></span></div>
          </div>
        </div>
        <div class="cr-foot"><p>Preview site: submitting draws up your request on this page only. Nothing is sent.</p><button class="btn solid" type="submit">Issue request ${e}</button></div>
      </form>
      <div class="issued" aria-live="polite"></div>
    </div>
  </div>
</section>
<section class="sec wrap" aria-label="Questions">
  <div class="form-grid">
    <div class="side"><span class="coord">Notes on this form</span><h2 class="h2 mt-s">Questions sellers ask.</h2></div>
    <div class="faq">${a.faq.map((e,t)=>`<details${t===0?` open`:``}><summary>${r(e.q)}</summary><p>${r(e.a)}</p></details>`).join(``)}</div>
  </div>
</section>
<section class="sec wrap" aria-label="Cars we have bought">
  <div class="sec-head split"><span class="coord">Bought by weight</span><h2 class="h2">What we've paid scrap price for.</h2><p class="muted">Every one of these was written off by someone. Each is now a numbered drawing in the register.</p></div>
  <div class="wall">${m.map(e=>{let t=n.find(t=>t.before[0]===e);return`<figure>${c(e,{lb:`bought`,cap:`No. ${t.no}, ${t.model}, as found: ${t.found}`,sizes:`(min-width: 900px) 25vw, 50vw`})}<figcaption><b>${i(t.bought_kg)} kg</b> ${r(t.model)}</figcaption></figure>`}).join(``)}</div>
  <p class="mt-m"><a class="lnk" href="builds.html">See what they became ${e}</a></p>
</section>`;o(`sell`,h),s();var g=t(`#sellForm`),_=u(t(`#photos`),g);l(g,{prefix:`CR-S`,summary:e=>[[`Car`,[e.get(`make`),e.get(`model`),e.get(`year`)&&`(${e.get(`year`)})`].filter(Boolean).join(` `)],[`Condition`,e.get(`condition`)],[`Location`,[e.get(`location`),e.get(`site`)].filter(Boolean).join(`, `)],[`Photos`,_()?`${_()} attached on this device`:`None attached`],[`Notes`,e.get(`notes`)],[`Reply to`,`${e.get(`name`)}, ${e.get(`email`)}`]]});