(()=>{var v=1.5*Math.PI,w=(d,u,n)=>Math.max(u,Math.min(n,d)),S=`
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
</div>`;function x(d){let u=d.input,n=document.querySelector("#touch");if(!n||n.dataset.ready)return;n.dataset.ready="1",n.innerHTML=S;let i=u.touch={on:!0,steer:0,accel:0,brake:0,dir:0,lift:0,tilt:0,spread:0,gearName:"N"},l=0,f=(t,e,a,c)=>{let r=null;t.addEventListener("pointerdown",s=>{if(s.preventDefault(),r===null){r=s.pointerId;try{t.setPointerCapture(r)}catch{}e(s)}}),t.addEventListener("pointermove",s=>{s.pointerId===r&&a(s)});let o=s=>{s.pointerId===r&&(r=null,c(s))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",s=>s.preventDefault())},p=n.querySelector("#tw"),q=n.querySelector("#tw-rot"),b=()=>{q.setAttribute("transform",`rotate(${(l*180/Math.PI).toFixed(1)})`)},g=0,M=t=>{let e=p.getBoundingClientRect();return Math.atan2(t.clientY-(e.top+e.height/2),t.clientX-(e.left+e.width/2))},L=!1;f(p,t=>{g=M(t),L=!0,p.classList.add("on")},t=>{let e=M(t),a=e-g;a=Math.atan2(Math.sin(a),Math.cos(a)),g=e,l=w(l+a,-v,v),i.steer=-l/v,b()},()=>{L=!1,p.classList.remove("on")});let m=0,A=t=>{let e=m?Math.min(.1,(t-m)/1e3):0;m=t;let a=d.fl;!L&&l!==0&&e>0&&a&&(l*=Math.exp(-a.steerReturn(e)*e),Math.abs(l)<.01&&(l=0),i.steer=-l/v,b()),requestAnimationFrame(A)};requestAnimationFrame(A),n.querySelectorAll("[data-lever]").forEach(t=>{let e=t.querySelector("b"),a=t.dataset.lever,c=0,r=o=>{e.style.transform=`translateY(${(o*38).toFixed(1)}px)`;let s=Math.abs(o),h=s<.12?0:Math.sign(o)*((s-.12)/.88)**1.5;i[a]=a==="spread"?-h:h};f(t,o=>{c=o.clientY,t.classList.add("on")},o=>r(w((o.clientY-c)/40,-1,1)),()=>{t.classList.remove("on"),r(0)})});let E=n.querySelectorAll("#tg [data-g]"),k=t=>{i.dir=t,i.gearName=t>0?"AV":t<0?"AR":"N",E.forEach(e=>e.classList.toggle("on",+e.dataset.g===t))};E.forEach(t=>t.addEventListener("pointerdown",e=>{e.preventDefault();let a=+t.dataset.g;if(a&&i.dir&&a!==i.dir&&Math.abs(d.fl.v)>.3){d.toast("Avant de changer de sens, arr\xEAtez le chariot.","info");return}k(a)})),n.querySelectorAll("[data-pedal]").forEach(t=>{let e=t.dataset.pedal,a=t.querySelector("i"),c=r=>{let o=t.getBoundingClientRect(),s=r?w(.25+.75*(r.clientY-o.top)/o.height,.25,1):0;if(i[e]=s,a.style.height=`${Math.round(s*100)}%`,e==="accel"&&s&&!i.dir&&d.fl.engineOn){let h=n.querySelector("#tg");h.classList.remove("hint"),h.offsetWidth,h.classList.add("hint")}};f(t,r=>{t.classList.add("on"),c(r)},c,()=>{t.classList.remove("on"),c(null)})}),n.querySelectorAll("[data-hold]").forEach(t=>{let e=t.dataset.hold;f(t,()=>{u.hold[e]=!0,t.classList.add("pressed")},()=>{},()=>{u.hold[e]=!1,t.classList.remove("pressed")})}),n.querySelectorAll("[data-tap]").forEach(t=>{t.addEventListener("pointerdown",e=>{e.preventDefault(),u.fire(t.dataset.tap)})});let y=t=>n.querySelector(`[data-tap="${t}"]`);i.reset=()=>{k(0),l=0,i.steer=0,b()},i.refresh=()=>{let t=d.fl;y("belt").classList.toggle("ok",!!t.belt),y("engine").classList.toggle("ok",!!t.engineOn),y("park").classList.toggle("ok",!!t.parkBrake)},k(0)}window.installTactile=x;})();
