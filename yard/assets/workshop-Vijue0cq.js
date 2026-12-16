import{C as e,S as t,f as n,g as r,h as i,i as a,l as o,m as s,o as c,p as l,r as u,x as d}from"./shell-CJ7LUWwM.js";import{a as f}from"./media-BFKBbP8H.js";var p=document.getElementById(`main`),m=d.brand,h=[[m.carsRebuilt,`cars rebuilt since ${m.founded}`],[l(m.avgHours),`hours on an average car`],[l(m.partsPerCar),`parts logged per car`],[`62%`,`of the body kept as original steel, on average`],[`14`,`months on the commission waiting list`]],g=[`Panels, the jig, and the English wheel. Ruth still beats out most of the curves herself.`,`Engine bench and gearbox bench, side by side. Nothing gets bolted back in until it measures right.`,`The paint booth. Colours are mixed to the paint we find hiding under the trim.`,`An Adler sewing machine from 1956 and a rack of hides.`,`The winch truck. It has been into rivers, barns, woods and one swimming pool.`,`4,800 numbered bags per car, a camera stand, and the log.`];if(p.innerHTML=`
  <header class="hero">
    <div class="hero__bg"><span class="ph">${i(f.hero,{full:!0,eager:!0,sizes:`100vw`})}</span></div>
    <div class="wrap">
      <h1 data-r>Six people, one car at a time.</h1>
      <p class="lede" data-r>${n(m.address)}. A lift, a chassis jig, an English wheel, a paint booth and a lot of numbered bags. The car on the floor gets the whole shop until it leaves.</p>
    </div>
  </header>

  <section class="sec wrap">
    <ul class="nums">
      ${h.map(([e,t])=>`<li data-r><span class="nums__n num" data-count="${String(e).replace(/[^\d]/g,``)}" data-suffix="${String(e).includes(`%`)?`%`:``}">${e}</span><span class="nums__l">${t}</span></li>`).join(``)}
    </ul>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r>
      <h2>The people.</h2>
      <p>No one at Oxide does only one thing, but everyone has a bench that is theirs. These are the benches.</p>
    </div>
    <ol class="team">
      ${d.team.map((e,t)=>`
        <li class="team__p" data-r>
          <div class="team__ph"><span class="ph">${i(f.team[t],{sizes:`(min-width: 900px) 40vw, 100vw`,altText:``})}</span></div>
          <div class="team__txt">
            <h3 class="team__name">${n(e.name)}</h3>
            <p class="team__role">${n(e.role)}</p>
            <p class="team__line">${n(e.line)}</p>
            <p class="team__bench">${n(g[t])}</p>
          </div>
        </li>`).join(``)}
    </ol>
  </section>

  <section class="sec hist" aria-labelledby="hist-h">
    <div class="wrap sec__head" data-r>
      <h2 id="hist-h">Why we do this.</h2>
      <p>A hundred years ago a car was something you kept alive. You rebuilt it where it stopped, with what was in the toolbox. We think that habit is worth keeping.</p>
    </div>
    <div class="hist__pin">
      <ol class="hist__track">
        ${f.history.map(e=>`<li class="hist__item">
            ${r(e.key,`hist`,{caption:`${e.year}. ${e.text}`,sizes:`(min-width: 1000px) 36vw, 90vw`})}
            <p class="hist__year num">${e.year}</p>
            <p class="hist__text">${n(e.text)}</p>
          </li>`).join(``)}
        <li class="hist__item hist__end">
          <p class="hist__year num">${m.founded}</p>
          <p class="hist__text">Ruth Okafor rents a single lock-up with one welder and buys a Rover with a tree growing through it. It takes her two years. Since then, ${m.carsRebuilt} more.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="sec">
    <div class="wrap sec__head" data-r>
      <h2>On the benches this month.</h2>
      <p>Lamps, rims and spinners waiting their turn. Tap any of them to look closer.</p>
    </div>
    <div class="strip" data-r>${f.bench.map(e=>r(e,`bench`,{sizes:`(min-width: 900px) 26rem, 72vw`})).join(``)}</div>
  </section>

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>What they say.</h2><p>The people who sold us their wrecks, and the people who own them now.</p></div>
    <ul class="quotes">
      ${d.testimonials.map(e=>{let t=Number((e.who.match(/No\. (\d+)/)||[])[1]),r=o(t);return`<li class="quote" data-r>
            ${r?`<a class="quote__ph ph" href="build.html?no=${r.no}" aria-label="No. ${r.no}, ${n(r.model)}">${i(s(r),{sizes:`30vw`,altText:``})}</a>`:``}
            <blockquote><p>${n(e.quote)}</p><footer>${n(e.who)}</footer></blockquote>
          </li>`}).join(``)}
    </ul>
  </section>

  <section class="sec wrap cta2">
    <a class="cta2__item" href="visit.html" data-r>
      <span class="ph">${i(`work_044`,{sizes:`(min-width: 900px) 44vw, 100vw`,altText:``})}</span>
      <span class="cta2__t">Come and see the shop</span>
      <span class="cta2__s">By appointment. Wear boots.</span>
    </a>
    <a class="cta2__item" href="process.html" data-r>
      <span class="ph">${i(`work_051`,{sizes:`(min-width: 900px) 44vw, 100vw`,altText:``})}</span>
      <span class="cta2__t">How a rebuild works</span>
      <span class="cta2__s">Six stages, about 3,100 hours.</span>
    </a>
  </section>
`,c({active:`workshop`}),document.querySelectorAll(`[data-count]`).forEach(n=>{let r=Number(n.dataset.count);if(!r||u)return;let i={v:0};t.create({trigger:n,start:`top 90%`,once:!0,onEnter:()=>e.to(i,{v:r,duration:1.6,ease:`power2.out`,onUpdate:()=>n.textContent=Math.round(i.v).toLocaleString(`en-GB`)+n.dataset.suffix})})}),!u&&window.matchMedia(`(min-width: 1000px)`).matches){let t=document.querySelector(`.hist__track`),n=()=>t.scrollWidth-window.innerWidth+64;e.to(t,{x:()=>-n(),ease:`none`,scrollTrigger:{trigger:`.hist__pin`,start:`top 12%`,end:()=>`+=${n()}`,pin:!0,scrub:.6,invalidateOnRefresh:!0}})}a(),t.refresh();