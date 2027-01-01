// Counsel: the visitor says who they are; the page answers with the first question we would ask.
const $=i=>document.getElementById(i);
const WHO=[
{r:'CEO or business head',m:'An AI decision is waiting for my approval.',q:'If this goes wrong, who pays for it, and has anyone spoken to them?',g:'A decision you can put your name to, and explain in plain words.',o:'tablet'},
{r:'Technology leader',m:'The system works. Should it be allowed to decide?',q:'Where can a person stop it, and would they feel free to?',g:'Clear limits on what the system may decide alone, and who answers for the rest.',o:'laptop'},
{r:'Board member',m:'We are being asked to back an AI investment.',q:'What would have to be true for this to be worth what it costs?',g:'The questions to put to management, and a way to weigh the answers.',o:'folder'},
{r:'Consultant',m:'My client needs an independent view.',q:'What does everyone in the room suspect, but nobody has said?',g:'A second view you can place in front of your client.',o:'notes'},
{r:'Professor or university',m:'My students will work beside AI.',q:'What should they be able to judge for themselves, even when a machine offers the answer?',g:'A lecture or a programme built around real decisions.',o:'books'},
{r:'Learning company',m:'Our learners are working professionals.',q:'What should they do differently at work the next morning?',g:'Live teaching that starts from the decisions your learners face.',o:'screen'},
{r:'Creator or thought leader',m:'I want an honest conversation about AI.',q:'What does your audience believe about AI that may not be true?',g:'A conversation that leaves people thinking for themselves.',o:'mic'}];
const box=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const OBJ={ // drawn with the table top at y=0, centred on x=0
tablet:box(-44,-62,88,62,'#1d2745','rx="5"')+box(-38,-56,76,50,'#fffaf0')+`<text x="-30" y="-28" font-family="Lora,serif" font-size="24" fill="#1d2745">412</text>`+box(-30,-20,60,9,'#ffb54a','rx="4"'),
laptop:box(-50,-66,100,62,'#283759','rx="5"')+box(-44,-60,88,50,'#8fb8e8')+[0,1,2,3].map(i=>box(-36,-52+i*10,[50,34,58,26][i],4,'#fffaf0')).join('')+box(-62,-5,124,5,'#51618c'),
folder:box(-52,-12,104,12,'#8c4438')+box(-46,-22,98,10,'#fffaf0')+box(-50,-32,100,10,'#c98a72')+box(-44,-39,90,7,'#fffaf0'),
notes:box(-46,-9,92,9,'#114237')+box(-43,-14,86,5,'#fffaf0')+`<path d="M-20-16L30-44l5 6L-14-13z" fill="#e8b84a"/><path d="M-20-16l6 3-9 2z" fill="#2f1d18"/>`,
books:box(-54,-16,108,16,'#a83e34')+box(-46,-32,96,16,'#2f6b70')+box(-50,-46,92,14,'#e0a83a')+box(-38,-60,78,14,'#3f5d8a')+[-10,-26,-41,-55].map(y=>box(-30,y,30,3,'#fffaf0','opacity=".7"')).join(''),
screen:box(-60,-78,120,68,'#1d2745','rx="5"')+[0,1,2,3,4,5].map(i=>{const x=-52+(i%3)*36,y=-70+(i/3|0)*28,c=['#c98e68','#e8b796','#a86f4a','#ad7350','#f0c9a8','#8f5a3a'][i];return box(x,y,32,24,['#ffd587','#9fc1c9','#e9a5a0','#b8c6e6','#f3e3c2','#9fbf9a'][i])+`<circle cx="${x+16}" cy="${y+9}" r="5" fill="${c}"/><path d="M${x+6} ${y+24}q10-13 20 0z" fill="#33446f"/>`}).join('')+box(-8,-10,16,8,'#1d2745')+box(-26,-3,52,3,'#1d2745'),
mic:box(-3,-52,6,48,'#51618c')+box(-26,-5,52,5,'#283759')+box(-13,-88,26,42,'#1d2745','rx="13"')+[0,1,2,3].map(i=>box(-9,-79+i*7,18,2.5,'#8fa3c8')).join('')};
function room(){
 const n=innerWidth<700,cw=document.documentElement.clientWidth,H=360,W=n?620:Math.max(980,Math.round(H*cw/Math.min(cw/3.7,innerHeight*.46))),c=W/2,s=$('room');s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 let city='',x=0,i=0;while(x<W){const w=[64,50,72,58,80,46][i%6],h=[44,62,36,54,40,70][i%6];city+=`<path d="M${x-2} ${206-h}L${x+w/2} ${184-h}L${x+w+2} ${206-h}Z" fill="${['#a4523d','#8c4438','#b9654a'][i%3]}"/>`+box(x,206-h,w,h,['#e6c6a0','#c98a72','#ecdcc4','#d8a883'][i%4])+box(x+w*.24,216-h,w*.18,13,i%3?'#51618c':'#ffd587')+box(x+w*.58,216-h,w*.18,13,i%2?'#ffd587':'#51618c');x+=w;i++}
 const chair=(x,f)=>`<g transform="translate(${x} 0) scale(${f} 1)"><path d="M-34 322L-40 352M34 322L38 352" stroke="#3a2a24" stroke-width="7" stroke-linecap="round"/><path d="M-52 176q-10 74 4 128h22q-10-70-2-128q-12-10-24 0z" fill="#114237"/><path d="M-50 290h90q12 0 12 14v20h-98q-10-18-4-34z" fill="#1c5a4c"/></g>`;
 const pane=n?W/3:W/Math.round(W/240);let bars='';for(let x=pane;x<W-4;x+=pane)bars+=box(x-4,0,8,206,'#2b2438');
 s.innerHTML=`<defs><linearGradient id="mo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9fd8"/><stop offset="1" stop-color="#ffd3ad"/></linearGradient></defs>${box(0,0,W,206,'url(#mo)')}<circle cx="${c+W*.2}" cy="86" r="28" fill="#fff0cf"/>${city}${bars}${box(0,200,W,14,'#2b2438')}${box(0,214,W,70,'#7a4a3a')}${box(0,284,W,76,'#5b352b')}
 <path d="M${c-250} 284h${n?430:560}l60 76h-${n?560:700}z" fill="#ffd9a03a"/>${chair(c-(n?186:214),1)}${chair(c+(n?186:214),-1)}
 <ellipse cx="${c}" cy="350" rx="70" ry="7" fill="#2a1712"/>${box(c-8,256,16,92,'#3a2a24')}${box(c-150,244,300,13,'#b06a3f','rx="6"')}${box(c-150,254,300,4,'#8a4f2d')}
 <g transform="translate(${c-108} 244)"><path d="M-13-22h26l-3 22h-20z" fill="#fffaf0"/><path d="M13-18q12 0 9 9-3 6-12 5" fill="none" stroke="#fffaf0" stroke-width="4"/></g><g transform="translate(${c+108} 244) scale(-1 1)"><path d="M-13-22h26l-3 22h-20z" fill="#d8503f"/><path d="M13-18q12 0 9 9-3 6-12 5" fill="none" stroke="#d8503f" stroke-width="4"/></g><g id="obj" transform="translate(${c} 244)"></g>`}
let k=0;
const mail=()=>{const w=WHO[k];return'mailto:contact@applyingintelligence.ai?subject='+encodeURIComponent('A decision on my desk')+'&body='+encodeURIComponent(`Hello Manjunatha,\n\nI am writing as: ${w.r}\n\nThe decision or question in front of me:\n\n\nThe person it will reach:\n\n\n`)};
function show(){const w=WHO[k];$('obj').innerHTML=`<g class="drop">${OBJ[w.o]}</g>`;$('cm').textContent='“'+w.m+'”';$('cq').textContent=w.q;$('cg').textContent=w.g;$('cmail').href=mail();document.querySelectorAll('#whos button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}
export function initCounsel(){
 $('whos').innerHTML=WHO.map((w,i)=>`<button type="button" data-i="${i}">${w.r}</button>`).join('');
 $('whos').onclick=e=>{const b=e.target.closest('button');if(b){k=+b.dataset.i;show()}};
 let n=innerWidth;addEventListener('resize',()=>{if(innerWidth!==n){n=innerWidth;room();show()}});room();show()}
