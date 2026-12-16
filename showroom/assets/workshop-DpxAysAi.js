import{D as e,F as t,I as n,T as r,_ as i,c as a,d as o,f as s,g as c,i as l,k as u,l as d,m as f,n as p,r as m,s as h,t as g,u as _,v,w as y,y as b}from"./shell-fi722XA8.js";/* empty css              */l({page:`house`,run:`The house`});var x=e=>o.find(t=>String(t.no)===(e.who.match(/No\. (\d+)/)||[])[1]);g(`#main`).innerHTML=`
  <section class="ph">
    <p class="ph-k"><span>The house</span><span>Est. ${_.founded}</span></p>
    <h1 class="display">The house</h1>
    <div class="ph-intro" data-rv>
      <p>Oxide began in ${_.founded} in a single lock-up with one welder and a car nobody wanted. It is now a yard of six people, three buildings and a winch truck, at ${_.address}. We still take on one car at a time per bench, and we still only take on cars that someone else has given up on.</p>
    </div>
  </section>
  ${h(`work_051`,{cap:`The metal shop. Most of a rebuild happens here, one panel at a time.`,group:`house`,cls:`plate--full`})}

  <section class="wrap w-figs" aria-label="In figures">
    <div class="sec-head" data-rv><p>In figures</p><p class="dim">Since ${_.founded}</p></div>
    <div class="w-figs-grid">
      <div class="w-big" data-rv><p class="display" data-count="${_.carsRebuilt}">${_.carsRebuilt}</p><p class="dim">Cars rebuilt</p></div>
      <dl class="rows" data-rv>
        <div class="row"><dt>Founded</dt><dd>${_.founded}, in a single lock-up</dd></div>
        <div class="row"><dt>Hours by hand, on average</dt><dd>${r(_.avgHours)}</dd></div>
        <div class="row"><dt>Parts logged per car</dt><dd>${r(_.partsPerCar)}</dd></div>
        <div class="row"><dt>Original metal kept, this catalogue</dt><dd>${b}%</dd></div>
        <div class="row"><dt>People</dt><dd>Six</dd></div>
        <div class="row"><dt>Hours</dt><dd>${_.hours}</dd></div>
      </dl>
    </div>
  </section>

  <section class="w-team" aria-label="The people">
    <div class="wrap sec-head" data-rv><p>The people</p><p class="dim">Six, and a winch truck</p></div>
    <ol class="team">
      ${s.team.map((t,n)=>`
        <li class="tm wrap" data-rv>
          <span class="tm-img">${e(i[n],{size:`(max-width: 760px) 100vw, 30vw`,alt:``})}</span>
          <h2 class="display tm-name">${y(t.name)}</h2>
          <div class="tm-text">
            <p>${y(t.role)}</p>
            <p class="dim">${y(t.line)} ${y(c[n])}</p>
          </div>
        </li>`).join(``)}
    </ol>
  </section>

  <section class="w-hist" aria-label="Why we do this">
    <div class="wrap sec-head" data-rv><p>Why we do this</p><p class="dim">From the archive, 1920 to 1925</p></div>
    <div class="wrap w-hist-top">
      <p class="lead" data-rv>A hundred years ago, a car was a thing you mended. Coachbuilders made bodies by hand over wooden bucks. Mechanics rebuilt engines in the field with a spanner roll. Racing cars were taken apart between heats. Nothing about our work is new: we are trying to keep it from being forgotten.</p>
      <p class="dim" data-rv>These photographs hang in the yard office. We did not take them and we do not know most of the people in them. We know what they were doing.</p>
    </div>
    <div class="w-hist-plates">
      ${d.map((e,t)=>h(e.k,{no:[`I`,`II`,`III`,`IV`,`V`,`VI`][t],cap:e.cap,group:`archive`,cls:`wh-`+t,size:t===0?`100vw`:`(max-width: 760px) 100vw, 50vw`})).join(``)}
    </div>
  </section>

  <section class="wrap w-yard" aria-label="Waiting in the yard">
    <div class="sec-head" data-rv><p>Waiting in the yard</p><p class="dim">Bought, not yet begun</p></div>
    <p class="lead" data-rv>Not every wreck we buy becomes a car. Some wait years for a bench. Some give their parts to another car. All of them were bought at scrap weight or better, and all of them were photographed where we found them.</p>
    <div class="contact" data-rv>
      ${v.map((t,n)=>`<button class="ct" type="button" data-lb="yard" data-k="${t}" data-cap="In the yard, waiting. Frame ${n+1}.">${e(t,{size:`(max-width: 760px) 50vw, 25vw`,alt:`Wreck waiting in the yard, frame ${n+1}`})}<span class="dim">${String(n+1).padStart(2,`0`)}</span></button>`).join(``)}
    </div>
  </section>

  <section class="wrap w-bench" aria-label="Kept on the shelves">
    <div class="sec-head" data-rv><p>Kept on the shelves</p><p class="dim">Lamps, wheels and brightwork</p></div>
    <div class="contact contact--tall" data-rv>
      ${f.map((t,n)=>`<button class="ct" type="button" data-lb="shelf" data-k="${t}" data-cap="On the shelves. Parts kept for their shape, their glass or their maker’s mark.">${e(t,{size:`(max-width: 760px) 50vw, 17vw`,alt:`Period lamp, wheel or trim kept on the shelves`})}<span class="dim">${String(n+1).padStart(2,`0`)}</span></button>`).join(``)}
    </div>
  </section>

  <section class="wrap w-letters" aria-label="Correspondence">
    <div class="sec-head" data-rv><p>Correspondence</p><p class="dim">From owners and sellers</p></div>
    <div class="letters">
      ${s.testimonials.map(t=>{let n=x(t);return`
        <figure class="letter" data-rv>
          <a class="letter-img" href="${u(n)}" aria-label="Lot ${n.no}">${e(n.hero,{size:`160px`,alt:``})}</a>
          <blockquote><p>“${y(t.quote)}”</p></blockquote>
          <figcaption class="dim">${y(t.who)}</figcaption>
        </figure>`}).join(``)}
    </div>
    <p class="links"><a class="link arrow" href="visit.html">Visit the yard</a><a class="link arrow" href="builds.html">See the lots</a></p>
  </section>`,p(`[data-count]`).forEach(e=>{let r=+e.dataset.count;if(a)return;let i={v:0};e.textContent=`0`,t.create({trigger:e,start:`top 85%`,once:!0,onEnter:()=>n.to(i,{v:r,duration:2.2,ease:`ios`,onUpdate:()=>e.textContent=Math.round(i.v)})})}),m(g(`#main`));