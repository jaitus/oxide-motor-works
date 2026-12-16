import{A as e,F as t,I as n,T as r,b as i,c as a,f as o,h as s,i as c,n as l,r as u,s as d,t as f,u as p}from"./shell-fi722XA8.js";/* empty css              */c({page:`process`,run:`Provenance of a rebuild`});var m=[[`A truck by a grain silo, photographed before anything moved.`,`Long grass is how we tell how long it has been there.`,`Two trucks in a yard, waiting for a decision nobody made.`,`A field, a fence and forty winters.`,`Some recoveries start with a long walk.`,`Some of what we find is past saving. We buy it anyway, for parts.`],[`An engine as it reaches us: seized, rusted, complete.`,`Parts laid out to be measured and logged.`,`The underside, before it comes apart.`,`A hand roller, one of the tools that does not change.`,`A wire wheel, taken down to its hub and logged spoke by spoke.`,`A front wheel and brake, photographed before they come off.`],[`Welding after hours. The light is the least of it.`,`A panel being welded in, one short bead at a time.`,`Checking the bulkhead before the metal work begins.`,`Rot like this is cut out to bright metal before anything new goes in.`,`Panels past saving. We keep them as patterns.`,`Steel left out in the weather. What the metal shop starts with.`],[`A saloon on the ramp, ready for its suspension.`,`An engine part checked against the drawing before it goes back in.`,`A mascot back on its bonnet after the mechanical work.`,`A gear wheel left in a yard, kept for its shape.`,`A headlamp rebuilt around its original glass.`,`A wire wheel, trued and re-spoked.`],[`The paint shop between coats.`,`Leather and walnut, done in-house.`,`A spare wheel, painted to match the body.`,`A cockpit after retrim. The standard we aim for.`,`A 190 SL dashboard and wheel, restored to the factory pattern.`,`A TR3 cockpit: leather, wood rim and gauges, all rebuilt.`],[`No. 198, back on the road.`,`Lot 240, delivered in Aquamarine blue.`,`A Giulietta Spider on its plinth. Some go to museums.`,`A TR3, back on its wheels.`,`A Silver Cloud on its road test.`,`A 356 on a hill climb. Some owners drive them hard. Good.`]],h=i(198),g=h.stages.reduce((e,t,n)=>(e.push((e[n-1]||0)+t),e),[]);f(`#main`).innerHTML=`
  <section class="ph">
    <p class="ph-k"><span>Provenance of a rebuild</span><span>Six stages, about ${r(p.avgHours)} hours</span></p>
    <h1 class="display">Provenance of a rebuild</h1>
    <div class="ph-intro" data-rv>
      <p>Every car goes through the same six stages, in the same order, at the same bench. Nothing is skipped and nothing is hurried. What follows is the path a dead car takes from where we find it to the day it goes home.</p>
      <p class="dim">Hours are shown for No. 198, the 1939 Packard, as it moves through the yard: ${r(h.hours)} hours in all.</p>
    </div>
  </section>
  ${d(`workshop`,{cap:`The yard on an ordinary afternoon. Each car stays on its own bench from strip-down to road test.`,group:`proc-hero`,cls:`plate--full`})}

  <div class="p-prog" id="p-prog" aria-hidden="true">
    <span class="p-prog-t" id="p-prog-t">Stage 01 of 06, Recover</span>
    <span class="p-prog-line"><i id="p-prog-i"></i></span>
    <span class="p-prog-h" id="p-prog-h">0 of ${r(h.hours)} hours</span>
  </div>

  <div class="stages-wrap">
  ${o.process.map((t,n)=>{let i=[...t.photos,...s[n]];return`
    <section class="st wrap" id="stage-${t.n}" data-i="${n}" aria-labelledby="st-h-${t.n}">
      <div class="st-side">
        <p class="display st-n">${e(t.n)}</p>
        <h2 class="st-h" id="st-h-${t.n}">${t.name}</h2>
        <p class="dim">${t.hours}${h.stages[n]?`. No. 198 took ${r(h.stages[n])} hours.`:``}</p>
        <p class="st-line">${t.line}</p>
        <p class="dim">${t.detail}</p>
      </div>
      <div class="st-plates">
        ${i.map((e,r)=>d(e,{no:`${t.n}.${r+1}`,cap:m[n][r],group:`stage-`+t.n,cls:`stp-`+r%3,size:`(max-width: 900px) 100vw, 58vw`})).join(``)}
      </div>
    </section>`}).join(``)}
  </div>

  <section class="wrap p-end">
    <div class="sec-head" data-rv><p>After the sixth stage</p><p class="dim">The logbook goes home with the car</p></div>
    <div class="p-end-grid" data-rv>
      <p class="display">${r(p.partsPerCar)}</p>
      <div>
        <p>Parts logged on a typical car, each with a number, a photograph and a line for every time it was touched. At the end of the rebuild the log is bound into a book and handed over with the keys.</p>
        <p class="links"><a class="link arrow" href="builds.html">See the finished lots</a><a class="link arrow" href="journal.html?i=5">How the parts log works</a></p>
      </div>
    </div>
  </section>`;var _=f(`#p-prog`),v=(t,n)=>{let i=o.process[t];f(`#p-prog-t`).textContent=`Stage ${e(i.n)} of 06, ${i.name}`;let a=Math.round((g[t]-h.stages[t]+h.stages[t]*n)/10)*10;f(`#p-prog-h`).textContent=`${r(Math.min(a,h.hours))} of ${r(h.hours)} hours`,f(`#p-prog-i`).style.transform=`scaleX(${(t+n)/6})`};l(`.st`).forEach(e=>{let n=+e.dataset.i;t.create({trigger:e,start:`top 60%`,end:`bottom 60%`,onUpdate:e=>v(n,e.progress),onToggle:e=>e.isActive&&v(n,e.progress)})}),t.create({trigger:`.stages-wrap`,start:`top 70%`,end:`bottom 50%`,onToggle:e=>_.classList.toggle(`on`,e.isActive)}),a||l(`.st-n`).forEach(e=>n.fromTo(e,{yPercent:30,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:1.2,ease:`ios`,scrollTrigger:{trigger:e,start:`top 85%`}})),u(f(`#main`));