import{S as e,a as t,b as n,f as r,g as i,h as a,i as o,l as s,n as c,s as l,t as u,u as d,x as f,y as p}from"./common-DHXVDlfe.js";import{i as m,n as h,t as g}from"./map-bP3C8g-k.js";var _=n(`[data-root]`),v=[...new Set(r.map(e=>e.make))].sort(),y=[...new Set(r.map(e=>e.decade))].sort(),b=e=>r.filter(e).length;_.innerHTML=`
<section class="page-head">
  <div class="wrap page-head__row">
    <div>
      <p class="tag">${i(e)} miles of recovery routes</p>
      <h1 class="h1" style="margin-top:18px">Twelve cars, twelve places</h1>
      <p class="lede">Eleven delivered and one on the bench now. Every one of them was somebody's lost cause, somewhere on this map.</p>
    </div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap bx">
    <div>
      <div class="filters filters--chips" role="group" aria-label="Filter by region">
        <button class="chip" type="button" data-region="all" aria-pressed="true">All<i>${r.length}</i></button>
        ${Object.entries(s).map(([e,t])=>`<button class="chip" type="button" data-region="${e}" aria-pressed="false">${t}<i>${b(t=>t.region===e)}</i></button>`).join(``)}
        <button class="chip" type="button" data-region="wip" aria-pressed="false">On the bench<i>${b(e=>e.wip)}</i></button>
      </div>
      <div class="filters filters--sel">
        <label class="sort" style="margin-left:0"><span>Make</span>
          <select data-make><option value="">All makes</option>${v.map(e=>`<option value="${a(e)}">${a(e)} (${b(t=>t.make===e)})</option>`).join(``)}</select>
        </label>
        <label class="sort" style="margin-left:0"><span>Decade</span>
          <select data-decade><option value="">Any</option>${y.map(e=>`<option value="${e}">${e}s (${b(t=>t.decade===e)})</option>`).join(``)}</select>
        </label>
        <label class="sort"><span>Sort</span>
          <select data-sort>
            <option value="no">Newest first</option>
            <option value="miles">Furthest from home</option>
            <option value="hours">Most hours</option>
            <option value="dead">Longest dead</option>
            <option value="year">Oldest car</option>
          </select>
        </label>
      </div>
      <p class="sr" aria-live="polite" data-status></p>
      <div class="blist" data-list></div>
    </div>
    <div class="bx__map">
      <div data-map></div>
      <div class="bx__legend">
        <span class="mapchip"><span class="pin__dot" style="width:10px;height:10px;box-shadow:0 0 0 2px #fff"></span>Where it was found</span>
        <span class="mapchip"><span class="home-pin__mark" style="width:9px;height:9px;box-shadow:0 0 0 2px #fff"></span>The workshop</span>
      </div>
    </div>
  </div>
</section>`,u();var x=new g(n(`[data-map]`));x.el.classList.add(`map--quiet`),h(x,{scale:.8}),x.addMarker({lon:d.lon,lat:d.lat,html:c(),cls:`mk--home`});var S=new Map,C=new Map;r.forEach(e=>{C.set(e.no,x.setRoute(e.no,m(e,d),{t:1,alpha:.55,width:2})),S.set(e.no,x.addMarker({lon:e.lon,lat:e.lat,html:o(e),cls:e.wip?`mk--wip`:``,label:`No. ${e.no}, ${e.model}`,onClick:()=>{let t=n(`[data-no="${e.no}"]`);t&&(t.scrollIntoView({behavior:`smooth`,block:`center`}),D(e.no))}}))});var w={region:new URLSearchParams(location.search).get(`region`)||`all`,make:``,decade:``,sort:`no`},T={no:(e,t)=>t.no-e.no,miles:(e,t)=>t.miles-e.miles,hours:(e,t)=>t.hours-e.hours,dead:(e,t)=>t.years_dead-e.years_dead,year:(e,t)=>e.year-t.year};function E(e){let t=e.wip?e.before[0]:e.after[0],n=e.wip?e.before[1]:e.before[0];return`<a class="brow" href="./build.html?no=${e.no}" data-no="${e.no}">
    <div class="brow__pics">
      <div class="a">${p(t,{alt:`${e.model}${e.wip?` as found`:`, rebuilt`}`,sizes:`170px`})}</div>
      <div class="b">${p(n,{alt:`${e.model} as found`,sizes:`90px`})}</div>
    </div>
    <div>
      <div class="brow__top"><span class="brow__no">No. ${e.no}</span>${e.wip?`<span class="brow__wip">On the bench now</span>`:``}</div>
      <h3>${e.year} ${a(e.model)}</h3>
      <p class="brow__place">${a(e.found)}</p>
      <p class="brow__facts">
        <span><b>${i(e.miles)}</b> mi home</span>
        <span><b>${e.years_dead}</b> yrs dead</span>
        <span><b>${e.wip?`Ongoing`:i(e.hours)}</b>${e.wip?``:` h`}</span>
        ${e.wip?``:`<span><b>${e.original_metal}%</b> original</span>`}
      </p>
    </div>
  </a>`}function D(e){f(`.brow`).forEach(t=>t.classList.toggle(`is-hot`,Number(t.dataset.no)===e)),S.forEach((t,n)=>t.el.classList.toggle(`is-active`,n===e)),C.forEach((t,n)=>{t.alpha=e==null?.55:n===e?1:.18,t.width=n===e?3:2}),x.requestRender()}var O=!0;function k(){let e=r.filter(e=>w.region===`all`||(w.region===`wip`?e.wip:e.region===w.region)).filter(e=>!w.make||e.make===w.make).filter(e=>!w.decade||e.decade===Number(w.decade)).sort(T[w.sort]);n(`[data-list]`).innerHTML=e.length?e.map(E).join(``):`<p class="bempty">No builds match those filters. <button class="link" type="button" data-reset style="background:none;border:0;padding:0">Show all twelve</button></p>`,n(`[data-status]`).textContent=`${e.length} builds shown`,f(`[data-region]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.region===w.region)));let t=new Set(e.map(e=>e.no));S.forEach((e,n)=>e.el.classList.toggle(`is-dim`,!t.has(n))),C.forEach((e,n)=>{e.t=+!!t.has(n)});let i=x.fitPlaces(e.length?[...e,d]:[...r,d],60,2.2);O?x.set(i):x.flyTo(i,{duration:1100}),O=!1,l(n(`[data-list]`)),f(`.brow`).forEach(e=>{let t=Number(e.dataset.no);e.addEventListener(`mouseenter`,()=>D(t)),e.addEventListener(`focus`,()=>D(t)),e.addEventListener(`mouseleave`,()=>D(null))})}f(`[data-region]`).forEach(e=>e.addEventListener(`click`,()=>{w.region=e.dataset.region,k()})),n(`[data-make]`).addEventListener(`change`,e=>{w.make=e.target.value,k()}),n(`[data-decade]`).addEventListener(`change`,e=>{w.decade=e.target.value,k()}),n(`[data-sort]`).addEventListener(`change`,e=>{w.sort=e.target.value,k()}),_.addEventListener(`click`,e=>{e.target.closest(`[data-reset]`)&&(Object.assign(w,{region:`all`,make:``,decade:``}),n(`[data-make]`).value=``,n(`[data-decade]`).value=``,k())}),x.onResize=()=>{O=!0,k()},k(),t(document);