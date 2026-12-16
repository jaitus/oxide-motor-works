import{T as e,_ as t,a as n,b as r,g as i,h as a,m as o,n as s,s as c,t as l,u,v as d,x as f}from"./common-DHXVDlfe.js";import{n as p,r as m,t as h}from"./map-bP3C8g-k.js";var g=[[`London`,51.51,-.13],[`Kent`,51.2,.8],[`Sussex`,50.93,-.3],[`Surrey`,51.25,-.4],[`Essex`,51.8,.55],[`Suffolk`,52.2,1],[`Norfolk`,52.65,1],[`Cambridgeshire`,52.4,0],[`Oxfordshire`,51.8,-1.3],[`Berkshire`,51.45,-1.15],[`Hampshire`,51.05,-1.3],[`Dorset`,50.8,-2.3],[`Devon`,50.75,-3.75],[`Cornwall`,50.4,-4.9],[`Somerset`,51.1,-3],[`Wiltshire`,51.3,-1.95],[`Gloucestershire`,51.85,-2.2],[`Warwickshire`,52.25,-1.55],[`Worcestershire`,52.2,-2.2],[`Herefordshire`,52.08,-2.75],[`Shropshire`,52.65,-2.75],[`Staffordshire`,52.85,-2],[`Derbyshire`,53.1,-1.6],[`Nottinghamshire`,53.15,-1],[`Leicestershire`,52.7,-1.1],[`Lincolnshire`,53.1,-.25],[`Northamptonshire`,52.3,-.9],[`Birmingham`,52.48,-1.9],[`Coventry`,52.41,-1.51],[`Bristol`,51.45,-2.59],[`Oxford`,51.75,-1.26],[`Cambridge`,52.2,.12],[`Manchester`,53.48,-2.24],[`Liverpool`,53.41,-2.98],[`Leeds`,53.8,-1.55],[`Sheffield`,53.38,-1.47],[`York`,53.96,-1.08],[`Yorkshire`,54,-1.5],[`Lancashire`,53.85,-2.6],[`Cumbria`,54.55,-3],[`Northumberland`,55.2,-2],[`Durham`,54.7,-1.75],[`Newcastle`,54.98,-1.62],[`Wales`,52.3,-3.7],[`Cardiff`,51.48,-3.18],[`Snowdonia`,52.9,-3.9],[`Scotland`,56.8,-4.2],[`Edinburgh`,55.95,-3.19],[`Glasgow`,55.86,-4.25],[`Highlands`,57.5,-4.8],[`Aberdeen`,57.15,-2.1],[`Northern Ireland`,54.6,-6.7],[`Ireland`,53.2,-7.9],[`Dublin`,53.35,-6.26],[`Cork`,51.9,-8.47],[`Isle of Wight`,50.68,-1.3],[`Isle of Man`,54.23,-4.55],[`France`,46.6,2.4],[`Paris`,48.86,2.35],[`Normandy`,49.1,.2],[`Brittany`,48.2,-2.9],[`Lyon`,45.76,4.84],[`Bordeaux`,44.84,-.58],[`Provence`,43.9,5.8],[`Burgundy`,47.1,4.6],[`Germany`,51.1,10.2],[`Bavaria`,48.8,11.5],[`Munich`,48.14,11.58],[`Berlin`,52.52,13.4],[`Hamburg`,53.55,10],[`Stuttgart`,48.78,9.18],[`Black Forest`,48.1,8.2],[`Italy`,42.8,12.6],[`Turin`,45.07,7.69],[`Piedmont`,44.9,7.9],[`Milan`,45.46,9.19],[`Tuscany`,43.4,11.1],[`Rome`,41.9,12.5],[`Sicily`,37.5,14.1],[`Spain`,40.2,-3.6],[`Madrid`,40.42,-3.7],[`Barcelona`,41.39,2.17],[`Andalusia`,37.4,-4.6],[`Portugal`,39.6,-8.1],[`Lisbon`,38.72,-9.14],[`Netherlands`,52.2,5.5],[`Amsterdam`,52.37,4.9],[`Belgium`,50.6,4.6],[`Brussels`,50.85,4.35],[`Switzerland`,46.8,8.2],[`Austria`,47.6,14.1],[`Vienna`,48.21,16.37],[`Denmark`,56,9.5],[`Sweden`,60.5,15.5],[`Norway`,61,9],[`Finland`,62.5,25.5],[`Poland`,52,19.4],[`Czechia`,49.8,15.5],[`Hungary`,47.2,19.4],[`Greece`,39.3,22],[`Croatia`,45.2,15.8],[`Georgia (country)`,42.2,43.5],[`Tbilisi`,41.72,44.79],[`Alabama`,32.8,-86.8],[`Arizona`,34.3,-111.7],[`Arkansas`,34.9,-92.4],[`California`,37.2,-119.5],[`Colorado`,39,-105.5],[`Connecticut`,41.6,-72.7],[`Delaware`,39,-75.5],[`Florida`,28.6,-82.4],[`Georgia (US state)`,32.7,-83.4],[`Idaho`,44.4,-114.6],[`Illinois`,40,-89.2],[`Indiana`,39.9,-86.3],[`Iowa`,42.1,-93.5],[`Kansas`,38.5,-98.4],[`Kentucky`,37.5,-85.3],[`Louisiana`,31,-92],[`Maine`,45.4,-69.2],[`Maryland`,39,-76.8],[`Massachusetts`,42.3,-71.8],[`Michigan`,44.3,-85.4],[`Minnesota`,46.3,-94.3],[`Mississippi`,32.7,-89.7],[`Missouri`,38.4,-92.5],[`Montana`,47,-109.6],[`Nebraska`,41.5,-99.8],[`Nevada`,39.3,-116.6],[`New Hampshire`,43.7,-71.6],[`New Jersey`,40.1,-74.7],[`New Mexico`,34.4,-106.1],[`New York`,42.9,-75.5],[`North Carolina`,35.5,-79.4],[`North Dakota`,47.5,-100.5],[`Ohio`,40.3,-82.8],[`Oklahoma`,35.6,-97.5],[`Oregon`,44,-120.5],[`Pennsylvania`,40.9,-77.8],[`Rhode Island`,41.7,-71.5],[`South Carolina`,33.9,-80.9],[`South Dakota`,44.4,-100.2],[`Tennessee`,35.9,-86.4],[`Texas`,31.5,-99.3],[`Utah`,39.3,-111.7],[`Vermont`,44,-72.7],[`Virginia`,37.5,-78.8],[`Washington State`,47.4,-120.5],[`West Virginia`,38.6,-80.6],[`Wisconsin`,44.6,-89.9],[`Wyoming`,43,-107.5],[`Ontario`,45,-79.5],[`Quebec`,46.8,-71.2],[`British Columbia`,50,-122],[`Alberta`,52,-114],[`New South Wales`,-32.5,147],[`Victoria (Australia)`,-37,144.5],[`New Zealand`,-41,174],[`South Africa`,-30,24],[`Argentina`,-34.6,-64],[`Japan`,36.2,138.3],[`Morocco`,32,-6.5]];function _(e){let t=e.trim().toLowerCase();if(t.length<2)return[];let n=t.match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);if(n){let e=Number(n[1]),t=Number(n[2]);if(Math.abs(e)<=80&&Math.abs(t)<=180)return[[`${e}, ${t}`,e,t]]}let r=g.filter(([e])=>e.toLowerCase().startsWith(t)),i=g.filter(([e])=>!e.toLowerCase().startsWith(t)&&e.toLowerCase().includes(t));return[...r,...i].slice(0,6)}var v=r(`[data-root]`),y=[`wreck_021`,`wreck_022`,`wreck_023`,`wreck_025`,`wreck_028`,`wreck_029`,`wreck_031`,`wreck_032`,`wreck_034`],b=`Alfa Romeo.Aston Martin.Austin.Austin-Healey.BMW.Buick.Cadillac.Chevrolet.Citroën.Dodge.Ferrari.Fiat.Ford.Jaguar.Lancia.Land Rover.Lotus.MG.Mercedes-Benz.Morris.Packard.Peugeot.Porsche.Renault.Riley.Rolls-Royce.Rover.Studebaker.Sunbeam.Triumph.Volkswagen.Volvo`.split(`.`),x=[`Alfa Romeo`,`Aston Martin`,`Austin-Healey`,`Ferrari`,`Jaguar`,`Lancia`,`Mercedes-Benz`,`Porsche`,`Rolls-Royce`,`Bentley`,`Lotus`,`Citroën`,`Packard`];v.innerHTML=`
<section class="page-head">
  <div class="wrap two" style="align-items:end">
    <div>
      <p class="tag">At least scrap price, collected at our cost</p>
      <h1 class="h1" style="margin-top:18px;max-width:11ch">Sell us your wreck</h1>
      <p class="lede">Tell us what it is and drop a pin where it sits. We pay at least its scrap value by weight, often more, and collect it from anywhere a winch can reach.</p>
    </div>
    <div class="rv">${t(`found-sedan3`,{group:`head`,cap:`A car left where it stopped. This is the kind we buy.`,sizes:`(min-width: 860px) 45vw, 100vw`,eager:!0})}</div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="wrap formwrap">
    <form class="form" data-form novalidate>
      <fieldset>
        <legend>The car</legend>
        <div class="row2">
          <div class="field" data-f="make"><label for="make">Make</label><input id="make" name="make" list="makes" autocomplete="off" placeholder="For example, Triumph" required><span class="field__err">Tell us the make, or your best guess.</span></div>
          <div class="field"><label for="model">Model <small>(if you know it)</small></label><input id="model" name="model" placeholder="For example, TR3"></div>
        </div>
        <datalist id="makes">${b.map(e=>`<option value="${e}">`).join(``)}</datalist>
        <div class="row2">
          <div class="field" data-f="year"><label for="year">Year, roughly</label><input id="year" name="year" inputmode="numeric" placeholder="1958" required><span class="field__err">A year between 1900 and 1995, please.</span></div>
          <div class="field"><label for="weight">Weight, if known</label>
            <select id="weight" name="weight">
              <option value="">Not sure</option><option value="700">Under 900 kg (small sports car)</option><option value="1100">900 to 1,300 kg (saloon or coupé)</option><option value="1600">Over 1,300 kg (large car or truck)</option>
            </select></div>
        </div>
        <div class="field"><span class="lab" id="cond-l">Condition</span>
          <div class="opts" role="radiogroup" aria-labelledby="cond-l">
            ${[[`complete`,`Complete, just dead`,1.6],[`parts`,`Missing parts`,1.25],[`shell`,`Shell only`,1.05],[`half`,`Half a car`,1]].map(([e,t,n],r)=>`<label><input type="radio" name="cond" value="${e}" data-m="${n}" ${r===1?`checked`:``}><span>${t}</span></label>`).join(``)}
          </div>
        </div>
        <div class="field"><span class="lab" id="sit-l">Where is it sitting?</span>
          <div class="opts" role="radiogroup" aria-labelledby="sit-l">
            ${[`Barn or shed`,`Field`,`Garage`,`Scrapyard`,`Riverbank or water`,`Somewhere else`].map((e,t)=>`<label><input type="radio" name="sit" value="${e}" ${t===0?`checked`:``}><span>${e}</span></label>`).join(``)}
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Where is it?</legend>
        <div class="field where" data-f="where">
          <label for="where">Town, county, state or country</label>
          <input id="where" name="where" autocomplete="off" placeholder="Start typing, or tap the map" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="where-sug">
          <div class="where__sug" id="where-sug" role="listbox" data-sug></div>
          <span class="field__err">Pick a place from the list or tap the map to drop a pin.</span>
          <small>Nothing leaves this page. The pin is only drawn here, on your screen.</small>
        </div>
        <div class="wheremap" data-wheremap>
          <div class="wheremap__info"><span class="mapchip" data-pininfo>Tap the map to drop a pin</span></div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Photographs</legend>
        <label class="drop" data-drop>
          <input type="file" accept="image/*" multiple hidden data-files>
          <b>Add photographs</b>
          <small>Any angle helps. They stay on your device and are only previewed here.</small>
        </label>
        <div class="thumbs" data-thumbs></div>
      </fieldset>

      <fieldset>
        <legend>You</legend>
        <div class="row2">
          <div class="field" data-f="name"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required><span class="field__err">So we know who to ask for.</span></div>
          <div class="field" data-f="contact"><label for="contact">Email or phone</label><input id="contact" name="contact" autocomplete="email" required><span class="field__err">An email address or a phone number, please.</span></div>
        </div>
        <div class="field"><label for="notes">Anything else? <small>(optional)</small></label><textarea id="notes" name="notes" placeholder="How long it has been there, what is missing, how to reach it"></textarea></div>
      </fieldset>
      <div><button class="btn btn--rust" type="submit">Get my valuation</button></div>
    </form>

    <aside class="aside">
      <div class="est" aria-live="polite">
        <h3>Indicative offer</h3>
        <p class="est__big" data-offer>From £170</p>
        <dl>
          <dt>Estimated weight</dt><dd data-kg>1,000 kg</dd>
          <dt>Scrap floor</dt><dd data-floor>£170</dd>
          <dt>Collection</dt><dd data-col>Drop a pin</dd>
        </dl>
        <p>Scrap value is the least we pay, at about 17p a kilo. Complete cars and rarer makes are worth more to us, and we will say so. The final offer comes after we have seen it.</p>
      </div>
      <div class="done" data-done hidden tabindex="-1">
        <h3 class="h3">Your valuation request is ready</h3>
        <p data-done-text></p>
        <dl data-done-list></dl>
        <p style="font-size:14px">This site is a demonstration, so nothing has been sent anywhere. In the workshop, Callum would phone you within two working days.</p>
      </div>
    </aside>
  </div>
</section>

<section class="sec sec--paper">
  <div class="wrap">
    <div class="sec__head rv"><h2 class="h2">The kind of thing we buy</h2><p class="lede">Rust is fine. Missing engines are fine. Trees through the engine bay, we have done that too.</p></div>
    <div class="wrecks">${y.map(e=>t(e,{group:`yard`,cap:`Bought by the kilo`,sizes:`(min-width: 760px) 25vw, 50vw`})).join(``)}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap two">
    <div class="rv"><h2 class="h2">Questions sellers ask</h2><p class="lede" style="margin-top:18px">If yours is not here, put it in the notes and we will answer it when we call.</p></div>
    <div class="faq rv">${e.faq.map((e,t)=>`<details${t===0?` open`:``}><summary>${a(e.q)}</summary><p>${a(e.a)}</p></details>`).join(``)}</div>
  </div>
</section>`,l();var S=new h(r(`[data-wheremap]`),{onTap:({lon:e,lat:t})=>D(e,t,null)});p(S,{scale:.6}),S.addMarker({lon:u.lon,lat:u.lat,html:s(`Oxide`),cls:`mk--home`});var C=()=>S.fitPlaces([{lon:-122,lat:50},{lon:25,lat:36}],8);S.set(C());var w=null,T=null;S.onResize=()=>{T?S.set(E()):S.set(C())};var E=()=>S.fit([m(T.lon,T.lat),m(u.lon,u.lat)],50,.55);function D(e,t,n){T={lon:e,lat:t,label:n},w?S.moveMarker(w,e,t):w=S.addMarker({lon:e,lat:t,html:`<span class="pin"><span class="pin__dot"></span><span class="pin__tag">Your car</span></span>`,cls:`is-active`});let a=m(e,t),s=m(u.lon,u.lat),c=Array.from({length:40},(e,t)=>[a[0]+(s[0]-a[0])*(t/39),a[1]+(s[1]-a[1])*(t/39)-Math.sin(t/39*Math.PI)*Math.hypot(s[0]-a[0],s[1]-a[1])*.12]);S.setRoute(`home`,c,{t:1,width:2.5}),S.flyTo(E(),{duration:1200});let l=d(T,u);r(`[data-pininfo]`).textContent=`${n?`${n}, `:``}${o(t,e,2)}, ${i(l)} mi from the yard`,n||(r(`#where`).value=o(t,e,2)),r(`[data-f="where"]`).classList.remove(`is-bad`),V()}var O=r(`#where`),k=r(`[data-sug]`),A=[],j=-1;function M(){k.innerHTML=A.map(([e,t,n],r)=>`<button type="button" role="option" data-i="${r}" class="${r===j?`is-hl`:``}"><span>${a(e)}</span><small>${o(t,n,1)}</small></button>`).join(``);let e=A.length>0;k.classList.toggle(`is-on`,e),O.setAttribute(`aria-expanded`,String(e))}function N(e){let[t,n,r]=A[e];O.value=t,A=[],M(),D(r,n,t)}O.addEventListener(`input`,()=>{A=_(O.value),j=-1,M()}),O.addEventListener(`keydown`,e=>{A.length&&(e.key===`ArrowDown`?(e.preventDefault(),j=(j+1)%A.length,M()):e.key===`ArrowUp`?(e.preventDefault(),j=(j-1+A.length)%A.length,M()):e.key===`Enter`?(e.preventDefault(),N(Math.max(0,j))):e.key===`Escape`&&(A=[],M()))}),k.addEventListener(`mousedown`,e=>e.preventDefault()),k.addEventListener(`click`,e=>{let t=e.target.closest(`[data-i]`);t&&N(Number(t.dataset.i))}),O.addEventListener(`blur`,()=>setTimeout(()=>{A=[],M()},120));var P=r(`[data-files]`),F=r(`[data-thumbs]`),I=r(`[data-drop]`),L=[];function R(){F.innerHTML=L.map((e,t)=>`<figure><img src="${e.url}" alt="Your photo ${t+1}"><button type="button" data-rm="${t}" aria-label="Remove photo ${t+1}">×</button></figure>`).join(``)}function z(e){[...e].filter(e=>e.type.startsWith(`image/`)).slice(0,12-L.length).forEach(e=>L.push({url:URL.createObjectURL(e),name:e.name})),R()}P.addEventListener(`change`,()=>{z(P.files),P.value=``}),F.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm]`);if(!t)return;let[n]=L.splice(Number(t.dataset.rm),1);URL.revokeObjectURL(n.url),R()}),[`dragenter`,`dragover`].forEach(e=>I.addEventListener(e,e=>{e.preventDefault(),I.classList.add(`is-over`)})),[`dragleave`,`drop`].forEach(e=>I.addEventListener(e,e=>{e.preventDefault(),I.classList.remove(`is-over`)})),I.addEventListener(`drop`,e=>z(e.dataTransfer.files));var B=r(`[data-form]`);function V(){let e=B.make.value.trim(),t=Number(B.weight.value)||(/(rolls|bentley|packard|cadillac|buick|chevrolet|studebaker|dodge)/i.test(e)?1500:/(porsche|alfa|mg|triumph|austin-healey|lotus|sunbeam|fiat)/i.test(e)?800:1050),n=Math.round(t*.17/10)*10,a=Number(B.querySelector(`[name="cond"]:checked`)?.dataset.m||1),o=x.some(t=>t.toLowerCase()===e.toLowerCase())?2.4:1,s=Math.round(n*a*o*3/50)*50;return r(`[data-kg]`).textContent=`${i(t)} kg`,r(`[data-floor]`).textContent=`£${i(n)}`,r(`[data-offer]`).textContent=s>n*1.3?`£${i(n)} to £${i(s)}`:`From £${i(n)}`,r(`[data-col]`).textContent=T?`${i(d(T,u))} mi, at our cost`:`Drop a pin`,{kg:t,floor:n,hi:s}}B.addEventListener(`input`,V),B.addEventListener(`change`,V),V(),B.addEventListener(`submit`,e=>{e.preventDefault();let t=[],n=(e,n)=>{r(`[data-f="${e}"]`).classList.toggle(`is-bad`,!n),n||t.push(e)};n(`make`,B.make.value.trim().length>1);let s=Number(B.year.value);n(`year`,s>=1900&&s<=1995),n(`where`,!!T),n(`name`,B.name.value.trim().length>1);let c=B.contact.value.trim();if(n(`contact`,/\S+@\S+\.\S+/.test(c)||c.replace(/\D/g,``).length>=7),t.length){(t[0]===`where`?r(`#where`):B.elements[t[0]]).focus();return}let l=V(),u=`OX-W-${String(Math.floor(1e3+Math.random()*9e3))}`;r(`[data-done-text]`).textContent=`Thanks, ${B.name.value.trim().split(` `)[0]}. Here is what we would have on file for your ${B.year.value} ${B.make.value.trim()}${B.model.value.trim()?` `+B.model.value.trim():``}.`,r(`[data-done-list]`).innerHTML=[[`Reference`,u],[`Where`,`${a(T.label||`Pinned on the map`)}, ${o(T.lat,T.lon,2)}`],[`Condition`,a(B.querySelector(`[name="cond"]:checked + span`).textContent)],[`Sitting in`,a(B.querySelector(`[name="sit"]:checked`).value)],[`Photographs`,L.length?`${L.length} added`:`None yet`],[`Indicative`,l.hi>l.floor*1.3?`£${i(l.floor)} to £${i(l.hi)}`:`From £${i(l.floor)}`]].map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``);let d=r(`[data-done]`);d.hidden=!1,d.focus({preventScroll:!0}),d.scrollIntoView({behavior:`smooth`,block:`center`})}),f(`.field input`).forEach(e=>e.addEventListener(`input`,()=>e.closest(`.field`).classList.remove(`is-bad`))),c(document),n(document);