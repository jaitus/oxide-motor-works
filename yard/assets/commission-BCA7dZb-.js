import{f as e,g as t,h as n,i as r,o as i,x as a}from"./shell-CJ7LUWwM.js";import{t as o}from"./media-BFKBbP8H.js";import{n as s,r as c,t as l}from"./forms-Dsa-eKpZ.js";var u=document.getElementById(`main`);u.innerHTML=`
  <header class="hero">
    <div class="hero__bg"><span class="ph">${n(o.hero,{full:!0,eager:!0,sizes:`100vw`})}</span></div>
    <div class="wrap">
      <h1 data-r>Commission a car.</h1>
      <p class="lede" data-r>Tell us the car you want. We find a dead one to start from and rebuild it by hand, for you, from the ground up. The waiting list is about 14 months.</p>
    </div>
  </header>

  <section class="sec wrap">
    <div class="sec__head" data-r><h2>How it works.</h2><p>Four steps. Only the third one takes long.</p></div>
    <ol class="steps">
      ${[[`Tell us the car.`,`Model, years, colour, how you will drive it. The more you tell us, the better the wreck we find.`,`detail_017`],[`We find a wreck.`,`Usually within three months. We send you photos of the candidates where they sit, and you choose.`,`wreck_017`],[`It goes on the bench.`,`Photographs every week, for ten to sixteen months. Come and see it whenever you like.`,`work_051`],[`You take it home.`,`After two hundred road miles of testing, with a bound logbook of every part and every hour.`,`done_066`]].map(([e,t,r],i)=>`<li class="steps__i" data-r>
        <span class="ph${i<2?` ph--dead`:``}">${n(r,{sizes:`(min-width: 900px) 22vw, 100vw`,altText:``})}</span>
        <p class="num steps__n">${i+1}</p>
        <h3>${e}</h3>
        <p>${t}</p>
      </li>`).join(``)}
    </ol>
  </section>

  <section class="sec wrap sellform">
    <div class="sellform__side" data-r>
      <h2 class="sellform__h">The car you want.</h2>
      <p class="lede">Nothing here commits you to anything. We will call to talk it through, then send a written estimate with a range of hours.</p>
      <dl class="spec spec--tight">
        <div><dt>Typical rebuild</dt><dd>2,200 to 3,900 hours</dd></div>
        <div><dt>Time on the bench</dt><dd>10 to 16 months</dd></div>
        <div><dt>Waiting list</dt><dd>About 14 months</dd></div>
        <div><dt>Original metal</dt><dd>62% on average</dd></div>
      </dl>
    </div>
    <div class="sellform__main" data-r>
      <form class="form" id="commission" novalidate>
        <div class="form__row">
          <label class="field"><span>Your name</span><input name="name" type="text" autocomplete="name" required /></label>
          <label class="field"><span>Phone or email</span><input name="contact" type="text" autocomplete="email" required /></label>
        </div>
        <div class="form__row">
          <label class="field"><span>The car</span><input name="car" type="text" placeholder="e.g. Lancia Aurelia B20 GT" required /></label>
          <label class="field"><span>Years you would accept</span><input name="years" type="text" placeholder="e.g. 1953 to 1957" /></label>
        </div>
        <label class="field"><span>Colour</span><input name="colour" type="text" placeholder="Original colour, or one you have in mind" /></label>
        <fieldset class="field"><legend>How you will use it</legend>
          <div class="choices">
            <label><input type="radio" name="use" value="drive" checked /><span>Drive it often</span></label>
            <label><input type="radio" name="use" value="weekends" /><span>Weekends</span></label>
            <label><input type="radio" name="use" value="shows" /><span>Shows and rallies</span></label>
          </div>
        </fieldset>
        <fieldset class="field"><legend>Budget</legend>
          <div class="choices">
            <label><input type="radio" name="budget" value="under 120" /><span>Under £120k</span></label>
            <label><input type="radio" name="budget" value="120-200" checked /><span>£120k to £200k</span></label>
            <label><input type="radio" name="budget" value="200+" /><span>Over £200k</span></label>
            <label><input type="radio" name="budget" value="unsure" /><span>Not sure yet</span></label>
          </div>
        </fieldset>
        <fieldset class="field"><legend>Original or improved</legend>
          <div class="choices">
            <label><input type="radio" name="spec" value="factory" checked /><span>As the factory built it</span></label>
            <label><input type="radio" name="spec" value="sympathetic" /><span>Quiet improvements</span></label>
          </div>
        </fieldset>
        <label class="field"><span>Anything else (optional)</span><textarea name="notes" rows="4" placeholder="Why this car, where you will keep it, a deadline if there is one"></textarea></label>
        <p class="form__error" role="alert" hidden>Fill in your name, a way to reach you, and the car.</p>
        <button class="form__send" type="submit">Ask about a commission</button>
      </form>
      ${c(`Start another enquiry`)}
    </div>
  </section>

  <section class="sec">
    <div class="wrap sec__head" data-r><h2>Recently rebuilt, somewhere.</h2><p>Some of the cars that started as somebody else's scrap. Tap to look closer.</p></div>
    <div class="strip" data-r>${o.strip.map(e=>t(e,`com`,{sizes:`(min-width: 900px) 26rem, 72vw`})).join(``)}</div>
  </section>

  <section class="sec wrap">
    <blockquote class="bigquote" data-r>
      <p>${e(a.testimonials[0].quote)}</p>
      <footer>${e(a.testimonials[0].who)}</footer>
    </blockquote>
  </section>
`,i({active:`commission`}),r(),s(document.getElementById(`commission`),{required:[`name`,`contact`,`car`],message:e=>({title:`Thanks, ${l(e.get(`name`))}. A ${String(e.get(`car`)).trim()} is a good one to start.`,text:`On the live site this is where we would confirm a call within a week to talk it through, and start looking for wrecks.`})});