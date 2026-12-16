import{A as e,S as t,a as n,b as r,c as i,n as a,o,r as s,y as c}from"./shell-BivTHgtk.js";import{a as l,r as u,t as d}from"./ui-CuHiHxXW.js";import{n as f,t as p}from"./term-CNnBGIYw.js";s();var m=document.getElementById(`main`),h=`BO-26-${String(31+Math.floor(Math.random()*20)).padStart(4,`0`)}`,g=(e,t,n,r=`radio`)=>t.map(t=>`<label><input type="${r}" name="${e}" value="${t}"${t===n?` checked`:``}><span>${t}</span></label>`).join(``),_=i.filter(e=>!e.wip);m.innerHTML=`
  ${u({tone:`conc`,meta:[`Build order`,h,`Opened ${l()}`],title:`Commission<br>a car`,lede:`Tell us the car you want. We find a wreck to start from, buy it by the kilo, and rebuild it by hand with your name on the board. The list is about 14 months long.`,stats:[[`Waiting list`,`14 mo`,null],[`Build time`,`10 to 16 mo`,null],[`Hours`,`2,200 to 3,900`,null]]})}
  <section class="intake light" aria-labelledby="bo-title">
    <div class="intake-side">
      <h2 class="d-m" id="bo-title" data-split>Open a build order</h2>
      <div class="copy"><p>We only build from wrecks. That means we will not start from a running car, and it means your car will have a story before it has an owner. You will get photographs every week from the day it is found.</p><p>This form works on this screen only. Nothing is sent.</p></div>
      <ol class="how mono">
        <li><b>01</b><span>You tell us the car</span></li>
        <li><b>02</b><span>We find a wreck and send you its photos</span></li>
        <li><b>03</b><span>You agree, it goes on the board</span></li>
        <li><b>04</b><span>Weekly photos until it goes home</span></li>
      </ol>
    </div>
    <form class="term" id="form" novalidate autocomplete="off">
      <div class="term-head mono"><span>Build order</span><span>${h}</span><span>${l()}</span></div>
      <div class="term-body">
        <label class="tf"><span class="tf-n mono">01</span><span class="tf-l mono">Car you want *</span><input name="car" type="text" required maxlength="60" placeholder="Lancia Aurelia B20"></label>
        <fieldset class="tf tf-set"><legend class="sr-only">Era</legend><span class="tf-n mono">02</span><span class="tf-l mono">Era</span>
          <div class="tchips">${g(`era`,[`1930s`,`1940s`,`1950s`,`1960s`,`1970s`],`1950s`)}</div></fieldset>
        <label class="tf"><span class="tf-n mono">03</span><span class="tf-l mono">Colour</span><input name="colour" type="text" maxlength="40" placeholder="Original, or tell us"></label>
        <fieldset class="tf tf-set"><legend class="sr-only">Must haves</legend><span class="tf-n mono">04</span><span class="tf-l mono">Must haves</span>
          <div class="tchips">${g(`must`,[`Original engine`,`Matching numbers`,`Left-hand drive`,`Right-hand drive`,`Open top`],``,`checkbox`)}</div></fieldset>
        <fieldset class="tf tf-set"><legend class="sr-only">Budget</legend><span class="tf-n mono">05</span><span class="tf-l mono">Budget</span>
          <div class="tchips">${g(`budget`,[`Talk first`,`Under 150k`,`150k to 300k`,`Over 300k`],`Talk first`)}</div></fieldset>
        <fieldset class="tf tf-set"><legend class="sr-only">Timing</legend><span class="tf-n mono">06</span><span class="tf-l mono">Timing</span>
          <div class="tchips">${g(`when`,[`No rush`,`Within 2 years`,`A date in mind`],`No rush`)}</div></fieldset>
        <label class="tf"><span class="tf-n mono">07</span><span class="tf-l mono">Your name *</span><input name="name" type="text" required maxlength="60"></label>
        <label class="tf"><span class="tf-n mono">08</span><span class="tf-l mono">Phone or email *</span><input name="contact" type="text" required maxlength="80"></label>
        <label class="tf tf-area"><span class="tf-n mono">09</span><span class="tf-l mono">Notes</span><textarea name="notes" rows="3" maxlength="500" placeholder="A car from your family? A colour you remember?"></textarea></label>
      </div>
      <div class="term-foot">
        <button type="submit" class="term-go">Put it on the list</button>
        <p class="mono term-note">Nothing is sent. The build order prints on this screen only.</p>
      </div>
      <pre class="term-out mono" id="out" aria-live="polite"></pre>
    </form>
  </section>
  <section class="delivered on-ink" aria-labelledby="dl-title">
    <div class="sh"><p class="sh-no">Recent deliveries</p><h2 class="d-l" id="dl-title" data-split>Built to order</h2><p class="lede">Every one of these began as a wreck someone else had given up on.</p></div>
    <div class="dl-grid">
      ${_.map(e=>`<a class="dl-card" href="./build.html?no=${e.no}">
        <span class="dl-img">${t(e.after[1]||e.after[0],{alt:e.model})}</span>
        <span class="dl-meta"><b>${e.no}</b><span>${c(e.model)}</span><span class="mono">${r(e.hours)} h, ${e.delivered}</span></span>
      </a>`).join(``)}
    </div>
  </section>
  <section class="cta-band" aria-labelledby="cc-title">
    <h2 class="d-l" id="cc-title" data-split>Or start with a wreck</h2>
    <p class="lede">If you already own the car and it is past saving by anyone else, sell it to us or ask us to build it.</p>
    <div class="cta-btns">${d(`./sell.html`,`Sell us your wreck`,`dark`)} ${d(`./builds.html`,`See every build`,`dark`)}</div>
  </section>`;var v=document.getElementById(`form`),y=p(document.getElementById(`out`),n);v.querySelectorAll(`input, textarea`).forEach(e=>e.addEventListener(`input`,()=>e.closest(`.tf`)?.classList.remove(`err`))),v.addEventListener(`submit`,e=>{e.preventDefault();let t=v.elements,n=[[`car`,`01 Car`],[`name`,`07 Name`],[`contact`,`08 Phone or email`]].filter(([e])=>!t[e].value.trim());if(n.length){n.forEach(([e])=>t[e].closest(`.tf`).classList.add(`err`)),y([[`> Checking build order`],...n.map(([,e])=>[`> Field ${e} is required`,`er`]),[`> Nothing logged`]]),t[n[0][0]].focus();return}let r=[...v.querySelectorAll(`input[name="must"]:checked`)].map(e=>e.value.toLowerCase()),i=new Date;i.setMonth(i.getMonth()+14),y([[`> Logging build order`],[`> ${h}  ${f()}`],[`> Car ......... ${t.car.value.trim()}, ${t.era.value}`],[`> Colour ...... ${t.colour.value.trim()||`original, from paint under the trim`}`],[`> Must have ... ${r.length?r.join(`, `):`nothing fixed`}`],[`> Budget ...... ${t.budget.value}   Timing ... ${t.when.value}`],[`> For ......... ${t.name.value.trim()}`],[`> Earliest bench slot  ${i.toLocaleString(`en-GB`,{month:`long`,year:`numeric`})}`],[`> Status ...... On the list`,`ok`],[`> This build order exists on this screen only. Nothing was sent.`]]),v.querySelector(`.term-go`).textContent=`On the list. Edit and log again`}),n||e.from(`.dl-card`,{y:40,opacity:0,duration:.7,ease:`expo.out`,stagger:.05,scrollTrigger:{trigger:`.dl-grid`,start:`top 85%`,once:!0}}),a(),o();