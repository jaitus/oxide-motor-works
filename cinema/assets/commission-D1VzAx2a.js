import{f as e,g as t,i as n,n as r,o as i,p as a}from"./shell-LPiMUFbt.js";import{r as o}from"./components-BY4wtZbB.js";import{n as s,t as c}from"./forms-hMmYbspN.js";i(`commission`);var l=document.getElementById(`main`),u=[[`Pre-war`,`Up to 1939`],[`Fifties`,`1945 to 1959`],[`Sixties`,`1960 to 1969`],[`Later`,`1970 and after`]],d=[[`Any wreck`,`Whatever we can find`],[`My own car`,`You already have one`],[`A specific find`,`You know where one is`]],f=e.filter(e=>!e.wip).slice(0,8);l.innerHTML=`
${o({key:`done_054`,k:`Be in the next episode`,title:`Commission a car`,lede:`Tell us the model. We find a wreck to start from, buy it by weight and rebuild it for you. The waiting list is about fourteen months.`,alt:`A finished Mercedes-Benz 190 SL in silver`})}

<section class="section--tight" aria-labelledby="form-h">
  <div class="wrap formpage">
    <div>
      <h2 class="h2" id="form-h" style="margin-bottom:12px">Your episode</h2>
      <p class="small" style="margin-bottom:32px;max-width:52ch">A brief, not a contract. We will talk it through before anything is agreed. In this version nothing is sent: the form confirms on this page only.</p>
      <form class="form" id="com-form">
        <div class="form__two">
          ${s(`model`,`The car you want`,{required:!0,placeholder:`Alfa Romeo Giulietta Spider`})}
          ${s(`colour`,`Colour`,{placeholder:`Original, or one you have in mind`})}
        </div>
        <fieldset class="fieldset" data-required>
          <legend>Which era?</legend>
          <div class="choices">${u.map(([e,t])=>`<label class="choice"><input type="radio" name="era" value="${e}"><span><b>${e}</b><small>${t}</small></span></label>`).join(``)}</div>
          <span class="err" aria-live="polite"></span>
        </fieldset>
        <fieldset class="fieldset" data-required>
          <legend>Where does it start?</legend>
          <div class="choices">${d.map(([e,t])=>`<label class="choice"><input type="radio" name="start" value="${e}"><span><b>${e}</b><small>${t}</small></span></label>`).join(``)}</div>
          <span class="err" aria-live="polite"></span>
        </fieldset>
        <div class="form__two">
          ${s(`use`,`How will it be used?`,{required:!0,options:[`Driven every week`,`Weekends and summers`,`Rallies and tours`,`Kept and shown`]})}
          ${s(`when`,`When would you like it?`,{options:[`As soon as possible`,`Within two years`,`No rush`]})}
          ${s(`name`,`Your name`,{required:!0,attrs:`autocomplete="name"`})}
          ${s(`email`,`Email`,{type:`email`,required:!0,attrs:`autocomplete="email"`})}
        </div>
        ${s(`story`,`Why this car?`,{type:`textarea`,placeholder:`The car your father had, the one in a film, the one you saw once in Turin…`})}
        <div><button class="btn btn--play" type="submit">Send the brief</button></div>
      </form>
      <div class="wrapup" id="done" hidden tabindex="-1">
        <h2 class="h2">That’s a wrap.</h2>
        <p class="lede" id="done-msg"></p>
        <p class="small">Nothing has been sent: this is a concept site, so your brief stayed on this page. On the real thing, Ruth would reply within a week with what is out there.</p>
        <div><button class="btn btn--ghost" type="button" id="again">Start another brief</button></div>
      </div>
    </div>
    <aside class="slate" aria-label="Your brief so far">
      <div class="slate__head"><p class="slate__t">Treatment</p><span class="mono muted">Draft 1</span></div>
      <dl>
        <dt>Car</dt><dd data-s="model">Not chosen yet</dd>
        <dt>Era</dt><dd data-s="era">Not chosen yet</dd>
        <dt>Starts from</dt><dd data-s="start">Not chosen yet</dd>
        <dt>Use</dt><dd data-s="use">Not chosen yet</dd>
      </dl>
      <div class="slate__offer">
        <span class="small">Expected runtime</span>
        <b>2,200 to 3,900 hours</b>
        <p class="small" style="margin-top:8px">Usually 10 to 16 months once the car is on the bench.</p>
      </div>
    </aside>
  </div>
</section>

<section class="section--tight" aria-labelledby="past-h">
  <div class="wrap row-head"><div><h2 class="h2" id="past-h">Previously commissioned</h2><p class="small" style="margin-top:12px">Each of these started as a brief like yours.</p></div><a class="link" href="builds.html">All episodes</a></div>
  <div class="reel" tabindex="0" aria-label="Previous commissions">
    ${f.map(e=>`<a href="${t.episode(e.no)}" style="display:block">${n(e.after[1]||e.after[0],{alt:e.model})}<p class="small" style="margin-top:10px;color:var(--paper)">${a(e.model)}, ${e.year}</p><p class="small">Episode ${e.ep}: ${a(e.title)}</p></a>`).join(``)}
  </div>
</section>`;var p=document.getElementById(`com-form`),m=e=>l.querySelector(`[data-s="${e}"]`);c(p,{onChange(e){[`model`,`era`,`start`,`use`].forEach(t=>m(t).textContent=e.get(t)||`Not chosen yet`)},onDone(e){p.hidden=!0,document.getElementById(`done-msg`).textContent=`Thanks, ${e.get(`name`).split(` `)[0]}. A ${e.get(`era`).toLowerCase()} ${e.get(`model`)}, ${e.get(`use`).toLowerCase()}. That is a good episode.`;let t=document.getElementById(`done`);t.hidden=!1,t.focus()}}),document.getElementById(`again`).addEventListener(`click`,()=>{p.reset(),p.hidden=!1,document.getElementById(`done`).hidden=!0,p.dispatchEvent(new Event(`change`)),p.querySelector(`input`).focus()}),r(l);