
const poses=[
 {id:"hello",label:"Saludar",symbol:"✦",message:"¡Hola futur@ inge!"},
 {id:"study",label:"Estudiar",symbol:"▤",message:"Una buena pregunta abre un universo. ¿Estudiamos?"},
 {id:"celebrate",label:"Celebrar",symbol:"✧",message:"¡Cada descubrimiento merece celebrarse!"},
 {id:"think",label:"Pensar",symbol:"?",message:"Mmm… ¿qué te gustaría descubrir hoy?"},
 {id:"focus",label:"Concentrarse",symbol:"◎",message:"Modo concentración. Un pequeño paso a la vez."},
 {id:"guide",label:"Guiar",symbol:"↗",message:"Tu siguiente descubrimiento está en «Explorar cursos»."}
];
export function greeting(user){
 const name=String(user?.user_metadata?.display_name||"").trim().replace(/^@+/,"").slice(0,60);
 return name?"¡Hola @"+name+", futur@ inge!":"¡Hola futur@ inge!";
}
export function mascotMarkup(){
 return `<section class="neutron" data-pose="hello" aria-label="Neutrón, tu compañero de aprendizaje">
 <div class="neutron-heading"><span class="neutron-dot"></span> NEUTRÓN <span>/ TU COMPAÑERO DE ÓRBITA</span></div>
 <div class="neutron-message" role="status" aria-live="polite" aria-atomic="true"><span data-neutron-message>¡Hola futur@ inge!</span></div>
 <button class="neutron-stage" type="button" aria-label="Jugar con Neutrón: cambiar su expresión" aria-describedby="neutron-hint">
 <svg class="neutron-svg" viewBox="0 0 500 440" aria-hidden="true" focusable="false">
 <defs>
 <radialGradient id="n-aura"><stop stop-color="#65e0b2" stop-opacity=".23"/><stop offset=".65" stop-color="#64ddaf" stop-opacity=".07"/><stop offset="1" stop-color="#64ddaf" stop-opacity="0"/></radialGradient>
 <radialGradient id="n-body" cx=".36" cy=".21" r=".84"><stop stop-color="#ceffb9"/><stop offset=".36" stop-color="#9bf1b6"/><stop offset=".67" stop-color="#4eb5a3"/><stop offset=".87" stop-color="#257582"/><stop offset="1" stop-color="#123d50"/></radialGradient>
 <linearGradient id="n-edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dbffcc"/><stop offset=".45" stop-color="#8ff3cb"/><stop offset="1" stop-color="#2b8b95"/></linearGradient>
 <linearGradient id="n-fin" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#bbffc9"/><stop offset=".55" stop-color="#65c5ae"/><stop offset="1" stop-color="#267888" stop-opacity=".1"/></linearGradient>
 <radialGradient id="n-iris" cx=".5" cy=".8"><stop stop-color="#8ef0d0"/><stop offset=".5" stop-color="#328f8b"/><stop offset="1" stop-color="#092c3b"/></radialGradient>
 <linearGradient id="n-book" x2="1" y2="1"><stop stop-color="#9ac5ad"/><stop offset="1" stop-color="#3b827d"/></linearGradient>
 <filter id="n-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="n-shadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#030f19" flood-opacity=".3"/></filter>
 <clipPath id="n-eye-left"><ellipse cx="211" cy="225" rx="29" ry="38"/></clipPath><clipPath id="n-eye-right"><ellipse cx="288" cy="217" rx="26" ry="35"/></clipPath>
 </defs>
 <circle class="n-halo" cx="250" cy="224" r="200" fill="url(#n-aura)"/>
 <ellipse class="n-shadow" cx="250" cy="383" rx="78" ry="10" fill="#030e17" opacity=".35"/>
 <g class="n-parallax">
 <g class="n-float">
 <g class="n-trail" fill="url(#n-fin)">
 <path d="M186 213C136 242 97 287 100 326C123 298 145 295 172 287C143 314 134 337 131 355C163 321 199 331 221 295Z"/>
 <path d="M163 252C106 279 74 328 82 349C96 328 117 320 138 315C115 340 107 358 112 367C147 336 171 336 194 323Z" opacity=".65"/>
 <path d="M155 227Q102 241 83 278Q123 253 166 261Z" opacity=".75"/>
 </g>
 <g class="n-orbit-back" fill="none" stroke="#a5f5d8" stroke-width="2" opacity=".5">
 <ellipse cx="250" cy="232" rx="177" ry="67" transform="rotate(-46 250 232)"/>
 <ellipse cx="250" cy="232" rx="177" ry="67" transform="rotate(43 250 232)"/>
 <ellipse cx="250" cy="232" rx="159" ry="47" transform="rotate(-14 250 232)" opacity=".4"/>
 </g>
 <g class="n-arm-left"><path d="M159 244C138 245 122 232 117 219C110 207 101 215 106 231C112 260 133 276 157 272Z" fill="url(#n-fin)" stroke="#205b68" stroke-width="3"/><path d="M111 219Q121 250 150 253" fill="none" stroke="#b6fbd1" stroke-width="3" stroke-linecap="round"/></g>
 <g class="n-arm-right"><path d="M340 224C363 217 371 192 377 177C386 160 396 165 395 181C393 214 370 245 347 250Z" fill="url(#n-fin)" stroke="#205b68" stroke-width="3"/><path d="M351 227Q382 205 387 177" fill="none" stroke="#c5ffda" stroke-width="4" stroke-linecap="round"/></g>
 <ellipse cx="250" cy="223" rx="110" ry="120" fill="#5ee3b0" opacity=".12" filter="url(#n-glow)"/>
 <g class="n-core" filter="url(#n-shadow)">
 <ellipse cx="250" cy="226" rx="104" ry="115" fill="url(#n-body)" stroke="#153f4d" stroke-width="5"/>
 <ellipse cx="250" cy="224" rx="99" ry="109" fill="none" stroke="url(#n-edge)" stroke-width="5"/>
 <path d="M163 209C162 160 204 123 249 122Q283 121 311 142" fill="none" stroke="#d6ffd8" stroke-width="5" stroke-linecap="round" opacity=".7"/>
 <path d="M163 252Q177 315 241 330Q285 339 319 305" fill="none" stroke="#80eacb" stroke-width="3" opacity=".5"/>
 <ellipse cx="269" cy="142" rx="23" ry="9" transform="rotate(21 269 142)" fill="#edffe4" opacity=".85"/>
 <circle cx="303" cy="155" r="4.5" fill="#e9ffe2" opacity=".8"/>
 <ellipse cx="166" cy="185" rx="4" ry="8" fill="#b5ffd5" opacity=".5"/>
 </g>
 <g class="n-face">
 <g class="n-brow-left"><path d="M186 180Q198 171 208 174" fill="none" stroke="#1b5e62" stroke-width="6" stroke-linecap="round"/></g>
 <g class="n-brow-right"><path d="M284 167Q295 163 303 169" fill="none" stroke="#1b5e62" stroke-width="6" stroke-linecap="round"/></g>
 <g class="n-eyes">
 <g class="n-eye-open">
 <ellipse cx="211" cy="225" rx="32" ry="41" fill="#e8ffdf" stroke="#133b4a" stroke-width="4"/>
 <ellipse cx="288" cy="217" rx="29" ry="38" fill="#e8ffdf" stroke="#133b4a" stroke-width="4"/>
 <g clip-path="url(#n-eye-left)"><g class="n-pupil"><ellipse cx="216" cy="227" rx="23" ry="31" fill="url(#n-iris)" stroke="#123a46" stroke-width="2"/><ellipse cx="218" cy="222" rx="15" ry="23" fill="#082a39"/><ellipse cx="223" cy="210" rx="8" ry="10" fill="#fff"/><circle cx="205" cy="239" r="4" fill="#c7ffe4"/></g></g>
 <g clip-path="url(#n-eye-right)"><g class="n-pupil"><ellipse cx="289" cy="219" rx="21" ry="29" fill="url(#n-iris)" stroke="#123a46" stroke-width="2"/><ellipse cx="289" cy="215" rx="14" ry="22" fill="#082a39"/><ellipse cx="294" cy="203" rx="7" ry="9" fill="#fff"/><circle cx="280" cy="230" r="3.5" fill="#c7ffe4"/></g></g>
 </g>
 <g class="n-happy-eyes" fill="none" stroke="#123f4a" stroke-width="7" stroke-linecap="round"><path d="M186 228Q210 199 232 225"/><path d="M267 219Q288 192 309 216"/></g>
 <g class="n-sleep-eyes" fill="none" stroke="#123f4a" stroke-width="5" stroke-linecap="round"><path d="M187 225Q210 240 232 222"/><path d="M268 215Q289 230 308 212"/></g>
 </g>
 <ellipse class="n-cheek" cx="182" cy="260" rx="15" ry="6" fill="#d3ffd6" opacity=".5"/><ellipse class="n-cheek" cx="315" cy="250" rx="12" ry="5" fill="#d3ffd6" opacity=".5"/>
 <g class="n-mouth-smile"><path d="M242 264Q254 272 267 260Q275 284 258 285Q246 284 242 264Z" fill="#103947" stroke="#103947" stroke-width="3" stroke-linejoin="round"/><path d="M251 280Q258 273 267 278Q262 287 251 280" fill="#ffbfb0"/></g>
 <path class="n-mouth-think" d="M248 277Q257 268 267 273" fill="none" stroke="#16424b" stroke-width="4" stroke-linecap="round"/>
 <ellipse class="n-mouth-o" cx="255" cy="276" rx="8" ry="11" fill="#123c49"/>
 <g class="n-glasses" fill="#c4fff1" fill-opacity=".08" stroke="#123e4c" stroke-width="6">
 <circle cx="210" cy="226" r="40"/><circle cx="290" cy="217" r="37"/><path d="M250 221Q253 214 254 218M170 214L149 203" fill="none"/><circle cx="210" cy="226" r="35" stroke="#8fe1d0" stroke-width="2"/><circle cx="290" cy="217" r="32" stroke="#8fe1d0" stroke-width="2"/>
 </g>
 </g>
 <g class="n-orbit-front" fill="none" stroke="#c1ffe4" stroke-width="2.5" stroke-linecap="round" filter="url(#n-glow)">
 <path d="M99 123C62 160 173 310 304 351C378 376 402 349 377 303"/>
 <path d="M125 340C83 381 162 375 278 271C388 174 431 83 365 104"/>
 <path d="M112 287C92 323 264 302 357 265" stroke="#79d8b6" opacity=".6" stroke-width="5"/>
 </g>
 <g class="n-electrons" filter="url(#n-glow)" fill="#c6ffe7"><circle class="n-electron" cx="373" cy="105" r="5"/><circle class="n-electron" cx="114" cy="285" r="4"/><circle class="n-electron" cx="364" cy="295" r="3"/></g>
 <g class="n-book">
 <path d="M209 287Q244 278 275 300Q303 277 340 281L326 353Q299 351 270 369L201 343Z" fill="#ecf2d8" stroke="#143e48" stroke-width="3"/>
 <path d="M204 295L274 309L337 288L324 359L269 378L195 350Z" fill="url(#n-book)" stroke="#123e48" stroke-width="4" stroke-linejoin="round"/>
 <path d="M274 309L269 378M211 288L274 303L332 283" fill="none" stroke="#d6eed0" stroke-width="3"/>
 <g transform="translate(303 330)" fill="none" stroke="#dcc78e" stroke-width="1.5"><ellipse rx="15" ry="6" transform="rotate(-60)"/><ellipse rx="15" ry="6" transform="rotate(60)"/><ellipse rx="15" ry="6"/><circle r="3" fill="#dcc78e"/></g>
 <path d="M183 295Q189 282 210 296L228 305Q234 318 216 321L193 315" fill="url(#n-fin)" stroke="#1a5661" stroke-width="3"/><ellipse cx="334" cy="314" rx="11" ry="17" transform="rotate(15 334 314)" fill="url(#n-fin)" stroke="#1a5661" stroke-width="3"/>
 </g>
 <g class="n-think-hand"><path d="M178 301Q204 324 247 305L250 284Q254 270 263 279Q270 288 263 303Q282 327 258 336Q206 350 174 319Z" fill="url(#n-fin)" stroke="#1b5360" stroke-width="3"/></g>
 <g class="n-bulb"><path d="M380 104C356 87 360 56 383 55C410 50 423 83 400 104L395 119L382 116Z" fill="#f0d391" fill-opacity=".6" stroke="#ffe4a4" stroke-width="3"/><path d="M384 118l12 3m-15 3 13 4m-11 -22 2 -25 8 8 5 -10-8 28" fill="none" stroke="#fff0bb" stroke-width="2"/><path d="M388 42V30M361 52l-9 -10M417 53l10 -10M430 78h13M348 78h-13" stroke="#f4d596" stroke-width="3" stroke-linecap="round"/></g>
 <g class="n-question"><text x="108" y="160" font-family="sans-serif" font-size="50" font-weight="700" fill="#c6f8dd">?</text></g>
 <g class="n-focus-prop"><rect x="373" y="252" width="73" height="20" rx="6" fill="#123b44" stroke="#a0e5c8" stroke-width="2"/><rect x="378" y="257" width="42" height="10" rx="3" fill="#dccc8f"/><path d="M354 152Q337 179 351 182Q368 182 354 152" fill="#a6f1d6" opacity=".8"/></g>
 <g class="n-sparkles" fill="#f5d99c" filter="url(#n-glow)">
 <path class="n-spark" d="M124 180q0 15 13 17q-13 2-13 17q-2-15-14-17q12-2 14-17"/>
 <path class="n-spark" d="M374 111q0 12 12 14q-12 2-12 14q-2-12-12-14q10-2 12-14"/>
 <path class="n-spark" d="M401 242q0 15 13 17q-13 2-13 17q-2-15-14-17q12-2 14-17"/>
 <path class="n-spark" d="M239 70q0 15 13 17q-13 2-13 17q-2-15-14-17q12-2 14-17" fill="#b4ffd7"/>
 <circle class="n-spark" cx="150" cy="108" r="4"/><circle class="n-spark" cx="346" cy="352" r="4"/>
 </g>
 <g class="n-dust" fill="#9bf3cd"><circle cx="124" cy="230" r="3"/><circle cx="366" cy="318" r="2"/><circle cx="190" cy="96" r="3"/><circle cx="420" cy="197" r="2"/><circle cx="187" cy="354" r="2"/></g>
 </g></g>
 </svg></button>
 <p id="neutron-hint" class="neutron-hint">Mueve el cursor o tócame. ¡Tengo mucho por descubrir!</p>
 <div class="neutron-controls" role="group" aria-label="Expresiones de Neutrón">${poses.map(p=>`<button type="button" data-neutron-pose="${p.id}" aria-label="${p.label}" aria-pressed="${p.id==="hello"}" title="${p.label}"><span aria-hidden="true">${p.symbol}</span><span>${p.label}</span></button>`).join("")}</div>
 <button type="button" class="neutron-pause" aria-pressed="false">Pausar mascota</button>
 </section>`;
}

let disposeCurrent=null;
export function unmountMascot(){disposeCurrent?.();disposeCurrent=null;}
export function mountMascot(user=null){
 unmountMascot();
 const root=document.querySelector(".neutron");if(!root)return;
 const stage=root.querySelector(".neutron-stage"),message=root.querySelector("[data-neutron-message]"),pauseButton=root.querySelector(".neutron-pause");
 const face=root.querySelector(".n-face"),parallax=root.querySelector(".n-parallax"),pupils=[...root.querySelectorAll(".n-pupil")],electrons=[...root.querySelectorAll(".n-electron")];
 const gs=window.gsap,abort=new AbortController(),on=(el,type,fn,options={})=>el.addEventListener(type,fn,{...options,signal:abort.signal});
 let currentUser=user,pose="hello",paused=false,visible=true,frame=0,last=0,time=0,nextBlink=2.5,nextPose=10,manualUntil=0,disposed=false;
 let targetX=0,targetY=0,x=0,y=0,autoIndex=0;
 const sequence=["hello","think","study","focus","celebrate","guide"];
 const reduced=()=>document.documentElement.classList.contains("no-motion")||matchMedia("(prefers-reduced-motion: reduce)").matches;
 const running=()=>!paused&&!reduced()&&visible&&!document.hidden;
 let idle=null;
 if(gs){
  idle=gs.timeline({repeat:-1,yoyo:true,paused:true}).to(root.querySelector(".n-float"),{y:-10,rotation:2,duration:2.7,ease:"sine.inOut",svgOrigin:"250 230"},0)
   .to(root.querySelector(".n-shadow"),{scaleX:.8,opacity:.22,duration:2.7,ease:"sine.inOut",svgOrigin:"250 383"},0)
   .to(root.querySelector(".n-trail"),{rotation:-5,scaleX:1.04,duration:2.7,ease:"sine.inOut",svgOrigin:"190 260"},0)
   .to(root.querySelectorAll(".n-dust circle"),{y:-13,opacity:.25,duration:2.7,stagger:.12,ease:"sine.inOut"},0)
   .to(root.querySelectorAll(".n-spark"),{scale:.55,opacity:.35,duration:1.3,stagger:.1,ease:"sine.inOut",transformOrigin:"center"},0);
 }
 function say(value){if(message.textContent!==value)message.textContent=value;}
 function setPose(id,manual=false){
  if(!poses.some(p=>p.id===id))return;
  pose=id;root.dataset.pose=id;
  root.querySelectorAll("[data-neutron-pose]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.neutronPose===id)));
  say(id==="hello"?greeting(currentUser):poses.find(p=>p.id===id).message);
  if(manual)manualUntil=time+18;
  if(gs){
   const duration=running() ? .65 : 0;
   const rotations={hello:[-6,-9],study:[-12,26],celebrate:[34,-21],think:[-15,34],focus:[-5,22],guide:[-27,55]};
   const [left,right]=rotations[id];
   gs.to(root.querySelector(".n-arm-left"),{rotation:left,svgOrigin:"156 252",duration,ease:"back.out(1.5)",overwrite:true});
   gs.to(root.querySelector(".n-arm-right"),{rotation:right,svgOrigin:"344 233",duration,ease:"back.out(1.5)",overwrite:true});
   gs.to(root.querySelector(".n-brow-left"),{rotation:id==="think"?-15:id==="focus"?18:0,y:id==="think"?-4:0,svgOrigin:"198 177",duration,overwrite:true});
   gs.to(root.querySelector(".n-brow-right"),{rotation:id==="focus"?-16:id==="think"?12:0,svgOrigin:"293 169",duration,overwrite:true});
   if(running()&&id==="hello"){
    gs.to(root.querySelector(".n-arm-right"),{rotation:-27,svgOrigin:"344 233",duration:.21,delay:.65,repeat:5,yoyo:true,ease:"sine.inOut",overwrite:"auto"});
   }
   if(running()&&id==="celebrate"){
    gs.fromTo(root.querySelector(".n-core"),{scaleX:1.04,scaleY:.96},{scaleX:1,scaleY:1,duration:.8,ease:"elastic.out(1,.35)",svgOrigin:"250 226",overwrite:true});
   }
  }
 }
 function resetTracking(){
  targetX=targetY=x=y=0;parallax.removeAttribute("transform");face.removeAttribute("transform");pupils.forEach(p=>p.removeAttribute("transform"));
 }
 function tick(now){
  frame=0;if(disposed||!running())return;
  const dt=last?Math.min((now-last)/1000,.05):0;last=now;time+=dt;
  const ease=1-Math.exp(-dt*6);x+=(targetX-x)*ease;y+=(targetY-y)*ease;
  parallax.setAttribute("transform","translate("+x*13+" "+y*9+") rotate("+x*3+" 250 230)");
  face.setAttribute("transform","translate("+x*3+" "+y*2+")");
  pupils.forEach(p=>p.setAttribute("transform","translate("+x*7+" "+y*5+")"));
  electrons.forEach((e,i)=>{
   const a=time*(i===1?-.55:.7)+i*2.1,angle=(i===0?-46:i===1?43:-14)*Math.PI/180;
   const ex=177*Math.cos(a),ey=(i===2?47:67)*Math.sin(a);
   e.setAttribute("cx",250+ex*Math.cos(angle)-ey*Math.sin(angle));e.setAttribute("cy",232+ex*Math.sin(angle)+ey*Math.cos(angle));e.style.opacity=String(.35+.65*(Math.sin(a)+1)/2);
  });
  if(time>nextBlink){
   nextBlink=time+3+Math.random()*3;
   if(gs)gs.to(root.querySelector(".n-eye-open"),{scaleY:.06,transformOrigin:"50% 50%",duration:.09,repeat:1,yoyo:true,ease:"power1.inOut",overwrite:true});
  }
  if(time>nextPose&&time>manualUntil){
   autoIndex=(autoIndex+1)%sequence.length;setPose(sequence[autoIndex]);nextPose=time+9;
  }
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  const active=running();root.classList.toggle("neutron-still",!active);
  pauseButton.textContent=paused?"Animar mascota":"Pausar mascota";pauseButton.setAttribute("aria-pressed",String(paused));
  if(active){idle?.resume();if(!frame){last=0;frame=requestAnimationFrame(tick);}}
  else{
   idle?.pause();cancelAnimationFrame(frame);frame=0;
   if(gs){
    gs.killTweensOf(root.querySelector(".n-eye-open"));gs.set(root.querySelector(".n-eye-open"),{scaleY:1});
    gs.killTweensOf([root.querySelector(".n-arm-left"),root.querySelector(".n-arm-right"),root.querySelector(".n-core")]);
   }
   resetTracking();
  }
 }
 on(window,"pointermove",event=>{
  if(event.pointerType==="touch"||!running())return;
  const bounds=stage.getBoundingClientRect();
  targetX=Math.max(-1,Math.min(1,(event.clientX-bounds.left-bounds.width/2)/(bounds.width*.65)));
  targetY=Math.max(-1,Math.min(1,(event.clientY-bounds.top-bounds.height/2)/(bounds.height*.65)));
 },{passive:true});
 on(document,"pointerleave",()=>{targetX=targetY=0;});
 on(root,"click",event=>{
  const button=event.target.closest("[data-neutron-pose]");
  if(button)setPose(button.dataset.neutronPose,true);
 });
 on(stage,"click",()=>{
  const index=poses.findIndex(p=>p.id===pose);setPose(poses[(index+1)%poses.length].id,true);
 });
 on(stage,"pointerenter",()=>{root.classList.add("neutron-near");});
 on(stage,"pointerleave",()=>{root.classList.remove("neutron-near");});
 on(pauseButton,"click",()=>{paused=!paused;sync();});
 on(document,"visibilitychange",sync);
 on(window,"isotopo:auth",event=>{currentUser=event.detail.user;setPose("hello");nextPose=time+10;});
 const motionObserver=new MutationObserver(sync);motionObserver.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 const viewportObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.12});viewportObserver.observe(root);
 setPose("hello");sync();
 if(gs&&!reduced())gs.from(root,{opacity:0,y:16,duration:.9,delay:.25,ease:"power2.out",clearProps:"opacity,transform"});
 disposeCurrent=()=>{
  disposed=true;abort.abort();cancelAnimationFrame(frame);idle?.kill();motionObserver.disconnect();viewportObserver.disconnect();
  if(gs){gs.killTweensOf(root);gs.killTweensOf(root.querySelectorAll("*"));}
 };
}
