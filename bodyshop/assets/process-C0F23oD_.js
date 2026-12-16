import{A as e,C as t,O as n,S as r,a as i,b as a,m as o,n as s,o as c,r as l,s as u,t as d,y as f}from"./shell-BivTHgtk.js";import{a as p,r as m,t as h}from"./ui-CuHiHxXW.js";l();var g=document.getElementById(`main`),_=u[244],v={1:[[`Survey on site, Wyoming`,`CR`,6,`done`],[`Photograph in place, 212 frames`,`CR`,3,`done`],[`Winch onto flatbed`,`CR`,8,`done`],[`Weigh in: 1,200 kg`,`AP`,1,`done`]],2:[[`Interior out, seats bagged`,`DR`,22,`done`],[`Engine and gearbox out`,`TW`,31,`done`],[`Log 4,612 parts`,`AP`,64,`done`],[`Shell onto the jig`,`RO`,12,`done`],[`Media blast the shell`,`RO`,47,`done`]],3:[[`Cut out floor pans`,`RO`,40,`live`],[`Make bucks for new floors`,`RO`,60,`live`],[`Sills, both sides`,`RO`,120,`queued`],[`Boot floor and spare well`,`RO`,90,`queued`]],4:[[`Crack test the block`,`TW`,6,`queued`],[`Measure crank and bores`,`TW`,14,`queued`],[`Brake drums to tolerance`,`TW`,18,`queued`]],5:[[`Find original paint under trim`,`LM`,4,`queued`],[`Seat frames, re-spring`,`DR`,30,`queued`],[`Chrome off to the plater`,`LM`,8,`queued`]],6:[[`Road miles: 200`,`TW`,30,`queued`],[`Bind the build book`,`AP`,10,`queued`]]},y={RO:`Ruth Okafor`,TW:`Tomasz Wierzba`,LM:`Lena Moreau`,DR:`Dev Ramakrishnan`,CR:`Callum Reid`,AP:`Ana Lucía Prado`},b={1:[`wreck_028`,`wreck_029`,`wreck_031`,`wreck_032`,`wreck_034`,`wreck_023`],2:[`wreck_003`,`wreck_004`,`wreck_026`],3:[`work_016`,`wreck_041`],4:[`work_020`,`work_033`,`work_038`],5:[`detail_020`,`detail_030`,`detail_034`],6:[`done_041`,`done_066`,`olds`]},x={1:`Recovery is the cheapest stage and the one that decides everything after it. A car dragged out carelessly loses panels it had kept for forty years.`,2:`Nothing is thrown away during the strip. A rotten panel is still the best drawing of the panel that replaces it.`,3:`This is where most of the hours go. We would rather spend a week saving a wing than a day replacing it.`,4:`Every engine is run on the stand before it goes back in the car. If it fails there, it comes apart again.`,5:`The colour is matched to paint we find where the sun never reached: under the trim, behind the dash, inside the door.`,6:`Two hundred miles, at least half of them in the rain. Then the car goes home on a covered truck with its book.`},S=Object.values(v).flat(),C=S.filter(e=>e[3]===`live`).length,w=S.filter(e=>e[3]===`done`).length;g.innerHTML=`
  ${m({tone:``,meta:[`Job board`,`No. 244 ${_.model}`,`Read ${p()}`],title:`Process`,lede:`Six stages, every car, in that order. This is the board on the workshop wall for the car on the bench now, then each stage in full.`,stats:[[`Tickets done`,w,w],[`In progress`,C,C],[`Queued`,S.length-w-C,S.length-w-C]]})}
  <section class="jb on-ink" aria-labelledby="jb-title">
    <div class="jb-head">
      <h2 class="mono" id="jb-title"><span class="led"></span> Board for No. 244, ${f(_.model)}, ${_.year}</h2>
      <p class="mono jb-swipe only-s">Swipe across the board</p>
    </div>
    <div class="jb-scroll" tabindex="0" aria-label="Job board columns">
      <div class="jb-cols">
        ${o.map(e=>{let t=v[e.n],n=t.every(e=>e[3]===`done`)?`done`:t.some(e=>e[3]===`live`)?`live`:`queued`;return`<div class="jb-col st-${n}">
            <a class="jb-colhead" href="#stage-${e.n}"><span class="jb-n">${String(e.n).padStart(2,`0`)}</span><b>${e.name}</b><span class="mono">${n===`done`?`Complete`:n===`live`?`In progress`:`Queued`}</span></a>
            <ul class="jb-cards">
              ${t.map(([e,t,n,r])=>`<li class="jb-card c-${r}"><span class="jb-t">${f(e)}</span><span class="jb-meta mono"><abbr title="${y[t]}">${t}</abbr><span>${n} h</span><span class="jb-st">${r===`done`?`Done`:r===`live`?`Live`:`Queued`}</span></span></li>`).join(``)}
            </ul>
          </div>`}).join(``)}
      </div>
    </div>
  </section>

  <nav class="rail" aria-label="Stages">
    ${o.map(e=>`<a href="#stage-${e.n}" data-rail="${e.n}"><span>${String(e.n).padStart(2,`0`)}</span><b>${e.name}</b></a>`).join(``)}
  </nav>

  ${o.map((e,n)=>`
  <section class="stg ${n%2?`alt`:``}" id="stage-${e.n}" aria-labelledby="stg-${e.n}">
    <div class="stg-text">
      <div class="stg-sticky">
        <p class="stg-num" aria-hidden="true">${String(e.n).padStart(2,`0`)}</p>
        <h2 class="stg-name" id="stg-${e.n}">${e.name}</h2>
        <p class="stg-line">${f(e.line)}</p>
        <div class="copy"><p>${f(e.detail)}</p><p>${f(x[e.n])}</p></div>
        <dl class="stg-dl mono">
          <div><dt>Typical hours</dt><dd>${e.hours}</dd></div>
          <div><dt>No. 244</dt><dd>${_.stages[n].state===`done`?`Complete, ${a(_.stages[n].h)} h`:_.stages[n].state===`next`?`Next, under way`:`Queued`}</dd></div>
        </dl>
        <div class="stg-meter" aria-hidden="true"><i></i></div>
      </div>
    </div>
    <div class="stg-photos">
      ${e.photos.map((n,i)=>`<button type="button" class="ph-frame sp sp${i}" ${t(`stage`+e.n,n,`${e.name}: photo ${i+1}`)}>${r(n,{size:i===0?`full`:`sm`,alt:`${e.name}, photo ${i+1}`})}<figcaption>${String(e.n).padStart(2,`0`)}.${i+1}</figcaption></button>`).join(``)}
      <div class="sp-strip">
        ${b[e.n].map((n,i)=>`<button type="button" class="ph-frame" ${t(`stage`+e.n,n,`${e.name}: from the archive, photo ${i+1}`)}>${r(n,{alt:`${e.name}, archive photo ${i+1}`})}</button>`).join(``)}
      </div>
    </div>
  </section>`).join(``)}

  <section class="cta-band" aria-labelledby="pc-title">
    <h2 class="d-l" id="pc-title" data-split>Stage one starts with you</h2>
    <p class="lede">Every car on this board began with someone telling us where a wreck was sitting.</p>
    <div class="cta-btns">${h(`./sell.html`,`Sell us your wreck`,`dark`)} ${h(`./build.html?no=244`,`Follow No. 244`,`dark`)}</div>
  </section>`;var T=[...document.querySelectorAll(`.rail a`)];o.forEach(t=>{let r=document.getElementById(`stage-${t.n}`);n.create({trigger:r,start:`top 50%`,end:`bottom 50%`,onToggle:e=>{e.isActive&&T.forEach(e=>e.classList.toggle(`on`,e.dataset.rail==t.n))}}),i||(e.fromTo(r.querySelector(`.stg-meter i`),{scaleX:0},{scaleX:1,ease:`none`,transformOrigin:`left`,scrollTrigger:{trigger:r,start:`top 70%`,end:`bottom 60%`,scrub:!0}}),e.fromTo(r.querySelector(`.stg-num`),{yPercent:30},{yPercent:-20,ease:`none`,scrollTrigger:{trigger:r,start:`top bottom`,end:`bottom top`,scrub:!0}}),r.querySelectorAll(`.sp`).forEach((t,n)=>{e.fromTo(t,{clipPath:`inset(18% 0 18% 0)`},{clipPath:`inset(0% 0 0% 0)`,ease:`none`,scrollTrigger:{trigger:t,start:`top 95%`,end:`top 45%`,scrub:!0}}),e.fromTo(t.querySelector(`img`),{scale:1.25},{scale:1,ease:`none`,scrollTrigger:{trigger:t,start:`top bottom`,end:`bottom top`,scrub:!0}})}))}),i||e.from(`.jb-card`,{y:24,opacity:0,duration:.6,ease:`expo.out`,stagger:.03,scrollTrigger:{trigger:`.jb`,start:`top 80%`,once:!0}}),s(),d(),c();