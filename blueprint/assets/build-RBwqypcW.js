import{A as e,C as t,_ as n,a as r,b as i,c as a,d as o,f as s,i as c,j as l,m as u,o as d,p as f,r as p,s as m,t as h,u as g,w as _,x as v,y}from"./shell-BWwy0soS.js";var b=[...a].sort((e,t)=>e.no-t.no),x=+new URLSearchParams(location.search).get(`no`),S=b.find(e=>e.no===x)||b[0],C=b.indexOf(S),w=b[(C-1+b.length)%b.length],T=b[(C+1)%b.length],E=u(S),D=f(S),O=_[S.no]||{call:[]},k=d.team,A=k[S.no%k.length],j=k[(S.no+3)%k.length],M=e=>e.split(` `).map((e,t,n)=>t<n.length-1?e[0]+`.`:e).join(` `),N=E?Math.round(d.brand.avgHours/240):Math.max(8,Math.round(S.hours/240)),P=e=>Math.max(...a.map(t=>t[e])),F=O.call.map(([e,t,n],r)=>{let i=t*100,a=n*100,s=Math.min(Math.max(a-20-r*5,9),88),c=Math.min(Math.max(i+(i<50?-7:7),10),90);return{svg:`<polyline class="ln" points="${i},${a} ${c},${s}"/>`,html:`<i class="cdot" style="left:${i}%;top:${a}%"></i><span class="call" style="left:${c}%;top:${s}%"><b>${String.fromCharCode(65+r)}</b>${o(e)}</span>`}});n(D);var I=`
<div class="hero-draw draw" data-io>
  ${y(D,{eager:!0,lb:`build`,cap:E?`No. ${S.no} as found: ${S.found}`:`No. ${S.no}, ${S.model}, as delivered`,sizes:`100vw`,alt:`${S.model}${E?`, as found`:`, restored`}`})}
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${F.map(e=>e.svg).join(``)}</svg>
  ${F.map(e=>e.html).join(``)}
  <span class="fl">Fig. 1, ${E?`as found`:`general arrangement, as delivered`}</span>
</div>`,L=(e,t,n,r)=>`<div class="spec-row rv"><span class="k">${e}</span><span class="v${r?` big`:``}">${t}</span>${n==null?``:`<div class="dim" style="--w:${Math.max(.04,n).toFixed(3)}"></div>`}</div>`,R=`
<div class="spec">
  ${L(`Year built`,S.year,null,!0)}
  ${L(`Found`,o(S.found))}
  ${L(`Years dead`,`${S.years_dead} years`,S.years_dead/P(`years_dead`))}
  ${L(`Bought by weight`,`${s(S.bought_kg)} kg`,S.bought_kg/P(`bought_kg`))}
  ${L(`Hours of handwork`,E?`Logging now`:`${s(S.hours)} h`,E?null:S.hours/P(`hours`))}
  ${L(`Original metal kept`,E?`To be measured`:`${S.original_metal}%`,E?null:S.original_metal/100)}
  ${L(`Colour`,o(S.colour))}
  ${L(`Delivered`,E?o(S.status||`On the bench now`):S.delivered)}
</div>`,z=`
<div class="story">
  <p>${o(S.story)}</p>
  <p>We found the ${o(S.model)} after ${S.years_dead} years without moving. We bought it for its weight, ${s(S.bought_kg)} kg, and gave it drawing number ${g(S)} the day it arrived.</p>
  ${E?`<p>It is stripped to the shell and on the jig now. Every part that came off has a number, a photograph and a line in the log; the floors are next. This sheet will be revised as the work goes on.</p><p><a class="lnk" href="journal.html?i=5">Read how the parts log works ${r}</a></p>`:`<p>The rebuild took ${s(S.hours)} hours over about ${N} months. ${S.original_metal}% of the body is the steel it left the factory with; the rest was shaped by hand to the original pattern. It went home in ${o(S.colour)} in ${S.delivered}, with a bound book of every photograph and log entry from its rebuild.</p>`}
</div>`,B=`
<div class="found-grid n${S.before.filter(e=>!E||e!==D).length}">
  ${S.before.filter(e=>!E||e!==D).map((e,t)=>y(e,{lb:`build`,cap:`No. ${S.no} as found${t?`, view ${t+1}`:``}: ${S.found}`,sizes:t?`(min-width: 900px) 25vw, 50vw`:`(min-width: 900px) 50vw, 100vw`})).join(``)}
</div>`,V=E?``:`
<div class="cmp rv" id="cmp" style="--x:50%">
  <img src="${t(S.before[0])}" srcset="${t(S.before[0])} 720w, ${t(S.before[0],!0)} 1800w" sizes="(min-width: 900px) 90vw, 100vw" alt="As found" loading="lazy">
  <img class="after" src="${t(D)}" srcset="${t(D)} 720w, ${t(D,!0)} 1800w" sizes="(min-width: 900px) 90vw, 100vw" alt="Restored" loading="lazy">
  <span class="tag l">Rev B, as found</span><span class="tag r">Rev C, restored</span>
  <div class="handle"></div>
  <input type="range" min="0" max="100" value="50" aria-label="Compare as found and restored">
</div>`,H=(()=>{let t=Array.from({length:5},(e,t)=>Math.round(N*t/4)),n=d.process.map((t,n)=>{let[r,i]=e[n],a=Math.round(l[n]*S.hours/10)*10,c=``,u=`${s(a)} h`;E&&(n<2?u=`Done`:n===2?(c=`now`,u=`In progress`):(c=`plan`,u=`Planned`));let d=E&&n===2?i*.18:i,f=r+d>.78?` endlab`:``;return`<div class="g-row"><span class="k">${o(t.name)}<small>${o(t.hours)}</small></span><div class="g-track"><div class="g-bar ${c}${f}" style="left:${r*100}%;width:${d*100}%;transition-delay:${n*.12}s"><span>${u}</span></div></div></div>`}).join(``);return`<div class="gantt" data-io><div class="g-scale"><span>Stage</span><div class="ticks">${t.map((e,t)=>`<span style="left:${t/4*100}%">${t===4?`${e} mo`:e}</span>`).join(``)}</div></div>${n}</div>`})(),U=[...S.after,...S.details].filter((e,t,n)=>n.indexOf(e)===t&&e!==D),W=U.length?`<div class="gal">${U.map((e,t)=>y(e,{lb:`build`,cls:t===0?`w2`:``,cap:`No. ${S.no}, ${S.model}: ${S.details.includes(e)?`detail`:E?`on the bench`:`restored`}`,sizes:t===0?`(min-width: 900px) 64vw, 100vw`:`(min-width: 900px) 32vw, 50vw`})).join(``)}</div>`:``,G=(e,t)=>`<span class="coord">Sheet ${e} of 5, ${t}</span>`,K=`
<section class="bd-head wrap">
  <div>
    ${E?`<span class="st">${o(S.status||`On the bench now`)}</span>`:``}
    <h1 class="display">${o(S.model)}</h1>
  </div>
  <div class="tb">
    <div><span class="k">Drawing no.</span><span class="v">${g(S)}-01</span></div>
    <div><span class="k">Car</span><span class="v">No. ${S.no}</span></div>
    <div><span class="k">Year</span><span class="v">${S.year}</span></div>
    <div><span class="k">Scale</span><span class="v">1:18</span></div>
    <div><span class="k">Sheet</span><span class="v">1 of 5</span></div>
    <div><span class="k">Status</span><span class="v">${E?`In progress`:`Delivered ${S.delivered}`}</span></div>
    <div><span class="k">Drawn by</span><span class="v">${M(A.name)}</span></div>
    <div><span class="k">Checked by</span><span class="v">${E?`Pending`:M(j.name)}</span></div>
  </div>
</section>
<nav class="sheetnav wrap" aria-label="Sheets in this drawing set">
  <a href="#s1" class="on">1 General arrangement</a><a href="#s2">2 Specification</a><a href="#s3">3 As found</a><a href="#s4">4 Schedule</a><a href="#s5">5 ${E?`Photographs`:`Gallery`}</a>
</nav>
<section class="wrap" id="s1">${I}</section>
<section class="sec wrap" id="s2">
  <div class="sec-head">${G(2,`specification`)}</div>
  <div class="bd-grid">${z}${R}</div>
</section>
<section class="sec wrap" id="s3">
  <div class="sec-head split">${G(3,`as found`)}<h2 class="h2">${E?`How it arrived.`:`How it arrived, and how it left.`}</h2><p class="muted">${o(S.found)}. ${S.years_dead} years without moving${E?`.`:`, then ${s(S.hours)} hours on the bench.`}</p></div>
  ${B}
  ${V?`<div class="mt-l">${V}<p class="cap">Drag to compare. Photographs are of the car as found and as delivered.</p></div>`:``}
</section>
<section class="sec wrap" id="s4">
  <div class="sec-head split">${G(4,`schedule`)}<h2 class="h2">${E?`Where it is now.`:`Hours, stage by stage.`}</h2><p class="muted">${E?`Recovered and stripped. Metalwork starts with new floors. Hours are logged daily and this chart updates as the work goes on.`:`${s(S.hours)} hours over about ${N} months. Metal and mechanical work overlap; paint waits for both.`}</p></div>
  ${H}
</section>
${W?`<section class="sec wrap" id="s5"><div class="sec-head split">${G(5,E?`photographs`:`gallery`)}<h2 class="h2">${E?`On the bench.`:`As delivered.`}</h2><p class="muted">Select any photograph to open the full set. Use the arrow keys or swipe.</p></div>${W}</section>`:`<section class="sec wrap" id="s5"><div class="sec-head">${G(5,`photographs`)}</div></section>`}
<section class="wrap" aria-label="Other builds">
  <div class="pn">
    <a href="${m(w)}" data-sheet="${g(w)}"><span class="mono muted">Previous sheet, ${g(w)}</span>${y(f(w),{alt:w.model,sizes:`45vw`})}<b>${o(w.model)}</b></a>
    <a href="${m(T)}" data-sheet="${g(T)}"><span class="mono muted">Next sheet, ${g(T)}</span>${y(f(T),{alt:T.model,sizes:`45vw`})}<b>${o(T.model)}</b></a>
  </div>
  <p class="mt-m"><a class="lnk" href="builds.html">Back to the register ${r}</a></p>
</section>`;p(`builds`,K,{title:`${g(S)}, ${S.model} | Oxide`}),h();var q=v(`.sheetnav a`);q.forEach(e=>e.addEventListener(`click`,t=>{t.preventDefault(),c(i(e.getAttribute(`href`)),-130)}));var J=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&q.forEach(t=>t.classList.toggle(`on`,t.getAttribute(`href`)===`#`+e.target.id))})},{rootMargin:`-45% 0px -50% 0px`});[`s1`,`s2`,`s3`,`s4`,`s5`].forEach(e=>{let t=document.getElementById(e);t&&J.observe(t)});var Y=i(`#cmp`);if(Y){let e=i(`input`,Y);e.addEventListener(`input`,()=>Y.style.setProperty(`--x`,e.value+`%`))}