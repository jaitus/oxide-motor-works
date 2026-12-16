import{a as e,i as t,n,r,u as i,v as a}from"./shell-u8G78YD-.js";var o=`
<section class="ph crh">
  ${n(12)}
  <div class="g">
    <h1 class="ph__h" style="--s:1/10">Photo credits<span class="tred">.</span></h1>
    <p class="ph__p" style="--s:10/13">${a.length} photographs are used on this site. Each one is listed here with its author, its licence and where it came from. Thank you to every one of them.</p>
  </div>
</section>
<section class="crd" aria-label="Credits">
  ${[[`wreck`,`As found`],[`work`,`Work and archive`],[`detail`,`Details`],[`done`,`Finished cars`]].map(([e,n])=>{let r=a.filter(t=>t.cat===e);return`
  <div class="g crd__sec">
    <h2 class="crd__h" style="--s:1/4">${n}<span>${r.length}</span></h2>
    <ol class="crd__list" style="--s:4/13">
      ${r.map(e=>`
      <li class="crd__i">
        <span class="crd__pic">${t(e.key,{alt:``})}</span>
        <span class="crd__t">
          <span class="crd__title">${i(e.title)}</span>
          <span class="crd__by">${i(e.artist)}</span>
        </span>
        <span class="crd__l">
          ${e.licenseUrl?`<a href="${e.licenseUrl}" target="_blank" rel="noopener license">${i(e.license)}</a>`:i(e.license)}
          <a href="${i(e.page)}" target="_blank" rel="noopener">Source</a>
        </span>
      </li>`).join(``)}
    </ol>
  </div>`}).join(``)}
  <div class="g crd__note"><p style="--s:4/13">Photographs are shown cropped and, where noted on the site, in black and white or red duotone. Licences are Creative Commons or public domain as listed. Names, numbers and people at Oxide are fictional; the cars in the photographs belong to their owners.</p></div>
</section>`;r(`credits`,o),e();