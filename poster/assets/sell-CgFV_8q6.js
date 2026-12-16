import{S as e,a as t,d as n,f as r,i,n as a,o,r as s,s as c,u as l}from"./shell-u8G78YD-.js";import{a as u,i as d,n as f,r as p,t as m}from"./forms-DTf4Mlmj.js";var h=.24,g={roadster:780,coupe:1e3,saloon:1200,large:1800,truck:2e3},_={complete:1.4,rolling:1.2,shell:1,parts:1},v=`
<section class="ph sh">
  ${a(12)}
  <div class="g sh__g">
    <h1 class="ph__h" style="--s:1/8">Sell us your wreck<span class="tred">.</span></h1>
    <p class="ph__p" style="--s:8/13">We pay at least scrap price by weight, often more, and collect from ${l(c.collection.toLowerCase())}.</p>
  </div>
  <div class="g sh__pics">
    ${[`wreck_034`,`wreck_025`,`found-sedan3`,`wreck_028`].map((e,t)=>`<span class="sh__p sh__p--${t} ${[`m-square`,`m-circle`,`m-quarter`,`m-bar`][t]} duo duo--hover" style="--s:${t*3+1}/${t*3+4};--sm:${t%2*3+1}/${t%2*3+4}">${i(e,{alt:`A dead classic where it was found`,lb:`sell`,cap:`A wreck we were sent, photographed where it stood.`})}</span>`).join(``)}
  </div>
</section>

<section class="sec sf" aria-labelledby="sf-h">
  <div class="g sf__g">
    <aside class="val ink" style="--s:1/5" aria-live="polite">
      <h2 id="sf-h" class="val__h">Indicative offer</h2>
      <p class="val__big"><span data-val-lo>£0</span><small> to </small><span data-val-hi>£0</span></p>
      <dl class="mini val__dl">
        <div><dt>Estimated weight</dt><dd data-val-kg>Tell us the body</dd></div>
        <div><dt>Scrap value</dt><dd data-val-scrap>£0</dd></div>
        <div><dt>Scrap rate used</dt><dd>£${h.toFixed(2)} a kilo</dd></div>
      </dl>
      <p class="val__note">A rough guide from what you tell us, never less than scrap. We confirm a real figure after seeing your photographs.</p>
    </aside>
    <form class="form" style="--s:6/13" data-form aria-label="Sell your wreck">
      <div class="form__grid">
        ${m({n:1,id:`make`,label:`Make`,required:!0,hint:`Porsche, Jaguar, Studebaker…`,attrs:`autocomplete="off"`})}
        ${m({n:2,id:`model`,label:`Model`,hint:`If you know it.`})}
        ${m({n:3,id:`year`,label:`Year`,type:`number`,required:!0,hint:`A guess is fine.`,attrs:`min="1900" max="1990" inputmode="numeric"`})}
        ${m({n:4,id:`body`,label:`Body`,type:`select`,required:!0,options:[`Roadster or small sports car`,`Coupé`,`Saloon`,`Large saloon or limousine`,`Truck or van`],hint:`Used to estimate the weight.`})}
      </div>
      ${f({n:5,name:`condition`,label:`Condition`,hint:`Be honest. We like the bad ones.`,options:[{v:`complete`,l:`Complete`,d:`All there, just dead`},{v:`rolling`,l:`Rolling`,d:`Wheels turn, bits missing`},{v:`shell`,l:`Shell`,d:`Body and chassis only`},{v:`parts`,l:`In pieces`,d:`Boxes, a body, a hope`}]})}
      <div class="form__grid">
        ${m({n:6,id:`where`,label:`Where it is`,required:!0,hint:`Town or postcode, and what it is sitting in: barn, field, river…`})}
        ${m({n:7,id:`kg`,label:`Weight, if known`,type:`number`,hint:`In kilos. Leave it blank and we estimate.`,attrs:`min="100" max="5000" inputmode="numeric"`})}
      </div>
      <div class="fld drop">
        <p class="drop__l"><span class="fld__n">08</span>Photographs <em>optional</em></p>
        <label class="drop__zone" for="photos">
          <span class="drop__big">Add photographs</span>
          <span class="drop__s">Drop them here or tap to choose. Up to 12. They are only previewed on this device; nothing is uploaded.</span>
        </label>
        <input id="photos" class="vh" type="file" accept="image/*" multiple>
        <p class="drop__count" aria-live="polite"></p>
        <ul class="drop__list"></ul>
      </div>
      <div class="form__grid">
        ${m({n:9,id:`name`,label:`Your name`,required:!0,attrs:`autocomplete="name"`})}
        ${m({n:10,id:`contact`,label:`Phone or email`,required:!0,hint:`However you would like us to reply.`,attrs:`autocomplete="email"`})}
      </div>
      <div class="form__end">
        <button class="btn btn--red" type="submit">Get my valuation</button>
        <p class="form__fine">Nothing is sent from this page. It is a demonstration, and your details stay in your browser.</p>
      </div>
    </form>
  </div>
</section>

<section class="sec steps ink" aria-labelledby="steps-h">
  ${a(12)}
  <div class="g"><h2 id="steps-h" class="h2" style="--s:1/9" data-split>What happens next.</h2></div>
  <ol class="g steps__l">
    ${[[`Send it`,`Fill in the form with what you know and a few photographs. Rough is fine.`],[`We price it`,`Within two working days you get a figure: scrap value by weight, plus anything for rarity or completeness.`],[`We collect`,`Callum and the winch truck come to you, at our cost. We pay on the day, before it leaves.`],[`You follow it`,`If you want, we send you photographs of the rebuild as it happens. Some sellers come to see it finished.`]].map(([e,t],n)=>`<li style="--s:${n*3+1}/${n*3+4};--sm:${n%2*3+1}/${n%2*3+4}" data-reveal><span class="steps__n">${n+1}</span><h3>${e}</h3><p>${t}</p></li>`).join(``)}
  </ol>
</section>

<section class="sec faq" aria-labelledby="faq-h">
  <div class="g">
    <h2 id="faq-h" class="h2" style="--s:1/6" data-split>Questions.</h2>
    <div class="faq__l" style="--s:6/13">
      ${n.map((e,t)=>`<details class="faq__i"${t===0?` open`:``}><summary><span class="faq__n">${String(t+1).padStart(2,`0`)}</span><span class="faq__q">${l(e.q)}</span><span class="faq__x" aria-hidden="true"></span></summary><p>${l(e.a)}</p></details>`).join(``)}
    </div>
  </div>
</section>

<section class="sec sw red" aria-labelledby="sw-h">
  <div class="g"><h2 id="sw-h" class="h2" style="--s:1/9" data-split>Cars we have pulled out before.</h2></div>
  <ul class="g sw__grid">
    ${[`wreck_015`,`wreck_017`,`wreck_018`,`wreck_041`,`wreck_007`,`wreck_002`].map((e,t)=>`<li style="--s:${t%3*4+1}/${t%3*4+5};--sm:${t%2*3+1}/${t%2*3+4}"><span class="duo duo--hover sw__p">${i(e,{alt:`A recovered wreck before collection`,lb:`pulled`,cap:`Photographed before collection.`})}</span></li>`).join(``)}
  </ul>
</section>`;s(`sell`,v);var y=document.querySelector(`[data-form]`),b=e=>y.querySelector(e),x=()=>[`roadster`,`coupe`,`saloon`,`large`,`truck`][b(`#body`).selectedIndex-1],S=u(b(`#photos`),b(`.drop__list`));function C(){let e=Number(b(`#kg`).value),t=e>=100?e:g[x()]||0,n=y.querySelector(`[name="condition"]:checked`)?.value||`shell`,r=Number(b(`#year`).value),i=Math.round(t*h),a=i*_[n]*(r&&r<1960?1.15:1),o=Math.max(i,Math.round(a*.85));return a=Math.max(o,Math.round(a*1.1)),{kg:t,scrap:i,lo:o,hi:a,kgIn:e}}function w(){let e=C();document.querySelector(`[data-val-lo]`).textContent=`£${r(e.lo)}`,document.querySelector(`[data-val-hi]`).textContent=`£${r(e.hi)}`,document.querySelector(`[data-val-scrap]`).textContent=`£${r(e.scrap)}`,document.querySelector(`[data-val-kg]`).textContent=e.kg?`${r(e.kg)} kg${e.kgIn>=100?``:`, estimated`}`:`Tell us the body`}y.addEventListener(`input`,w),y.addEventListener(`change`,w),w(),d(y,{onDone:(e,t)=>{let n=C();p(y,`<p class="done-box__ref">Reference ${t}</p>
       <p class="done-box__h">Thank you, ${l(e.name.split(` `)[0])}.</p>
       <p>Your ${l(e.year)} ${l(e.make)}${e.model?` `+l(e.model):``} in ${l(e.where)} looks like a likely £${r(n.lo)} to £${r(n.hi)}, and never less than its £${r(n.scrap)} of scrap value. ${S()?`You added ${S()} photograph${S()>1?`s`:``}.`:`Photographs help us firm up the figure.`}</p>
       <p>This page is a demonstration, so nothing was sent. On the real site, we would reply to ${l(e.contact)} within two working days.</p>
       <p><a class="btn btn--ink" href="builds.html">See what we make of them</a></p>`)}}),t(()=>{o||e.from(`.sh__p`,{scale:.6,opacity:0,duration:1.1,ease:`expo.out`,stagger:.08,delay:.3})});