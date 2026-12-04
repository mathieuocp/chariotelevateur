(()=>{var L=1.5*Math.PI,k=(d,c,s)=>Math.max(c,Math.min(s,d)),A=`
<div id="tw" class="tw" aria-label="Volant">
  <svg viewBox="-60 -60 120 120" aria-hidden="true"><g id="tw-rot">
    <circle r="54" fill="none" stroke="#2a2e33" stroke-width="11"/>
    <circle r="54" fill="none" stroke="#4a5058" stroke-width="2" stroke-dasharray="3 6"/>
    <path d="M-50 6 L-12 10 L12 10 L50 6 M0 12 L0 50" stroke="#2a2e33" stroke-width="9" fill="none"/>
    <circle r="15" fill="#3a3f45" stroke="#1d2024" stroke-width="2"/>
    <rect x="-3" y="-60" width="6" height="12" fill="#f5b800"/>
    <circle cx="38" cy="-38" r="8" fill="#f5b800" stroke="#1d2024" stroke-width="2"/>
  </g></svg>
  <span class="tw-l">Volant</span>
</div>
<div id="tc" class="tc">
  <div class="tc-btns">
    <button data-tap="belt" class="tb">Ceinture</button>
    <button data-tap="engine" class="tb">Moteur</button>
    <button data-tap="park" class="tb">Frein P</button>
    <button data-hold="horn" class="tb horn">Klaxon</button>
    <button data-hold="look" class="tb">Arri\xE8re</button>
    <button data-tap="camera" class="tb">Cam\xE9ra</button>
  </div>
  <div class="tc-row">
    <div class="tl" data-lever="lift" style="--c:#d0342c"><i></i><b></b><span>Lev\xE9e</span></div>
    <div class="tl" data-lever="tilt" style="--c:#2f7fd0"><i></i><b></b><span>Incl.</span></div>
    <div class="tl" data-lever="spread" style="--c:#2e9e4f"><i></i><b></b><span>\xC9cart.</span></div>
    <div id="tg" class="tg" role="group" aria-label="Inverseur de marche">
      <button data-g="1">AV</button><button data-g="0" class="on">N</button><button data-g="-1">AR</button>
    </div>
    <div id="tp-brake" class="tp brake" data-pedal="brake"><i></i><span>Frein</span></div>
    <div id="tp-accel" class="tp accel" data-pedal="accel"><i></i><span>Acc\xE9l.</span></div>
  </div>
</div>`;function E(d){let c=d.input,s=document.querySelector("#touch");if(!s||s.dataset.ready)return;s.dataset.ready="1",s.innerHTML=A;let i=c.touch={on:!0,steer:0,accel:0,brake:0,dir:0,lift:0,tilt:0,spread:0,gearName:"N"},h=0,p=(t,e,n,l)=>{let r=null;t.addEventListener("pointerdown",a=>{if(a.preventDefault(),r===null){r=a.pointerId;try{t.setPointerCapture(r)}catch{}e(a)}}),t.addEventListener("pointermove",a=>{a.pointerId===r&&n(a)});let o=a=>{a.pointerId===r&&(r=null,l(a))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",a=>a.preventDefault())},v=s.querySelector("#tw"),M=s.querySelector("#tw-rot"),y=()=>{M.setAttribute("transform",`rotate(${(h*180/Math.PI).toFixed(1)})`)},b=0,w=t=>{let e=v.getBoundingClientRect();return Math.atan2(t.clientY-(e.top+e.height/2),t.clientX-(e.left+e.width/2))};p(v,t=>{b=w(t),v.classList.add("on")},t=>{let e=w(t),n=e-b;n=Math.atan2(Math.sin(n),Math.cos(n)),b=e,h=k(h+n,-L,L),i.steer=-h/L,y()},()=>v.classList.remove("on")),s.querySelectorAll("[data-lever]").forEach(t=>{let e=t.querySelector("b"),n=t.dataset.lever,l=0,r=o=>{e.style.transform=`translateY(${(o*38).toFixed(1)}px)`;let a=Math.abs(o),u=a<.12?0:Math.sign(o)*((a-.12)/.88)**1.5;i[n]=n==="spread"?-u:u};p(t,o=>{l=o.clientY,t.classList.add("on")},o=>r(k((o.clientY-l)/40,-1,1)),()=>{t.classList.remove("on"),r(0)})});let m=s.querySelectorAll("#tg [data-g]"),f=t=>{i.dir=t,i.gearName=t>0?"AV":t<0?"AR":"N",m.forEach(e=>e.classList.toggle("on",+e.dataset.g===t))};m.forEach(t=>t.addEventListener("pointerdown",e=>{e.preventDefault();let n=+t.dataset.g;if(n&&i.dir&&n!==i.dir&&Math.abs(d.fl.v)>.3){d.toast("Avant de changer de sens, arr\xEAtez le chariot.","info");return}f(n)})),s.querySelectorAll("[data-pedal]").forEach(t=>{let e=t.dataset.pedal,n=t.querySelector("i"),l=r=>{let o=t.getBoundingClientRect(),a=r?k(.25+.75*(r.clientY-o.top)/o.height,.25,1):0;if(i[e]=a,n.style.height=`${Math.round(a*100)}%`,e==="accel"&&a&&!i.dir&&d.fl.engineOn){let u=s.querySelector("#tg");u.classList.remove("hint"),u.offsetWidth,u.classList.add("hint")}};p(t,r=>{t.classList.add("on"),l(r)},l,()=>{t.classList.remove("on"),l(null)})}),s.querySelectorAll("[data-hold]").forEach(t=>{let e=t.dataset.hold;p(t,()=>{c.hold[e]=!0,t.classList.add("pressed")},()=>{},()=>{c.hold[e]=!1,t.classList.remove("pressed")})}),s.querySelectorAll("[data-tap]").forEach(t=>{t.addEventListener("pointerdown",e=>{e.preventDefault(),c.fire(t.dataset.tap)})});let g=t=>s.querySelector(`[data-tap="${t}"]`);i.reset=()=>{f(0),h=0,i.steer=0,y()},i.refresh=()=>{let t=d.fl;g("belt").classList.toggle("ok",!!t.belt),g("engine").classList.toggle("ok",!!t.engineOn),g("park").classList.toggle("ok",!!t.parkBrake)},f(0)}window.installTactile=E;})();
