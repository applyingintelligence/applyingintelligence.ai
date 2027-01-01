// "Test a decision": three questions decide how close to the person a decision must stay.
const $=i=>document.getElementById(i);
export const Q=[
{k:'c',n:'Consequence',q:'What happens to the person who receives it?',o:['A small inconvenience','A real cost in money, time or opportunity','It touches their health, livelihood, rights or well-being']},
{k:'r',n:'Reversibility',q:'If we are wrong, can it be undone?',o:['Yes, easily','Yes, with effort or cost','No, or not fully']},
{k:'a',n:'Accountability',q:'Who is clearly responsible for it?',o:['A named person or function','Nobody is clearly named']}];
export const L=[
{s:'AI decides',h:'AI may make this decision.',d:'Check its decisions from time to time, and keep the means to stop it.'},
{s:'AI recommends',h:'AI may recommend. A person decides.',d:'The person must be able to understand the recommendation, challenge it and stop it. Clicking “approve” is not enough.'},
{s:'AI informs',h:'People decide. AI may only inform.',d:'Use AI to gather and check what is known. The judgement, and the answer for it, stay with people.'}];
// the whole rule: consequence (row) by reversibility (column)
export const RULE=[[0,0,1],[0,1,1],[1,1,2]];
const EX=[{t:'Reschedule a meeting',v:[0,0,0]},{t:'Refuse a health insurance claim',v:[2,2,0]}];
const st={tab:0,t:EX[0].t,v:[...EX[0].v]};
const level=()=>st.v[0]==null||st.v[1]==null?null:RULE[st.v[0]][st.v[1]],done=()=>st.v.every(x=>x!=null);
const low=s=>s[0].toLowerCase()+s.slice(1);
function why(){const c=['the person faces only a small inconvenience','the person bears a real cost','it touches someone’s health, livelihood, rights or well-being'][st.v[0]],r=['it can easily be undone','it can be undone only with effort or cost','it cannot be fully undone'][st.v[1]];
 return `Because ${c}, and ${r}.`}

/* The street, from the machine to the door */
function scene(){
 const narrow=innerWidth<700,H=narrow?330:340,s=$('street'),cw=document.documentElement.clientWidth,W=narrow?640:Math.max(980,Math.round(H*cw/Math.min(cw/3.7,innerHeight*.46))),g=H-58;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const win=(x,y,w,h,on)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on?'#ffd587':'#51618c'}"/>`;
 const cols=['#e6c6a0','#c98a72','#ecdcc4','#d8a883','#dfcfc0','#b9705f'],roofs=['#a4523d','#8c4438','#b9654a'];
 let mid='',x=narrow?150:236,i=0;const end=W-(narrow?196:270);
 while(x<end-20){const w=Math.min(end-x,[86,72,98,80,92][i%5]),h=[104,128,92,118,108][i%5],y=g-h;
  mid+=`<path d="M${x-4} ${y}L${x+w/2} ${y-40}L${x+w+4} ${y}Z" fill="${roofs[i%3]}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cols[i%6]}"/>`;
  for(let r=0;r<2;r++)for(let c=0;c<2;c++)mid+=win(x+w*(.2+c*.38),y+16+r*42,w*.2,23,(i*3+r*2+c)%4===0);x+=w;i++}
 const tw=narrow?118:176;let tower=`<rect x="0" y="22" width="${tw}" height="${g-22}" fill="#33446f"/><rect x="${tw-14}" y="22" width="14" height="${g-22}" fill="#283759"/>`;
 for(let r=0;r<8;r++)for(let c=0;c<(narrow?3:5);c++)tower+=win(12+c*30,38+r*29,20,17,(r*5+c*3)%4===0);
 const dx=W-(narrow?188:258),dw=narrow?188:258,px=dx+dw/2-42,py=g-152;
 const house=`<path d="M${dx-8} 58L${dx+dw/2} 2L${dx+dw+8} 58Z" fill="#a4523d"/><rect x="${dx}" y="58" width="${dw}" height="${g-58}" fill="#ecd9bd"/>
 ${[dx+16,dx+dw-(narrow?46:64)].map(a=>{const w=narrow?30:48;return`<rect x="${a-4}" y="${g-126}" width="${w+8}" height="72" fill="#fff7e8"/><rect x="${a}" y="${g-122}" width="${w}" height="64" fill="#ffd587"/><rect x="${a+w/2-1.5}" y="${g-122}" width="3" height="64" fill="#fff7e8"/><rect x="${a-5}" y="${g-56}" width="${w+10}" height="11" fill="#5a3b32"/>${[0,1,2,3].map(k=>`<circle cx="${a+3+k*(w-6)/3}" cy="${g-59}" r="6" fill="${['#e2574c','#f4b8c4','#fff3df'][k%3]}"/>`).join('')}`}).join('')}
 <rect x="${px-10}" y="${py-10}" width="104" height="${g-py+10}" fill="#fff7e8"/><rect x="${px}" y="${py}" width="84" height="${g-py}" fill="#ffcf80"/>
 <g transform="translate(${px+42} ${g})"><path d="M-15-62h30l-2 60h-10l-3-42-3 42h-10z" fill="#3a3350"/><path d="M-18-56c-3-32-2-46 11-49h14c13 3 14 17 11 49z" fill="#b0503f"/><path d="M-15-96l-7 26 5 18M15-96l12 12 7-20" fill="none" stroke="#b0503f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-50" r="4.6" fill="#9a6243"/><circle cx="34" cy="-106" r="4.6" fill="#9a6243"/><rect x="-4" y="-112" width="8" height="12" fill="#9a6243"/><ellipse cx="0" cy="-122" rx="10.5" ry="13" fill="#ad7350"/><path d="M-11-120c-4-22 26-22 22 0-2-10-17-12-22 0z" fill="#2f1d18"/></g>
 <g id="leaf" style="transform-origin:${px}px ${g}px"><rect x="${px}" y="${py}" width="84" height="${g-py}" fill="#b23a34"/>${[[12,14],[47,14]].map(([a,b])=>`<rect x="${px+a}" y="${py+b}" width="25" height="54" fill="#9c302c"/><rect x="${px+a}" y="${py+88}" width="25" height="44" fill="#9c302c"/>`).join('')}<rect x="${px+32}" y="${py+75}" width="20" height="5" fill="#e8b84a"/><circle cx="${px+75}" cy="${py+80}" r="4" fill="#e8b84a"/></g>
 <rect x="${px-22}" y="${g-7}" width="128" height="9" fill="#cbbfb0"/>`;
 const P=[tw+(narrow?44:72),(tw+dx)/2,dx-(narrow?40:64)];scene.P=P;scene.g=g;
 s.innerHTML=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8cc9"/><stop offset=".7" stop-color="#ffc9a3"/></linearGradient></defs>
 <rect width="${W}" height="${H}" fill="url(#sk)"/><circle cx="${W*.62}" cy="96" r="30" fill="#fff0cf"/><path d="M0 ${g-104}Q${W*.2} ${g-170} ${W*.42} ${g-116}T${W} ${g-140}V${g}H0Z" fill="#e2a493"/>${mid}${tower}${house}
 <rect y="${g}" width="${W}" height="58" fill="#4b4e5c"/><rect y="${g}" width="${W}" height="7" fill="#c9bdae"/>
 <g id="ltr"><ellipse cx="0" cy="33" rx="36" ry="5" fill="#0a123255"/><g id="env"><rect x="-41" y="-27" width="82" height="54" fill="#fffaf0"/><path d="M-41-27L0 5L41-27" fill="none" stroke="#c4b19b" stroke-width="2.5"/><rect x="-41" y="-27" width="82" height="54" fill="none" stroke="#c4b19b" stroke-width="2"/><circle id="seal" cx="0" cy="3" r="7.5"/></g></g>`;move()}
function move(){const l=level(),ok=done()&&st.v[2]===0,i=ok?l:0,L0=$('ltr');if(!L0)return;L0.style.transform=`translate(${scene.P[i]}px,${scene.g-22}px)`;
 $('leaf').style.transform=ok&&l===2?'scaleX(.13)':'';$('seal').setAttribute('fill',ok?'#d8503f':'#b9b2a8');$('env').style.opacity=ok?1:.8;
 document.querySelectorAll('#rail li').forEach((e,k)=>e.classList.toggle('on',ok&&k===l))}
function result(){const l=level(),R=$('res'),ok=done();R.classList.toggle('stop',ok&&st.v[2]===1);
 let h,d,w='';
 if(!ok){h='Answer the three questions.';d='The letter will move to where the decision belongs.'}
 else if(st.v[2]===1){h='Do not hand this over yet.';d='If nobody can be named, nobody will answer for it when it goes wrong. Name that person or function first.';w=`Once someone is named, the guide would say: ${low(L[l].h).replace(/^aI/,'AI')}`}
 else{h=L[l].h;d=L[l].d;w=why()}
 $('rh').textContent=h;$('rw').textContent=w;$('rd').textContent=d;$('pcopy').hidden=!ok;
 document.querySelectorAll('#rule td').forEach(t=>t.classList.toggle('on',ok&&+t.dataset.c===st.v[0]&&+t.dataset.r===st.v[1]));move()}
function tabs(){document.querySelectorAll('#ptabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===st.tab))}
function fields(){Q.forEach((q,i)=>q.o.forEach((_,k)=>$(q.k+k+'p').checked=st.v[i]===k));$('dec').value=st.t}
function text(){return[`Decision: ${st.t.trim()||'(not named)'}`,...Q.map((q,i)=>`${q.n}: ${q.o[st.v[i]]}`),`Guide suggests: ${$('rh').textContent}`,$('rw').textContent,$('rd').textContent,'','This guide sharpens your judgement. It does not replace it. The decision, and the responsibility for it, remain yours.','Applying Intelligence, applyingintelligence.ai'].filter((x,i)=>x||i>5).join('\n')}
export function initPrinciples(){
 $('ptabs').innerHTML=[...EX.map(e=>e.t),'Your own decision'].map((t,i)=>`<button type="button" data-i="${i}">${t}</button>`).join('');
 $('rail').innerHTML=L.map(l=>`<li>${l.s}</li>`).join('');
 $('qs').innerHTML=Q.map(q=>`<fieldset><legend><b>${q.n}</b><span>${q.q}</span></legend>${q.o.map((o,k)=>`<label><input type="radio" id="${q.k+k}p" name="p${q.k}" value="${k}"><span>${o}</span></label>`).join('')}</fieldset>`).join('');
 $('rule').innerHTML=`<caption>How the guide decides</caption><thead><tr><td></td>${['Easily undone','Undone with effort','Not fully undone'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${['Small inconvenience','Real cost','Health, livelihood, rights or well-being'].map((n,c)=>`<tr><th scope="row">${n}</th>${RULE[c].map((l,r)=>`<td data-c="${c}" data-r="${r}" class="l${l}">${L[l].s}</td>`).join('')}</tr>`).join('')}</tbody>`;
 $('ptabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;st.tab=+b.dataset.i;const x=EX[st.tab];st.t=x?x.t:'';st.v=x?[...x.v]:[null,null,null];fields();tabs();result();if(!x)$('dec').focus({preventScroll:innerWidth>700})};
 $('qs').onchange=e=>{const i=Q.findIndex(q=>'p'+q.k===e.target.name);st.v[i]=+e.target.value;result()};
 $('dec').oninput=e=>{st.t=e.target.value;const i=EX.findIndex(x=>x.t===st.t);if(i<0&&st.tab<2){st.tab=2;tabs()}};
 $('pcopy').onclick=()=>{const b=$('pcopy'),say=t=>{b.textContent=t;setTimeout(()=>b.textContent='Copy this for your next meeting',2600)};try{navigator.clipboard.writeText(text()).then(()=>say('Copied'),()=>say('Copying is blocked here'))}catch{say('Copying is blocked here')}};
 let n=innerWidth;addEventListener('resize',()=>{if(innerWidth!==n){n=innerWidth;scene()}});
 fields();tabs();scene();result()}
