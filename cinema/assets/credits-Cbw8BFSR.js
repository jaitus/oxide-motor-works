import{_ as e,a as t,b as n,f as r,n as i,o as a,p as o,u as s,x as c}from"./shell-LPiMUFbt.js";a(`credits`);var l=document.getElementById(`main`),u={"CC BY 2.0":`https://creativecommons.org/licenses/by/2.0/`,"CC BY 3.0":`https://creativecommons.org/licenses/by/3.0/`,"CC BY 4.0":`https://creativecommons.org/licenses/by/4.0/`,"CC BY-SA 2.0":`https://creativecommons.org/licenses/by-sa/2.0/`,"CC BY-SA 2.5":`https://creativecommons.org/licenses/by-sa/2.5/`,"CC BY-SA 3.0":`https://creativecommons.org/licenses/by-sa/3.0/`,"CC BY-SA 4.0":`https://creativecommons.org/licenses/by-sa/4.0/`,CC0:`https://creativecommons.org/publicdomain/zero/1.0/`,"Public domain":`https://creativecommons.org/publicdomain/mark/1.0/`},d=(e=``)=>{let t=e.match(/CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?/i);return t?`https://creativecommons.org/licenses/${t[1].toLowerCase()}/${t[2]}/${t[3]?t[3].toLowerCase()+`/`:``}`:u[e]||(/CC0/i.test(e)?u.CC0:u[`Public domain`])},f=(e=``)=>e.replace(/<[^>]*>/g,``).replace(/\s+/g,` `).trim(),p=[...new Set(c.map(e=>n(f(e.artist))))].sort((e,t)=>e.localeCompare(t)),m=[...new Set(r.map(e=>e.found.split(`,`).pop().trim()))];l.innerHTML=`
<section class="roll" id="roll" aria-hidden="true" style="--roll:${Math.round(p.length*1.6+60)}s">
  <div class="roll__inner">
    <p class="roll__big">Oxide</p>
    <p>A documentary in six chapters</p>
    <h3>The crew</h3>
    ${s.map(e=>`<p>${o(e.name)}</p>`).join(``)}
    <h3>Filmed on location in</h3>
    ${m.map(e=>`<p>${o(e)}</p>`).join(``)}
    <h3>Starring</h3>
    ${r.map(e=>`<p>${o(e.model)}, ${e.year}</p>`).join(``)}
    <h3>Photography by</h3>
    ${p.map(e=>`<p>${o(e)}</p>`).join(``)}
    <h3>Music</h3>
    <p>None. This film is silent.</p>
    <h3>No cars were harmed</h3>
    <p>Several were saved.</p>
    <p class="roll__big" style="margin:30vh 0 20vh">The end</p>
  </div>
</section>
<div class="wrap" style="position:relative">
  ${t?``:`<button class="btn btn--ghost" type="button" id="roll-btn" style="position:absolute;right:var(--pad);top:-74px;z-index:3">Pause the credits</button>`}
</div>

<section class="section--tight" aria-labelledby="cr-h">
  <div class="wrap">
    <h1 class="h2" id="cr-h">Photo credits</h1>
    <p class="lede" style="margin-top:16px;max-width:60ch">Every photograph on this site is used under the licence listed next to it. ${c.length} images, by ${p.length} photographers. Car models, places and stories on this site are fictional; the photographs are of other cars, credited here.</p>
    ${Object.entries({wreck:`As found`,work:`Workshop and archive`,detail:`Details`,done:`Finished cars`}).map(([t,n])=>{let r=c.filter(e=>e.cat===t);return`
      <h2 class="h3" style="margin:56px 0 16px">${n} <span class="small">${r.length} images</span></h2>
      <table class="ctable">
        <thead><tr><th scope="col">Photo</th><th scope="col">Title</th><th scope="col">Photographer</th><th scope="col">Licence</th><th scope="col">Source</th></tr></thead>
        <tbody>
          ${r.map(t=>`<tr>
            <td><img src="${e(t.key,`sm`)}" alt="" loading="lazy" decoding="async"></td>
            <td>${o(f(t.title).replace(/^File:/,``).replace(/\.(jpe?g|png|tiff?)$/i,``))}</td>
            <td>${o(f(t.artist))}</td>
            <td><a href="${d(t.license)}" target="_blank" rel="noopener noreferrer">${o(t.license)}</a></td>
            <td><a href="${o(t.page)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons page</a></td>
          </tr>`).join(``)}
        </tbody>
      </table>`}).join(``)}
  </div>
</section>`;var h=document.getElementById(`roll-btn`);h?.addEventListener(`click`,()=>{h.textContent=document.getElementById(`roll`).classList.toggle(`is-paused`)?`Roll the credits`:`Pause the credits`}),i(l);