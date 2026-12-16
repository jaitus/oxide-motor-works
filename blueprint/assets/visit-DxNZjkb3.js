import{P as e,a as t,b as n,d as r,o as i,r as a,t as o,y as s}from"./shell-BWwy0soS.js";import{n as c}from"./forms-DD61o-GG.js";var l=`
<svg viewBox="0 0 800 560" role="img" aria-labelledby="planT planD" class="draw" data-io>
  <title id="planT">Site plan of Old Tannery Yard</title>
  <desc id="planD">Enter at the gate on Tannery Lane, grid D7. Walk north past the parking and the old chimney, then east to Unit 4, the Oxide workshop, at grid F1 to H4. The paint booth is south of it, and the yard of waiting cars is to the west.</desc>
  ${[...`ABCDEFGH`.split(``).map((e,t)=>`<line class="gr" x1="${t*100}" y1="0" x2="${t*100}" y2="560"/><text x="${t*100+50}" y="22" text-anchor="middle" font-size="13">${e}</text>`),...Array.from({length:7},(e,t)=>`<line class="gr" x1="0" y1="${t*80}" x2="800" y2="${t*80}"/><text x="12" y="${t*80+46}" font-size="13">${t+1}</text>`)].join(``)}
  <rect x="0" y="470" width="800" height="54" fill="rgba(178,208,248,0.06)"/>
  <line class="rd" x1="0" y1="497" x2="800" y2="497"/>
  <text x="790" y="490" text-anchor="end" font-size="14">Tannery Lane</text>
  <path class="bl ln" d="M30 470 V40 H780 V470 H420 M330 470 H30"/>
  <rect class="bl ln" x="50" y="60" width="170" height="150"/><text class="lbl" x="135" y="140" text-anchor="middle" font-size="18">Unit 1</text><text x="135" y="160" text-anchor="middle" font-size="13">Joinery</text>
  <rect class="bl ln" x="240" y="60" width="140" height="150"/><text class="lbl" x="310" y="140" text-anchor="middle" font-size="18">Unit 2</text><text x="310" y="160" text-anchor="middle" font-size="13">Upholsterer</text>
  <rect class="bl ln" x="400" y="60" width="120" height="150"/><text class="lbl" x="460" y="140" text-anchor="middle" font-size="18">Unit 3</text><text x="460" y="160" text-anchor="middle" font-size="13">Our parts store</text>
  <path class="hl" d="M540 60 H760 V300 H540 V250 M540 230 V60" />
  <text class="lbl" x="650" y="160" text-anchor="middle" font-size="26">Unit 4</text><text x="650" y="184" text-anchor="middle" font-size="14" style="fill:var(--paper)">Oxide workshop</text>
  <rect class="hl" x="560" y="320" width="150" height="100" style="fill:rgba(143,220,255,0.08)"/><text class="lbl" x="635" y="375" text-anchor="middle" font-size="16">Paint booth</text>
  <rect class="bl2" x="60" y="260" width="270" height="160" stroke-dasharray="6 5"/><text class="lbl" x="195" y="405" text-anchor="middle" font-size="15">Yard, cars waiting</text>${[[80,290],[130,292],[180,288],[230,294],[90,350],[150,352],[210,348],[270,352]].map(([e,t])=>`<rect class="bl2" x="${e}" y="${t}" width="40" height="20" rx="3" transform="rotate(${e%7-3} ${e+20} ${t+10})"/>`).join(``)}
  <circle class="bl ln" cx="450" cy="300" r="20"/><circle class="bl2" cx="450" cy="300" r="9"/><text x="450" y="340" text-anchor="middle" font-size="13">Old chimney</text>
  <rect class="bl2" x="360" y="370" width="150" height="70"/><text class="lbl" x="435" y="410" text-anchor="middle" font-size="15">Parking</text>
  <path d="M375 470 V240 H534" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="7 5"/>
  <path d="M526 233 L538 240 L526 247" fill="none" stroke="var(--red)" stroke-width="2"/>
  <circle cx="375" cy="478" r="6" fill="var(--red)"/><text x="388" y="463" font-size="14" style="fill:var(--red)">Gate, D7</text>
  <text x="548" y="232" font-size="13" style="fill:var(--red)">Door</text>
  <g transform="translate(748 432)"><circle class="bl2" r="22"/><path d="M0 -18 L7 8 L0 3 L-7 8 Z" fill="var(--paper)"/><text y="-28" text-anchor="middle" font-size="14">N</text></g>
  <g transform="translate(50 540)"><line class="bl" x1="0" y1="0" x2="100" y2="0"/><line class="bl" x1="0" y1="-5" x2="0" y2="5"/><line class="bl" x1="50" y1="-4" x2="50" y2="4"/><line class="bl" x1="100" y1="-5" x2="100" y2="5"/><text x="110" y="4" font-size="13">20 m</text></g>
</svg>`,u=`
<section class="phero wrap">
  <div class="phero-grid">
    <div>
      <h1 class="display">Visit the workshop.</h1>
      <p class="lede">${r(i.brand.visits)}. Come and see a car on the bench, the yard and the parts store. ${r(i.faq[5].a.replace(`Yes, by appointment. `,``))}</p>
    </div>
    <div class="info">
      <div><span class="k">Address</span><span class="v">${r(i.brand.address)}<br>Tannery Lane</span></div>
      <div><span class="k">Hours</span><span class="v">${r(i.brand.hours)}</span></div>
      <div><span class="k">Visits</span><span class="v">${r(i.brand.visits)}</span></div>
      <div><span class="k">Collection</span><span class="v">${r(i.brand.collection)}</span></div>
    </div>
  </div>
</section>
<section class="wrap" aria-label="Site plan">
  <div class="plan">${l}</div><p class="cap plan-hint">Drag sideways to see the whole plan.</p>
  <div class="tb t4" style="border-top:0">
    <div><span class="k">Drawing</span><span class="v">OX-SITE-01</span></div>
    <div><span class="k">Scale</span><span class="v">1:1000</span></div>
    <div><span class="k">Gate</span><span class="v">Grid D7</span></div>
    <div><span class="k">Oxide</span><span class="v">Grid F1 to H4</span></div>
    <div class="wide"><span class="k">Route</span><span class="v">In at the gate, north past the parking and the old chimney, then east to the door of Unit 4.</span></div>
  </div>
</section>
<section class="sec wrap" aria-label="What you'll see">
  <div class="sec-head split"><span class="coord">On site</span><h2 class="h2">What you'll see.</h2><p class="muted">A car on the jig, an engine on the stand, the paint booth if it isn't in use, and a yard of cars waiting their turn. Boots, not trainers.</p></div>
  <div class="vgal">${e.map((e,t)=>s(e,{lb:`visit`,cap:[`The workshop floor`,`Panel work in Unit 4`,`Welding new steel`,`Engine work`,`Finished interior, before handover`][t],sizes:t?`(min-width: 900px) 25vw, 50vw`:`(min-width: 900px) 50vw, 100vw`})).join(``)}</div>
</section>
<section class="sec tight wrap" aria-label="Request a visit">
  <div class="form-grid">
    <div class="side"><h2 class="h2">Request a visit.</h2><p class="muted mt-s">Tell us when suits you and why you're coming. We'll confirm a time.</p></div>
    <div class="cr">
      <div class="cr-top"><div><span>Form</span>CR-V, visit</div><div><span>Revision</span>1</div><div><span>Sheet</span>1 of 1</div><div><span>To</span>Front office</div></div>
      <form id="visitForm" novalidate>
        <div class="cr-body">
          <div class="row2">
            <div class="fld" data-req="Pick a date."><label for="vdate">Preferred date <small>required</small></label><input type="date" id="vdate" name="date"><span class="err"></span></div>
            <div class="fld"><span class="lab">People</span><div class="opts">${[`1`,`2`,`3`,`4 or more`].map((e,t)=>`<label class="opt"><input type="radio" name="people" value="${e}"${t===0?` checked`:``}><span>${e}</span></label>`).join(``)}</div></div>
          </div>
          <div class="fld"><span class="lab">Reason</span><div class="opts">${[`Selling a car`,`Commissioning`,`Collecting`,`Just curious`].map(e=>`<label class="opt"><input type="radio" name="reason" value="${e}"><span>${e}</span></label>`).join(``)}</div></div>
          <div class="row2">
            <div class="fld" data-req="We need a name to reply to."><label for="vname">Your name <small>required</small></label><input type="text" id="vname" name="name" autocomplete="name"><span class="err"></span></div>
            <div class="fld" data-req="Enter a valid email address."><label for="vemail">Email <small>required</small></label><input type="email" id="vemail" name="email" autocomplete="email"><span class="err"></span></div>
          </div>
        </div>
        <div class="cr-foot"><p>Preview site: nothing is sent.</p><button class="btn solid" type="submit">Issue request ${t}</button></div>
      </form>
      <div class="issued" aria-live="polite"></div>
    </div>
  </div>
  <p class="mt-m"><a class="lnk" href="workshop.html">Meet the people you'll see there ${t}</a></p>
</section>`;a(`visit`,u),o(),c(n(`#visitForm`),{prefix:`CR-V`,summary:e=>[[`Date`,e.get(`date`)],[`People`,e.get(`people`)],[`Reason`,e.get(`reason`)],[`Reply to`,`${e.get(`name`)}, ${e.get(`email`)}`]]});