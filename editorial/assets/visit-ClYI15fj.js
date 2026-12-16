import{O as e,h as t,k as n,l as r,m as i,r as a,t as o}from"./main-CxnPYag6.js";import{t as s}from"./parts-CT4JwZHp.js";var c=e.brand;o({page:`visit`,render:function(){return`
  <header class="pg-head sec-s" data-hero="light">
    <div class="wrap g12 pg-head-g">
      <p class="no pg-kick" data-r>Visit</p>
      <h1 class="d-xxl" data-split="now">Unit 4, Old Tannery Yard</h1>
      <p class="lede pg-dek" data-r>The workshop is open to visitors by appointment. Come and see a car on the jig, a panel on the wheel and the parts log on the wall. Wear boots.</p>
    </div>
  </header>

  <section class="vi wrap sec-s" aria-label="Hours and details">
    <dl class="vi-grid">
      <div data-r><dt class="label">Address</dt><dd class="d-s">${c.address}</dd></div>
      <div data-r><dt class="label">Hours</dt><dd class="d-s">${c.hours}</dd></div>
      <div data-r><dt class="label">Visits</dt><dd class="d-s">${c.visits}, usually on Saturday mornings</dd></div>
      <div data-r><dt class="label">Collection</dt><dd class="d-s">${c.collection}</dd></div>
    </dl>
  </section>

  <section class="map-sec dark sec" aria-labelledby="map-h">
    <div class="wrap g12">
      <header class="map-head">
        <h2 class="d-l" id="map-h" data-split>Finding us</h2>
        <p class="muted" data-r>Old Tannery Yard is the cobbled yard behind the canal bridge. We are the last unit on the left, with the winch truck outside.</p>
      </header>
      <div class="tmap" role="img" aria-label="A plan of the yard: Station Road runs north to south, Tannery Lane crosses it, the canal runs along the bottom, and Unit 4 is the last unit on the left of Old Tannery Yard.">
        <span class="tm-road tm-v"><em>Station Road</em></span>
        <span class="tm-road tm-h"><em>Tannery Lane</em></span>
        <span class="tm-canal"><em>Canal towpath</em></span>
        <span class="tm-yard"><em>Old Tannery Yard</em>
          <span class="tm-u">1</span><span class="tm-u">2</span><span class="tm-u">3</span><span class="tm-u tm-us">4<b>Oxide</b></span><span class="tm-u">5</span><span class="tm-u">6</span>
        </span>
        <span class="tm-pin tm-st">Station<br><small>12 minutes on foot</small></span>
        <span class="tm-pin tm-br">Canal bridge</span>
        <span class="tm-n">N</span>
      </div>
      <ol class="vi-dir">
        <li data-r><span class="num">01</span><p>From the station, turn left onto Station Road and walk south for about ten minutes.</p></li>
        <li data-r><span class="num">02</span><p>At Tannery Lane, turn right. The yard gate is just before the canal bridge.</p></li>
        <li data-r><span class="num">03</span><p>Through the gate, Unit 4 is the last unit on the left. Ring the bell by the roller door.</p></li>
        <li data-r><span class="num">04</span><p>Driving? There is room for three cars in the yard. Trailers by arrangement.</p></li>
      </ol>
    </div>
  </section>

  <section class="vi-ph sec" aria-label="Inside the workshop">
    <div class="wrap g12">
      <figure class="vp vp-a"><button type="button" class="ph" data-wipe ${t(`visit`,`work_044`,`A saloon on the lift`)} aria-label="Enlarge">${i(`work_044`,{big:!0,sizes:`(min-width: 900px) 55vw, 100vw`,alt:`A maroon saloon on a two-post lift in a small workshop`})}</button><figcaption>What you will see: a car on the lift.</figcaption></figure>
      <div class="vp-t">
        <h2 class="d-l" data-split>What to expect</h2>
        <div class="prose" data-r>
          <p>Visits last about an hour. Ruth or Callum will show you round: the strip bay, the jig, the English wheel, the engine room and the paint booth if nobody is spraying.</p>
          <p>It is a working floor. Wear boots and clothes you do not mind getting dust on. Children are welcome if they stay close. Dogs are welcome if they stay closer.</p>
          <p>If you are bringing a car to sell, tell us when you book and we will have the scales ready.</p>
        </div>
        <p data-r>${s(`services.html#sell`,`Selling? Start here`)}</p>
      </div>
      <figure class="vp vp-b" data-r><button type="button" class="ph par" data-par="8" ${t(`visit`,`work_033`,`An engine on the stand`)} aria-label="Enlarge">${i(`work_033`,{sizes:`(min-width: 900px) 30vw, 100vw`,alt:`Hands working on an engine`})}</button><figcaption>The engine room.</figcaption></figure>
      <figure class="vp vp-c" data-r><button type="button" class="ph par" data-par="8" ${t(`visit`,`work_043`,`A mascot, saved`)} aria-label="Enlarge">${i(`work_043`,{sizes:`(min-width: 900px) 30vw, 100vw`,alt:`A chrome bird mascot on a maroon bonnet`})}</button><figcaption>Brightwork, waiting to go back on.</figcaption></figure>
    </div>
  </section>

  <section class="back dark" aria-labelledby="vb-h">
    <div class="back-ph ph par" data-par="10">${i(`wreck_032`,{big:!0,sizes:`100vw`,alt:`An old International truck standing in grass`})}</div>
    <div class="back-in wrap">
      <p class="label">Collection</p>
      <h2 class="d-xl" id="vb-h" data-split>Can’t bring it? We’ll fetch it.</h2>
      <p class="lede">${c.collection}. Barns, back fields, scrapyards and riverbanks. We pay at least scrap price by weight and the collection is on us.</p>
      <div class="back-ctas">${s(`services.html#sell`,`Ask for an offer`)}${s(`journal.html?i=2`,`Read about a river recovery`)}</div>
    </div>
  </section>`},after:function(e){a||n.from(r(`.tm-us`,e),{scale:.4,opacity:0,duration:1.2,ease:`expo.out`,scrollTrigger:{trigger:`.tmap`,start:`top 75%`,once:!0}})}});