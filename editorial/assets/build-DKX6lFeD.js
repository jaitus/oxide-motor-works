import{O as e,b as t,c as n,h as r,k as i,l as a,m as o,r as s,s as c,t as l,u}from"./main-CxnPYag6.js";import{i as d,n as f,t as p}from"./parts-CT4JwZHp.js";var m=e.builds,h=Number(new URLSearchParams(location.search).get(`no`)),g=Math.max(0,m.findIndex(e=>e.no===h)),_=m[g],v=t[_.no],y=!_.delivered,b=m[(g-1+m.length)%m.length],x=m[(g+1)%m.length],S=[`work_051`,`sparks`,`work_044`,`work_033`,`engine`,`workshop`,`work_037`,`work_038`,`work_016`,`work_020`],C={work_051:`New steel, welded in`,sparks:`Cutting back to bright metal`,work_044:`On the lift, mechanicals going back in`,work_033:`The engine on its stand`,engine:`An engine as found, before stripping`,workshop:`In the booth for paint and trim`,work_037:`The bottom end, laid out and measured`,work_038:`Every part numbered and photographed`,work_016:`Hand tools from the bench`,work_020:`A gear, cleaned and measured`},w=[0,1,2].map(e=>S[(g*3+e)%S.length]),T=`album`,E=(e,t)=>`As found${t===0?`: ${_.found}`:``}`,D=e=>e===0?`No. ${_.no}, returned in ${_.colour.toLowerCase()}`:`No. ${_.no}, ${_.colour.toLowerCase()}`;function O(){let e=[[`Built`,_.year],[`Found`,_.found],[`Years dead`,_.years_dead],[`Bought by weight`,`${c(_.bought_kg)} kg`],[`Hours`,y?`In progress`:c(_.hours)],[`Original metal`,y?`Measured when the cutting is done`:`${_.original_metal}%`],[`Colour`,_.colour],[`Delivered`,y?`Not yet`:_.delivered]];return`
  <aside class="spec" aria-label="Specification">
    <p class="spec-h"><span class="no">No. ${_.no}</span><span class="label">The record</span></p>
    <dl>
      ${e.map(([e,t])=>`<div class="spec-r"><dt class="label">${e}</dt><dd>${t}</dd></div>`).join(``)}
    </dl>
    ${y?``:`<div class="spec-bar" role="img" aria-label="${_.original_metal}% original metal"><i style="--w:${_.original_metal}%"></i><span class="small muted">Original steel kept: ${_.original_metal}%. The rest was made here by hand.</span></div>`}
  </aside>`}function k(){let e=_.before.length;return`
  <section class="found dark sec" aria-labelledby="found-h">
    <div class="wrap g12">
      <header class="found-head">
        <p class="no" data-r>As found</p>
        <h2 class="d-xl" id="found-h" data-split>${_.found}</h2>
        <p class="lede muted" data-r>${_.years_dead} years without moving. Bought for ${c(_.bought_kg)} kg of scrap weight.</p>
      </header>
      <div class="found-ph found-${Math.min(e,3)}">
        ${_.before.map((e,t)=>`
          <figure class="fp fp-${t}">
            <button type="button" class="ph" data-wipe="${t%2?`left`:``}" ${r(T,e,E(e,t))} aria-label="Enlarge photograph ${t+1} as found">${o(e,{big:t===0,sizes:t===0?`(min-width: 900px) 70vw, 100vw`:`(min-width: 900px) 35vw, 100vw`,alt:`${_.model} as found`})}</button>
            <figcaption>${E(e,t)}</figcaption>
          </figure>`).join(``)}
      </div>
    </div>
  </section>`}function A(){if(y)return`
    <section class="bench dark sec" aria-labelledby="bench-h">
      <div class="wrap g12">
        <header class="bench-head">
          <p class="no" data-r>Where it is now</p>
          <h2 class="d-xl" id="bench-h" data-split>Stage 3 of six</h2>
          <p class="lede muted" data-r>Stripped, logged and on the jig. The floors are next.</p>
        </header>
        <ol class="bench-steps">
          ${e.process.map((e,t)=>`
            <li class="bs ${t<2?`done`:t===2?`now`:``}" data-r>
              <span class="num">${n(e.n)}</span>
              <span class="bs-n">${e.name}</span>
              <span class="bs-s label">${t<2?`Done`:t===2?`Under way`:`To come`}</span>
            </li>`).join(``)}
        </ol>
        <figure class="bench-fig">
          <button type="button" class="ph par" data-par="6" ${r(T,_.details[0],`Through the window of the cab, waiting`)} aria-label="Enlarge the detail photograph">${o(_.details[0],{big:!0,sizes:`(min-width: 900px) 50vw, 100vw`,alt:`Detail of the cab window, rusted`})}</button>
          <figcaption>Through the cab window, before stripping.</figcaption>
        </figure>
      </div>
    </section>`;let[t,...i]=_.after;return`
  <section class="returned sec" aria-labelledby="ret-h">
    <div class="wrap ret-head">
      <p class="no" data-r>Returned</p>
      <h2 class="d-xl" id="ret-h" data-split>${_.colour}</h2>
      <p class="lede muted" data-r>Delivered in ${_.delivered} after ${c(_.hours)} hours, with its bound logbook.</p>
    </div>
    <figure class="ret-hero">
      <button type="button" class="ph par" data-par="7" ${r(T,t,D(0))} aria-label="Enlarge the finished car">${o(t,{big:!0,sizes:`100vw`,alt:`${_.model} after the rebuild`})}</button>
      <figcaption class="wrap">${D(0)}</figcaption>
    </figure>
    ${i.length?`<div class="wrap ret-grid ret-${i.length}">
      ${i.map((e,t)=>`<figure data-r><button type="button" class="ph" data-wipe ${r(T,e,D(t+1))} aria-label="Enlarge">${o(e,{sizes:`(min-width: 900px) 33vw, 100vw`,alt:`${_.model}, finished`})}</button></figure>`).join(``)}
    </div>`:``}
  </section>`}function j(){return y||!_.details.length?``:`
  <section class="details sec paper2" aria-labelledby="det-h">
    <div class="wrap g12">
      <header class="det-head">
        <h2 class="d-l" id="det-h" data-split>The small things</h2>
        <p class="muted" data-r>The parts nobody photographs at a show, and the ones that took the longest.</p>
      </header>
      <div class="det-ph det-${Math.min(_.details.length,3)}">
        ${_.details.map((e,t)=>`<figure><button type="button" class="ph par" data-par="9" ${r(T,e,`Detail, No. ${_.no}`)} aria-label="Enlarge detail">${o(e,{sizes:`(min-width: 900px) 40vw, 100vw`,alt:`Detail of ${_.model}`})}</button><figcaption>Detail ${n(t+1)}</figcaption></figure>`).join(``)}
      </div>
    </div>
  </section>`}l({page:`builds`,render:function(){document.title=`No. ${_.no}: ${v.title}, Oxide`;let e=y?_.before[0]:_.after[0],[n,i,...a]=v.body,s=[..._.before.map((e,t)=>({key:e,cap:E(e,t)})),...w.map(e=>({key:e,cap:C[e]})),..._.after.map((e,t)=>({key:e,cap:D(t)})),..._.details.map(e=>({key:e,cap:`Detail, No. ${_.no}`}))];return`
  <header class="fo" data-hero="dark">
    <div class="fo-ph ph">${o(e,{eager:!0,big:!0,sizes:`100vw`,alt:y?`${_.model} as found`:`${_.model}, rebuilt`})}</div>
    <div class="fo-shade"></div>
    <div class="fo-txt wrap">
      <p class="fo-kick"><span class="no">No. ${_.no}</span><span>${_.model}, ${_.year}</span></p>
      <h1 class="d-xxl fo-title" data-split="now">${v.title}</h1>
      <p class="lede fo-dek">${v.dek}</p>
    </div>
  </header>

  <section class="fb sec" aria-label="The story">
    <div class="wrap g12">
      ${O()}
      <div class="fb-prose prose">
        <p class="fb-lead dropcap" data-r>${n}</p>
        <p data-r>${i}</p>
        <p data-r class="fb-story muted"><span class="no">In short.</span> ${_.story}</p>
      </div>
    </div>
  </section>

  ${k()}

  <section class="fb2 sec" aria-label="The story, continued">
    <div class="wrap g12">
      <blockquote class="pq fb-pq" data-r><span class="q" aria-hidden="true">“</span>${v.quote}</blockquote>
      <div class="fb-prose prose fb-prose2">${a.map(e=>`<p data-r>${e}</p>`).join(``)}</div>
      <figure class="fb-side" data-r>
        <button type="button" class="ph" ${r(T,w[0],C[w[0]])} aria-label="Enlarge workshop photograph">${o(w[0],{sizes:`(min-width: 900px) 30vw, 100vw`,alt:C[w[0]]})}</button>
        <figcaption>${C[w[0]]}.</figcaption>
      </figure>
    </div>
  </section>

  ${A()}
  ${j()}

  ${f({id:`album`,title:`The album`,dek:`No. ${_.no} from start to ${y?`now`:`finish`}, in ${s.length} photographs. Every car goes home with a bound book like this.`,group:T,items:s})}

  ${d(y?[{n:_.years_dead,label:`Years dead`},{n:_.bought_kg,suffix:`kg`,label:`Bought by weight`},{n:2,suffix:`/6`,label:`Stages complete`},{n:3960,label:`Parts logged so far`}]:[{n:_.years_dead,label:`Years dead`},{n:_.bought_kg,suffix:`kg`,label:`Bought by weight`},{n:_.hours,label:`Hours to bring it back`},{n:_.original_metal,suffix:`%`,label:`Original steel`}],`wine`,`No. ${_.no} in numbers`)}

  <nav class="pn" aria-label="More features">
    ${[[`Previous feature`,b],[`Next feature`,x]].map(([e,n])=>`
      <a class="pn-a" href="build.html?no=${n.no}" data-label="No. ${n.no}">
        <div class="ph pn-ph">${o(n.delivered?n.after[0]:n.before[0],{sizes:`(min-width: 900px) 50vw, 100vw`,alt:``})}</div>
        <div class="pn-t">
          <span class="label">${e}</span>
          <span class="no">No. ${n.no}</span>
          <span class="d-m">${t[n.no].title}</span>
          <span class="small">${n.model}, ${n.year}</span>
        </div>
      </a>`).join(``)}
  </nav>
  <p class="wrap pn-all">${p(`builds.html`,`All twelve features`)}</p>`},after:function(e){if(s)return;let t=a(`.fo-ph img`,e);i.fromTo(t,{scale:1.16},{scale:1,duration:2.4,ease:`expo.out`}),i.to(a(`.fo-ph`,e),{yPercent:18,ease:`none`,scrollTrigger:{trigger:`.fo`,start:`top top`,end:`bottom top`,scrub:!0}}),i.to(a(`.fo-txt`,e),{yPercent:-30,opacity:.2,ease:`none`,scrollTrigger:{trigger:`.fo`,start:`top top`,end:`bottom top`,scrub:!0}}),i.from(u(`.fo-kick, .fo-dek`,e),{y:24,opacity:0,duration:1.2,ease:`expo.out`,stagger:.1,delay:.7});let n=a(`.spec-bar i`,e);n&&i.from(n,{scaleX:0,duration:1.6,ease:`expo.out`,scrollTrigger:{trigger:n,start:`top 90%`,once:!0}})}});