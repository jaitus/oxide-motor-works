import{C as e,S as t,f as n,g as r,h as i,i as a,o,p as s,r as c,x as l}from"./shell-CJ7LUWwM.js";import{n as u}from"./media-BFKBbP8H.js";var d=document.getElementById(`main`),f=l.process,p=[{key:`found-sedan2`,cap:`Found`,text:`Forty winters in a wood. No glass, no wheels, no engine.`},{key:`bmw-remains`,cap:`Stripped`,text:`Down to bare metal and primer. Everything else is bagged and logged.`},{key:`packard`,cap:`Returned`,text:`No. 198, 3,420 hours later. 61% of the body is original steel.`}];d.innerHTML=`
  <header class="hero">
    <div class="hero__bg"><span class="ph">${i(`sparks`,{full:!0,eager:!0,sizes:`100vw`})}</span></div>
    <div class="wrap">
      <h1 data-r>Six stages. About ${s(l.brand.avgHours)} hours.</h1>
      <p class="lede" data-r>Every car goes through the same six stages in the same order, one car on the floor at a time. Nothing is skipped because a car is rare, and nothing is rushed because it is not.</p>
    </div>
  </header>

  <section class="morph" aria-label="One car, three states">
    <div class="morph__pin">
      <div class="morph__frames">
        ${p.map((e,t)=>`<figure class="morph__f" style="--i:${t}"><span class="ph${t<2?` ph--dead`:``}">${i(e.key,{sizes:`100vw`,full:!0})}</span></figure>`).join(``)}
      </div>
      <div class="morph__txt wrap">
        ${p.map((e,t)=>`<div class="morph__t" style="--i:${t}"><p class="tag">${e.cap}</p><p class="morph__line">${e.text}</p></div>`).join(``)}
      </div>
      <ol class="morph__dots" aria-hidden="true">${p.map(()=>`<li></li>`).join(``)}</ol>
    </div>
  </section>

  <nav class="prail" aria-label="Stages">
    <ol>${f.map(e=>`<li><a href="#stage-${e.n}" data-n="${e.n}"><span class="num">${e.n}</span> ${e.name}</a></li>`).join(``)}</ol>
  </nav>

  <div class="stages-wrap">
  ${f.map(e=>{let[t,...i]=[...e.photos,...u[e.n]||[]].filter((e,t,n)=>n.indexOf(e)===t);return`
    <section class="stage" id="stage-${e.n}" data-n="${e.n}">
      <div class="stage__txt">
        <p class="stage__num num" aria-hidden="true">${e.n}</p>
        <h2 class="stage__name">${e.name}</h2>
        <p class="stage__line">${n(e.line)}</p>
        <p class="stage__detail">${n(e.detail)}</p>
        <p class="stage__hours"><span class="num">${e.hours.replace(`–`,` to `)}</span> per car</p>
      </div>
      <div class="stage__ph">
        <figure class="stage__main" data-r>${r(t,`s${e.n}`,{caption:`${e.name}. ${e.line}`,sizes:`(min-width: 1000px) 55vw, 100vw`,cls:e.n<=2?`ph--dead`:``})}</figure>
        <div class="stage__more">
          ${i.map((t,n)=>`<figure data-r data-speed="${n%2?.14:-.06}">${r(t,`s${e.n}`,{caption:e.name,sizes:`(min-width: 1000px) 27vw, 50vw`,cls:e.n<=1?`ph--dead`:``})}</figure>`).join(``)}
        </div>
      </div>
    </section>`}).join(``)}
  </div>

  <section class="sec wrap ptotal">
    <div class="sec__head" data-r>
      <h2>Where the hours go.</h2>
      <p>A typical rebuild, start to finish. Metal is always the longest stage, because it is the one we refuse to shortcut.</p>
    </div>
    <ol class="ptotal__list">
      ${f.map(e=>{let t=e.hours.replace(/,/g,``).match(/\d+/g).map(Number),n=/day/.test(e.hours)?t[t.length-1]*10:t[t.length-1];return`<li data-r><span class="ptotal__name">${e.name}</span><span class="ptotal__bar"><i style="--w:${n/1400*100}%"></i></span><span class="ptotal__h">${e.hours}</span></li>`}).join(``)}
    </ol>
    <p class="ptotal__foot" data-r>Then every car leaves with a bound logbook of its rebuild. <a class="ul" href="builds.html">See the finished builds</a></p>
  </section>
`,o({active:`process`});var m=document.querySelectorAll(`.prail a`),h=e=>m.forEach(t=>t.classList.toggle(`is-on`,t.dataset.n===String(e)));if(document.querySelectorAll(`.stage`).forEach(e=>{t.create({trigger:e,start:`top 55%`,end:`bottom 55%`,onToggle:t=>t.isActive&&h(e.dataset.n)})}),t.create({trigger:`.stages-wrap`,start:`top 80%`,end:`bottom 40%`,onToggle:e=>document.querySelector(`.prail`).classList.toggle(`is-on`,e.isActive)}),c)document.querySelector(`.ptotal`).classList.add(`is-on`),document.querySelector(`.morph`).classList.add(`is-static`);else{let n=e.utils.toArray(`.morph__f`),r=e.utils.toArray(`.morph__t`),i=e.utils.toArray(`.morph__dots li`);e.set(n.slice(1),{opacity:0}),e.set(r.slice(1),{opacity:0,y:24});let a=e.timeline({scrollTrigger:{trigger:`.morph`,start:`top top`,end:`+=220%`,pin:`.morph__pin`,scrub:.6,onUpdate:e=>{let t=Math.min(2,Math.floor(e.progress*2.999));i.forEach((e,n)=>e.classList.toggle(`is-on`,n===t))}}});[1,2].forEach(e=>{a.to(n[e-1].querySelector(`img`),{scale:1.08,duration:1},e-1).to(n[e],{opacity:1,duration:.5},e-.5).to(r[e-1],{opacity:0,y:-24,duration:.3},e-.5).to(r[e],{opacity:1,y:0,duration:.3},e-.3)}),a.to(n[2].querySelector(`img`),{scale:1.06,duration:1},2),document.querySelectorAll(`.stage`).forEach(t=>{e.fromTo(t.querySelector(`.stage__num`),{yPercent:30,opacity:.2},{yPercent:-10,opacity:1,ease:`none`,scrollTrigger:{trigger:t,start:`top bottom`,end:`top 30%`,scrub:!0}}),window.innerWidth>=1e3&&t.querySelectorAll(`[data-speed]`).forEach(n=>{e.to(n,{yPercent:Number(n.dataset.speed)*-100,ease:`none`,scrollTrigger:{trigger:t,start:`top bottom`,end:`bottom top`,scrub:!0}})})}),t.create({trigger:`.ptotal`,start:`top 75%`,once:!0,onEnter:()=>document.querySelector(`.ptotal`).classList.add(`is-on`)})}a(),t.refresh();