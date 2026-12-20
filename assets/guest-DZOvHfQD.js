import{i as e,r as t,t as n}from"./InvitationAccess-DrEEyOh9.js";var r=document.querySelector(`#login-view`),i=document.querySelector(`#guest-view`),a=document.querySelector(`#login-dialog`),o=document.querySelector(`#open-login`),s=document.querySelector(`#login-form`),c=document.querySelector(`#form-error`),l=document.querySelector(`#guest-name`),u=document.querySelector(`#guest-timeline`),d=document.querySelector(`#timeline-section`),f=document.querySelector(`#reminder-section`),p=document.querySelector(`#for-name`),m=document.querySelector(`#guest-cover-scope`),h=`${e.groom.name} ♡ ${e.bride.name}`;document.querySelector(`#cover-names`).textContent=h,document.querySelector(`#cover-date`).textContent=`${e.dateText} · ${e.weekdayText}`,document.querySelector(`#cover-venue`).textContent=e.venue,document.querySelector(`#guest-cover-names`).textContent=h,document.querySelector(`#guest-cover-date`).textContent=`${e.dateText}`,document.querySelector(`#closing-copy`).innerHTML=`${e.message}<br />${h}　${e.dateShort}`;var g=e=>{if(!e||!e.length){d.hidden=!0,u.innerHTML=``;return}d.hidden=!1,u.innerHTML=e.map(({phase:e,label:t,title:n,detail:r,kind:i,bullets:a,place:o})=>{let s=a&&a.length?`<ul class="timeline-bullets">${a.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``;return`
      <article class="timeline-item timeline-item--${i||`event`}">
        <p class="timeline-day">${e||``}</p>
        <div class="timeline-dot" aria-hidden="true"></div>
        <div class="timeline-copy">
          <p class="timeline-label">${t||``}</p>
          ${o?`<p class="timeline-place">${o}</p>`:``}
          <h3>${n}</h3>
          ${r?`<p class="timeline-detail">${r}</p>`:``}
          ${s}
        </div>
      </article>`}).join(``)},_=e=>{let t=document.querySelector(`#map-spots`),n=document.querySelector(`#map-section`);if(!e||!e.length){n.hidden=!0,t.innerHTML=``;return}n.hidden=!1,t.innerHTML=e.map(({tag:e,name:t,addr:n,query:r,lat:i,lng:a})=>{let o=`cola-wedding`;return`
      <div class="map-spot">
        <a class="map-spot__link" href="${i&&a?`https://apis.map.qq.com/uri/v1/marker?marker=coord:${i},${a};title:${encodeURIComponent(t)};addr:${encodeURIComponent(n)}&referer=${o}`:`https://apis.map.qq.com/uri/v1/search?keyword=${encodeURIComponent(r||n)}&region=%E6%85%88%E6%BA%AA&referer=${o}`}" target="_blank" rel="noopener">
          <span class="map-spot__pin" aria-hidden="true">
            <svg viewBox="0 0 24 30" fill="none" stroke="currentColor" stroke-width="1.3">
              <path d="M12 28c0-6 7-9.6 7-16A7 7 0 0 0 5 12c0 6.4 7 10 7 16z" />
              <circle cx="12" cy="11.5" r="2.6" />
            </svg>
          </span>
          <span class="map-spot__copy">
            <span class="map-spot__tag">${e||``}</span>
            <span class="map-spot__name">${t}</span>
            <span class="map-spot__addr">${n}</span>
          </span>
          <span class="map-spot__go">导航 →</span>
        </a>
        <button class="map-spot__copy-btn" type="button" data-addr="${n}">搜不到就直接复制地址</button>
      </div>`}).join(``),t.querySelectorAll(`.map-spot__copy-btn`).forEach(e=>{e.addEventListener(`click`,async()=>{let t=e.dataset.addr||``;try{await navigator.clipboard.writeText(t)}catch{let e=document.createElement(`textarea`);e.value=t,e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select();try{document.execCommand(`copy`)}catch{}document.body.removeChild(e)}e.textContent=`已复制`,setTimeout(()=>e.textContent=`搜不到就直接复制地址`,1800)})})},v=(n,o)=>{let s=t[o];f.hidden=!s.prep,f.hidden||(document.querySelector(`#guest-remark`).innerHTML=s.prep,document.querySelector(`#reminder-label`).textContent=`BEFORE YOU GO`,document.querySelector(`#reminder-title`).textContent=`行前提醒`),p.textContent=`致 ${n}`,m.textContent=s.scope?`${s.audience}　${s.scope}`:s.audience,document.querySelector(`#guest-cover-venue`).textContent=`${e.venue}　${s.address||e.address}`,_(s.spots),document.title=`${n} · ${h} 的邀请`,g(s.timeline||[]),a.close(),r.hidden=!0,i.hidden=!1,document.body.classList.remove(`login-active`),window.scrollTo({top:0,behavior:`smooth`})};o.addEventListener(`click`,()=>{a.showModal(),l.focus()}),a.addEventListener(`close`,()=>{c.textContent=``}),s.addEventListener(`submit`,e=>{e.preventDefault();let r=l.value.trim()||`你`,i=document.querySelector(`#invite-code`).value.trim().toUpperCase();if(!t[i]){c.textContent=`邀请码不对，回头看一眼我们发你的那张。`;return}c.textContent=``,sessionStorage.setItem(n,`granted`),v(r,i)});var y=new URLSearchParams(window.location.hash.replace(/^#/,``)),b=(y.get(`code`)||``).toUpperCase(),x=y.get(`guest`)||`你`;t[b]&&v(x,b);