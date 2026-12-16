import{b as e,c as t,f as n,i as r,o as i,x as a}from"./shell-CJ7LUWwM.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./media-BFKBbP8H.js";import{t as f}from"./articles-Cd-ACa6Q.js";function p(){let e=new Set,t=t=>t&&e.add(t);return a.process.forEach(e=>e.photos.forEach(t)),a.builds.forEach(e=>[...e.before,...e.after,...e.details].forEach(t)),a.wrecks_extra.forEach(t),a.details_extra.forEach(t),a.history_bw.forEach(t),a.journal.forEach(e=>t(e.photo)),[...l.wrecks,...l.work].forEach(e=>t(e.img)),[...l.wreckAmbient,...l.workAmbient,...l.doneAmbient,l.last].forEach(t),Object.values(c).flat().forEach(t),t(o.hero),o.team.forEach(t),o.history.forEach(e=>t(e.key)),o.bench.forEach(t),t(u.hero),u.bought.forEach(t),t(d.hero),d.strip.forEach(t),t(s.hero),s.strip.forEach(t),e}var m={CC0:`https://creativecommons.org/publicdomain/zero/1.0/`,"Public domain":`https://creativecommons.org/publicdomain/mark/1.0/`,"CC BY 2.0":`https://creativecommons.org/licenses/by/2.0/`,"CC BY 3.0":`https://creativecommons.org/licenses/by/3.0/`,"CC BY 4.0":`https://creativecommons.org/licenses/by/4.0/`,"CC BY-SA 2.0":`https://creativecommons.org/licenses/by-sa/2.0/`,"CC BY-SA 2.0 de":`https://creativecommons.org/licenses/by-sa/2.0/de/`,"CC BY-SA 2.0 fr":`https://creativecommons.org/licenses/by-sa/2.0/fr/`,"CC BY-SA 2.5":`https://creativecommons.org/licenses/by-sa/2.5/`,"CC BY-SA 3.0":`https://creativecommons.org/licenses/by-sa/3.0/`,"CC BY-SA 3.0 de":`https://creativecommons.org/licenses/by-sa/3.0/de/`,"CC BY-SA 4.0":`https://creativecommons.org/licenses/by-sa/4.0/`},h=p();f.forEach(e=>e.body.forEach(e=>e.t===`img`&&h.add(e.key)));var g=[...h].filter(t=>e[t]).sort(),_=[[`wreck`,`As found`],[`work`,`In the shop, and the archive`],[`detail`,`Details`],[`done`,`Finished cars`]],v=e=>e.replace(/\.(jpe?g|png)$/i,``),y=e=>{let t=e.split(/\s+—\s+|,\s*releases|\.\s+Please/)[0].trim();return t.length>90?t.slice(0,88)+`…`:t},b=document.getElementById(`main`);b.innerHTML=`
  <header class="hero hero--plain wrap">
    <h1 data-r>Photo credits.</h1>
    <p class="lede" data-r>Every photograph on this site is a real one, by the people named below, used under the licence shown. The business, its cars and its people are fictional; the photographs do not show Oxide's work. ${g.length} photographs in all, plus crops and a texture made from them.</p>
  </header>
  ${_.map(([r,i])=>{let a=g.filter(t=>e[t].cat===r);return a.length?`<section class="sec wrap">
      <div class="sec__head" data-r><h2>${i}</h2><p>${a.length} photographs</p></div>
      <ul class="credits">
        ${a.map(r=>{let i=e[r],a=m[i.license];return`<li class="credit">
            <a class="ph credit__ph" href="img/${r}.webp" data-lb="credits" data-cap="${n(v(i.title))}">
              <img src="img/${r}-sm.webp" alt="${n(t(r))}" loading="lazy" decoding="async" width="160" height="107" />
            </a>
            <div class="credit__t">
              <p class="credit__title">${n(v(i.title))}</p>
              <p>By ${n(y(i.artist))}</p>
              <p>${a?`<a class="ul" href="${a}" target="_blank" rel="noopener">${n(i.license)}</a>`:n(i.license)}, <a class="ul" href="${n(i.page)}" target="_blank" rel="noopener">source on Wikimedia Commons</a></p>
            </div>
          </li>`}).join(``)}
      </ul>
    </section>`:``}).join(``)}
  <section class="sec wrap">
    <p class="lede">Some photographs are cropped, toned or tinted on this site. Where a licence is share-alike, those changes are shared under the same licence. Fonts: Gloock and Geist Mono, both under the SIL Open Font License.</p>
  </section>
`,i({active:`credits`}),r(),document.querySelectorAll(`.credit__ph img`).forEach(e=>{e.complete?e.parentElement.classList.add(`is-in`):e.addEventListener(`load`,()=>e.parentElement.classList.add(`is-in`),{once:!0})});