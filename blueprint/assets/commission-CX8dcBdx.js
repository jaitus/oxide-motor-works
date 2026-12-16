const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./forms-DD61o-GG.js","./shell-BWwy0soS.js","./shell-ClUem6rJ.css"])))=>i.map(i=>d[i]);
import{T as e,_ as t,a as n,b as r,c as i,d as a,f as o,o as s,r as c,t as l,y as u}from"./shell-BWwy0soS.js";var d=`modulepreload`,f=function(e,t){return new URL(e,t).href},p={},m={},h=function(e){return e.pathname.endsWith(`.css`)},g=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=f(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=h(i);return g(p,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?m[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:d,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete m[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(m[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},v=[`1930s`,`1940s`,`1950s`,`1960s`,`1970s`],y=[`Saloon`,`Coupé`,`Convertible`,`Estate`,`Open to ideas`],b=[`Under £150,000`,`£150,000 to £250,000`,`£250,000 to £400,000`,`Over £400,000`,`Would rather discuss`],x=i.filter(e=>e.delivered).map(e=>e.colour),S={done_018:`Citroën DS 20 Super, 1970`,done_024:`Citroën DS 21`,done_032:`Citroën DS, lifting a wheel`,done_041:`Alfa Romeo Giulietta Spider, 1961`,done_066:`Mercedes-Benz 190 SL Roadster`,done_074:`Lancia Aurelia B12, 1955`,done_075:`Lancia Aurelia B12`,done_089:`Rolls-Royce Silver Cloud`,done_090:`Rolls-Royce Silver Cloud III`,done_092:`Silver Cloud I, Hooper Empress saloon`,done_103:`Rolls-Royce Silver Cloud I`,done_111:`Porsche 356 No. 1 Roadster`,done_117:`Porsche 356 1600`,done_122:`Porsche 356 1600 Cabriolet`,olds:`Oldsmobile, 1954`,done_011:`Chevrolet Bel Air Delivery, 1957`},C=e=>S[e]||t(e).title,w=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Commission a car.</h1>
      <p class="lede">Tell us the model. We find a wreck to start from, buy it by the kilo, and rebuild it for you over ten to sixteen months. You get photographs every week and the logbook at the end.</p>
    </div>
    <div class="tb">
      <div><span class="k">Waiting list</span><span class="v">About 14 months</span></div>
      <div><span class="k">Build time</span><span class="v">2,200 to 3,900 h</span></div>
      <div><span class="k">Original metal</span><span class="v">62% average</span></div>
      <div><span class="k">Updates</span><span class="v">Weekly photographs</span></div>
    </div>
  </div>
</section>
<section class="wrap" aria-label="Commission request">
  <div class="form-grid">
    <div class="side">
      <h2 class="h3">From request to handover.</h2>
      <ol class="steps mt-s">
        <li><div><b>Brief</b><span>You tell us the car, the colour and how original it must be.</span></div></li>
        <li><div><b>Search</b><span>We find candidates in yards, barns and fields and send you the survey photos.</span></div></li>
        <li><div><b>Purchase</b><span>We buy the wreck by weight. You see the weighbridge ticket.</span></div></li>
        <li><div><b>Rebuild</b><span>Six stages, every hour logged, photographs every week.</span></div></li>
        <li><div><b>Handover</b><span>Two hundred road miles of testing, then the car and its bound logbook come home with you.</span></div></li>
      </ol>
    </div>
    <div class="cr">
      <div class="cr-top"><div><span>Form</span>CR-C, commission</div><div><span>Revision</span>2</div><div><span>Sheet</span>1 of 1</div><div><span>To</span>Ruth Okafor</div></div>
      <form id="comForm" novalidate>
        <div class="cr-body">
          <div class="fld" data-req="Tell us the car you have in mind."><label for="car">The car you want <small>required</small></label><input type="text" id="car" name="car" placeholder="e.g. Lancia Aurelia B20 GT"><span class="err"></span></div>
          <div class="fld" data-req="Pick a decade.">
            <span class="lab">Decade <small>required</small></span>
            <div class="opts">${v.map(e=>`<label class="opt"><input type="radio" name="decade" value="${e}"><span>${e}</span></label>`).join(``)}</div>
            <span class="err"></span>
          </div>
          <div class="fld">
            <span class="lab">Body</span>
            <div class="opts">${y.map(e=>`<label class="opt"><input type="radio" name="body" value="${e}"><span>${e}</span></label>`).join(``)}</div>
          </div>
          <div class="row2">
            <div class="fld"><label for="colour">Colour <small>optional</small></label><input type="text" id="colour" name="colour" list="cols" placeholder="Factory colour or your own"><datalist id="cols">${x.map(e=>`<option value="${a(e)}">`).join(``)}</datalist></div>
            <div class="fld"><label for="budget">Budget</label><select id="budget" name="budget">${b.map(e=>`<option>${e}</option>`).join(``)}</select></div>
          </div>
          <div class="fld">
            <label for="orig">Original metal, at least <small id="origOut">60%</small></label>
            <input class="range" type="range" id="orig" name="original" min="40" max="80" step="5" value="60">
            <div class="dim"></div>
            <span class="mono muted">Our average is 62%. Asking for more narrows the search and can add months.</span>
          </div>
          <div class="fld"><label for="cnotes">What matters to you <small>optional</small></label><textarea id="cnotes" name="notes" placeholder="A car you remember, how you'll use it, what you'd never change."></textarea></div>
          <div class="row2">
            <div class="fld" data-req="We need a name to reply to."><label for="cname">Your name <small>required</small></label><input type="text" id="cname" name="name" autocomplete="name"><span class="err"></span></div>
            <div class="fld" data-req="Enter a valid email address."><label for="cemail">Email <small>required</small></label><input type="email" id="cemail" name="email" autocomplete="email" inputmode="email"><span class="err"></span></div>
          </div>
        </div>
        <div class="cr-foot"><p>Preview site: submitting draws up your request on this page only. Nothing is sent.</p><button class="btn solid" type="submit">Issue request ${n}</button></div>
      </form>
      <div class="issued" aria-live="polite"></div>
    </div>
  </div>
</section>
<section class="sec wrap" aria-label="Reference cars">
  <div class="sec-head split"><span class="coord">Reference sheets</span><h2 class="h2">Cars we could start from.</h2><p class="muted">Photographs of sound examples we keep for reference: lines, trim and colour. Any of these models could come back from a wreck.</p></div>
  <div class="wall">${e.map(e=>`<figure>${u(e,{lb:`reference`,cap:`Reference: ${C(e)}`,sizes:`(min-width: 900px) 25vw, 50vw`})}<figcaption>${a(C(e))}</figcaption></figure>`).join(``)}</div>
</section>
<section class="sec tight wrap" aria-label="Questions">
  <div class="form-grid">
    <div class="side"><span class="coord">Notes on this form</span><h2 class="h2 mt-s">Before you ask.</h2></div>
    <div class="faq">${[1,2,3,4].map(e=>s.faq[e]).map((e,t)=>`<details${t===0?` open`:``}><summary>${a(e.q)}</summary><p>${a(e.a)}</p></details>`).join(``)}</div>
  </div>
  <p class="mt-m"><a class="lnk" href="builds.html">See the ${o(i.length)} cars in the register ${n}</a></p>
</section>`;c(`commission`,w),l();var T=r(`#orig`);T.addEventListener(`input`,()=>{r(`#origOut`).textContent=T.value+`%`});var E=r(`#comForm`);E.addEventListener(`reset-ui`,()=>{r(`#origOut`).textContent=`60%`}),_(async()=>{let{localForm:e}=await import(`./forms-DD61o-GG.js`).then(e=>e.t);return{localForm:e}},__vite__mapDeps([0,1,2]),import.meta.url).then(({localForm:e})=>e(E,{prefix:`CR-C`,summary:e=>[[`Car`,`${e.get(`car`)}, ${e.get(`decade`)}`],[`Body`,e.get(`body`)],[`Colour`,e.get(`colour`)],[`Original metal`,`At least ${e.get(`original`)}%`],[`Budget`,e.get(`budget`)],[`Notes`,e.get(`notes`)],[`Reply to`,`${e.get(`name`)}, ${e.get(`email`)}`]]}));