import{C as e,O as t,h as n,i as r,k as i,l as a,m as o,p as s,r as c,t as l,u}from"./main-CxnPYag6.js";import{t as d}from"./parts-CT4JwZHp.js";var f=(e,t,n,r=``)=>`
  <div class="fld" data-f="${e}">
    <label for="${e}">${t}</label>
    ${n}
    ${r?`<span class="hint" id="${e}-h">${r}</span>`:``}
    <span class="errmsg" id="${e}-e" aria-live="polite"></span>
  </div>`,p=(e,t,n=!0)=>`
  <fieldset class="fld" data-f="${e}">
    <legend>${t.legend}</legend>
    <div class="opts">
      ${t.items.map((t,r)=>`<label class="opt"><input type="radio" name="${e}" value="${s(t)}"${n&&r===0?` required`:``}><span>${t}</span></label>`).join(``)}
    </div>
    <span class="errmsg" id="${e}-e" aria-live="polite"></span>
  </fieldset>`;function m(e,t,n){let r=a(`[data-f="${t}"]`,e);if(!r)return;r.classList.toggle(`err`,!!n);let i=a(`.errmsg`,r);i&&(i.textContent=n||``);let o=a(`input, select, textarea`,r);o&&(o.setAttribute(`aria-invalid`,n?`true`:`false`),n&&o.setAttribute(`aria-describedby`,i.id))}function h(e,t){let n=null;for(let[r,i,o]of t){let t=i(e);m(e,r,t?``:o),!t&&!n&&(n=a(`[data-f="${r}"] input, [data-f="${r}"] select, [data-f="${r}"] textarea`,e))}return n&&n.focus(),!n}var g=(e,t)=>(e.elements[t]?.value||``).trim();function _(e,t,n){t.innerHTML=n,e.hidden=!0,t.hidden=!1,t.focus({preventScroll:!0});let o=t.getBoundingClientRect().top+window.scrollY-100;window.__lenis?window.__lenis.scrollTo(o,{duration:1}):window.scrollTo({top:o,behavior:c?`auto`:`smooth`}),c||i.from(t.children,{y:30,opacity:0,duration:1,ease:`expo.out`,stagger:.08}),a(`.rs-again`,t).addEventListener(`click`,()=>{e.reset(),u(`.thumbs`,e).forEach(e=>{e.innerHTML=``}),v=[],t.hidden=!0,e.hidden=!1,a(`input, select`,e).focus(),r.refresh()}),r.refresh()}var v=[];function y(e){let t=a(`#s-photos`,e),n=a(`.thumbs`,e),r=()=>{n.innerHTML=v.map((e,t)=>`<li><img src="${e.url}" alt="${s(e.name)}"><button type="button" data-n="${t}" aria-label="Remove ${s(e.name)}">Remove</button></li>`).join(``)};t.addEventListener(`change`,()=>{[...t.files].filter(e=>e.type.startsWith(`image/`)).forEach(e=>{v.length<8&&v.push({name:e.name,url:URL.createObjectURL(e)})}),t.value=``,r()}),n.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-n]`);if(!t)return;let[n]=v.splice(Number(t.dataset.n),1);URL.revokeObjectURL(n.url),r()})}l({page:`services`,render:function(){return`
  <header class="pg-head sec-s" data-hero="light">
    <div class="wrap g12 pg-head-g">
      <p class="no pg-kick" data-r>Reader services</p>
      <h1 class="d-xxl" data-split="now">Sell a wreck, or order a car</h1>
      <p class="lede pg-dek" data-r>Two forms and the questions people ask most. Neither form sends anything from this preview: your details stay in your browser.</p>
      <nav class="rs-jump" data-r aria-label="On this page">${d(`#sell`,`Sell us a wreck`)}${d(`#commission`,`Commission a car`)}${d(`#questions`,`Questions`)}</nav>
    </div>
  </header>

  <section class="rs-strip" aria-label="Recent purchases">
    <ul class="rs-strip-in">
      ${[`wreck_015`,`wreck_017`,`wreck_018`,`wreck_041`,`bmw-remains`,`p356-found`,`found-sedan`].map(e=>`<li><button type="button" class="ph" ${n(`bought`,e,`Bought by the kilo`)} aria-label="Enlarge">${o(e,{sizes:`40vw`,alt:`A wreck we bought by weight`})}</button></li>`).join(``)}
    </ul>
  </section>

  <section class="rs sec" id="sell" aria-labelledby="sell-h">
    <div class="wrap g12 rs-g">
      <div class="rs-intro">
        <h2 class="d-xl" id="sell-h" data-split>Sell us your wreck</h2>
        <p class="lede" data-r>We pay at least scrap price by weight, often more if the car is rare or complete, and we collect at our own cost.</p>
        <ol class="rs-steps">
          <li data-r><span class="num">01</span><div><h3 class="d-s">Tell us about it</h3><p class="muted">Make, year, where it is and a few photographs if you can get close.</p></div></li>
          <li data-r><span class="num">02</span><div><h3 class="d-s">An offer by weight</h3><p class="muted">Usually the same day, on the phone. No haggling and no flattery.</p></div></li>
          <li data-r><span class="num">03</span><div><h3 class="d-s">We collect</h3><p class="muted">${t.brand.collection}. Callum photographs it where it stands before anything moves.</p></div></li>
        </ol>
        <figure class="rs-fig" data-r><button type="button" class="ph" ${n(`bought`,`wreck_007`,`A Studebaker, complete, which almost never happens`)} aria-label="Enlarge">${o(`wreck_007`,{sizes:`(min-width: 900px) 35vw, 100vw`,alt:`A pale blue Studebaker on a trailer`})}</button><figcaption>No. 244 arrived complete, which almost never happens.</figcaption></figure>
      </div>
      <form class="rs-form" id="sell-form" novalidate>
        <p class="rs-fh">Valuation request</p>
        <div class="rs-row">
          ${f(`s-make`,`Make`,`<input class="inp" id="s-make" name="make" list="makes" autocomplete="off" required placeholder="Porsche, Packard, Rover…">`)}
          ${f(`s-model`,`Model`,`<input class="inp" id="s-model" name="model" placeholder="If you know it">`)}
        </div>
        <datalist id="makes">${[...e,`Austin`,`Rover`,`Ford`,`MG`,`Jaguar`,`Volvo`,`Fiat`,`BMW`].map(e=>`<option value="${e}">`).join(``)}</datalist>
        ${f(`s-year`,`Year`,`<input class="inp" id="s-year" name="year" inputmode="numeric" required placeholder="1961" maxlength="4">`,`Roughly is fine.`)}
        ${p(`condition`,{legend:`Condition`,items:[`Complete, not running`,`Rolling shell`,`Missing big parts`,`More rust than car`]})}
        ${f(`s-where`,`Where is it?`,`<input class="inp" id="s-where" name="where" required placeholder="Town, or the nearest one">`)}
        ${f(`s-access`,`How do we get to it?`,`<select class="inp" id="s-access" name="access"><option>Next to a road</option><option>In a field or garden</option><option>In a barn or garage</option><option>Near water</option><option>Somewhere awkward</option></select>`)}
        <div class="fld" data-f="photos">
          <span class="fl" id="ph-l">Photographs</span>
          <label class="drop" for="s-photos">
            <input type="file" id="s-photos" accept="image/*" multiple aria-labelledby="ph-l ph-d">
            <span class="drop-t" id="ph-d"><b>Add photographs</b> Up to eight. They are only previewed here and never uploaded.</span>
          </label>
          <ul class="thumbs" aria-label="Selected photographs"></ul>
        </div>
        <div class="rs-row">
          ${f(`s-name`,`Your name`,`<input class="inp" id="s-name" name="name" autocomplete="name" required>`)}
          ${f(`s-contact`,`Phone or email`,`<input class="inp" id="s-contact" name="contact" autocomplete="email" required>`)}
        </div>
        ${f(`s-notes`,`Anything else`,`<textarea class="inp" id="s-notes" name="notes" rows="3" placeholder="How long it has stood, what is missing, what you know of its history"></textarea>`)}
        <button class="btn solid rs-submit" type="submit">Ask for an offer</button>
      </form>
      <div class="rs-done" id="sell-done" hidden tabindex="-1"></div>
    </div>
  </section>

  <section class="rs dark sec" id="commission" aria-labelledby="com-h">
    <div class="wrap g12 rs-g rev">
      <div class="rs-intro">
        <h2 class="d-xl" id="com-h" data-split>Commission a car</h2>
        <p class="lede" data-r>Tell us the car you want to drive. We find a wreck of it, buy it by weight and rebuild it for you, with photographs every week.</p>
        <dl class="rs-facts" data-r>
          <div><dt class="label">Waiting list</dt><dd class="num">14 months</dd></div>
          <div><dt class="label">Typical build</dt><dd class="num">10 to 16 months</dd></div>
          <div><dt class="label">Original steel</dt><dd class="num">62% on average</dd></div>
        </dl>
        <figure class="rs-fig" data-r><button type="button" class="ph" ${n(`com`,`done_129`,`A TR3, finished`)} aria-label="Enlarge">${o(`done_129`,{sizes:`(min-width: 900px) 35vw, 100vw`,alt:`A yellow Triumph TR3 seen from behind`})}</button><figcaption>A finished TR3, photographed at its first show.</figcaption></figure>
      </div>
      <form class="rs-form" id="com-form" novalidate>
        <p class="rs-fh">Commission</p>
        ${f(`c-car`,`The car you want`,`<input class="inp" id="c-car" name="car" required placeholder="Lancia Aurelia B20, Alfa Giulietta Spider…">`)}
        ${p(`era`,{legend:`Era`,items:[`Before 1940`,`1940s`,`1950s`,`1960s`,`1970s`]})}
        ${f(`c-colour`,`Colour, if you know`,`<input class="inp" id="c-colour" name="colour" placeholder="Or ask us to match the original">`)}
        <div class="rs-row">
          ${f(`c-budget`,`Budget`,`<select class="inp" id="c-budget" name="budget" required><option value="">Choose a range</option><option>Up to £80,000</option><option>£80,000 to £150,000</option><option>£150,000 to £250,000</option><option>Over £250,000</option><option>Not sure yet</option></select>`)}
          ${f(`c-when`,`When`,`<select class="inp" id="c-when" name="when"><option>No rush</option><option>Within 18 months</option><option>Within two years</option></select>`)}
        </div>
        <div class="rs-row">
          ${f(`c-name`,`Your name`,`<input class="inp" id="c-name" name="name" autocomplete="name" required>`)}
          ${f(`c-email`,`Email`,`<input class="inp" id="c-email" name="email" type="email" autocomplete="email" required>`)}
        </div>
        ${f(`c-notes`,`What it is for`,`<textarea class="inp" id="c-notes" name="notes" rows="3" placeholder="Touring, shows, a birthday, a memory"></textarea>`)}
        <button class="btn solid rs-submit" type="submit">Send the commission</button>
      </form>
      <div class="rs-done" id="com-done" hidden tabindex="-1"></div>
    </div>
  </section>

  <section class="faq sec" id="questions" aria-labelledby="faq-h">
    <div class="wrap g12">
      <header class="faq-head">
        <h2 class="d-xl" id="faq-h" data-split>Questions</h2>
        <p class="muted" data-r>The ones we are asked most, answered plainly.</p>
        <figure class="faq-fig" data-r><div class="ph par" data-par="8">${o(`wreck_016`,{sizes:`(min-width: 900px) 30vw, 100vw`,alt:`A rusted car body on a desert track`})}</div></figure>
      </header>
      <div class="faq-list">
        ${t.faq.map((e,t)=>`
          <details class="qa" data-r${t===0?` open`:``}>
            <summary><span class="d-s">${e.q}</span><span class="qa-i" aria-hidden="true"></span></summary>
            <p class="lede">${e.a}</p>
          </details>`).join(``)}
      </div>
    </div>
  </section>`},after:function(e){let t=a(`#sell-form`,e),n=a(`#com-form`,e);y(t),t.addEventListener(`submit`,n=>{n.preventDefault();let r=Number(g(t,`year`));if(!h(t,[[`s-make`,e=>g(e,`make`).length>1,`Tell us the make, even if you are not sure of the model.`],[`s-year`,()=>r>=1890&&r<=1995,`A year between 1890 and 1995, roughly is fine.`],[`condition`,e=>!!e.querySelector(`input[name="condition"]:checked`),`Pick the closest description.`],[`s-where`,e=>g(e,`where`).length>1,`Tell us roughly where it is.`],[`s-name`,e=>g(e,`name`).length>1,`We need a name to put on the offer.`],[`s-contact`,e=>/@|\d{6,}/.test(g(e,`contact`).replace(/\s/g,``)),`A phone number or an email address.`]]))return;let i=t.querySelector(`input[name="condition"]:checked`).value.toLowerCase();_(t,a(`#sell-done`,e),`
      <p class="no">Request ready</p>
      <h3 class="d-l">Thank you, ${s(g(t,`name`).split(` `)[0])}.</h3>
      <p class="lede">A ${s(String(r))} ${s(g(t,`make`))}${g(t,`model`)?` `+s(g(t,`model`)):``}, ${s(i)}, in ${s(g(t,`where`))}${v.length?`, with ${v.length} photograph${v.length>1?`s`:``}`:``}.</p>
      <p class="muted">This is a preview of the form, so nothing has been sent and nothing has left your browser. On the live site this is where we would ring you back with an offer by weight.</p>
      <button type="button" class="btn rs-again">Start another</button>`)}),n.addEventListener(`submit`,t=>{t.preventDefault(),h(n,[[`c-car`,e=>g(e,`car`).length>2,`Tell us the car you have in mind.`],[`era`,e=>!!e.querySelector(`input[name="era"]:checked`),`Pick an era.`],[`c-budget`,e=>!!g(e,`budget`),`Choose a range, or “not sure yet”.`],[`c-name`,e=>g(e,`name`).length>1,`Your name, please.`],[`c-email`,e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g(e,`email`)),`An email address we could write back to.`]])&&_(n,a(`#com-done`,e),`
      <p class="no">Commission noted</p>
      <h3 class="d-l">A ${s(g(n,`car`))}, ${s(n.querySelector(`input[name="era"]:checked`).value.toLowerCase())}.</h3>
      <p class="lede">${g(n,`colour`)?`In ${s(g(n,`colour`))}. `:``}${s(g(n,`when`))}, ${s(g(n,`budget`).toLowerCase())}.</p>
      <p class="muted">This is a preview of the form, so nothing has been sent and nothing has left your browser. On the live site, Ruth would reply with the wrecks we know of and the current waiting list.</p>
      <button type="button" class="btn rs-again">Start again</button>`)}),[t,n].forEach(e=>e.addEventListener(`input`,t=>{let n=t.target.closest(`[data-f]`);n&&n.classList.contains(`err`)&&m(e,n.dataset.f,``)}))}});