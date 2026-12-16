import{D as e,E as t,_ as n,c as r,d as i,f as a,l as o,n as s,r as c,s as l,u,v as d,w as f,y as p}from"./core-Q2bb0Y_c.js";/* empty css              */var m=f.process,h=[16,160,1150,650,750,40],g=h.reduce((e,t)=>e+t,0);document.getElementById(`main`).innerHTML=`
  <header class="prh" data-dark-hero>
    <figure class="prh__ph">${u(d.processHero,{alt:`Sparks from a cutting wheel in a dark workshop`,eager:!0,full:!0,sizes:`100vw`})}</figure>
    <div class="prh__in wrap">
      <h1 class="phead__t">Process</h1>
      <p class="prh__lede">Six stages, in the same order every time, whatever the car. A wreck comes in at one end; about ${r(f.brand.avgHours)} hours later a car leaves at the other.</p>
    </div>
  </header>

  <section class="split wrap" aria-label="Where the hours go">
    <h2 class="split__t">Where the hours go</h2>
    <div class="split__bar">
      ${m.map((e,t)=>`<a href="#stage-${e.n}" style="--w:${h[t]/g*100}%" class="split__seg split__seg--${e.n}"><span>${e.name}</span></a>`).join(``)}
    </div>
    <p class="split__note">Proportions from a typical ${r(f.brand.avgHours)}-hour build. Metal work alone is around four in every ten hours.</p>
  </section>

  <section class="stages">
    <aside class="stages__aside" aria-hidden="true">
      <div class="stages__num"><span>01</span></div>
      <p class="stages__name">${m[0].name}</p>
      <ol class="stages__rail">${m.map(e=>`<li><i></i><span>${e.name}</span></li>`).join(``)}</ol>
    </aside>
    <div class="stages__list">
      ${m.map((e,t)=>`
      <article class="stage" id="stage-${e.n}" data-i="${t}">
        <header class="stage__head">
          <p class="stage__n">Stage ${e.n} of 6</p>
          <h2 class="stage__t">${e.name}</h2>
          <p class="stage__h">${e.hours}</p>
        </header>
        <p class="stage__line">${l(e.line)}</p>
        <div class="stage__ph">
          ${e.photos.map((t,n)=>`<figure class="stage__f stage__f--${n}"><div class="stage__fi" ${n===0?`data-parallax="6"`:``}>${u(t,{alt:p[t]||`${e.name}: ${e.line}`,sizes:n===0?`(max-width: 760px) 100vw, 55vw`:`(max-width: 760px) 50vw, 27vw`,lb:`process`,cap:`${e.name}. ${p[t]||e.line}`})}</div></figure>`).join(``)}
        </div>
        <p class="stage__detail">${l(e.detail)}</p>
      </article>`).join(``)}
    </div>
  </section>

  <section class="section prout">
    <div class="wrap">
      <div class="shead"><h2>Then it<br>goes home</h2><p>Every car leaves with a bound book of the photographs and log entries from its rebuild. These are the last six to leave.</p></div>
      <div class="prout__grid" data-reveal-stagger>
        ${c.filter(e=>e.delivered).sort((e,t)=>t.delivered-e.delivered||t.no-e.no).slice(0,6).map(e=>`
          <a class="prout__c" href="${s(e)}" data-year="${e.year}">
            ${u(o(e),{alt:`${e.model} after the rebuild`,sizes:`(max-width: 760px) 50vw, 30vw`})}
            <span>No. ${e.no}, ${l(e.model)}</span>
          </a>`).join(``)}
      </div>
      <p class="feat__all"><a class="btn" href="./builds.html">See every build</a></p>
    </div>
  </section>`,a({page:`process.html`}),i();var _=document.querySelector(`.stages__num span`),v=document.querySelector(`.stages__name`),y=[...document.querySelectorAll(`.stages__rail li`)],b=0;function x(t){if(t===b)return;let r=t>b?1:-1;b=t,y.forEach((e,n)=>{e.classList.toggle(`is-on`,n===t),e.classList.toggle(`is-past`,n<t)});let i=()=>{_.textContent=`0${t+1}`,v.textContent=m[t].name};if(n)return i();e.to([_,v],{yPercent:-60*r,opacity:0,duration:.22,ease:`power2.in`,onComplete:()=>{i(),e.fromTo([_,v],{yPercent:60*r,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:`expo.out`})}})}y[0].classList.add(`is-on`),document.querySelectorAll(`.stage`).forEach((r,i)=>{t.create({trigger:r,start:`top 55%`,end:`bottom 55%`,onToggle:e=>e.isActive&&x(i)}),n||(e.from(r.querySelectorAll(`.stage__head > *, .stage__line`),{y:50,opacity:0,stagger:.07,duration:1,ease:`expo.out`,scrollTrigger:{trigger:r,start:`top 75%`,once:!0}}),r.querySelectorAll(`.stage__f`).forEach((t,n)=>e.from(t,{clipPath:n%2?`inset(0 0 0 100%)`:`inset(100% 0 0 0)`,duration:1.3,ease:`expo.inOut`,scrollTrigger:{trigger:t,start:`top 88%`,once:!0}})))}),n||(e.from(`.split__seg`,{scaleX:0,transformOrigin:`left`,stagger:.1,duration:1,ease:`expo.out`,scrollTrigger:{trigger:`.split__bar`,start:`top 85%`,once:!0}}),e.to(`.prh__ph img`,{yPercent:14,scale:1.08,ease:`none`,scrollTrigger:{trigger:`.prh`,start:`top top`,end:`bottom top`,scrub:!0}}));