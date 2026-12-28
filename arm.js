// Two-link inverse kinematics for the interactive drawing. Coordinates use the SVG frame.
(() => {
const box = document.getElementById('arm');
const ink='#202825', paper='#faf8f0', vermilion='#e15836', steel='#deded4';
const repeat = (n, f) => Array.from({length:n},(_,i)=>f(i)).join('');
const bolts = (r,n,d) => repeat(n,i=>`<g transform="rotate(${i*360/n}) translate(${r} 0)"><circle r="${d}" fill="#ece9df" stroke-width="1.1"/><path d="M-1.3 0H1.3" stroke-width=".9"/></g>`);
const disc = (r,bg) => `<circle r="${r}" fill="${bg}"/>`;
const joint = (x,y,r) => `<g transform="translate(${x},${y}) scale(${r/45})">
<circle cx="5" cy="-4" r="45" fill="${ink}"/>${disc(45,paper)}${disc(41,'url(#hatch)')}${disc(38,paper)}
${bolts(33,8,2.5)}${disc(26,steel)}${disc(22,ink)}${disc(17,paper)}
<path d="M-12 0a12 12 0 1 0 12-12M0 -8V8M-8 0H8" fill="none" stroke-width="1.1"/>
<rect x="-3" y="-44" width="6" height="8" fill="${vermilion}" stroke-width="1.3"/></g>`;
function beam(length, thick, color) {
 const l=length, h=thick;
 return `<g>
 <path d="M3 ${-h}L${l-5} ${-h*.8}L${l+6} ${-h*.58}V${h*.70}L10 ${h+7}L-7 ${h}Z" fill="#333d39"/>
 <path d="M4 ${-h}L${l} ${-h*.8}L${l} ${h*.65}L-4 ${h}Z" fill="${color}"/>
 <path d="M14 ${-h+4}L${l-10} ${-h*.8+4}" stroke="#fffaf2" opacity=".85" stroke-width="2.7"/>
 <path d="M22 ${h-4}L${l-7} ${h*.65-3}" stroke-width="1"/>
 <path d="M28 ${h-7}L${l-8} ${h*.65-6}V${h*.65+5}L20 ${h+3}Z" fill="url(#hatch)" stroke="none"/>
 <path d="M47 ${-h*.57}L${l-42} ${-h*.43}L${l-46} ${h*.31}L49 ${h*.49}Z" fill="none" stroke-width="1"/>
 <path d="M52 ${-h*.57+3}L${l-44} ${-h*.43+3}" fill="none" stroke-width="1"/>
 ${repeat(7,i=>`<path d="M${l-88+5*i} -7 l-3 12" stroke-width="2"/>`)}
 <g transform="translate(62,-4)" stroke-width="1.25"><path d="M0 0h13M0 4h8M0 8h17"/></g>
 ${[48,l-42].map((x,i)=>`<path d="M${x-4} ${-h*(i?.82:.96)}l3 9h9l2 -9M${x-3} ${h*(i?.71:.91)}l2 -8h9l3 7" fill="${paper}" stroke-width="1.4"/>`).join('')}
 </g>`
}
box.innerHTML=`<defs>
 <pattern id="hatch" patternUnits="userSpaceOnUse" width="4.2" height="4.2" patternTransform="rotate(33)"><path d="M0 0V5" stroke="${ink}" stroke-width="1.3"/></pattern>
 <pattern id="mesh" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#93a098" /></pattern>
 <radialGradient id="wash"><stop offset="0.45" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient>
 <mask id="fade"><ellipse cx="308" cy="235" rx="345" ry="246" fill="url(#wash)"/></mask>
 <pattern id="holes" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.2" fill="${ink}"/></pattern>
 </defs>
 <rect width="600" height="462" mask="url(#fade)" fill="url(#mesh)" opacity=".68"/>
 <g fill="none" stroke="#abb2a9" stroke-width="1">
 <ellipse cx="174" cy="395" rx="134" ry="32" stroke-dasharray="4 5"/>
 <path d="M16 395H575 M174 446V43 M48 315H550" stroke-dasharray="5 6"/>
 <path d="M45 142A216 216 0 0 1 385 271" stroke-dasharray="5 5"/>
 <path d="M61 157A200 200 0 0 1 160 115 M414 55V376" opacity=".53"/>
 <path d="M47 92h14m-7 -7v14M520 345h14m-7 -7v14M522 94h14m-7 -7v14"/>
 </g>
 <ellipse cx="195" cy="398" rx="118" ry="18" fill="url(#hatch)" opacity=".32"/>
 <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
 <g transform="translate(174,395)">
 <path d="M-102 -7V4C-97 34 99 34 102 4V-7" fill="${ink}"/>
 <ellipse cy="-8" rx="102" ry="22" fill="${paper}"/>
 ${[-84,-58,56,84].map((x,i)=>`<g transform="translate(${x} ${[0,5,5,0][i]})"><ellipse cy="1" rx="6" ry="2" fill="${steel}"/><path d="M-4 0v-4l4 -1 4 1v4l-4 1Z" fill="${ink}"/></g>`).join('')}
 <path d="M-73 -9V-25H73V-9C70 14 -70 14 -73 -9Z" fill="${steel}"/>
 <path d="M-73 -12C-70 10 70 10 73 -12" fill="none" stroke-width="1"/>
 <ellipse cy="-25" rx="73" ry="16" fill="${paper}"/>
 <path d="M-66 -25L-62 -49H62L66 -25C61 -6 -61 -6 -66 -25Z" fill="${vermilion}"/>
 <path d="M26 -33L24 -13Q58 -16 63 -24L62 -37Z" fill="url(#hatch)" stroke="none"/>
 <ellipse cy="-49" rx="62" ry="13" fill="${ink}"/>
 <path d="M-57 -48L-46 -88Q-42 -121 0 -121Q41 -121 46 -88L57 -48Q12 -32 -57 -48Z" fill="${steel}"/>
 <path d="M42 -78L51 -47L33 -44Z" fill="url(#hatch)" stroke="none"/>
 <rect x="-17" y="-27" width="34" height="9" rx="2" fill="${paper}" stroke-width="1.3"/>
 <path d="M-12 -23H12" stroke-dasharray="1 3" stroke-width="4"/></g>
 <g id="lower">${beam(216,35,vermilion)}</g>
 <g id="upper">${beam(218,28,paper)}</g>
 <g fill="none"><path id="hose" stroke-width="9"/><path id="hoseLight" stroke-width="1.35" stroke="#bbbcb1"/><path id="tube" stroke-width="3.1"/></g>
 <g id="shoulder">${joint(174,313,46)}</g>
 <g id="elbow">${joint(0,0,39)}</g>
 <g id="clamp">
 <path d="M-18 4H18V36L10 49H-10L-18 36Z" fill="${vermilion}"/>
 <path d="M-11 36h22M-10 40h20M-7 45h14" stroke-width="1.4"/>
 <rect x="-24" y="48" width="48" height="11" rx="2" fill="${steel}"/>
 <rect x="-26" y="54" width="52" height="6" fill="${ink}"/>
 ${[-1,1].map(s=>`<g transform="scale(${s} 1)">
 <path d="M6 61L25 58L33 75L23 96H17L19 83L23 76L12 69Z" fill="${paper}"/>
 <path d="M17 90L23 91V98H17Z" fill="${ink}"/><circle cx="25" cy="75" r="3" fill="${steel}"/></g>`).join('')}
 ${joint(0,0,26)}
 <g id="aim" transform="translate(0,108)">
 <circle r="29" fill="none" stroke="${vermilion}" stroke-dasharray="3 4" stroke-width="1.2"/>
 <path d="M-38 0H-24M24 0H38M0 22V35" stroke="${vermilion}" stroke-width="1.45"/>
 <circle class="orb" r="15" fill="${vermilion}" stroke-width="1.7"/>
 <path d="M-11 -4q3 -7 10 -7" stroke="white" fill="none" stroke-width="2.3"/>
 <path d="M-12 7Q5 9 12 -4Q12 7 7 10Q-4 16 -12 7" fill="url(#hatch)" stroke="none"/>
 <circle id="grip" r="39" fill="transparent" stroke="none"/>
 </g></g></g>
 <g stroke="#69766d" stroke-width="1" fill="none">
 <path id="callA"/><path id="callB"/>
 </g><g font-size="11" fill="#4f5c55" font-family="Consolas,monospace">
 <text x="37" y="262" id="theta1"></text><text x="381" y="62" id="theta2"></text>
 </g>`;
const el=id=>box.querySelector('#'+id),set=(id,v)=>el(id).setAttribute('transform',v);
const A=216,B=218, origin=[174,313], deg=180/Math.PI;
let x,y;
function draw(px,py){
 const u=Math.max(276,Math.min(541,px))-origin[0],v=Math.max(193,Math.min(399,py))-108-origin[1];
 const d=Math.min(429,Math.hypot(u,v)),phi=Math.atan2(v,u);
 const a=phi-Math.acos((A*A+d*d-B*B)/(2*A*d)), b=Math.acos((d*d-A*A-B*B)/(2*A*B));
 const ex=origin[0]+A*Math.cos(a),ey=origin[1]+A*Math.sin(a);
 const wx=ex+B*Math.cos(a+b),wy=ey+B*Math.sin(a+b);
 x=wx;y=wy+108;
 set('lower',`translate(${origin.join(' ')}) rotate(${a*deg})`);
 set('upper',`translate(${ex} ${ey}) rotate(${(a+b)*deg})`);
 set('elbow',`translate(${ex} ${ey})`);
 set('clamp',`translate(${wx} ${wy})`);
 function hose(k){
   const p=ex+Math.sin(a)*k,q=ey-Math.cos(a)*k;
   const t=ex+Math.sin(a+b)*k,l=ey-Math.cos(a+b)*k;
   return `M129 327 C${117+k*.28} 279 ${p-28*Math.cos(a)} ${q-32*Math.sin(a)} ${p} ${q} Q${p+5} ${Math.min(q,l)-36} ${t} ${l} C${t+60} ${l+10} ${wx-27} ${wy-68} ${wx+3} ${wy-18}`;
 }
 el('hose').setAttribute('d',hose(48)); el('hoseLight').setAttribute('d',hose(49.5));el('tube').setAttribute('d',hose(58));
 el('callA').setAttribute('d','M37 269H91L130 302');el('callB').setAttribute('d',`M438 69H378L${ex+28} ${ey-20}`);
 el('theta1').textContent='θ₁ '+Math.round(-a*deg)+'°';el('theta2').textContent='θ₂ '+Math.round(-b*deg)+'°';
}
const reset=()=>draw(448,274);
reset();
function move(e){
 const m = box.getScreenCTM();
 if(!m)return;
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
 draw(p.x,p.y);
}
const grip=el('aim');
grip.addEventListener('pointerdown',e=>{grip.setPointerCapture(e.pointerId);grip.classList.add('drag');move(e)});
grip.addEventListener('pointermove',e=>{if(grip.hasPointerCapture(e.pointerId))move(e)});
grip.addEventListener('lostpointercapture',()=>grip.classList.remove('drag'));
box.addEventListener('keydown',e=>{
 const offsets={ArrowUp:[0,-10],ArrowDown:[0,10],ArrowRight:[10,0],ArrowLeft:[-10]};
 if(e.key==='Home') {e.preventDefault(); reset();return}
 const offset=offsets[e.key];if(offset){e.preventDefault();draw(x+offset[0],y+offset[1])}
});
document.getElementById('reset').addEventListener('click',reset);
})();
