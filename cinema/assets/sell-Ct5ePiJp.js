import{S as e,i as t,l as n,m as r,n as i,o as a,p as o}from"./shell-LPiMUFbt.js";import{r as s}from"./components-BY4wtZbB.js";import{n as c,t as l}from"./forms-hMmYbspN.js";a(`sell`);var u=document.getElementById(`main`),d=[[`Small sports car or roadster`,750],[`Saloon or coupé`,1100],[`Large saloon or estate`,1450],[`Limousine, pickup or truck`,1900]];u.innerHTML=`
${s({key:`wreck_017`,grade:`teal`,k:`Be in the next episode`,title:`Sell us your wreck`,lede:`We pay at least scrap price by weight, often more if the car is rare or complete, and we collect it at our own cost. ${n.collection}.`,alt:`An abandoned car in a field`})}

<section class="section--tight" aria-labelledby="form-h">
  <div class="wrap formpage">
    <div>
      <h2 class="h2" id="form-h" style="margin-bottom:12px">Tell us about the car</h2>
      <p class="small" style="margin-bottom:32px;max-width:52ch">Five minutes is enough. Rough answers are fine; we will ask for the rest when we call. This form stays on your device until you press send, and in this version it is not sent anywhere at all.</p>
      <form class="form" id="sell-form">
        <div class="form__two">
          ${c(`make`,`Make`,{required:!0,placeholder:`Porsche, Jaguar, Packard…`})}
          ${c(`model`,`Model`,{placeholder:`356, Mark IX…`})}
          ${c(`year`,`Year, roughly`,{type:`number`,required:!0,placeholder:`1958`,attrs:`min="1900" max="1995" inputmode="numeric"`})}
          ${c(`body`,`Body type`,{required:!0,options:d.map(e=>e[0])})}
        </div>
        <fieldset class="fieldset" data-required>
          <legend>What state is it in?</legend>
          <div class="choices">
            ${[[`runs`,`It still runs`,`Or did recently`],[`rolling`,`Rolling`,`Wheels turn, engine does not`],[`shell`,`A shell`,`Body, little else`],[`pieces`,`In pieces`,`Boxes, halves, parts`]].map(([e,t,n],r)=>`<label class="choice"><input type="radio" name="condition" value="${t}"><span><b>${t}</b><small>${n}</small></span></label>`).join(``)}
          </div>
          <span class="err" aria-live="polite"></span>
        </fieldset>
        ${c(`location`,`Where is it?`,{required:!0,placeholder:`Town and what it is sitting in: barn, field, garage, river…`})}
        <div class="field">
          <span>Photographs <span class="muted">(optional)</span></span>
          <label class="drop" id="drop">
            <input type="file" id="photos" accept="image/*" multiple>
            <b>Add photos of the car</b>
            <span class="small">Tap to choose, or drop them here. They only preview on this screen.</span>
          </label>
          <div class="thumbs" id="thumbs" aria-live="polite"></div>
        </div>
        <div class="form__two">
          ${c(`name`,`Your name`,{required:!0,attrs:`autocomplete="name"`})}
          ${c(`email`,`Email`,{type:`email`,required:!0,attrs:`autocomplete="email"`})}
          ${c(`phone`,`Phone`,{type:`tel`,attrs:`autocomplete="tel"`})}
          ${c(`since`,`How long has it been off the road?`,{placeholder:`About 30 years`})}
        </div>
        ${c(`notes`,`Anything else`,{type:`textarea`,placeholder:`History, what is missing, how to get to it…`})}
        <div><button class="btn btn--play" type="submit">Send it to the workshop</button></div>
      </form>
      <div class="wrapup" id="done" hidden tabindex="-1">
        <h2 class="h2">That’s a wrap.</h2>
        <p class="lede" id="done-msg"></p>
        <p class="small">Nothing has been sent: this is a concept site, so your answers stayed on this page. On the real thing, Callum would call within two working days.</p>
        <div><button class="btn btn--ghost" type="button" id="again">Tell us about another car</button></div>
      </div>
    </div>
    <aside class="slate" aria-label="Your car so far">
      <div class="slate__head"><p class="slate__t">The slate</p><span class="mono muted">Scene 1, take 1</span></div>
      <dl>
        <dt>Car</dt><dd data-s="car">Not filled in yet</dd>
        <dt>Condition</dt><dd data-s="cond">Not filled in yet</dd>
        <dt>Location</dt><dd data-s="loc">Not filled in yet</dd>
        <dt>Photos</dt><dd data-s="ph">None yet</dd>
      </dl>
      <div class="slate__offer">
        <span class="small">Our offer starts from scrap weight</span>
        <b data-s="kg">Pick a body type</b>
        <p class="small" style="margin-top:8px">A typical car of that type weighs about this. We pay at least scrap price for it, more if it is rare or complete.</p>
      </div>
    </aside>
  </div>
</section>

<section class="section" aria-labelledby="faq-h">
  <div class="wrap story-grid" style="align-items:start">
    <div>
      <h2 class="h2" id="faq-h">Questions people ask</h2>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:32px">
        ${t(`wreck_023`,{alt:`A rusted pickup by a house`,lb:`sell`,cap:`A pickup by the house`,ratio:`1`})}
        ${t(`wreck_025`,{alt:`A truck in an overgrown orchard`,lb:`sell`,cap:`In an orchard`,ratio:`1`})}
        ${t(`wreck_034`,{alt:`An old truck behind a fence`,lb:`sell`,cap:`Behind a fence`,ratio:`1`})}
        ${t(`wreck_022`,{alt:`A truck far out in a field`,lb:`sell`,cap:`Out in the field`,ratio:`1`})}
      </div>
    </div>
    <div class="faq">
      ${e.faq.map((e,t)=>`<details${t===0?` open`:``}><summary>${o(e.q)}</summary><p>${o(e.a)}</p></details>`).join(``)}
    </div>
  </div>
</section>`;var f=document.getElementById(`sell-form`),p=document.getElementById(`thumbs`),m=document.getElementById(`photos`),h=document.getElementById(`drop`),g=[],_=e=>u.querySelector(`[data-s="${e}"]`);function v(){p.innerHTML=g.map((e,t)=>`<figure><img src="${e.url}" alt="Your photo ${t+1}"><button type="button" data-rm="${t}" aria-label="Remove photo ${t+1}">×</button></figure>`).join(``),_(`ph`).textContent=g.length?`${g.length} photo${g.length>1?`s`:``}`:`None yet`}function y(e){[...e].filter(e=>e.type.startsWith(`image/`)).slice(0,12-g.length).forEach(e=>g.push({url:URL.createObjectURL(e)})),v()}m.addEventListener(`change`,()=>{y(m.files),m.value=``}),p.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm]`);t&&(URL.revokeObjectURL(g[+t.dataset.rm].url),g.splice(+t.dataset.rm,1),v())}),[`dragenter`,`dragover`].forEach(e=>h.addEventListener(e,e=>{e.preventDefault(),h.classList.add(`is-over`)})),[`dragleave`,`drop`].forEach(e=>h.addEventListener(e,e=>{e.preventDefault(),h.classList.remove(`is-over`)})),h.addEventListener(`drop`,e=>y(e.dataTransfer.files)),l(f,{onChange(e){let t=[e.get(`year`),e.get(`make`),e.get(`model`)].filter(Boolean).join(` `);_(`car`).textContent=t||`Not filled in yet`,_(`cond`).textContent=e.get(`condition`)||`Not filled in yet`,_(`loc`).textContent=e.get(`location`)||`Not filled in yet`;let n=d.find(t=>t[0]===e.get(`body`));_(`kg`).textContent=n?`About ${r(n[1])} kg`:`Pick a body type`},onDone(e){f.hidden=!0;let t=document.getElementById(`done`);document.getElementById(`done-msg`).textContent=`Thanks, ${e.get(`name`).split(` `)[0]}. We have the ${[e.get(`year`),e.get(`make`),e.get(`model`)].filter(Boolean).join(` `)} in ${e.get(`location`)} on the slate${g.length?`, with ${g.length} photo${g.length>1?`s`:``}`:``}.`,t.hidden=!1,t.focus()}}),document.getElementById(`again`).addEventListener(`click`,()=>{f.reset(),g=[],v(),f.hidden=!1,document.getElementById(`done`).hidden=!0,f.dispatchEvent(new Event(`change`)),f.querySelector(`input`).focus()}),i(u);