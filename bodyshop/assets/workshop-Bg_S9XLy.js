import{A as e,C as t,S as n,a as r,l as i,n as a,o,r as s,s as c,t as l,y as u}from"./shell-BivTHgtk.js";/* empty css             */import{a as d,r as f,t as p}from"./ui-CuHiHxXW.js";s();var m=document.getElementById(`main`),h=[{photo:`work_051`,bay:`Bay B, metal`,since:2009,on:`No. 244 floor pans`,hours:1904,shift:`07:00`},{photo:`work_037`,bay:`Bay C, engines`,since:2012,on:`No. 244 block, crack test`,hours:1822,shift:`07:00`},{photo:`workshop`,bay:`Paint booth`,since:2014,on:`Paint samples, No. 244`,hours:1640,shift:`08:00`},{photo:`detail_016`,bay:`Trim room`,since:2016,on:`Seat frames, No. 244`,hours:1712,shift:`08:00`},{photo:`wreck_027`,bay:`Yard and truck`,since:2018,on:`Survey, two barns in Kent`,hours:1488,shift:`06:00`},{photo:`work_038`,bay:`Parts store`,since:2015,on:`Logging 4,612 parts, No. 244`,hours:1790,shift:`07:30`}];m.innerHTML=`
  ${f({tone:`ink`,meta:[`Staff roster`,`Unit 4, Old Tannery Yard`,`Read ${d()}`],title:`Work<br>shop`,lede:`Six people, one bench and one car at a time. Nobody here specialises in one make. Everyone here specialises in cars that other people gave up on.`,stats:[[`On site`,6,6],[`Founded`,2009,null],[`Cars out`,212,212]]})}
  <section class="roster light" aria-labelledby="roster-title">
    <div class="sh"><p class="sh-no">Clocked in today</p><h2 class="d-l" id="roster-title" data-split>The roster</h2><p class="lede">There are no portraits. Here is what each of us is holding when you walk in.</p></div>
    <ol class="ro-list">
      ${i.team.map((e,r)=>{let i=h[r];return`<li class="ro">
          <span class="ro-badge mono">Badge ${String(r+1).padStart(2,`0`)}</span>
          <button type="button" class="ro-img ph-frame" ${t(`roster`,i.photo,`${e.name}, ${e.role.toLowerCase()}`)}>${n(i.photo,{alt:`${e.role}: ${e.name}'s part of the workshop`})}</button>
          <div class="ro-who">
            <h3 class="ro-name">${u(e.name)}</h3>
            <p class="ro-role mono">${u(e.role)}</p>
            <p class="ro-line">${u(e.line)}</p>
          </div>
          <dl class="ro-card mono">
            <div><dt>In at</dt><dd>${i.shift}</dd></div>
            <div><dt>Station</dt><dd>${i.bay}</dd></div>
            <div><dt>Since</dt><dd>${i.since}</dd></div>
            <div><dt>On now</dt><dd>${i.on}</dd></div>
            <div><dt>Hours this year</dt><dd>${i.hours.toLocaleString(`en-GB`)}</dd></div>
          </dl>
        </li>`}).join(``)}
    </ol>
  </section>

  <section class="hist on-ink" aria-labelledby="hist-title">
    <div class="sh"><p class="sh-no">Why we do this</p><h2 class="d-l" id="hist-title" data-split>A hundred years of hands</h2>
      <div class="copy"><p>Cars like these were built by people standing at benches with hammers, files and an eye for a line. The photographs below are from the 1920s: mechanics in the desert, coachbuilders at the Paris concours, a racing crew at Tacoma.</p><p>Nothing we do is new. We just refuse to let it stop.</p></div></div>
    <div class="arch">
      ${i.history_bw.map((e,r)=>`<button type="button" class="ph-frame a${r}" ${t(`arch`,e,`Archive photograph, 1920s, ${r+1} of 6`)}>${n(e,{size:r<2?`full`:`sm`,alt:`Archive photograph from the 1920s, ${r+1}`})}<figcaption>Archive ${String(r+1).padStart(2,`0`)}</figcaption></button>`).join(``)}
    </div>
    <ol class="tline">
      ${[[`2009`,`One lock-up, one welder`,`Ruth Okafor buys a 1954 Oldsmobile for its weight in scrap and spends fourteen months rebuilding it in a rented lock-up. It becomes No. 001.`,`olds`],[`2012`,`Engines in-house`,`Tomasz Wierzba joins. From here on every engine is rebuilt on our own bench, from the bare castings.`,`work_039`],[`2015`,`Old Tannery Yard`,`We move into Unit 4 and start the parts log: every part numbered, photographed and timed.`,`work_001`],[`2019`,`The hundredth car`,`No. 100 leaves the yard. The commission list passes a year for the first time.`,`work_002`],[`2024`,`No. 198`,`The Packard comes out of the woods in two pieces and leaves 3,420 hours later. It becomes the car we show people first.`,`work_040`],[`2026`,`No. 244 on the bench`,`The 212th car is delivered in the spring. The Studebaker comes in off a fence line in Wyoming.`,`work_041`]].map(([e,r,i,a])=>`<li data-rv>
        <span class="tl-y">${e}</span>
        <div><h3>${r}</h3><p>${i}</p></div>
        <button type="button" class="ph-frame" ${t(`tline`,a,`${e}: ${r}`)}>${n(a,{alt:`${e}, ${r}`})}</button>
      </li>`).join(``)}
    </ol>
  </section>

  <section class="numbers" aria-labelledby="wn-title">
    <h2 class="sr-only" id="wn-title">In numbers</h2>
    <div class="num-grid">
      <div class="num"><b data-count="212">212</b><span>Cars rebuilt since 2009</span></div>
      <div class="num"><b data-count="3100">3,100</b><span>Average hours on each one</span></div>
      <div class="num"><b data-count="4800">4,800</b><span>Parts numbered per car</span></div>
      <div class="num"><b data-count="62" data-suf="%">62%</b><span>Original body steel kept, on average</span></div>
      <div class="num"><b data-count="6">6</b><span>People, one bench</span></div>
      <div class="num"><b data-count="1">1</b><span>Car at a time, always</span></div>
    </div>
  </section>

  <section class="quotes" aria-labelledby="wq-title">
    <div class="sh"><p class="sh-no">Sign-off sheets</p><h2 class="d-l" id="wq-title" data-split>In their words</h2></div>
    <div class="q-grid">
      ${i.testimonials.map((e,t)=>{let r=parseInt(e.who.match(/No\. (\d+)/)?.[1],10),i=c[r];return`<figure class="q" data-rv><div class="q-img">${n(i.before[0],{alt:`${i.model} as found`})}</div><blockquote>${u(e.quote)}</blockquote><figcaption><span class="mono">Sheet ${String(t+1).padStart(2,`0`)}</span><a href="./build.html?no=${r}">${u(e.who)}</a></figcaption></figure>`}).join(``)}
    </div>
  </section>

  <section class="cta-band" aria-labelledby="wc-title">
    <h2 class="d-l" id="wc-title" data-split>Come and see the bench</h2>
    <p class="lede">Visits are by appointment, Monday to Saturday. Wear boots.</p>
    <div class="cta-btns">${p(`./visit.html`,`Plan a visit`,`dark`)} ${p(`./process.html`,`How we work`,`dark`)}</div>
  </section>`,r||(e.utils.toArray(`.ro`).forEach(t=>e.from(t,{y:50,opacity:0,duration:.8,ease:`expo.out`,scrollTrigger:{trigger:t,start:`top 90%`,once:!0}})),e.utils.toArray(`.arch .ph-frame`).forEach((t,n)=>e.fromTo(t.querySelector(`img`),{yPercent:-6},{yPercent:6,ease:`none`,scrollTrigger:{trigger:t,start:`top bottom`,end:`bottom top`,scrub:!0}}))),a(),l(),o();