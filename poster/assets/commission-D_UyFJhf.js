import{S as e,a as t,d as n,f as r,i,l as a,n as o,o as s,r as c,u as l}from"./shell-u8G78YD-.js";import{i as u,n as d,r as f,t as p}from"./forms-DTf4Mlmj.js";var m=[[`Factory original`,`#bdb7aa`],[`Cream`,`#efe6cf`],[`Maroon`,`#5a1a22`],[`Silver`,`#b9bcbf`],[`Racing green`,`#1f3b2c`],[`Pale blue`,`#9fc1cf`],[`Red`,`#c0231b`],[`Black`,`#141414`]],h=[`done_111`,`olds`,`done_041`,`done_078`,`done_102`,`done_129`],g=[`A 356 roadster, the kind people ask us for most.`,`A 1954 Oldsmobile, a commission enquiry we are still looking for.`,`Giulietta Spider, as delivered.`,`Aurelia B20, as delivered.`,`Silver Cloud, as delivered.`,`TR3, out on the road.`],_=`
<section class="ph ch">
  ${o(12)}
  <div class="g ch__g">
    <h1 class="ph__h" style="--s:1/9">Commission a car<span class="tred">.</span></h1>
    <p class="ph__p" style="--s:9/13">Tell us the car you want. We find a wreck of it, buy it by weight and rebuild it by hand, for you. The waiting list is about 14 months.</p>
  </div>
  <div class="ch__comp">
    <span class="ch__a m-circle">${i(`done_034`,{sm:!1,eager:!0,alt:`A finished Alfa Romeo Giulietta Spider`})}</span>
    <span class="ch__b m-quarter duo">${i(`wreck_038`,{alt:`Cars in a scrapyard, the kind we start from`})}</span>
    <span class="ch__plus" aria-hidden="true">14<small>months on the list</small></span>
  </div>
</section>

<section class="sec cf" aria-labelledby="cf-h">
  <div class="g cf__g">
    <div class="cf__side" style="--s:1/5">
      <h2 id="cf-h" class="h3">How a commission works</h2>
      <ol class="cf__steps">
        <li><b>You tell us the car.</b> Model, years, and how you want to use it.</li>
        <li><b>We go looking.</b> Usually two to four months to find the right wreck. You see it before we buy.</li>
        <li><b>We rebuild it.</b> ${l(n[2].a)} Photographs every week.</li>
        <li><b>You drive it home.</b> With its logbook and a bound book of the rebuild.</li>
      </ol>
      <p class="cf__fine">On average ${r(Math.round(a.filter(e=>!e.wip).reduce((e,t)=>e+t.original_metal,0)/a.filter(e=>!e.wip).length))}% of the body we deliver is original steel.</p>
    </div>
    <form class="form" style="--s:6/13" data-form aria-label="Commission a car">
      <div class="form__grid">
        ${p({n:1,id:`car`,label:`The car you want`,required:!0,hint:`Make and model, as exact as you like.`})}
        ${p({n:2,id:`decade`,label:`Years`,type:`select`,required:!0,options:[`1920s`,`1930s`,`1940s`,`1950s`,`1960s`,`1970s`,`Not fussy`]})}
      </div>
      <fieldset class="fld sw-f">
        <legend><span class="fld__n">03</span>Colour</legend>
        <div class="sw-f__opts">
          ${m.map(([e,t],n)=>`<label class="sw-f__o"><input type="radio" name="colour" value="${e}"${n===0?` checked`:``}><span class="sw-f__chip" style="--c:${t}"></span><span class="sw-f__n">${e}</span></label>`).join(``)}
        </div>
        <p class="fld__hint">Factory original means we match whatever we find under the trim.</p>
      </fieldset>
      ${d({n:4,name:`use`,label:`How you will use it`,hint:`It changes how we set up brakes, cooling and seats.`,options:[{v:`sunday`,l:`Sundays`,d:`Fair weather, short runs`},{v:`touring`,l:`Touring`,d:`Long trips, luggage`},{v:`concours`,l:`Shows`,d:`As original as possible`},{v:`daily`,l:`Often`,d:`Rain or shine`}]})}
      <div class="fld rng">
        <label for="orig"><span class="fld__n">05</span>Original steel, at least</label>
        <div class="rng__row"><input id="orig" name="orig" type="range" min="40" max="80" step="5" value="60" aria-describedby="orig-hint"><output for="orig" class="rng__out">60%</output></div>
        <p class="fld__hint" id="orig-hint">Higher means a longer search for a better wreck.</p>
      </div>
      <div class="form__grid">
        ${p({n:6,id:`budget`,label:`Budget`,type:`select`,required:!0,options:[`Under £80,000`,`£80,000 to £150,000`,`£150,000 to £250,000`,`Over £250,000`,`Rather talk about it`]})}
        ${p({n:7,id:`when`,label:`When you would like it`,type:`select`,options:[`As soon as it is right`,`Within 18 months`,`Within two years`,`No rush`]})}
      </div>
      ${p({n:8,id:`notes`,label:`Anything else`,type:`textarea`,hint:`A story, a registration you want to keep, the colour of your grandfather’s.`})}
      <div class="form__grid">
        ${p({n:9,id:`name`,label:`Your name`,required:!0,attrs:`autocomplete="name"`})}
        ${p({n:10,id:`contact`,label:`Phone or email`,required:!0,attrs:`autocomplete="email"`})}
      </div>
      <div class="form__end">
        <button class="btn btn--red" type="submit">Put me on the list</button>
        <p class="form__fine">Nothing is sent from this page. It is a demonstration, and your details stay in your browser.</p>
      </div>
    </form>
  </div>
</section>

<section class="sec cr ink" aria-labelledby="cr-h">
  ${o(12)}
  <div class="g"><h2 id="cr-h" class="h2" style="--s:1/9" data-split>Recently asked for.</h2></div>
  <ul class="g cr__grid">
    ${h.map((e,t)=>`<li style="--s:${t%3*4+1}/${t%3*4+5};--sm:${t%2*3+1}/${t%2*3+4}" data-reveal><span class="cr__p">${i(e,{alt:g[t],lb:`recent`,cap:g[t]})}</span><p>${g[t]}</p></li>`).join(``)}
  </ul>
</section>`;c(`commission`,_);var v=document.querySelector(`[data-form]`),y=v.querySelector(`#orig`),b=v.querySelector(`.rng__out`),x=()=>{b.textContent=`${y.value}%`,y.style.setProperty(`--p`,`${(y.value-40)/40*100}%`)};y.addEventListener(`input`,x),x(),u(v,{onDone:(e,t)=>{f(v,`<p class="done-box__ref">Reference ${t}</p>
       <p class="done-box__h">You are on the list, ${l(e.name.split(` `)[0])}.</p>
       <p>A ${l(e.car)} from the ${l(e.decade.toLowerCase())}, ${l(e.colour.toLowerCase())}, at least ${l(e.orig)}% original steel. The current wait is about 14 months, and we start looking for a wreck straight away.</p>
       <p>This page is a demonstration, so nothing was sent. On the real site, Ruth would reply to ${l(e.contact)} herself.</p>
       <p><a class="btn btn--ink" href="process.html">See how it will be built</a></p>`)}}),t(()=>{s||(e.from(`.ch__a`,{scale:.4,opacity:0,duration:1.4,ease:`expo.out`,delay:.2}),e.from(`.ch__b`,{scale:.4,opacity:0,duration:1.4,ease:`expo.out`,delay:.35}),e.from(`.ch__plus`,{y:40,opacity:0,duration:1,ease:`expo.out`,delay:.6}))});