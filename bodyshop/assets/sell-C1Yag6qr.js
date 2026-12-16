import{A as e,C as t,S as n,a as r,b as i,l as a,n as o,o as s,p as c,r as l,t as u,y as d}from"./shell-BivTHgtk.js";import{a as f,r as p,t as m}from"./ui-CuHiHxXW.js";import{n as h,t as g}from"./term-CNnBGIYw.js";l();var _=document.getElementById(`main`),v=`WO-26-${String(245+Math.floor(Math.random()*30)).padStart(4,`0`)}`,y=[[`wreck_016`,`Outback track`],[`wreck_019`,`Colorado`],[`wreck_020`,`Back field`],[`wreck_021`,`Hillside`],[`wreck_022`,`Open field`],[`wreck_023`,`Coast road`],[`wreck_025`,`Pyrenees`],[`wreck_027`,`Pair of Reos`],[`wreck_028`,`Dodge, farmyard`],[`wreck_029`,`Ford, roadside`],[`wreck_031`,`Vanguard, yard`],[`wreck_032`,`International`],[`wreck_033`,`Fence line`],[`wreck_034`,`Woodland`],[`found-sedan3`,`Woods`],[`wreck_030`,`Chevrolet, 1950`],[`wreck_011`,`Riverbank`]],b=(e,t,n)=>t.map(t=>`<label><input type="radio" name="${e}" value="${t}"${t===n?` checked`:``}><span>${t}</span></label>`).join(``);_.innerHTML=`
  ${p({tone:``,meta:[`Work order intake`,v,`Opened ${f()}`],title:`Sell us<br>your wreck`,lede:`Rust is fine. Seized is fine. Half a car is fine. Tell us what it is and where it sits. We pay by the kilo, at least scrap price and often more, and collect it ourselves.`,stats:[[`Floor price`,`€${c.toFixed(2)}/kg`,null],[`Collection`,`Free`,null],[`Reply`,`2 days`,null]]})}
  <section class="intake light" aria-labelledby="form-title">
    <div class="intake-side">
      <h2 class="d-m" id="form-title" data-split>Open a work order</h2>
      <div class="copy"><p>The more you tell us, the better the first offer. Photographs help most: one from each corner, one of the engine bay and one underneath if you can get there.</p><p>This form works on this screen only. Nothing is sent anywhere and your photos never leave your phone.</p></div>
      <ol class="how mono">
        <li><b>01</b><span>You fill in the order</span></li>
        <li><b>02</b><span>We reply with a price per kilo</span></li>
        <li><b>03</b><span>We survey and photograph it in place</span></li>
        <li><b>04</b><span>We weigh it, pay you and take it away</span></li>
      </ol>
    </div>
    <form class="term" id="form" novalidate autocomplete="off">
      <div class="term-head mono"><span>Work order</span><span>${v}</span><span>${f()}</span></div>
      <div class="term-body">
        <label class="tf"><span class="tf-n mono">01</span><span class="tf-l mono">Make *</span><input name="make" type="text" required maxlength="40" placeholder="Jaguar"></label>
        <label class="tf"><span class="tf-n mono">02</span><span class="tf-l mono">Model</span><input name="model" type="text" maxlength="40" placeholder="Mk VIII"></label>
        <label class="tf"><span class="tf-n mono">03</span><span class="tf-l mono">Year</span><input name="year" type="text" inputmode="numeric" maxlength="4" placeholder="19__"></label>
        <fieldset class="tf tf-set"><legend class="sr-only">Where it sits</legend><span class="tf-n mono">04</span><span class="tf-l mono">Where it sits</span>
          <div class="tchips">${b(`where`,[`Scrapyard`,`Barn`,`Field`,`Woods`,`Garage`,`River`],`Barn`)}</div></fieldset>
        <fieldset class="tf tf-set"><legend class="sr-only">Condition</legend><span class="tf-n mono">05</span><span class="tf-l mono">Condition</span>
          <div class="tchips">${b(`state`,[`Rolls`,`Seized`,`Shell only`,`Half a car`],`Seized`)}</div></fieldset>
        <label class="tf"><span class="tf-n mono">06</span><span class="tf-l mono">Location *</span><input name="loc" type="text" required maxlength="60" placeholder="Town, region"></label>
        <label class="tf"><span class="tf-n mono">07</span><span class="tf-l mono">Weight, kg</span><input name="kg" type="text" inputmode="numeric" maxlength="5" placeholder="1200"></label>
        <div class="tf tf-calc mono" aria-live="polite"><span class="tf-n">=</span><span class="tf-l">Scrap index</span><output id="calc">kg x €${c.toFixed(2)}</output></div>
        <div class="tf tf-up"><span class="tf-n mono">08</span><span class="tf-l mono">Photos</span>
          <div class="up">
            <label class="up-btn"><input type="file" id="files" accept="image/*" multiple><span>Add photos</span></label>
            <p class="up-note mono">Previewed here only. Up to 8.</p>
            <div class="up-grid" id="upGrid"></div>
          </div>
        </div>
        <label class="tf"><span class="tf-n mono">09</span><span class="tf-l mono">Your name</span><input name="name" type="text" maxlength="60"></label>
        <label class="tf"><span class="tf-n mono">10</span><span class="tf-l mono">Phone or email *</span><input name="contact" type="text" required maxlength="80"></label>
        <label class="tf tf-area"><span class="tf-n mono">11</span><span class="tf-l mono">Notes</span><textarea name="notes" rows="3" maxlength="400" placeholder="How long has it been there? Keys? Papers?"></textarea></label>
      </div>
      <div class="term-foot">
        <button type="submit" class="term-go">Log the work order</button>
        <p class="mono term-note">Nothing is sent. The work order prints on this screen only.</p>
      </div>
      <pre class="term-out mono" id="out" aria-live="polite"></pre>
    </form>
  </section>

  <section class="wall on-ink" aria-labelledby="wall-title">
    <div class="sh"><p class="sh-no">What we buy</p><h2 class="d-l" id="wall-title" data-split>Cars like these</h2><p class="lede">Survey photographs from the last few years. If yours looks this bad or worse, we want to hear about it.</p></div>
    <div class="wall-grid">
      ${y.map(([e,r],i)=>`<button type="button" class="ph-frame w${i%7}" ${t(`wall`,e,`Survey photograph: ${r.toLowerCase()}`)}>${n(e,{alt:`A wreck found in a ${r.toLowerCase()}`})}<figcaption>${r}</figcaption></button>`).join(``)}
    </div>
  </section>

  <section class="faq light" aria-labelledby="faq-title">
    <div class="sh"><p class="sh-no">Manual</p><h2 class="d-l" id="faq-title" data-split>Questions</h2><p class="lede">The things people ask us before they sell. If yours is not here, put it in the notes.</p></div>
    <div class="faq-list">
      ${a.faq.map((e,t)=>`<details class="fq"${t===0?` open`:``}><summary><span class="mono">Q${String(t+1).padStart(2,`0`)}</span><b>${d(e.q)}</b><i aria-hidden="true"></i></summary><p>${d(e.a)}</p></details>`).join(``)}
    </div>
  </section>
  <section class="cta-band" aria-labelledby="sc-title">
    <h2 class="d-l" id="sc-title" data-split>Want one built instead?</h2>
    <p class="lede">Tell us the car. We find the wreck and rebuild it for you.</p>
    <div class="cta-btns">${m(`./commission.html`,`Commission a car`,`dark`)} ${m(`./visit.html`,`Visit the shop`,`dark`)}</div>
  </section>`;var x=document.getElementById(`form`),S=document.getElementById(`out`),C=document.getElementById(`calc`),w=g(S,r),T=(e,t)=>e.addEventListener(`input`,()=>{e.value=e.value.replace(/\D/g,``).slice(0,t)});T(x.year,4),T(x.kg,5);var E=()=>parseInt(x.kg.value,10)||0;x.kg.addEventListener(`input`,()=>{let e=E();C.textContent=e?`${i(e)} kg x €${c.toFixed(2)} = €${i(Math.round(e*c))} or more`:`kg x €${c.toFixed(2)}`}),x.querySelectorAll(`input, textarea`).forEach(e=>e.addEventListener(`input`,()=>e.closest(`.tf`)?.classList.remove(`err`)));var D=document.getElementById(`files`),O=document.getElementById(`upGrid`),k=[],A=()=>{O.innerHTML=k.map((e,t)=>`<figure><img src="${e.url}" alt="Your photo ${t+1}"><button type="button" data-i="${t}" aria-label="Remove photo ${t+1}">Remove</button></figure>`).join(``)};D.addEventListener(`change`,()=>{[...D.files].slice(0,8-k.length).forEach(e=>{e.type.startsWith(`image/`)&&k.push({url:URL.createObjectURL(e),name:e.name})}),D.value=``,A()}),O.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-i]`);if(!t)return;let[n]=k.splice(+t.dataset.i,1);URL.revokeObjectURL(n.url),A()}),x.addEventListener(`submit`,e=>{e.preventDefault();let t=x.elements,n=[[`make`,`01 Make`],[`loc`,`06 Location`],[`contact`,`10 Phone or email`]].filter(([e])=>!t[e].value.trim());if(n.length){n.forEach(([e])=>t[e].closest(`.tf`).classList.add(`err`)),w([[`> Checking work order`],...n.map(([,e])=>[`> Field ${e} is required`,`er`]),[`> Nothing logged`]]),t[n[0][0]].focus();return}let r=[t.make.value.trim(),t.model.value.trim(),t.year.value].filter(Boolean).join(` `),a=E();w([[`> Logging work order`],[`> ${v}  ${h()}`],[`> Unit ........ ${r}`],[`> Sits in ..... ${t.where.value}, ${t.loc.value.trim()}`],[`> Condition ... ${t.state.value}`],[`> Weight ...... ${a?`${i(a)} kg, index €${i(Math.round(a*c))}`:`to be weighed at collection`}`],[`> Photos ...... ${k.length?`${k.length} attached on this screen`:`none yet`}`],[`> Contact ..... on file${t.name.value.trim()?`, `+t.name.value.trim():``}`],[`> Status ...... Logged`,`ok`],[`> This work order exists on this screen only. Nothing was sent.`]]),x.querySelector(`.term-go`).textContent=`Logged. Edit and log again`}),r||e.from(`.wall-grid .ph-frame`,{y:40,opacity:0,duration:.7,ease:`expo.out`,stagger:.04,scrollTrigger:{trigger:`.wall-grid`,start:`top 85%`,once:!0}}),o(),u(),s();