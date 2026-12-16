function e(e,{required:t=[],message:n,onReset:r}={}){let i=e.parentElement.querySelector(`.thanks`),a=e.querySelector(`.form__error`);e.addEventListener(`submit`,r=>{r.preventDefault();let o=new FormData(e),s=null;if(t.forEach(t=>{let n=e.elements[t],r=!String(o.get(t)||``).trim();(n.length&&!n.tagName?n[0]:n).closest(`.field`).classList.toggle(`is-bad`,r),r&&!s&&(s=n.length&&!n.tagName?n[0]:n)}),a.hidden=!s,s){s.focus();return}let{title:c,text:l}=n(o);i.querySelector(`h3`).textContent=c,i.querySelector(`p`).textContent=l,e.hidden=!0,i.hidden=!1,i.focus({preventScroll:!0}),i.scrollIntoView({block:`center`,behavior:`smooth`})}),e.addEventListener(`input`,e=>e.target.closest(`.field`)?.classList.remove(`is-bad`)),i.querySelector(`button`).addEventListener(`click`,()=>{e.reset(),r&&r(),e.hidden=!1,i.hidden=!0,e.querySelector(`input, select, textarea`).focus()})}var t=e=>`
  <div class="thanks" hidden tabindex="-1" role="status">
    <h3></h3>
    <p></p>
    <p class="hint">This is a preview site, so nothing has been sent anywhere.</p>
    <button type="button">${e}</button>
  </div>`,n=e=>String(e||``).trim().split(/\s+/)[0];export{e as n,t as r,n as t};