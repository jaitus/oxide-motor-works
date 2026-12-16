import{f as e,g as t,n,u as r,x as i}from"./common-B3fgkDKD.js";var a=document.querySelector(`[data-main]`),o=e=>e.replace(/\.(jpe?g|png|tif|jpeg)$/i,``);a.innerHTML=`
<section class="page-top wrap cr-head">
  <p class="room-tag"><b>Photo credits</b><span>${i.length} photographs</span></p>
  <h1 class="h1">Credits</h1>
  <p class="lead">Every photograph on this site, with its author, licence and source. Thank you to all of them.</p>
  <p class="muted measure">Oxide is a concept. The photographs show cars and workshops photographed by the people credited below, used under their licences; they are not records of actual Oxide work. Captions on this site are ours. Where a licence is share-alike, the photograph is shown unaltered apart from resizing.</p>
</section>
<section class="wrap cr" aria-label="Credits list">
  <ol class="cr__list">
    ${i.map((n,i)=>`
    <li class="cr__i">
      <img src="img/${n.key}-xs.webp" alt="" loading="lazy" width="480" height="${Math.round(480*n.h/n.w)}">
      <div class="cr__t">
        <p class="cr__title"><span class="no">${String(i+1).padStart(3,`0`)}</span> ${e(o(n.title))}</p>
        <p class="cr__meta">Shown as: ${e(r(n.key).title)}</p>
        <p class="cr__meta">By ${e(n.artist||`Unknown`)}</p>
        <p class="cr__meta"><a href="${t[n.license]||`#`}" rel="license noopener" target="_blank">${e(n.license)}</a>, <a href="${e(n.page)}" rel="noopener" target="_blank">source</a></p>
      </div>
    </li>`).join(``)}
  </ol>
</section>`,n();