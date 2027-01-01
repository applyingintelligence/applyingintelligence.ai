// Ground Truth: one street drawn twice, as the AI saw it and as it was.
import {Q,L,RULE} from './principles.js';
const $=i=>document.getElementById(i);
const box=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
function draw(){
 const n=innerWidth<700,cw=document.documentElement.clientWidth,H=n?400:360,W=n?600:Math.max(980,Math.round(H*cw/Math.min(cw/3.5,innerHeight*.52))),c=W/2,g=H-84;
 const bw=n?220:250,bh=170,bx=c-bw/2,by=g-bh,homes=[];
 for(const d of[-1,1]){let x=d<0?bx:bx+bw,i=d<0?0:3;while(d<0?x>0:x<W){const w=[104,88,116,96][i%4],h=[136,158,122,148][(i+(d>0))%4];homes.push([d<0?x-w:x,w,h,i]);x+=d*w;i++}}
 // as it was
 let r=`<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9fd8"/><stop offset="1" stop-color="#ffd3ad"/></linearGradient></defs>${box(0,0,W,H,'url(#gs)')}`;
 homes.forEach(([x,w,h,i])=>{const y=g-h;r+=`<path d="M${x-3} ${y}L${x+w/2} ${y-40}L${x+w+3} ${y}Z" fill="${['#a4523d','#8c4438','#b9654a'][i%3]}"/>`+box(x,y,w,h,['#e6c6a0','#c98a72','#ecdcc4','#d8a883'][i%4]);for(let a=0;a<2;a++)for(let b=0;b<2;b++)r+=box(x+w*(.2+b*.38),y+20+a*46,w*.2,26,(a+b+i)%3?'#51618c':'#ffd587')});
 r+=`<path d="M${bx-6} ${by}L${c} ${by-54}L${bx+bw+6} ${by}Z" fill="#a4523d"/>`+box(bx,by,bw,bh,'#ecd9bd')+box(bx+18,by+18,bw-36,32,'#114237')+`<text x="${c}" y="${by+42}" text-anchor="middle" font-family="Lora,serif" font-size="24" fill="#fffaf0">Marta’s Bakery</text>`;
 const sh=bw-94;r+=box(bx+16,by+82,sh-12,62,'#ffd587')+[0,1,2,3].map(i=>`<ellipse cx="${bx+34+i*(sh-46)/3}" cy="${by+134}" rx="12" ry="8" fill="${i%2?'#b06a3f':'#c98a4e'}"/>`).join('')+box(bx+12,by+144,sh-4,6,'#5a3b32');
 const aw=sh+4,st=aw/8;for(let i=0;i<8;i++)r+=`<path d="M${bx+8+i*st} ${by+62}h${st}l0 22q-${st/2} 9-${st} 0z" fill="${i%2?'#fffaf0':'#b23a34'}"/>`;
 const dx=bx+bw-72;r+=box(dx-5,by+64,60,bh-64,'#fff7e8')+box(dx,by+69,50,bh-69,'#5a3b32')+`<g transform="translate(${dx+25} ${g})"><path d="M-13-46h26l-2 45h-9l-2-32-2 32h-9z" fill="#3a3350"/><path d="M-15-44c-3-24-1-34 9-36h12c10 2 12 12 9 36z" fill="#3f6f8a"/><path d="M-10-70h20l3 40h-26z" fill="#fffaf0"/><path d="M-13-72l-6 20 17 8M13-72l6 20-17 8" fill="none" stroke="#3f6f8a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="0" cy="-89" rx="9" ry="11" fill="#c98e68"/><path d="M-10-88c-3-19 23-19 20 0-3-8-15-10-20 0z" fill="#4a3228"/></g>`;
 r+=box(0,g,W,84,'#4b4e5c')+box(0,g,W,9,'#c9bdae');
 // the road, dug up and closed
 r+=`<path d="M${c-bw*.72} ${g+58}q${bw*.2}-26 ${bw*.7}-22t${bw*.74} 20q-${bw*.3} 20-${bw*.74} 18t-${bw*.7}-16z" fill="#6b4a38"/><path d="M${c-bw*.5} ${g+58}q${bw*.3}-13 ${bw*.5}-11t${bw*.5} 11q-${bw*.3} 9-${bw*.5} 8t-${bw*.5}-8z" fill="#3d2a22"/>`;
 const bar=(x,w)=>box(x+8,g+8,6,62,'#2b2438')+box(x+w-14,g+8,6,62,'#2b2438')+box(x,g+14,w,20,'#fffaf0')+Array.from({length:Math.floor(w/26)},(_,i)=>`<path d="M${x+i*26+4} ${g+34}l10-20h11l-10 20z" fill="#d8503f"/>`).join('')+`<circle cx="${x+11}" cy="${g+5}" r="6" fill="#ffb54a"/><circle cx="${x+w-11}" cy="${g+5}" r="6" fill="#ffb54a"/>`;
 const b1=n?112:150;r+=bar(c-bw*.72-b1,b1)+bar(c+bw*.72,b1);
 const sx=c+bw*.72+b1/2;r+=box(sx-3,g-58,6,68,'#2b2438')+box(sx-62,g-92,124,40,'#ffb54a','rx="4"')+`<text x="${sx}" y="${g-65}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="19" fill="#1d1a12">Road closed</text>`;
 for(const x of[c-bw*.42,c+bw*.05,c+bw*.45])r+=`<path d="M${x-9} ${g+82}l7-30h4l7 30z" fill="#e8662f"/>`+box(x-5,g+64,10,5,'#fffaf0');
 // as the AI saw it
 let d=box(0,0,W,H,'#0a1232');for(let x=c%40;x<W;x+=40)d+=box(x,0,1,H,'#1c2856');for(let y=g%40;y<H;y+=40)d+=box(0,y,W,1,'#1c2856');
 homes.forEach(([x,w,h])=>{const y=g-h;d+=`<path d="M${x} ${g}V${y}L${x+w/2} ${y-40}L${x+w} ${y}V${g}" fill="none" stroke="#5f78b8" stroke-width="2"/>`});
 d+=box(0,g,W,2,'#5f78b8')+`<path d="M${bx} ${g}V${by}L${c} ${by-54}L${bx+bw} ${by}V${g}Z" fill="#ffd48a1f" stroke="#ffd48a" stroke-width="3"/><path d="M${bx+24} ${by+62}l${(bw-48)*.22} -8 ${(bw-48)*.2} 22 ${(bw-48)*.2} 8 ${(bw-48)*.2} 30 ${(bw-48)*.18} 14" fill="none" stroke="#ffd48a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${bx+bw-24}" cy="${by+128}" r="7" fill="#ffd48a"/><text x="${bx+22}" y="${by+36}" font-family="Inter,sans-serif" font-weight="600" font-size="20" fill="#ffd48a">Sales</text>`;
 for(const[i,h]of[[$('gr'),r],[$('gd'),d]]){i.setAttribute('viewBox',`0 0 ${W} ${H}`);i.innerHTML=h}}
const move=()=>{const v=+$('gx').value;$('look').style.setProperty('--v',v/100);$('gx').setAttribute('aria-valuetext',v>66?'Mostly what the AI saw':v<34?'Mostly what was happening on the ground':'Half and half')};
export function initGround(){
 $('gx').oninput=move;let n=innerWidth;addEventListener('resize',()=>{if(innerWidth!==n){n=innerWidth;draw()}});draw();move();
 // the printable page is written from the same rule as the Principles tool, so the two can never disagree
 $('t3').innerHTML=Q.map(q=>`<li><h3>${q.n}</h3><p>${q.q}</p><ul>${q.o.map(o=>`<li>${o}</li>`).join('')}</ul></li>`).join('');
 $('rule2').innerHTML=`<caption>Where the decision belongs</caption><thead><tr><td></td>${['Easily undone','Undone with effort','Not fully undone'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${['Small inconvenience','Real cost','Health, livelihood, rights or well-being'].map((t,c)=>`<tr><th scope="row">${t}</th>${RULE[c].map(l=>`<td class="l${l}">${L[l].s}</td>`).join('')}</tr>`).join('')}</tbody>`;
 $('l3').innerHTML=L.map(l=>`<div><dt>${l.s}</dt><dd>${l.d}</dd></div>`).join('');
 document.querySelectorAll('.print').forEach(b=>b.onclick=()=>print())}
