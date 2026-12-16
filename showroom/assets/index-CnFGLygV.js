import{A as e,C as t,D as n,E as r,F as i,I as a,N as o,S as s,T as c,a as l,c as u,d,f,i as p,k as m,n as ee,o as te,r as ne,s as h,t as g,u as _,w as v,x as re,y as ie}from"./shell-fi722XA8.js";import{n as ae,r as oe,t as se}from"./gl-bOTAhBnH.js";p({page:`home`,theme:`dark`,run:`The showroom`});var y=()=>te,b=d.map(e=>{let n=t(e.hero),i=t(e.wreck);return{b:e,no:String(e.no),img:{src:r(e.hero),w:n.w,h:n.h,fx:e.fx??.5,fy:e.fy??.55},wreck:{src:r(e.wreck),w:i.w,h:i.h,fx:e.wfx??.5,fy:e.wfy??.55}}}),x=b.length,S=(e,t)=>(e%t+t)%t,C=(e,t,n)=>Math.min(Math.max(e,t),n),w=e=>e*e*(3-2*e),T=u?.01:1,E=g(`#app`),D=g(`#stage`),O=g(`#hud`),k=g(`#ring`),ce=g(`#ring-fill`);g(`#count-n`).textContent=e(x),ee(`.track-line i`).forEach(e=>e.style.width=100/x+`%`),g(`#hd-x`).innerHTML=`<button class="link" id="btn-index" aria-expanded="false" type="button">Index</button>`;var A={pos:0,vel:0,target:0,dragging:!1,axis:`x`,holding:!1,reveal:0,revealV:0,hold:0,intro:0,dim:0,dimTarget:0,px:0,py:0,pxT:0,pyT:0,mode:`load`,ready:!1,time:0,visible:!0},j=!1,M={x:0,y:0,w:innerWidth,h:innerHeight},N,le=[0,1,2].map(()=>{let e=document.createElement(`span`);e.className=`reel`;let t=document.createElement(`span`);return t.className=`reel-col`,t.innerHTML=[9,0,1,2,3,4,5,6,7,8,9,0].map(e=>`<span>${e}</span>`).join(``),e.appendChild(t),g(`#reels`).appendChild(e),t}),ue=b.map(({b:e})=>{let t=document.createElement(`div`);return t.className=`spec`,t.innerHTML=e.done?`
    <dl class="spec-set now">
      <div class="row"><dt>Car</dt><dd>${e.year} ${v(e.model)}</dd></div>
      <div class="row"><dt>Colour</dt><dd>${v(e.colour)}</dd></div>
      <div class="row"><dt>Hours by hand</dt><dd>${c(e.hours)}</dd></div>
    </dl>
    <dl class="spec-set then" aria-hidden="true">
      <div class="row"><dt>As found</dt><dd>${v(e.found)}</dd></div>
      <div class="row"><dt>Bought by weight</dt><dd>${c(e.bought_kg)} kg</dd></div>
      <div class="row"><dt>Original metal kept</dt><dd>${e.original_metal}%</dd></div>
    </dl>`:`
    <dl class="spec-set now">
      <div class="row"><dt>Car</dt><dd>${e.year} ${v(e.model)}</dd></div>
      <div class="row"><dt>Status</dt><dd>In preparation</dd></div>
      <div class="row"><dt>Dead for</dt><dd>${e.years_dead} years</dd></div>
    </dl>
    <dl class="spec-set then" aria-hidden="true">
      <div class="row"><dt>As found</dt><dd>${v(e.found)}</dd></div>
      <div class="row"><dt>Bought by weight</dt><dd>${c(e.bought_kg)} kg</dd></div>
      <div class="row"><dt>Parts logged so far</dt><dd>${c(e.parts)}</dd></div>
    </dl>`,g(`#specs`).appendChild(t),t}),P=g(`#sheet`),F=b.map(({b:e},t)=>{let n=document.createElement(`button`);return n.className=`thumb`,n.type=`button`,n.setAttribute(`aria-label`,`No. ${e.no}, ${e.year} ${e.model}`),n.innerHTML=`<span class="thumb-img"><img alt="" loading="lazy" src="${o(e.hero)}" style="object-position:${(e.fx??.5)*100}% ${(e.fy??.55)*100}%"></span>
    <span class="thumb-cap"><span>No. ${e.no}</span><span>${v(e.short)}</span></span>`,n.addEventListener(`click`,()=>$(t)),P.appendChild(n),n});function I(){let e=E.clientWidth,t=E.clientHeight;j=e<=760||e/t<.9,M=j?{x:0,y:0,w:e,h:Math.round(Math.min(t*.6,e*1.18)),feather:.3,shade:.25}:{x:0,y:0,w:e,h:t,feather:0,shade:.62},E.style.setProperty(`--fh`,M.h+`px`),N?.resize(e,t,M);let n=innerWidth,r=innerHeight,i=j?20:40,a=j?10:22,o=j?44:40,s=g(`.index-head`).offsetHeight||(j?150:240),c=r-(j?64:84)-s-(j?40:60),l=n-i*2,u=null;for(let e=2;e<=6;e++){let t=Math.ceil(x/e),n=(l-a*(e-1))/e,r=n*M.h/M.w;if(t*(r+o)+(t-1)*a>c){let e=(c-(t-1)*a-t*o)/t/r;n*=e,r*=e}(!u||n>u.tw)&&(u={cols:e,tw:n,th:r})}P.style.setProperty(`--gap`,a+`px`),P.style.setProperty(`--cols`,u.cols),F.forEach(e=>{e.style.setProperty(`--tw`,u.tw+`px`),e.style.setProperty(`--th`,u.th+`px`)})}var L=new Map,R=e=>(L.has(e)||L.set(e,oe(e)),L.get(e)),de=(e,t)=>{let n=S(e-t,x);return Math.min(n,x-n)},z=()=>j?1280:1800;function B(){let e=S(Math.round(A.target),x);b.forEach((t,n)=>{let r=de(n,e);r<=2?(R(t.img.src).then(e=>{de(n,S(Math.round(A.target),x))<=3&&N.addTexture(`L`+n,e,t.img,z())}).catch(()=>{}),R(t.wreck.src).then(e=>{de(n,S(Math.round(A.target),x))<=3&&N.addTexture(`W`+n,e,t.wreck,z())}).catch(()=>{})):r>3&&(N.removeTexture(`L`+n),N.removeTexture(`W`+n))})}var fe=-1,pe=!1;function me(){let t=A.pos,n=Math.floor(t),r=t-n,i=b[S(n,x)].no.split(``).map(Number),a=b[S(n+1,x)].no.split(``).map(Number),o=w(C(A.intro,0,1));le.forEach((e,t)=>{let n=a[t]-i[t];n>5&&(n-=10),n<-5&&(n+=10);let s=C((r-(2-t)*.05)/.9,0,1),c=i[t]+n*w(s);c-=(1-o)*(6+t*3),c=S(c,10),e.style.transform=`translate3d(0, ${-(c+1)}em, 0)`});for(let e=0;e<x;e++){let n=S(e-t+x/2,x)-x/2,r=C(1-Math.abs(n)*2.4,0,1),i=ue[e];(i._o!==r||r!==0)&&(i._o=r,i.style.opacity=r,i.style.transform=`translate3d(${n*56}px,0,0)`,i.style.visibility=r<.01?`hidden`:`visible`)}let s=S(t,x);g(`#track-a`).style.transform=`translate3d(${s*100}%,0,0)`,g(`#track-b`).style.transform=`translate3d(${(s-x)*100}%,0,0)`;let c=S(Math.round(t),x);if(c!==fe){fe=c;let t=b[c].b;g(`#count`).textContent=e(c+1),g(`#lot-sr`).textContent=`${t.no}, ${t.year} ${t.model}`;let n=g(`#btn-details`);n.href=m(t),n.textContent=t.done?`Catalogue entry`:`Follow the rebuild`,ue.forEach((e,t)=>e.setAttribute(`aria-hidden`,t===c?`false`:`true`))}let l=w(C(A.reveal,0,1));E.style.setProperty(`--r`,l.toFixed(3)),E.style.setProperty(`--rn`,w(C((.42-l)/.16,0,1)).toFixed(3)),E.style.setProperty(`--rt`,w(C((l-.58)/.16,0,1)).toFixed(3));let u=A.reveal>.5,d=b[c].b,f=(u?`As found: `:`Photograph: `)+re(u?d.wreck:d.hero),p=g(`#vcredit`);p.textContent!==f&&(p.textContent=f),(u!==pe||c!==O._idx)&&(pe=u,O._idx=c,g(`#hint .hint-txt`).textContent=u?`Release to restore`:d.done?`Press and hold to see it as found`:`Press and hold to look inside`),E.classList.toggle(`is-holding`,A.holding)}var he=performance.now(),V=innerWidth/2,H=innerHeight/2,U=V,W=H;function ge(e){let t=Math.min((e-he)/1e3,.05);if(he=e,A.time+=t,!A.dragging){if(u)A.pos+=(A.target-A.pos)*Math.min(1,t*14);else{let e=2*Math.sqrt(120);A.vel+=(-120*(A.pos-A.target)-e*A.vel)*t,A.pos+=A.vel*t}Math.abs(A.pos-A.target)<4e-4&&Math.abs(A.vel)<.002&&(A.pos=A.target,A.vel=0)}A.hold=A.holding?Math.min(1,A.hold+t/1.1):Math.max(0,A.hold-t/.35);let n=+!!A.holding;if(u)A.reveal+=(n-A.reveal)*Math.min(1,t*8);else{let e=A.holding?26:34,r=2*Math.sqrt(e);A.revealV+=(-e*(A.reveal-n)-r*A.revealV)*t,A.reveal=C(A.reveal+A.revealV*t,0,1.02)}!A.holding&&A.reveal<.0015&&(A.reveal=0,A.revealV=0),ce.style.strokeDashoffset=(1-A.hold).toFixed(4),A.dim+=(A.dimTarget-A.dim)*Math.min(1,t*6),A.px+=(A.pxT-A.px)*Math.min(1,t*2.2),A.py+=(A.pyT-A.py)*Math.min(1,t*2.2),l&&!A.touchRing&&(U+=(V-U)*Math.min(1,t*18),W+=(H-W)*Math.min(1,t*18),k.style.transform=`translate3d(${U}px,${W}px,0)`);let r=1.045+(u?0:.012*Math.sin(A.time*.22))+(1-w(C(A.intro,0,1)))*.12,i;if(A.reveal>.0015||A.holding){let e=S(Math.round(A.pos),x);i={a:`L`+e,b:`W`+e,metaA:b[e].img,metaB:b[e].wreck,p:C(A.reveal,0,1),melt:1,flow:[0,-1]}}else{let e=Math.floor(A.pos),t=S(e,x),n=S(e+1,x);i={a:`L`+t,b:`L`+n,metaA:b[t].img,metaB:b[n].img,p:A.pos-e,melt:0,flow:[-1,0]}}i.intro=C(A.intro,0,1),i.time=A.time,i.calm=+!!u,i.zoomA=r,i.zoomB=r,i.px=A.px,i.py=A.py,i.dim=A.dim,A.ready&&A.visible&&(N.render(i),me()),requestAnimationFrame(ge)}var G=null,K=0;function _e(e,t,n){A.touchRing=n||!l,k.classList.toggle(`touch`,A.touchRing),A.touchRing&&(k.style.transform=`translate3d(${e}px,${t}px,0)`),k.classList.add(`on`,`big`)}function q(){A.holding&&(A.holding=!1,k.classList.remove(`big`),A.touchRing&&k.classList.remove(`on`),A.touchRing=!1)}D.addEventListener(`pointerdown`,e=>{if(A.mode!==`show`||e.button>0)return;V=U=e.clientX,H=W=e.clientY;let t=performance.now();if(G={id:e.pointerId,x0:e.clientX,y0:e.clientY,pos0:A.pos,axis:null,samples:[{t,pos:A.pos}],touch:e.pointerType!==`mouse`},!G.touch)try{D.setPointerCapture(e.pointerId)}catch{}A.dragging=!0,A.vel=0,clearTimeout(K),Math.abs(A.pos-Math.round(A.pos))<.03&&(K=setTimeout(()=>{G&&!G.axis&&(A.pos=A.target=Math.round(A.pos),A.holding=!0,_e(G.x0,G.y0,G.touch))},160))}),D.addEventListener(`pointermove`,e=>{if(V=e.clientX,H=e.clientY,l&&(A.pxT=(e.clientX/innerWidth-.5)*2,A.pyT=-(e.clientY/innerHeight-.5)*2),!G||e.pointerId!==G.id)return;let t=e.clientX-G.x0,n=e.clientY-G.y0;if(!G.axis&&!A.holding&&Math.hypot(t,n)>7){if(clearTimeout(K),Math.abs(n)>Math.abs(t)*1.1&&G.touch){J(e);return}if(G.axis=`x`,G.touch)try{D.setPointerCapture(e.pointerId)}catch{}G.x0=e.clientX,G.y0=e.clientY,k.classList.add(`drag`)}if(!G.axis)return;let r=-(e.clientX-G.x0)/(M.w*(j?.82:.62)),i=Math.round(G.pos0);A.pos=C(G.pos0+r,i-1.15,i+1.15);let a=performance.now();for(G.samples.push({t:a,pos:A.pos});G.samples.length>2&&a-G.samples[0].t>90;)G.samples.shift()});function J(e){if(!(!G||e&&e.pointerId!==G.id)){if(clearTimeout(K),A.holding&&q(),G.axis){let e=G.samples[0],t=G.samples[G.samples.length-1],n=(t.pos-e.pos)/Math.max((t.t-e.t)/1e3,.016),r=Math.round(G.pos0),i=A.pos-r,a=0;Math.abs(n)>.55?a=Math.sign(n):Math.abs(i)>.3&&(a=Math.sign(i)),A.target=r+a,A.vel=u?0:C(n,-6,6),B()}else A.target=Math.round(A.pos);A.dragging=!1,k.classList.remove(`drag`),G=null}}D.addEventListener(`pointerup`,J),D.addEventListener(`pointercancel`,J),D.addEventListener(`lostpointercapture`,J),D.addEventListener(`contextmenu`,e=>e.preventDefault()),l&&(D.addEventListener(`pointerenter`,()=>{A.mode===`show`&&k.classList.add(`on`)}),D.addEventListener(`pointerleave`,()=>{A.holding||k.classList.remove(`on`)}));var Y=null;D.addEventListener(`wheel`,e=>{A.mode===`show`&&A.ready&&(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||(e.preventDefault(),e.stopPropagation(),A.holding||(Y||={base:Math.round(A.target)},A.dragging=!0,A.vel=0,A.pos=C(A.pos+e.deltaX*(e.deltaMode?.08:.0022),Y.base-1,Y.base+1),clearTimeout(Y.t),Y.t=setTimeout(()=>{let e=A.pos-Y.base;A.target=Y.base+(Math.abs(e)>.12?Math.sign(e):0),A.dragging=!1,Y=null,B()},110))))},{passive:!1});function X(e){A.target=Math.round(A.target)+e,B()}g(`#btn-prev`).addEventListener(`click`,()=>A.mode===`show`&&X(-1)),g(`#btn-next`).addEventListener(`click`,()=>A.mode===`show`&&X(1)),addEventListener(`keydown`,e=>{if(!(!A.ready||document.documentElement.classList.contains(`lb-open`)||document.body.classList.contains(`menu-open`))){if(e.key===`Escape`&&A.mode===`index`)return $(S(Math.round(A.pos),x));A.mode!==`show`||scrollY>innerHeight*.5||e.target.closest(`input, textarea, select`)||(e.key===`ArrowRight`?(e.preventDefault(),X(1)):e.key===`ArrowLeft`?(e.preventDefault(),X(-1)):e.key===` `&&!e.repeat&&!e.target.closest(`button, a`)&&(e.preventDefault(),A.pos=A.target=Math.round(A.target),A.holding=!0,k.classList.add(`big`)))}}),addEventListener(`keyup`,e=>{e.key===` `&&q()}),addEventListener(`blur`,()=>q());var ve=g(`#index`),Z=g(`#btn-index`);function ye(e){let t=e.width/M.w;return{x:e.left-M.x*t,y:e.top-M.y*t,scale:t}}function Q(){if(A.mode!==`show`)return;if(scrollY>2){y()?y().scrollTo(0,{duration:.9,onComplete:()=>setTimeout(Q,30)}):(scrollTo(0,0),setTimeout(Q,30));return}A.mode=`index`,y()?.stop(),document.body.classList.add(`no-scroll`),q(),A.target=Math.round(A.pos);let e=S(A.target,x);ve.hidden=!1,I(),F.forEach((t,n)=>t.classList.toggle(`is-current`,n===e)),Z.textContent=`Close`,Z.setAttribute(`aria-expanded`,`true`),k.classList.remove(`on`);let t=F[e].querySelector(`.thumb-img`).getBoundingClientRect();a.set(D,{clipPath:`inset(0px 0px ${E.clientHeight-M.h}px 0px)`}),a.to(O,{autoAlpha:0,duration:.35*T,ease:`ios`}),a.to(D,{...ye(t),duration:1.15*T,ease:`glide`}),F.forEach((t,n)=>{let r=t.querySelector(`.thumb-img`),i=t.querySelector(`.thumb-cap`);if(n===e)a.set(r,{autoAlpha:0}),a.fromTo(i,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.8*T,ease:`ios`,delay:.8*T});else{let o=n-e;a.fromTo(t,{autoAlpha:0,x:Math.sign(o)*60},{autoAlpha:1,x:0,duration:1.1*T,ease:`ios`,delay:(.4+Math.abs(o)*.04)*T}),a.set(r,{autoAlpha:1}),a.set(i,{autoAlpha:1,y:0})}}),a.fromTo(`.index-head`,{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:+T,ease:`ios`,delay:.5*T}),a.delayedCall(1.15*T,()=>{a.set(F[e].querySelector(`.thumb-img`),{autoAlpha:1}),a.to(D,{autoAlpha:0,duration:.35*T,ease:`none`})})}function $(e){if(A.mode!==`index`)return;A.mode=`closing`,a.killTweensOf(D);let t=Math.round(A.pos),n=S(e-S(t,x),x);n>x/2&&(n-=x),A.pos=A.target=t+n,A.vel=0,B();let r=F[e].querySelector(`.thumb-img`).getBoundingClientRect();a.set(D,{...ye(r),autoAlpha:1}),F.forEach((t,n)=>{n===e?a.set(t.querySelector(`.thumb-img`),{autoAlpha:0,delay:.05}):a.to(t,{autoAlpha:0,x:Math.sign(n-e)*50,duration:.6*T,ease:`ios`})}),a.to(F[e].querySelector(`.thumb-cap`),{autoAlpha:0,duration:.3*T}),a.to(`.index-head`,{autoAlpha:0,y:-10,duration:.5*T,ease:`ios`}),a.to(D,{x:0,y:0,scale:1,duration:1.1*T,ease:`glide`,delay:.05,onComplete:()=>{a.set(D,{clearProps:`clipPath`}),ve.hidden=!0,F.forEach(e=>a.set([e,e.querySelector(`.thumb-img`),e.querySelector(`.thumb-cap`)],{clearProps:`all`})),A.mode=`show`,y()?.start(),document.body.classList.remove(`no-scroll`),l&&D.matches(`:hover`)&&k.classList.add(`on`)}}),a.delayedCall(.75*T,()=>a.to(O,{autoAlpha:1,duration:.6*T,ease:`ios`})),Z.textContent=`Index`,Z.setAttribute(`aria-expanded`,`false`)}Z.addEventListener(`click`,()=>{A.mode===`index`?$(S(Math.round(A.pos),x)):Q()});async function be(){I();let t=new ae(D);N=t.ok?t:new se(D),t.ok||E.classList.add(`no-gl`),I();let n=[0,1,x-1],r=n.flatMap(e=>[b[e].img.src,b[e].wreck.src]),i=0,o=g(`#loader-bar`);try{await Promise.all(r.map(t=>R(t).then(()=>{i++,o.style.transform=`scaleX(${i/r.length})`,g(`#loader-n`).textContent=e(Math.round(i/r.length*x))})))}catch{g(`.loader-count`).textContent=`Some photographs could not load. Please reload.`;return}await Promise.all(n.map(async e=>{N.addTexture(`L`+e,await R(b[e].img.src),b[e].img,z()),N.addTexture(`W`+e,await R(b[e].wreck.src),b[e].wreck,z())}));try{await document.fonts.ready}catch{}A.ready=!0,A.mode=`intro`,a.timeline({defaults:{ease:`ios`}}).to(`#loader-bar`,{scaleX:1,duration:.3*T}).to(`.loader-line`,{scaleX:0,transformOrigin:`right`,duration:.6*T,ease:`glide`},`+=0.05`).to(`.loader-count`,{autoAlpha:0,duration:.4*T},`<`).set(`#loader`,{display:`none`}).add(()=>E.classList.remove(`is-loading`)).to(A,{intro:1,duration:2.2*T,ease:`glide`}).fromTo(`#hd`,{autoAlpha:0,y:-10},{autoAlpha:1,y:0,duration:1.1*T},`-=1.4`).fromTo([`.lot-no`,`.specs`,`.actions`,`.track`,`.vcredit`],{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:1.1*T,stagger:.07*T},`-=1.2`).add(()=>{A.mode=`show`,l&&D.matches(`:hover`)&&k.classList.add(`on`),B();let e=0,t=()=>{if(e>=x)return;let n=b[e++];Promise.all([R(n.img.src),R(n.wreck.src)]).catch(()=>{}).finally(()=>setTimeout(t,120))};t()})}var xe;addEventListener(`resize`,()=>{cancelAnimationFrame(xe),xe=requestAnimationFrame(()=>{I(),A.mode===`index`&&a.set(D,ye(F[S(Math.round(A.pos),x)].querySelector(`.thumb-img`).getBoundingClientRect()))})}),new IntersectionObserver(([e])=>{A.visible=e.isIntersecting}).observe(E),requestAnimationFrame(ge),be(),window.__showroom={S:A,go:X,openIndex:Q,closeIndex:$};var Se=[233,230,223].map(e=>d.find(t=>t.no===e)),Ce=d.filter(e=>e.done);if(g(`#rest`).innerHTML=`
  <section class="wrap h-intro">
    <div class="h-intro-num">
      <p class="display" data-count="${_.carsRebuilt}">${_.carsRebuilt}</p>
      <p class="dim">Cars rebuilt since ${_.founded}</p>
    </div>
    <div class="h-intro-copy" data-rv>
      <p class="lead">${_.promise} Every one of them was dead when we found it: in a barn, a field, a scrapyard or a river. We pay what the steel is worth, then spend around ${c(_.avgHours)} hours giving it back its life.</p>
      <dl class="rows">
        <div class="row"><dt>Hours by hand, on average</dt><dd>${c(_.avgHours)}</dd></div>
        <div class="row"><dt>Parts logged per car</dt><dd>${c(_.partsPerCar)}</dd></div>
        <div class="row"><dt>Original metal kept, this season</dt><dd>${ie}%</dd></div>
        <div class="row"><dt>Waiting list for a commission</dt><dd>About 14 months</dd></div>
        <div class="row"><dt>Collection</dt><dd>${_.collection}</dd></div>
      </dl>
      <p class="links"><a class="link arrow" href="builds.html">See all twelve lots</a><a class="link arrow" href="process.html">How a car is rebuilt</a></p>
    </div>
  </section>

  <section class="h-feat" aria-label="Three lots from this season">
    <div class="wrap sec-head" data-rv><p class="dim">Three lots from this season</p><a class="link" href="builds.html">The full catalogue</a></div>
    ${Se.map((e,t)=>`
      <article class="h-lot">
        ${h(e.hero,{cap:`Lot ${e.no}. ${e.year} ${e.model}, as delivered in ${e.delivered}. ${e.colour}.`,group:`feat`,cls:`plate--full`,fx:e.fx*100,fy:e.fy*100})}
        <div class="wrap h-lot-cap">
          <a class="h-lot-no display" href="${m(e)}" aria-label="Lot ${e.no} catalogue entry">${e.no}</a>
          <div class="h-lot-text" data-rv>
            <p>${e.year} ${v(e.model)}</p>
            <p class="dim">${v(e.found)}. Dead for ${e.years_dead} years. Bought for ${c(e.bought_kg)} kg of scrap.</p>
            <p>${v(e.story)}</p>
            <a class="link arrow" href="${m(e)}">Read the catalogue entry</a>
          </div>
          <figure class="h-lot-found" data-rv>
            <button class="plate-img" type="button" data-lb="feat" data-k="${e.wreck}" data-cap="Lot ${e.no}, as found. ${v(e.found)}.">${n(e.wreck,{size:`(max-width: 760px) 40vw, 260px`,alt:`Lot ${e.no} as found`})}</button>
            <figcaption class="dim">As found, after ${e.years_dead} years</figcaption>
          </figure>
        </div>
      </article>`).join(``)}
  </section>

  <section class="wrap h-table" aria-label="Index of lots">
    <div class="sec-head" data-rv><p class="dim">Index of lots</p><p class="dim">${Ce.length} delivered, 1 in preparation</p></div>
    <ol class="lot-table">
      ${d.map(e=>`
        <li><a href="${m(e)}" data-thumb="${o(e.hero)}">
          <span class="lt-no">${e.no}</span>
          <span class="lt-img">${n(e.hero,{size:`120px`,alt:``})}</span>
          <span class="lt-car">${e.year} ${v(e.model)}</span>
          <span class="lt-found dim">${v(e.found)}</span>
          <span class="lt-h">${e.done?c(e.hours)+` h`:`On the bench`}</span>
          <span class="lt-d dim">${e.done?e.delivered:`Now`}</span>
        </a></li>`).join(``)}
    </ol>
    <div class="lt-float" aria-hidden="true"></div>
  </section>

  <section class="h-proc" aria-label="Provenance of a rebuild">
    <div class="wrap sec-head" data-rv><p class="dim">Provenance of a rebuild, in six stages</p><a class="link" href="process.html">The whole process</a></div>
    <div class="h-proc-pin">
      <div class="h-proc-track">
        ${f.process.map(t=>`
          <article class="h-step">
            ${h(t.photos[0],{cap:t.line,group:`proc`,size:`(max-width: 900px) 86vw, 44vw`,cr:!1})}
            <div class="h-step-cap">
              <span class="h-step-n display">${e(t.n)}</span>
              <div><p>${t.name}</p><p class="dim">${t.hours}</p></div>
            </div>
          </article>`).join(``)}
      </div>
    </div>
  </section>

  <section class="h-archive" aria-label="Why we do this">
    ${h(`work_001`,{cap:`Paris, 1925. Cars were built to be mended, by people who knew how.`,group:`arch`,cls:`plate--full`})}
    <div class="wrap h-archive-in">
      <p class="lead" data-rv>A car from the 1950s was made by hand, by people with hammers and wooden bucks and a feel for steel. Most of it can be made again the same way. That is all we do. We are not restorers of cars that have been loved; we only take on the ones that someone else gave up on.</p>
      <div class="h-archive-pair">
        ${h(`work_039`,{cap:`Rebuilding an engine in the desert, early 1920s.`,group:`arch`,size:`(max-width: 760px) 100vw, 33vw`})}
        ${h(`work_040`,{cap:`Tacoma, 1920. A car and the people who kept it running.`,group:`arch`,size:`(max-width: 760px) 100vw, 33vw`})}
      </div>
    </div>
  </section>

  <section class="wrap h-letters" aria-label="From the correspondence">
    <div class="sec-head" data-rv><p class="dim">From the correspondence</p><a class="link" href="workshop.html">The house</a></div>
    <div class="letters">
      ${f.testimonials.map(e=>{let t=(e.who.match(/No\. (\d+)/)||[])[1],r=d.find(e=>String(e.no)===t);return`<figure class="letter" data-rv>
          <a class="letter-img" href="${m(r)}" aria-label="Lot ${t}">${n(r.hero,{size:`160px`,alt:``})}</a>
          <blockquote><p>“${v(e.quote)}”</p></blockquote>
          <figcaption class="dim">${v(e.who)}</figcaption>
        </figure>`}).join(``)}
    </div>
  </section>

  <section class="wrap h-notes" aria-label="Notes from the workshop">
    <div class="sec-head" data-rv><p class="dim">Notes from the workshop</p><a class="link" href="journal.html">All notes</a></div>
    <div class="notes-row">
      ${f.journal.slice(0,3).map((e,t)=>`
        <a class="note" href="journal.html?i=${t}" data-rv>
          <span class="note-img">${n(e.photo,{size:`(max-width: 760px) 100vw, 30vw`,alt:``})}</span>
          <span class="dim">${s(e.date)}</span>
          <span class="note-t">${v(e.title)}</span>
          <span class="dim">${v(e.excerpt)}</span>
        </a>`).join(``)}
    </div>
  </section>

  <section class="h-cta" aria-label="Enquiries">
    <a class="cta" href="sell.html">
      <span class="cta-img">${n(`wreck_022`,{size:`(max-width: 760px) 100vw, 50vw`,alt:``})}</span>
      <span class="display cta-w">Consign</span>
      <span class="cta-t">Have a dead classic in a barn, a field or a garden? We pay at least scrap weight and collect it ourselves.</span>
      <span class="link arrow">Value a wreck</span>
    </a>
    <a class="cta" href="commission.html">
      <span class="cta-img">${n(`done_087`,{size:`(max-width: 760px) 100vw, 50vw`,alt:``})}</span>
      <span class="display cta-w">Commission</span>
      <span class="cta-t">Tell us the car you want. We find a dead one and rebuild it for you, by hand. About fourteen months.</span>
      <span class="link arrow">Begin a commission</span>
    </a>
  </section>`,i.create({trigger:`#rest`,start:`top 40px`,onToggle:e=>{document.body.dataset.theme=e.isActive?`paper`:`dark`}}),ee(`[data-count]`).forEach(e=>{let t=+e.dataset.count,n={v:u?t:0};u||(e.textContent=`0`),i.create({trigger:e,start:`top 85%`,once:!0,onEnter:()=>a.to(n,{v:t,duration:2.2,ease:`ios`,onUpdate:()=>e.textContent=Math.round(n.v)})})}),l){let e=g(`.lt-float`),t=!1,n=0,r=0,i=0,o=0;g(`.lot-table`).addEventListener(`pointerover`,n=>{let r=n.target.closest(`a`);r&&(e.style.backgroundImage=`url(${r.dataset.thumb})`,t=!0,e.classList.add(`on`))}),g(`.lot-table`).addEventListener(`pointerleave`,()=>{t=!1,e.classList.remove(`on`)}),addEventListener(`pointermove`,e=>{n=e.clientX,r=e.clientY}),a.ticker.add(()=>{t&&(i+=(n-i)*.18,o+=(r-o)*.18,e.style.transform=`translate3d(${i+28}px, ${o-90}px, 0)`)})}a.matchMedia().add(`(min-width: 901px) and (prefers-reduced-motion: no-preference)`,()=>{let e=g(`.h-proc-track`),t=()=>e.scrollWidth-innerWidth;a.to(e,{x:()=>-t(),ease:`none`,scrollTrigger:{trigger:`.h-proc-pin`,start:`top top`,end:()=>`+=`+t(),pin:!0,scrub:.8,invalidateOnRefresh:!0}})}),ne(g(`#rest`));