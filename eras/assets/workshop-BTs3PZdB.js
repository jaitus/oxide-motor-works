import{D as e,_ as t,c as n,d as r,f as i,i as a,l as o,n as s,s as c,u as l,v as u,w as d,y as f}from"./core-Q2bb0Y_c.js";/* empty css              */var p=d.brand,m={detail_001:`A 1912 headlamp, brass and glass.`,detail_002:`The same lamp from the side.`,detail_004:`An auxiliary lamp off a 1948 Buick.`,detail_005:`Headlamp, chrome ring and lens.`,detail_006:`Headlamp on a 1940 Austin Sheerline.`,detail_010:`A 1906 lamp, still lighting.`,detail_012:`Side lamp on a 1923 Rolls-Royce.`,detail_013:`Turquoise paint, original under the trim.`,detail_020:`A Spitfire cabin, mid trim.`,detail_027:`Badge and grille, re-plated.`,detail_030:`A white TR, front three-quarter.`,detail_032:`Wire wheel and wing, Rolls-Royce.`,detail_034:`TR4 instruments.`,detail_017:`A Peugeot 404, chrome and cream.`,wirewheel:`Wire wheel, spoke by spoke.`,work_043:`Mascot, re-plated in-house.`,work_020:`A cast wheel waiting for the press.`};document.getElementById(`main`).innerHTML=`
  <header class="wsh">
    <div class="wrap wsh__in">
      <h1 class="phead__t">Workshop</h1>
      <p class="wsh__lede">${c(p.address)}. Six people, two lifts, one English wheel and a jig that will straighten a chassis to a millimetre. ${c(p.hours)}.</p>
    </div>
    <figure class="wsh__ph">${l(`workshop`,{alt:`Inside the Oxide workshop, a car on stands under the lights`,eager:!0,full:!0,sizes:`100vw`})}</figure>
  </header>

  <section class="section wrap wsintro">
    <p class="wsintro__big" data-reveal>Ruth Okafor opened Oxide in ${p.founded} in a single lock-up with one welder. The idea was simple: buy the cars everyone else had given up on, pay a fair price by weight, and rebuild them properly, one at a time. ${n(p.carsRebuilt)} cars later, the idea has not changed.</p>
  </section>

  <section class="hist" data-era="30s">
    <div class="hist__rays" aria-hidden="true"></div>
    <div class="wrap">
      <header class="hist__head">
        <p class="hist__k">Chapter zero, 1920 to 1925</p>
        <h2 class="hist__t">Before us</h2>
        <p class="hist__p">Before cars came off lines, they came out of sheds. Coachbuilders shaped bodies over wooden bucks, mechanics rebuilt engines wherever the car stopped, and every car was a little different from the next. That is the way of working we copy. These photographs are a hundred years old; the methods in them are the ones we use on Monday morning.</p>
      </header>
      <div class="hist__grid">
        ${u.history.map((e,t)=>`<figure class="hist__f hist__f--${t}">${l(e,{alt:f[e],sizes:`(max-width: 760px) 100vw, 40vw`,lb:`history`,cap:f[e]})}<figcaption>${c(f[e])}</figcaption></figure>`).join(``)}
      </div>
    </div>
  </section>

  <section class="section team wrap">
    <div class="shead"><h2>Six pairs<br>of hands</h2><p>They would rather you looked at the work than at them. Each of them owns one part of every rebuild, start to finish.</p></div>
    <ol class="team__list">
      ${d.team.map((e,t)=>`
      <li class="tm8" data-reveal>
        <span class="tm8__n">0${t+1}</span>
        <h3 class="tm8__name">${c(e.name)}</h3>
        <p class="tm8__role">${c(e.role)}</p>
        <p class="tm8__line">${c(e.line)}</p>
        <span class="tm8__ph">${l(u.team[t],{alt:f[u.team[t]]||`${e.role} at work`,sizes:`(max-width: 760px) 40vw, 16vw`})}</span>
      </li>`).join(``)}
    </ol>
  </section>

  <section class="nums nums--ws" data-era="now">
    <div class="wrap nums__grid" data-reveal-stagger>
      <div><b>${p.founded}</b><span>the year Ruth rented the first lock-up</span></div>
      <div><b>${n(p.carsRebuilt)}</b><span>cars rebuilt and delivered</span></div>
      <div><b>${n(p.partsPerCar)}</b><span>parts logged per car, on average</span></div>
      <div><b>14</b><span>coats of paint, flatted by hand between each</span></div>
    </div>
  </section>

  <section class="section wrap closeup">
    <div class="shead"><h2>Up close</h2><p>Lamps, badges, wheels and trim from the bench and from the cars that taught us. Every piece here has been through someone's hands in this building.</p></div>
    <div class="closeup__grid">
      ${u.details.map((e,t)=>`<figure class="closeup__f closeup__f--${t%5}">${l(e,{alt:m[e]||`A detail from the bench`,sizes:`(max-width: 760px) 50vw, 25vw`,lb:`closeup`,cap:m[e]||``})}</figure>`).join(``)}
    </div>
  </section>

  <section class="section quotes quotes--ws">
    <div class="wrap">
      <div class="shead"><h2>Owners and<br>sellers</h2><p>The people who sold us their wrecks, and the people who drove them away.</p></div>
      <div class="quotes__list">
        ${d.testimonials.map(e=>{let t=Number((e.who.match(/No\. (\d+)/)||[])[1]),n=a(t);return`<figure class="quote" data-reveal>
            <span class="quote__ph">${l(n?o(n):`workshop`,{alt:``,sizes:`(max-width: 760px) 40vw, 18vw`})}</span>
            <blockquote>${c(e.quote)}</blockquote>
            <figcaption>${n?`<a href="${s(n)}">${c(e.who)}</a>`:c(e.who)}</figcaption>
          </figure>`}).join(``)}
      </div>
    </div>
  </section>

  <section class="cta2" data-era="now">
    <a class="cta2__half" href="./visit.html">
      ${l(`work_044`,{alt:`A maroon saloon on the ramp in a small workshop`,sizes:`(max-width: 760px) 100vw, 50vw`})}
      <span class="cta2__t">Come and see</span>
      <span class="cta2__d">${c(p.visits)}. Wear boots.</span>
    </a>
    <a class="cta2__half" href="./process.html">
      ${l(`work_037`,{alt:`Engine parts laid out on a bench`,sizes:`(max-width: 760px) 100vw, 50vw`})}
      <span class="cta2__t">How we work</span>
      <span class="cta2__d">The six stages, from winch to logbook.</span>
    </a>
  </section>`,i({page:`workshop.html`}),r(),t||(e.from(`.wsh__ph`,{clipPath:`inset(30% 8% 0 8%)`,duration:1.6,ease:`expo.inOut`}),document.querySelectorAll(`.hist__f`).forEach((t,n)=>e.from(t,{y:80,opacity:0,duration:1.2,ease:`expo.out`,delay:n%2*.1,scrollTrigger:{trigger:t,start:`top 90%`,once:!0}})),document.querySelectorAll(`.closeup__f`).forEach(t=>e.from(t,{scale:.92,opacity:0,duration:1,ease:`expo.out`,scrollTrigger:{trigger:t,start:`top 94%`,once:!0}})));