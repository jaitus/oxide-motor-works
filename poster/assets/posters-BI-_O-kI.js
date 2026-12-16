import{f as e,i as t,u as n}from"./shell-u8G78YD-.js";var r=[`circle`,`quarter`,`vbars`,`hbars`,`semi`,`diamond`,`arch`,`ring`,`tri`,`slant`,`steps`,`bench`],i=[`paper`,`red`,`ink`,`paper`,`ink`,`red`,`paper`,`ink`,`paper`,`red`,`paper`,`ink`];function a(a,o={}){let{tag:s=`a`,eager:c=!1,cls:l=``}=o,u=r[a.index%r.length],d=i[a.index%i.length],f=s===`a`?` href="build.html?no=${a.no}"`:``,p=a.wip?`<span>${a.year}</span><span>On the bench</span>`:`<span>${a.year}</span><span>${e(a.hours)} h</span>`;return`
  <${s} class="poster pv-${u} pt-${d} ${l}"${f} data-make="${n(a.make)}" data-decade="${a.decade}" data-status="${a.wip?`bench`:`delivered`}" data-no="${a.no}" data-year="${a.year}" data-hours="${a.hours}" aria-label="No. ${a.no}, ${n(a.model)}, ${a.year}">
    <span class="poster__shape" aria-hidden="true"></span>
    <span class="poster__mask${a.wip?` duo`:``}">${t(a.hero,{alt:``,eager:c})}</span>
    <span class="poster__no"><small>No.</small>${a.no}</span>
    <span class="poster__model"><b>${n(a.make)}</b> ${n(a.short)}</span>
    <span class="poster__facts">${p}</span>
    ${a.wip?`<span class="poster__flag">On the bench now</span>`:``}
  </${s}>`}export{i as n,a as r,r as t};