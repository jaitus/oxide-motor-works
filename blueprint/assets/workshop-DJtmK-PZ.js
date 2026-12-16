import{N as e,O as t,a as n,d as r,o as i,r as a,t as o,v as s,y as c}from"./shell-BWwy0soS.js";var l=e=>[...e].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7);function u(e){let t=l(e),n=`M2 12`,r=2;for(let e=0;e<6;e++){t=t*0x41c64e6d+12345>>>0;let e=r+26+t%14,i=2+t%7,a=14+(t>>4)%5;n+=` C${r+8} ${i}, ${e-8} ${a}, ${e} ${8+(t>>8)%6}`,r=e}return n+=` L${r+18} 9`,`<svg class="sigline draw" data-io viewBox="0 0 ${r+22} 20" preserveAspectRatio="none" aria-hidden="true"><path class="ln" d="${n}"/></svg>`}var d=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Six people, one car at a time.</h1>
      <p class="lede">Oxide started in ${i.brand.founded} in a single lock-up with one welder. It is still small on purpose: six people, each of whom signs off their part of every car.</p>
    </div>
    <div class="tb">
      <div><span class="k">Founded</span><span class="v">${i.brand.founded}</span></div>
      <div><span class="k">Cars rebuilt</span><span class="v">${i.brand.carsRebuilt}</span></div>
      <div><span class="k">Team</span><span class="v">${i.team.length}</span></div>
      <div><span class="k">Address</span><span class="v">${r(i.brand.address)}</span></div>
    </div>
  </div>
  <div class="mt-l">${c(`workshop`,{lb:`workshop`,cap:`The workshop floor, Unit 4`,sizes:`100vw`,cls:`wide-hero`,eager:!0})}</div>
</section>
<section class="sec wrap" aria-label="The team">
  <div class="sec-head split">
    <span class="coord">Title block, drawn and checked</span>
    <h2 class="h2">Drawn by, checked by.</h2>
    <p class="muted">On an engineering drawing, the title block names who drew it and who checked it. Every Oxide car carries the same: the names of the people who did the work, and the one who checked it.</p>
  </div>
  <div class="team">
    ${i.team.map((t,n)=>`
    <div class="tm rv">
      ${c(e[n],{lb:`team`,cap:`${t.role}: ${t.name}'s part of the workshop`,sizes:`170px`})}
      <div>
        <span class="role">${s(n+1)} ${r(t.role)}</span>
        <h3 class="nm">${r(t.name)}</h3>
        ${u(t.name)}
        <span class="db">${n%2?`Checked by`:`Drawn by`}</span>
        <p>${r(t.line)}</p>
      </div>
    </div>`).join(``)}
  </div>
</section>
<section class="sec wrap" aria-label="History">
  <div class="sec-head split">
    <span class="coord">Archive, why we do this</span>
    <h2 class="h2">Cars used to be fixed, not replaced.</h2>
    <p class="muted">A hundred years ago, a broken car went to someone who could make the part. We work the same way: measure it, draw it, make it, fit it. These photographs from the 1910s and 20s hang on our workshop wall.</p>
  </div>
  <div class="hist">
    ${[[`work_039`,`c. 1911`,`Rebuilding an engine in the desert with whatever was on the truck. The tools have changed; the patience hasn't.`],[`work_040`,`1920`,`A racing car prepared by hand at Indianapolis. Every part on it was made or mended by someone you could name.`],[`work_041`,`1920`,`Tacoma Speedway. Mechanics and drivers, no lift, no parts catalogue, no throwing anything away.`],[`work_042`,`1920`,`Tacoma again. The car is a drawing made solid: measure it, and you can make it again.`],[`work_001`,`1925`,`A concours at the Parc des Princes, Paris. Coachbuilt bodies, shaped over wooden bucks, like ours are now.`],[`work_002`,`1925`,`Same day, same field. The cars we rebuild are the grandchildren of these.`]].map(([e,t,n])=>`<div class="hist-item rv">${c(e,{lb:`archive`,cap:`${t}. ${n}`,cls:`bw`,sizes:`(min-width: 900px) 30vw, 100vw`})}<span class="yr">${t}</span><p>${r(n)}</p></div>`).join(``)}
  </div>
</section>
<section class="sec wrap" aria-label="The workshop floor">
  <div class="sec-head split"><span class="coord">Unit 4, floor</span><h2 class="h2">On the floor this month.</h2><p class="muted">Welding, engine work, trim and the odd salvaged gear. Nothing here is thrown away until it has been measured.</p></div>
  <div class="floor">
    ${t.map((e,t)=>c(e,{lb:`floor`,cls:e===`work_016`?`pano`:t===0?`tall`:``,cap:`On the workshop floor`,sizes:e===`work_016`?`100vw`:`(min-width: 900px) 25vw, 50vw`})).join(``)}
  </div>
</section>
<section class="sec wrap" aria-label="Numbers">
  <div class="nums">
    <div class="n rv"><b><span data-count="${i.brand.carsRebuilt}">0</span></b><div class="dim"></div><p>Cars rebuilt</p></div>
    <div class="n rv"><b><span data-count="${i.brand.avgHours}">0</span><small>h</small></b><div class="dim"></div><p>Average hours per car</p></div>
    <div class="n rv"><b><span data-count="${i.brand.partsPerCar}">0</span></b><div class="dim"></div><p>Parts logged per car</p></div>
  </div>
</section>
<section class="sec wrap" aria-label="What owners and sellers say">
  <div class="sec-head"><span class="coord">Inspection notes</span><h2 class="h2">What they said at handover.</h2></div>
  <div class="notes">${i.testimonials.map((e,t)=>`<figure class="note rv"><span class="no">Note ${s(t+1)}</span><q>${r(e.quote)}</q><figcaption class="sig"><b>Signed</b><span>${r(e.who)}</span></figcaption></figure>`).join(``)}</div>
  <p class="mt-m"><a class="lnk" href="visit.html">Visit the workshop, by appointment ${n}</a></p>
</section>`;a(`workshop`,d),o();