(()=>{var w=(l,h="")=>`<svg class="i${h?" "+h:""}" aria-hidden="true"><use href="#i-${l}"/></svg>`;var f=1.5*Math.PI,I=160,$=400,A=(l,h,r)=>Math.max(h,Math.min(r,l)),B=`
<div class="tk-left">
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
  <div class="tk-col">
    <button data-hold="look" class="tb look" aria-label="Regarder derri\xE8re">${w("eye")}<span>Derri\xE8re</span></button>
    <div id="tg" class="tg" role="group" aria-label="Inverseur de marche">
      <button data-g="1">AV</button><button data-g="0" class="on">N</button><button data-g="-1">AR</button>
    </div>
  </div>
</div>
<div id="tc" class="tc">
  <div class="tk-levers">
    <div class="tl" data-lever="lift" style="--c:#d0342c"><i></i><b></b><span>Lev\xE9e</span></div>
    <div class="tl" data-lever="tilt" style="--c:#2f7fd0"><i></i><b></b><span>Incl.</span></div>
    <div class="tl" data-lever="spread" style="--c:#2e9e4f"><i></i><b></b><span>\xC9cart.</span></div>
  </div>
  <div class="tk-pedals">
    <button data-hold="horn" class="tb horn" aria-label="Klaxon">${w("horn")}<span>Klaxon</span></button>
    <div class="tk-pp">
      <div id="tp-brake" class="tp brake" data-pedal="brake"><i></i><span>Frein</span></div>
      <div id="tp-accel" class="tp accel" data-pedal="accel"><i></i><span>Acc\xE9l.</span></div>
    </div>
  </div>
</div>`;function D(l){let h=l.input,r=document.querySelector("#touch");if(!r||r.dataset.ready)return;r.dataset.ready="1",r.innerHTML=B;let i=h.touch={on:!0,steer:0,accel:0,brake:0,dir:0,lift:0,tilt:0,spread:0,gearName:"N"},c=0,p=(t,e,a,d)=>{let n=null;t.addEventListener("pointerdown",s=>{if(s.preventDefault(),n===null){n=s.pointerId;try{t.setPointerCapture(n)}catch{}e(s)}}),t.addEventListener("pointermove",s=>{s.pointerId===n&&a(s)});let o=s=>{s.pointerId===n&&(n=null,d(s))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",s=>s.preventDefault())},g=r.querySelector("#tw"),R=r.querySelector("#tw-rot"),b=()=>{R.setAttribute("transform",`rotate(${(c*180/Math.PI).toFixed(1)})`)},m=0,L=0,E=t=>{let e=g.getBoundingClientRect();return Math.atan2(t.clientY-(e.top+e.height/2),t.clientX-(e.left+e.width/2))},y=!1,k=0;p(g,t=>{m=E(t),L=t.clientX,y=!0,g.classList.add("on")},t=>{let e=E(t),a=e-m;a=Math.atan2(Math.sin(a),Math.cos(a)),m=e;let d=(t.clientX-L)/I*f;L=t.clientX;let n=Math.abs(d)>Math.abs(a)?d:a;c=A(c+n,-f,f),i.steer=-c/f,b()},()=>{y=!1,k=performance.now(),g.classList.remove("on")});let M=0,q=t=>{let e=M?Math.min(.1,(t-M)/1e3):0;M=t;let a=l.fl;!y&&c!==0&&e>0&&a&&performance.now()-k>$&&(c*=Math.exp(-a.steerReturn(e)*(l.easy?2:1)*e),Math.abs(c)<.01&&(c=0),i.steer=-c/f,b()),requestAnimationFrame(q)};requestAnimationFrame(q),r.querySelectorAll("[data-lever]").forEach(t=>{let e=t.querySelector("b"),a=t.dataset.lever,d=0,n=o=>{let s=t.getBoundingClientRect().height;e.style.transform=`translateY(${(o*s*.32).toFixed(1)}px)`;let u=Math.abs(o),S=u<.12?0:Math.sign(o)*((u-.12)/.88)**1.5;i[a]=a==="spread"?-S:S};p(t,o=>{d=o.clientY,t.classList.add("on")},o=>n(A((o.clientY-d)/(t.getBoundingClientRect().height*.34),-1,1)),()=>{t.classList.remove("on"),n(0)})});let x=r.querySelectorAll("#tg [data-g]"),v=t=>{i.dir=t,i.gearName=t>0?"AV":t<0?"AR":"N",x.forEach(e=>e.classList.toggle("on",+e.dataset.g===t))};i.setGear=v,x.forEach(t=>t.addEventListener("pointerdown",e=>{e.preventDefault();let a=+t.dataset.g;if(a&&i.dir&&a!==i.dir&&Math.abs(l.fl.v)>.3){l.toast("Avant de changer de sens, arr\xEAtez le chariot.","info");return}v(a)})),r.querySelectorAll("[data-pedal]").forEach(t=>{let e=t.dataset.pedal,a=t.querySelector("i"),d=n=>{let o=t.getBoundingClientRect(),s=n?A(.25+.75*(n.clientY-o.top)/o.height,.25,1):0;if(i[e]=s,a.style.height=`${Math.round(s*100)}%`,e==="accel"&&s&&!i.dir&&l.fl.engineOn){if(l.easy&&Math.abs(l.fl.v)<.1){v(1);return}let u=r.querySelector("#tg");u.classList.remove("hint"),u.offsetWidth,u.classList.add("hint")}};p(t,n=>{t.classList.add("on"),d(n)},d,()=>{t.classList.remove("on"),d(null)})}),r.querySelectorAll("[data-hold]").forEach(t=>{let e=t.dataset.hold;p(t,()=>{h.hold[e]=!0,t.classList.add("pressed")},()=>{},()=>{h.hold[e]=!1,t.classList.remove("pressed")})}),i.reset=()=>{v(0),c=0,i.steer=0,k=0,b()},i.refresh=()=>{},v(0)}window.installTactile=D;})();
