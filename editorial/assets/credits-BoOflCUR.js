import{f as e,m as t,p as n,t as r}from"./main-CxnPYag6.js";var i=`wreck_002.wreck_003.wreck_004.wreck_007.wreck_011.wreck_015.wreck_016.wreck_017.wreck_018.wreck_019.wreck_020.wreck_021.wreck_022.wreck_023.wreck_025.wreck_026.wreck_027.wreck_028.wreck_029.wreck_030.wreck_031.wreck_032.wreck_033.wreck_034.wreck_038.wreck_041.work_001.work_002.work_016.work_020.work_033.work_037.work_038.work_039.work_040.work_041.work_042.work_043.work_044.work_051.detail_001.detail_002.detail_003.detail_004.detail_005.detail_006.detail_009.detail_010.detail_012.detail_013.detail_016.detail_017.detail_020.detail_027.detail_029.detail_030.detail_031.detail_032.detail_033.detail_034.done_004.done_005.done_010.done_011.done_013.done_014.done_015.done_016.done_017.done_018.done_021.done_023.done_024.done_027.done_030.done_032.done_034.done_035.done_036.done_039.done_041.done_044.done_046.done_047.done_052.done_053.done_054.done_055.done_061.done_066.done_070.done_072.done_074.done_075.done_076.done_078.done_083.done_084.done_087.done_089.done_090.done_091.done_092.done_098.done_101.done_102.done_103.done_104.done_106.done_107.done_108.done_109.done_110.done_111.done_115.done_116.done_117.done_120.done_122.done_123.done_124.done_127.done_129.done_130.done_135.done_136.found-sedan.found-sedan2.found-sedan3.packard.p356-found.p356-done.workshop.sparks.engine.wirewheel.maroon.olds.bmw-remains`.split(`.`),a={"CC BY-SA 4.0":`https://creativecommons.org/licenses/by-sa/4.0/`,"CC BY-SA 3.0":`https://creativecommons.org/licenses/by-sa/3.0/`,"CC BY-SA 3.0 de":`https://creativecommons.org/licenses/by-sa/3.0/de/deed.en`,"CC BY-SA 2.5":`https://creativecommons.org/licenses/by-sa/2.5/`,"CC BY-SA 2.0":`https://creativecommons.org/licenses/by-sa/2.0/`,"CC BY-SA 2.0 de":`https://creativecommons.org/licenses/by-sa/2.0/de/deed.en`,"CC BY-SA 2.0 fr":`https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en`,"CC BY 4.0":`https://creativecommons.org/licenses/by/4.0/`,"CC BY 3.0":`https://creativecommons.org/licenses/by/3.0/`,"CC BY 2.0":`https://creativecommons.org/licenses/by/2.0/`,CC0:`https://creativecommons.org/publicdomain/zero/1.0/`,"Public domain":`https://creativecommons.org/publicdomain/mark/1.0/`},o=[[`wreck`,`As found`],[`work`,`In the workshop and the archive`],[`detail`,`Details`],[`done`,`Finished cars`]],s=e=>e.replace(/^File:/,``).replace(/\.(jpe?g|png|webp)$/i,``).replace(/_/g,` `);r({page:`credits`,render:function(){let r=i.filter(t=>e[t]);return`
  <header class="pg-head sec-s" data-hero="light">
    <div class="wrap g12 pg-head-g">
      <p class="no pg-kick" data-r>Colophon</p>
      <h1 class="d-xxl" data-split="now">Picture credits</h1>
      <p class="lede pg-dek" data-r>This issue uses ${r.length} photographs, all published under Creative Commons or public-domain terms. Each is listed below with its author, licence and source. Photographs illustrate the concept of the magazine; the cars shown were photographed by the people credited here.</p>
    </div>
  </header>
  <section class="cr wrap sec-s" aria-label="Credits">
    ${o.map(([i,o])=>{let c=r.filter(t=>e[t].cat===i);return c.length?`
      <h2 class="d-m cr-h">${o} <span class="muted small">${c.length} photographs</span></h2>
      <ol class="cr-list">
        ${c.map(r=>{let i=e[r],o=a[i.license];return`<li class="cr-i">
            <div class="ph cr-ph">${t(r,{sizes:`96px`,alt:``})}</div>
            <div class="cr-t">
              <p class="cr-title">${n(s(i.title))}</p>
              <p class="small muted">By ${n(i.artist)}. ${o?`<a class="lnk" href="${o}" target="_blank" rel="noopener license">${n(i.license)}</a>`:n(i.license)}. <a class="lnk" href="${n(i.page)}" target="_blank" rel="noopener">Source</a></p>
            </div>
          </li>`}).join(``)}
      </ol>`:``}).join(``)}
    <div class="cr-fonts">
      <h2 class="d-m cr-h">Type</h2>
      <p>Headlines are set in Bodoni Moda and text in Schibsted Grotesk, both under the <a class="lnk" href="https://openfontlicense.org" target="_blank" rel="noopener">SIL Open Font License</a>.</p>
    </div>
  </section>`}});