import{T as e,f as t,s as n,u as r}from"./core-Q2bb0Y_c.js";/* empty css              */var i={"CC BY-SA 4.0":`https://creativecommons.org/licenses/by-sa/4.0/`,"CC BY-SA 3.0":`https://creativecommons.org/licenses/by-sa/3.0/`,"CC BY-SA 3.0 de":`https://creativecommons.org/licenses/by-sa/3.0/de/deed.en`,"CC BY-SA 2.5":`https://creativecommons.org/licenses/by-sa/2.5/`,"CC BY-SA 2.0":`https://creativecommons.org/licenses/by-sa/2.0/`,"CC BY-SA 2.0 de":`https://creativecommons.org/licenses/by-sa/2.0/de/deed.en`,"CC BY-SA 2.0 fr":`https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en`,"CC BY 4.0":`https://creativecommons.org/licenses/by/4.0/`,"CC BY 3.0":`https://creativecommons.org/licenses/by/3.0/`,"CC BY 2.0":`https://creativecommons.org/licenses/by/2.0/`,CC0:`https://creativecommons.org/publicdomain/zero/1.0/`,"Public domain":`https://creativecommons.org/publicdomain/mark/1.0/`},a={wreck:`As found`,work:`In the workshop`,detail:`Details`,done:`Finished cars`},o=Object.entries(e),s=e=>String(e||`Unknown`).replace(/\s+/g,` `).trim(),c=e=>s(e).replace(/\.(jpe?g|png|webp|tiff?)$/i,``).replace(/_/g,` `);document.getElementById(`main`).innerHTML=`
  <header class="phead wrap">
    <h1 class="phead__t">Credits</h1>
    <div class="phead__row"><p>Every photograph on this site, ${o.length} in all, with its author, licence and source. Thank you to everyone who shares their work openly. Titles are the originals; some photographs show cars other than the ones named in our captions.</p></div>
  </header>
  <section class="wrap credits">
    ${Object.entries(a).map(([e,t])=>{let a=o.filter(([,t])=>t.cat===e);return a.length?`
      <h2 class="credits__h">${t}<span>${a.length}</span></h2>
      <ol class="credits__list">
        ${a.map(([e,t])=>`
          <li class="cr">
            <span class="cr__ph">${r(e,{alt:``,sizes:`96px`})}</span>
            <span class="cr__txt">
              <a class="cr__t" href="${n(t.page)}" target="_blank" rel="noopener">${n(c(t.title))}</a>
              <span class="cr__a">${n(s(t.artist))}</span>
              ${i[t.license]?`<a class="cr__l" href="${i[t.license]}" target="_blank" rel="noopener license">${n(t.license)}</a>`:`<span class="cr__l">${n(t.license)}</span>`}
            </span>
          </li>`).join(``)}
      </ol>`:``}).join(``)}
  </section>`,t({page:`credits.html`});