import{C as e,S as t,a as n,b as r,f as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,t as p,u as m,w as h,x as g}from"./shell-CJ7LUWwM.js";import{o as _}from"./media-BFKBbP8H.js";import{t as v}from"./articles-Cd-ACa6Q.js";var y=Object.fromEntries(g.builds.map(e=>[e.no,e])),b=e=>g.process.find(t=>t.n===e),x=e=>e.toLocaleString(`en-GB`),S=[{id:`found`,name:`Found`},{id:`apart`,name:`Stripped`},{id:`reborn`,name:`Rebuilt`},{id:`next`,name:`Next`}],C=[{type:`vista`,id:`intro`,chapter:0},{type:`vista`,id:`found`,chapter:0,title:`They come in by the kilo.`,text:`Scrapyards, barns, fields, woods. We pay for the metal, not the name on the bonnet.`},..._.wrecks.map(e=>{let t=e.no&&y[e.no];return{type:`panel`,chapter:0,img:e.img,mobileImg:e.mobileImg,label:t?`No. ${t.no}, ${t.year} ${t.model}, as found`:null,text:e.text,href:t?`build.html?no=${t.no}`:null,cta:t?`Follow No. ${t.no}`:null}}),{type:`vista`,id:`apart`,chapter:1,title:`Then it all comes apart.`,text:`Around 4,800 parts per car. Every one is tagged, logged, and either saved or made again.`},..._.work.map(e=>{let t=b(e.stage);return{type:`panel`,chapter:1,img:e.img,label:`${t.name}, ${t.hours}`,text:e.text,href:`process.html`,cta:`How a rebuild works`}}),{type:`vista`,id:`reborn`,chapter:2,title:`About 3,000 hours later.`,text:`212 cars since 2009. Eleven of the latest are parked here at first light. Tap any of them.`},...g.builds.filter(e=>e.delivered).map(e=>({type:`panel`,chapter:2,img:e.after[0],mobileImg:e.no===198?`packard-m`:void 0,hours:x(e.hours),label:`No. ${e.no}, ${e.year} ${e.model}`,text:`${e.found}. ${e.years_dead} years dead, ${x(e.bought_kg)} kg when we bought it.`,href:`build.html?no=${e.no}`,cta:`Open No. ${e.no}`,no:e.no})),(()=>{let e=g.builds.find(e=>!e.delivered);return{type:`panel`,chapter:3,img:e.before[0],label:`No. ${e.no}, ${e.year} ${e.model}`,title:`On the bench now.`,text:`Found on a fence line in Wyoming after 41 years. Stripped to the shell and waiting for new floors.`,href:`build.html?no=${e.no}`,cta:`Follow No. ${e.no}`}})(),{type:`panel`,chapter:3,img:_.last,title:`No. 245 is still out there.`,text:`Maybe in your barn. Tell us where it is and we will come and weigh it.`,href:`sell.html`,cta:`Sell us your wreck`,last:!0}],w={};g.builds.forEach(e=>e.after.forEach(t=>w[t]=e.no));var T=[_.wreckAmbient.map(e=>({key:e})),_.workAmbient.map(e=>({key:e})),_.doneAmbient.map(e=>({key:e,href:w[e]?`build.html?no=${w[e]}`:null}))],E={"found-sedan-m":[1021,1100],"packard-m":[1082,1100]};function D(e){if(E[e])return E[e];let t=r[e];return t?[t.w,t.h]:[1600,1067]}var O=new Set([`found-sedan`,`found-sedan2`,`p356-found`,`bmw-remains`,`wreck_038`,`wreck_015`,`engine`,`work_038`,`sparks`,`work_051`,`work_044`,`wirewheel`,`packard`,`p356-done`,`maroon`,`done_004`,`done_021`,`done_039`,`done_054`,`done_083`,`done_102`,`done_124`,`done_110`,`wreck_007`,`found-sedan3`]),k=`modulepreload`,A=function(e,t){return new URL(e,t).href},j={},M={},N=function(e){return e.pathname.endsWith(`.css`)},P=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},F=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=A(t,n);let r=s(t),i=N(r);return P(j,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?M[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:k,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete M[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(M[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},I=document.body,L=p||window.innerWidth<760,R=window.innerHeight>window.innerWidth;z(),u({active:`home`,home:!0}),o(document.getElementById(`overview`)),!G()||f?(I.classList.add(`no-gl`),W()):F(async()=>{let{createYard:e}=await import(`./yard-B8fI5x4f.js`);return{createYard:e}},[],import.meta.url).then(({createYard:e})=>B(e)).catch(e=>{console.warn(e),I.classList.add(`no-gl`),W()});function z(){let e=g.brand,t=[198,223,230,240].map(s),n=[[e.carsRebuilt,`cars rebuilt since ${e.founded}`],[d(e.avgHours),`hours on an average car`],[d(e.partsPerCar),`parts tagged and logged per car`],[`62%`,`of the body kept as original steel`]];document.getElementById(`overview`).innerHTML=`
  <section class="ov-intro wrap">
    <h2 data-r>Every car here was somebody's scrap.</h2>
    <p class="lede" data-r>${i(e.promise)} We have done it ${e.carsRebuilt} times since ${e.founded}, in a single unit at the back of the Old Tannery Yard.</p>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>Recent builds.</h2><p>Hover or tap to see each one as we found it.</p></div>
    <ul class="feat">
      ${t.map((e,t)=>`<li class="feat__i feat__i--${t}" data-r>
        <a href="build.html?no=${e.no}">
          <span class="feat__ph">
            <span class="ph">${a(c(e),{sizes:t===0?`(min-width: 900px) 58vw, 100vw`:`(min-width: 900px) 40vw, 100vw`})}</span>
            <span class="ph ph--dead feat__then">${a(e.before[0],{sizes:`(min-width: 900px) 50vw, 100vw`})}</span>
          </span>
          <span class="feat__no num">No. ${e.no}</span>
          <span class="feat__m">${e.year} ${i(e.model)}</span>
          <span class="feat__s">${i(e.found)}. ${d(e.hours)} hours.</span>
        </a>
      </li>`).join(``)}
    </ul>
    <p data-r><a class="go" href="builds.html">All twelve builds</a></p>
  </section>

  <section class="sec wrap">
    <ul class="nums">
      ${n.map(([e,t])=>`<li data-r><span class="nums__n num">${e}</span><span class="nums__l">${t}</span></li>`).join(``)}
    </ul>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>Six stages, in order.</h2><p>Nothing skipped because a car is rare. Nothing rushed because it is not.</p></div>
    <ol class="ptease">
      ${g.process.map(e=>`<li data-r><a href="process.html#stage-${e.n}">
        <span class="ph${e.n<=2?` ph--dead`:``}">${a(e.photos[0],{sizes:`(min-width: 900px) 16vw, 45vw`})}</span>
        <span class="ptease__n num">${e.n}</span>
        <span class="ptease__t">${e.name}</span>
        <span class="ptease__h">${e.hours}</span>
      </a></li>`).join(``)}
    </ol>
    <p data-r><a class="go" href="process.html">How a rebuild works</a></p>
  </section>

  <section class="sec wrap">
    <ul class="quotes quotes--home">
      ${g.testimonials.slice(0,3).map(e=>`<li class="quote" data-r><blockquote><p>${i(e.quote)}</p><footer>${i(e.who)}</footer></blockquote></li>`).join(``)}
    </ul>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>From the journal.</h2><p>Written by whoever did the work.</p></div>
    <ul class="jtease">
      ${g.journal.slice(0,3).map((e,t)=>`<li data-r><a href="journal.html?i=${t}">
        <span class="ph">${a(e.photo,{sizes:`(min-width: 900px) 30vw, 100vw`})}</span>
        <span class="jmeta">${m(e.date)}, ${i(v[t].author)}</span>
        <span class="jtease__t">${i(e.title)}</span>
        <span class="jtease__x">${i(e.excerpt)}</span>
      </a></li>`).join(``)}
    </ul>
    <p data-r><a class="go" href="journal.html">The whole journal</a></p>
  </section>

  <section class="sec wrap cta2">
    <a class="cta2__item" href="sell.html" data-r>
      <span class="ph ph--dead">${a(`found-sedan3`,{sizes:`(min-width: 900px) 44vw, 100vw`,altText:``})}</span>
      <span class="cta2__t">Sell us your wreck</span>
      <span class="cta2__s">Scrap price or better, collected free.</span>
    </a>
    <a class="cta2__item" href="commission.html" data-r>
      <span class="ph">${a(`done_054`,{sizes:`(min-width: 900px) 44vw, 100vw`,altText:``})}</span>
      <span class="cta2__t">Commission a car</span>
      <span class="cta2__s">Tell us the car. We find the wreck.</span>
    </a>
  </section>`}function B(r){let i=document.getElementById(`gl`),a=r({canvas:i,mobile:L,portrait:R}),o=a.stopCount,s=document.getElementById(`track`),c=L?74:90;s.style.height=`${(o-1)*c+100}vh`;let u=V(),d=U(),f=document.querySelector(`.opening`),p=f.querySelectorAll(`.opening__word span`),m=f.querySelector(`.opening__line`),g=document.querySelector(`.opening__hint`),_=document.querySelector(`.progress__fill`),v=document.getElementById(`overview`),y=new h({lerp:.085,smoothWheel:!0,syncTouch:!1,touchMultiplier:1.2});n(y),y.stop(),y.on(`scroll`,t.update);let b=0,x=0,S=0,w=!1;t.create({trigger:s,start:`top top`,end:`bottom bottom`,onUpdate:e=>b=e.progress}),t.create({trigger:v,start:`top bottom`,end:`top 20%`,onUpdate:e=>S=e.progress}),t.create({trigger:v,start:`top -20%`,end:`max`,onToggle:e=>w=e.isActive});let T=e=>{let t=s.offsetTop+e/(o-1)*(s.offsetHeight-window.innerHeight);y.start(),y.scrollTo(t,{duration:2.2})};d.forEach(e=>e.el.addEventListener(`click`,t=>(t.preventDefault(),T(e.i)))),document.querySelector(`.opening__skip`).addEventListener(`click`,e=>{e.preventDefault(),y.start(),y.scrollTo(v,{duration:2.4})});let E=null,D=0,O=0,k=!1;window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(a.state.px=e.clientX/window.innerWidth*2-1,a.state.py=e.clientY/window.innerHeight*2-1,D=a.state.px,O=-a.state.py,k=!0)},{passive:!0});let A=null;window.addEventListener(`pointerdown`,e=>A={x:e.clientX,y:e.clientY,t:performance.now()},{passive:!0}),window.addEventListener(`pointerup`,e=>{if(!A||w||S>.5)return;let t=Math.hypot(e.clientX-A.x,e.clientY-A.y),n=performance.now()-A.t<500;if(A=null,t>8||!n||e.target.closest(`a, button, input, select, textarea, label, .nav, .menu, .progress`))return;let r=a.pick(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);r&&r.href&&l(r.href)});let j=0,M=0;window.addEventListener(`touchstart`,e=>(j=e.touches[0].clientX,M=e.touches[0].clientY),{passive:!0}),window.addEventListener(`touchmove`,e=>{let t=e.touches[0];a.state.px=q((t.clientX-j)/window.innerWidth*2.2,-1,1),a.state.py=q((t.clientY-M)/window.innerHeight*.8,-.6,.6)},{passive:!0}),window.addEventListener(`touchend`,()=>(a.state.px=0,a.state.py=0),{passive:!0});let N;window.addEventListener(`resize`,()=>{clearTimeout(N),N=setTimeout(()=>{a.resize(),t.refresh()},120)});let P={frames:0,time:0,checked:!1},F=performance.now(),z=!0;document.addEventListener(`visibilitychange`,()=>{z=!document.hidden,F=performance.now()});let B=!1;e.ticker.lagSmoothing(0),e.ticker.add(e=>{if(y.raf(e*1e3),!z)return;let t=performance.now(),n=(t-F)/1e3;F=t,x+=(b-x)*(1-Math.exp(-n*6)),Math.abs(b-x)<1e-5&&(x=b);let r=x*(o-1);if(a.state.s=r,a.state.push+=(S-a.state.push)*(1-Math.exp(-n*5)),!w){if(k&&!L){k=!1;let e=S<.3?a.pick(D,O):null;e!==E&&(E=e,a.setHover(e),i.style.cursor=e?`pointer`:``,I.classList.toggle(`is-pointing`,!!e))}a.render(n)}H(u,r,a.state.push);let s=1-K(.08,.5,r);B&&(f.style.opacity=s.toFixed(3),f.style.transform=`translate3d(0, ${(-r*60).toFixed(1)}px, 0)`,g.style.opacity=(s*(1-S)).toFixed(3),g.style.visibility=s>.02?``:`hidden`),_.style.transform=`scaleY(${(r/(o-1)).toFixed(4)})`;let c=C[Math.round(r)]?.chapter??0;d.forEach(e=>e.el.classList.toggle(`is-on`,e.chapter===c)),I.classList.toggle(`is-yard`,r>.35&&a.state.push<.6),I.classList.toggle(`is-after`,a.state.push>.6),!P.checked&&B&&!w&&(P.frames++,P.time+=n,P.time>2.5&&(P.checked=!0,P.time/P.frames>.025&&a.pixelRatio>1&&a.setPixelRatio(1)))}),a.ready.then(()=>{location.hash||window.scrollTo(0,0),I.classList.remove(`is-loading`),e.timeline({delay:.2}).to(p,{opacity:1,filter:`blur(0px)`,y:0,duration:1.6,ease:`power3.out`,stagger:.11}).to(m,{opacity:1,duration:1.2,ease:`power2.out`},.9).to(`.veil`,{opacity:0,duration:2.6,ease:`power2.inOut`},1.1).to(a.state,{intro:1,duration:4.6,ease:`none`},.9).add(()=>{I.classList.add(`is-ready`),y.start()},2).to(g,{opacity:1,duration:1},3).add(()=>{B=!0,document.querySelector(`.veil`).style.display=`none`},5.4)})}function V(){let e=document.getElementById(`overlay`),t=[];return C.forEach((n,r)=>{if(n.id===`intro`)return;let a=document.createElement(`div`);a.className=`stop stop--${n.type} stop--c${n.chapter}`;let o=``;n.hours&&(o+=`<p class="stop__hours">${n.hours} <small>hours</small></p>`),n.title&&(o+=`<h2 class="stop__title">${n.title}</h2>`),n.label&&(o+=`<p class="stop__label">${i(n.label)}</p>`),n.text&&(o+=`<p class="stop__text">${i(n.text)}</p>`),n.href&&(o+=`<p class="stop__go"><a class="ul" href="${n.href}" tabindex="-1">${i(n.cta)}</a></p>`),a.innerHTML=o,e.appendChild(a),t.push({el:a,a:a.querySelector(`a`),i:r,last:!!n.last,o:-1,y:0})}),t}function H(e,t,n){e.forEach(e=>{let r=t-e.i,i=1-K(.16,.42,Math.abs(r));e.last&&r>-.2&&(i*=1-K(.02,.35,n));let a=r*-46;if((Math.abs(i-e.o)>.002||Math.abs(a-e.y)>.3)&&(e.o=i,e.y=a,e.el.style.opacity=i.toFixed(3),e.el.style.transform=`translate3d(0, ${a.toFixed(1)}px, 0)`,e.el.style.visibility=i>.001?`visible`:`hidden`,e.a)){let t=i>.6;e.a.style.pointerEvents=t?`auto`:`none`,e.a.tabIndex=t?0:-1}})}function U(){let e=document.querySelector(`.progress__marks`),t=[];return S.forEach((n,r)=>{let i=C.findIndex(e=>e.chapter===r&&(r!==0||e.id===`found`)),a=document.createElement(`li`);a.innerHTML=`<a href="#">${n.name}</a>`,a.style.top=`${i/(C.length-1)*100}%`,e.appendChild(a),t.push({el:a.querySelector(`a`),i,chapter:r})}),t}function W(){I.classList.add(`is-static`,`is-ready`),I.classList.remove(`is-loading`);let e=document.getElementById(`static`);e.hidden=!1,document.getElementById(`track`).style.height=`0`;let t=`<header class="static__hero"><p class="static__word">Oxide</p><p>Dead classic cars, bought by weight and rebuilt by hand. One at a time.</p></header>`;C.forEach(e=>{if(e.id===`intro`)return;if(e.type===`vista`){t+=`<div class="static__chapter"><h2>${e.title}</h2><p>${i(e.text)}</p></div>`;return}let n=e.chapter!==2;t+=`<figure class="static__fig${n?` is-dead`:``}">
      ${e.href?`<a href="${e.href}">`:``}${a(e.img,{sizes:`(min-width: 1100px) 64rem, 100vw`})}${e.href?`</a>`:``}
      <figcaption>
        ${e.hours?`<p class="stop__hours">${e.hours} <small>hours</small></p>`:``}
        ${e.title?`<h2 class="stop__title">${e.title}</h2>`:``}
        ${e.label?`<p class="stop__label">${i(e.label)}</p>`:``}
        <p class="stop__text">${i(e.text)}</p>
        ${e.href?`<p class="stop__go"><a class="ul" href="${e.href}">${i(e.cta)}</a></p>`:``}
      </figcaption>
    </figure>`}),e.innerHTML=t,document.querySelector(`.opening__skip`).addEventListener(`click`,e=>{e.preventDefault(),document.getElementById(`overview`).scrollIntoView()})}function G(){try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}function K(e,t,n){let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}function q(e,t,n){return Math.min(Math.max(e,t),n)}export{D as i,O as n,C as r,T as t};