import{S as e,a as t,f as n,h as r,i,n as a,o,r as s,s as c,u as l,x as u}from"./shell-u8G78YD-.js";var d=[16,160,1150,650,750,40],f=d.reduce((e,t)=>e+t,0),p=[`paper`,`ink`,`red`,`paper`,`ink`,`red`],m=[`m-circle`,`m-bars`,`m-quarter`,`m-semi`,`m-arch`,`m-diamond`],h=[`wreck_031`,`work_016`,`wreck_032`,`detail_032`,`detail_034`,`done_135`],g=[`Another field, another recovery.`,`A hand roller from the metal shop.`,`Waiting its turn in the yard.`,`A wheel, rebuilt spoke by spoke.`,`Dash and trim, back together.`,`A delivered car on its first long run.`],_=`
<div class="pchart" role="img" aria-label="Where the hours go: metal work takes the most, about 1,150 hours, then paint and trim about 750, mechanical about 650, strip about 160, recovery and return a few days each.">
  ${r.map((e,t)=>`<div class="pchart__seg pchart__seg--${t}" style="--w:${d[t]/f*100}">
        <span class="pchart__bar"></span>
        <span class="pchart__l"><b>${e.n}</b> ${e.name}<small>${l(e.hours)}</small></span>
      </div>`).join(``)}
</div>`,v=r.map((e,t)=>{let[n,r,o]=e.photos;return`
  <section class="stg ${p[t]===`paper`?``:p[t]}" id="stage-${e.n}" aria-labelledby="stg-h-${e.n}">
    ${a(12)}
    <div class="g stg__g">
      <div class="stg__t">
        <p class="stg__n" aria-hidden="true">${e.n}</p>
        <h2 class="stg__h" id="stg-h-${e.n}"><span class="vh">Stage ${e.n}: </span>${e.name}</h2>
        <p class="stg__line">${l(e.line)}</p>
        <p class="stg__detail">${l(e.detail)}</p>
        <dl class="mini stg__dl">
          <div><dt>Time</dt><dd>${l(e.hours)}</dd></div>
          <div><dt>Share of the work</dt><dd>About ${Math.max(1,Math.round(d[t]/f*100))}%</dd></div>
        </dl>
      </div>
      <div class="stg__pics">
        <span class="stg__main ${m[t]}">${i(n,{sm:!1,alt:`${e.name}: ${e.line}`,lb:`process`,cap:`Stage ${e.n}, ${e.name}. ${e.line}`})}</span>
        <span class="stg__sub stg__sub--1">${i(r,{alt:`${e.name}, in the workshop`,lb:`process`,cap:`Stage ${e.n}, ${e.name}.`})}</span>
        <span class="stg__sub stg__sub--2">${i(o,{alt:`${e.name}, close up`,lb:`process`,cap:`Stage ${e.n}, ${e.name}.`})}</span>
        <span class="stg__sub stg__sub--3">${i(h[t],{alt:g[t],lb:`process`,cap:g[t]})}</span>
      </div>
    </div>
  </section>`}).join(``),y=`
<section class="ph prh">
  ${a(12)}
  <div class="g">
    <h1 class="ph__h" style="--s:1/10">Six stages<span class="tred">.</span><br>${n(c.avgHours)} hours.</h1>
    <p class="ph__p" style="--s:10/13">From the winch truck to the logbook. Nothing is sent out except the plating, and every stage is photographed.</p>
  </div>
  <div class="g"><div style="--s:1/13">${_}</div></div>
</section>
<nav class="prog" aria-label="Stages">
  <ol>${r.map(e=>`<li><a href="#stage-${e.n}"><span>${e.n}</span><em>${e.name}</em></a></li>`).join(``)}</ol>
</nav>
${v}
<section class="sec pend ink">
  ${a(12)}
  <div class="g">
    <h2 class="h2" style="--s:1/9" data-split>Then it goes home with its book.</h2>
    <p class="lead" style="--s:9/13" data-reveal>Every car leaves with a bound book of the photographs and log entries from its rebuild. See them all on the builds page.</p>
    <p style="--s:1/13" class="pend__ctas" data-reveal><a class="btn btn--red" href="builds.html">See the builds</a><a class="btn btn--line-w" href="journal.html?i=5">How the parts log works</a></p>
  </div>
</section>`;s(`process`,y),t(()=>{let t=[...document.querySelectorAll(`.prog a`)];if(document.querySelectorAll(`.stg`).forEach((e,n)=>{u.create({trigger:e,start:`top 55%`,end:`bottom 55%`,refreshPriority:-1,onToggle:e=>e.isActive&&t.forEach((e,t)=>e.classList.toggle(`is-on`,t===n))})}),u.create({trigger:`.stg`,endTrigger:`#stage-6`,start:`top 80%`,end:`bottom 40%`,refreshPriority:-1,toggleClass:{targets:`.prog`,className:`is-shown`}}),o)return;e.from(`.pchart__bar`,{scaleX:0,transformOrigin:`0 50%`,duration:1.2,ease:`power3.inOut`,stagger:.08,delay:.3});let n=e.matchMedia();n.add(`(min-width: 900px)`,()=>{document.querySelectorAll(`.stg`).forEach(t=>{e.timeline({defaults:{ease:`none`},scrollTrigger:{trigger:t,start:`top top`,end:`+=90%`,pin:!0,scrub:.6,anticipatePin:1}}).from(t.querySelector(`.stg__n`),{yPercent:45,duration:1},0).from(t.querySelector(`.stg__main`),{scale:.55,duration:1},0).from(t.querySelector(`.stg__sub--1`),{clipPath:`inset(0 0 100% 0)`,duration:.6},.2).from(t.querySelector(`.stg__sub--2`),{clipPath:`inset(100% 0 0 0)`,duration:.6},.35).from(t.querySelector(`.stg__sub--3`),{clipPath:`inset(0 100% 0 0)`,duration:.6},.5).from(t.querySelectorAll(`.stg__line, .stg__detail, .stg__dl`),{opacity:0,y:30,stagger:.12,duration:.4},.3)})}),n.add(`(max-width: 899px)`,()=>{document.querySelectorAll(`.stg`).forEach(t=>{e.from(t.querySelector(`.stg__main`),{scale:.6,ease:`none`,scrollTrigger:{trigger:t.querySelector(`.stg__main`),start:`top 95%`,end:`center 55%`,scrub:.5}}),e.from(t.querySelector(`.stg__n`),{yPercent:40,ease:`none`,scrollTrigger:{trigger:t,start:`top 90%`,end:`top 30%`,scrub:.5}}),e.from(t.querySelectorAll(`.stg__sub`),{clipPath:`inset(0 0 100% 0)`,duration:.9,ease:`power3.inOut`,stagger:.1,scrollTrigger:{trigger:t.querySelector(`.stg__sub--1`),start:`top 90%`,once:!0}})})})});