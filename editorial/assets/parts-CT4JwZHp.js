import{a as e,c as t,h as n,m as r,p as i}from"./main-CxnPYag6.js";var a=(t,n,r=``)=>`<a class="cta" href="${t}"${r}>${n} ${e}</a>`;function o({id:e,title:a,dek:o=``,items:s,group:c,theme:l=`dark`,end:u=``}){return`
  <section class="hs ${l} sec-s" id="${e}" aria-label="${i(a)}">
    <div class="wrap hs-head">
      <h2 class="d-l" data-split>${a}</h2>
      ${o?`<p class="lede muted" data-r>${o}</p>`:``}
    </div>
    <div class="hs-view">
      <ol class="hs-track">
        ${s.map((e,a)=>`
          <li class="hs-item">
            <button type="button" class="ph" ${n(c,e.key,e.cap)} aria-label="Open photograph: ${i(e.cap)}">
              ${r(e.key,{alt:e.cap,sizes:`(min-width: 900px) 40vw, 80vw`})}
            </button>
            <p class="cap"><span class="n">${t(a+1)}</span>${i(e.cap)}</p>
          </li>`).join(``)}
        ${u?`<li class="hs-end">${u}</li>`:``}
      </ol>
    </div>
    <div class="wrap hs-foot"><span class="hs-hint muted">${s.length} photographs. Tap any to enlarge.</span><span class="hs-bar"><i></i></span></div>
  </section>`}function s(e,t=`wine`,n=`By the numbers`){return`
  <section class="nums ${t} sec-s" aria-label="${n}">
    <div class="wrap">
      <h2 class="nums-h d-s it" data-r>${n}</h2>
      <dl class="nums-grid">
        ${e.map(e=>`<div class="nums-i" data-r><dt class="label">${e.label}</dt><dd class="num nums-n"><span ${typeof e.n==`number`?`data-count="${e.n}"`:``}>${typeof e.n==`number`?e.n.toLocaleString(`en-GB`):e.n}</span>${e.suffix?`<small>${e.suffix}</small>`:``}</dd></div>`).join(``)}
      </dl>
    </div>
  </section>`}function c(e,t=``){return`
  <section class="letters sec ${t}" aria-labelledby="letters-h">
    <div class="wrap">
      <div class="letters-head">
        <h2 class="d-xl" id="letters-h" data-split>Letters</h2>
        <p class="lede muted" data-r>From the people who sold us their wrecks, and the people who drive them now.</p>
      </div>
      <div class="letters-grid">
        ${e.map((e,t)=>`
          <blockquote class="letter${t===0?` big`:``}" data-r>
            <p class="letter-q">${i(e.quote)}</p>
            <footer class="label">${i(e.who)}</footer>
          </blockquote>`).join(``)}
      </div>
    </div>
  </section>`}export{s as i,o as n,c as r,a as t};