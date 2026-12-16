import{O as e,c as t,h as n,i as r,k as i,l as a,m as o,r as s,t as c,u as l,y as u}from"./main-CxnPYag6.js";import{n as d,t as f}from"./parts-CT4JwZHp.js";var p=e.process,m=e=>{if(/day/.test(e))return Number(e.match(/(\d+)\s*days?/)[1])*10;let t=e.replace(/,/g,``).match(/(\d+)/g).map(Number);return t[t.length-1]},h=[``,`dark`,``,`dark`,``,`dark`],g={wreck_033:`Recovered from beside the silos`,wreck_030:`Photographed in place before anything moves`,wreck_027:`A pair, both coming home`,engine:`An engine as found`,work_037:`Parts cleaned and laid out`,work_038:`Every part numbered and photographed`,sparks:`Cutting rot back to bright metal`,work_051:`New steel welded in`,work_033:`Measured against the drawing`,work_044:`On the lift, mechanicals going back in`,work_043:`Original brightwork, saved`,workshop:`Into the booth`,detail_016:`Leather and wood, done in-house`,detail_029:`Re-plated, re-painted, refitted`,packard:`Road tested and returned`,done_110:`Two hundred road miles first`,done_046:`Home, with its logbook`};function _(e,r){let[i,a,s]=e.photos,c=`stages`;return`
  <section class="stg ${h[r]}" id="stage-${e.n}" aria-labelledby="stg-${e.n}" data-stage="${r}">
    <div class="wrap g12 stg-g">
      <div class="stg-side">
        <p class="num stg-num" aria-hidden="true">${t(e.n)}</p>
        <h2 class="d-l stg-name" id="stg-${e.n}"><span class="sr">Stage ${e.n}: </span>${e.name}</h2>
        <p class="label stg-h">${e.hours}</p>
      </div>
      <div class="stg-main">
        <p class="d-m stg-line" data-r>${e.line}</p>
        <p class="stg-detail lede muted" data-r>${e.detail}</p>
        <figure class="stg-a">
          <button type="button" class="ph" data-wipe ${n(c,i,g[i])} aria-label="Enlarge: ${g[i]}">${o(i,{big:!0,sizes:`(min-width: 900px) 58vw, 100vw`,alt:g[i]})}</button>
          <figcaption>${g[i]}.</figcaption>
        </figure>
        <div class="stg-pair">
          <figure class="stg-b" data-r><button type="button" class="ph par" data-par="10" ${n(c,a,g[a])} aria-label="Enlarge: ${g[a]}">${o(a,{sizes:`(min-width: 900px) 28vw, 50vw`,alt:g[a]})}</button><figcaption>${g[a]}.</figcaption></figure>
          <figure class="stg-c" data-r><button type="button" class="ph par" data-par="10" ${n(c,s,g[s])} aria-label="Enlarge: ${g[s]}">${o(s,{sizes:`(min-width: 900px) 28vw, 50vw`,alt:g[s]})}</button><figcaption>${g[s]}.</figcaption></figure>
        </div>
      </div>
    </div>
  </section>`}c({page:`process`,render:function(){let r=Math.max(...p.map(e=>m(e.hours)));return`
  <header class="pr-open" data-hero="dark">
    <div class="pr-ph ph">${o(`sparks`,{eager:!0,big:!0,sizes:`100vw`,alt:`Sparks from a cutting disc in a dark workshop`})}</div>
    <div class="pr-txt wrap">
      <p class="no">An explainer</p>
      <h1 class="d-xxl" data-split="now">How a car comes back</h1>
      <p class="lede">Six stages, about 3,100 hours and roughly 4,800 parts. This is what happens between the riverbank and the road.</p>
    </div>
  </header>

  <section class="chart sec" aria-labelledby="chart-h">
    <div class="wrap g12">
      <header class="chart-head">
        <h2 class="d-l" id="chart-h" data-split>Where the hours go</h2>
        <p class="muted" data-r>Hours per stage, at the top of each range. Metal is most of the work, and always has been.</p>
      </header>
      <ol class="chart-list">
        ${p.map(e=>`
          <li class="ch-row" data-r>
            <a href="#stage-${e.n}" class="ch-a">
              <span class="num ch-n">${t(e.n)}</span>
              <span class="ch-name">${e.name}</span>
              <span class="ch-bar"><i style="--w:${Math.max(1.2,m(e.hours)/r*100)}%"></i></span>
              <span class="ch-h">${e.hours}</span>
            </a>
          </li>`).join(``)}
      </ol>
    </div>
  </section>

  <nav class="rail" aria-label="Stages">
    ${p.map(e=>`<a href="#stage-${e.n}" aria-label="Stage ${e.n}, ${e.name}"><span>${t(e.n)}</span><em>${e.name}</em></a>`).join(``)}
  </nav>

  ${p.map(_).join(``)}

  ${d({id:`small-things`,title:`The small things`,dek:`Lamps, wheels, mascots and switches. Each is cleaned, measured and either saved or remade to the drawing.`,group:`small`,theme:`wine`,items:e.details_extra.map(e=>({key:e,cap:u[e]||`Detail`}))})}

  <section class="pr-end sec" aria-labelledby="end-h">
    <div class="wrap g12">
      <div class="pr-end-t">
        <h2 class="d-xl" id="end-h" data-split>Then it goes home</h2>
        <p class="lede" data-r>Every car leaves with a bound book of its photographs and log entries, from the morning it was winched out to the last of its two hundred test miles.</p>
        <div class="back-ctas" data-r>${f(`builds.html`,`See the twelve features`)}${f(`workshop.html`,`Meet the people`)}</div>
      </div>
      <figure class="pr-end-f" data-r>
        <button type="button" class="ph" ${n(`end`,`done_135`,`A TR3 on the road`)} aria-label="Enlarge">${o(`done_135`,{sizes:`(min-width: 900px) 40vw, 100vw`,alt:`A Triumph TR3 in green on a sunny street`})}</button>
        <figcaption>Two hundred road miles before it is handed over.</figcaption>
      </figure>
    </div>
  </section>`},after:function(e){let t=l(`.rail a`,e);l(`.stg`,e).forEach((e,n)=>{r.create({trigger:e,start:`top 55%`,end:`bottom 55%`,onToggle:e=>{e.isActive&&t.forEach((e,t)=>e.classList.toggle(`on`,t===n))}})}),r.create({trigger:a(`.stg`,e),endTrigger:l(`.stg`,e).pop(),start:`top 60%`,end:`bottom 40%`,toggleClass:{targets:a(`.rail`,e),className:`show`}}),s||(i.fromTo(a(`.pr-ph`,e),{clipPath:`inset(18% 14% 18% 14%)`},{clipPath:`inset(0% 0% 0% 0%)`,duration:1.8,ease:`expo.inOut`}),i.to(a(`.pr-ph img`,e),{yPercent:14,ease:`none`,scrollTrigger:{trigger:`.pr-open`,start:`top top`,end:`bottom top`,scrub:!0}}),l(`.ch-bar i`,e).forEach(e=>i.from(e,{scaleX:0,duration:1.6,ease:`expo.out`,scrollTrigger:{trigger:e,start:`top 92%`,once:!0}})),l(`.stg-num`,e).forEach(e=>i.from(e,{yPercent:30,opacity:0,duration:1.4,ease:`expo.out`,scrollTrigger:{trigger:e,start:`top 85%`,once:!0}})))}});