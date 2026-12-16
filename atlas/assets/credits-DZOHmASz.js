import{a as e,b as t,h as n,s as r,t as i,w as a}from"./common-DHXVDlfe.js";var o=t(`[data-root]`),s={wreck:0,work:1,detail:2,done:3},c={wreck:`As found`,work:`Workshop and archive`,detail:`Details`,done:`Finished cars`},l=Object.entries(a).sort((e,t)=>s[e[1].cat]-s[t[1].cat]||e[0].localeCompare(t[0])),u=Object.keys(s).map(e=>[e,l.filter(([,t])=>t.cat===e)]).filter(([,e])=>e.length);o.innerHTML=`
<section class="page-head">
  <div class="wrap">
    <p class="tag tag--ink">${l.length} photographs</p>
    <h1 class="h1" style="margin-top:18px">Credits</h1>
    <p class="lede">Oxide is a concept: the business, people and builds are fictional. The photographs are real, taken by the people below and shared under open licences. Thank you to every one of them. Each title links to the original file and its full licence terms.</p>
    <p class="body" style="margin-top:16px">Map geometry is Natural Earth 1:50m, in the public domain, drawn and styled for this site. Typefaces are Geist and Geist Mono, under the SIL Open Font License.</p>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    ${u.map(([e,t])=>`
      <h2 class="h3" style="margin:48px 0 16px">${c[e]} <span class="mono" style="color:var(--ink-3)">${t.length}</span></h2>
      <table class="ctable">
        <thead><tr><th scope="col">Photo</th><th scope="col">Title</th><th scope="col">Author</th><th scope="col">Licence</th></tr></thead>
        <tbody>
          ${t.map(([e,t])=>`<tr id="${e}">
            <td><img src="./img/${e}-sm.webp" alt="" loading="lazy" decoding="async" width="80" height="60"></td>
            <td><a href="${n(t.page)}" target="_blank" rel="noopener">${n(t.title)}</a><span class="k">${e}</span></td>
            <td>${n(t.artist)}</td>
            <td>${t.licenseUrl?`<a href="${t.licenseUrl}" target="_blank" rel="noopener">${n(t.license)}</a>`:n(t.license)}</td>
          </tr>`).join(``)}
        </tbody>
      </table>`).join(``)}
  </div>
</section>`,i(),r(document),e(document),location.hash&&setTimeout(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:`center`}),300);