import {buildWorld} from './world.js';
import {initPrinciples} from './principles.js';
import {initCounsel} from './counsel.js';
import {initGround} from './ground.js';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ch: chapter. c: the three film choices. seen: doors visited. name: whoever receives the visitor's own decision.
const S={ch:'judgement',c:[],visit:-1,seen:[],asked:false,name:''};
let shown='',cur=0,target=0,world=null;
const pick=(i,...t)=>t[S.c[i]??0],them=()=>S.name||'them';
const DOORS=[
{btn:'The dressmaker',q:'I shut the shop to sit with my husband in hospital. He is home now, and I have nineteen wedding dresses to finish.',who:'Ilse, dressmaker',saw:'The AI saw no orders for five weeks.'},
{btn:'The bicycle workshop',q:'My biggest customer pays me ninety days late. It is your bank.',who:'Tomas, bicycle mechanic',saw:'The AI saw three missed payments.'},
{btn:'The bookshop',q:'The AI is right. I have known for a year. I was hoping somebody would come and help me close it well.',who:'Noor, bookseller',saw:'The AI saw sales falling for three years.'}];
const hm=(h,m)=>h*60+m;
const CH={
judgement:{end:12.5,last:13,gates:()=>S.c.length<3?[2.45,7.45,10.45][S.c.length]:12.5,panel:'end',skip:'Skip the film',
clock:[[0,370],[2.45,374],[5,540],[7.45,555],[8.6,720],[9.7,1120],[11,1265],[14,1330]],
caps:[
[-1,.75,()=>'It is ten past six, and you run a bank.',{start:'Begin'}],
[.95,1.7,()=>'While you slept, your AI read the accounts of 11,000 small businesses.'],
[1.85,2.62,()=>'It recommends ending credit for 412 of them. Its record is better than your team’s.',{c:0,o:['Approve the list','Hold it for today']}],
[2.75,3.4,()=>pick(0,'Done. It took you four seconds.','The list waits. So do 412 people who do not know they are on it.')],
[3.7,4.6,()=>'Every line on that list has an address.'],
[5,5.75,()=>'Marta has baked on this square for nineteen years.'],
[5.9,6.65,()=>'Her sales have fallen for two quarters. The AI saw that.'],
[6.8,7.62,()=>'It did not see that her road was closed for those six months. It reopened last week.',{c:1,o:['Make an exception for Marta','Hold everyone to the same rule']}],
[7.75,8.5,()=>pick(1,'Her ovens stay on. You have now stood at one door out of 412.','The rule was applied fairly. Her ovens go cold at noon.')],
[8.75,9.6,()=>'Here are the others. You cannot stand at every door.'],
[9.75,10.62,()=>'So who should be seen by a person before the letter goes out?',{c:2,o:['No one','The close calls','All 412']}],
[10.75,11.65,()=>pick(2,'Every letter is out by nine. You hear about the closed roads later, from the people who lived on them.','Sixty-one reach a person. Now you must say what counts as close, and answer for it when you are wrong.','Each one is read by a person. It takes eleven weeks. Some of them needed an answer in two.')],
[11.85,99,()=>'The AI told you what was likely. What it was worth was always yours to decide.']]},
consequence:{end:14.7,last:15.6,gates:()=>!S.seen.length?3.5:!S.asked?10.4:14.7,panel:'essay',skip:'Skip to the essay',
clock:[[0,hm(22,40)],[2.6,hm(23,10)],[4.5,hm(23,40)],[9.6,hm(28,50)],[11.3,hm(29,40)],[13.6,hm(30,9)],[14.2,hm(30,10)],[15.6,hm(30,10)]],
caps:[
[-1,.75,()=>'The AI was not wrong about Marta.',{start:'Begin'}],
[.95,1.75,()=>'Her sales had fallen. On the evidence it had, the recommendation was sound.'],
[1.95,2.7,()=>'It did not know about the road. And nobody had been asked to find out.'],
[2.88,3.85,()=>'Her neighbours were on the list too. Knock on a door.',{doors:1}],
[3.98,4.65,()=>'Nobody had asked them, either.'],
[4.9,5.65,()=>'Marta and her neighbours are invented. What happened in Michigan is not.'],
[5.85,6.7,()=>'In 2013, the state gave a computer system the job of finding unemployment fraud. It settled about 40,000 cases on its own.',{note:'Each light is about 100 cases. Source: State of Michigan, 2017.'}],
[6.85,7.65,()=>'The state later reversed 85 per cent of those fraud findings.',{note:'Each orange light is about 100 findings reversed. By then, some people had lost wages and tax refunds. Sources: State of Michigan and Associated Press, 2017. Details in the essay.'}],
[7.95,8.8,()=>'Another 22,000 went to an investigator. The state reversed 44 per cent of those findings too.',{note:'Source: State of Michigan, 2017. Details in the essay.'}],
[8.95,9.7,()=>'Someone can look at a decision without asking the question that matters.'],
[9.85,10.68,()=>'Think of one decision on your desk. Who will receive it?',{name:1}],
[10.95,11.7,()=>`What would ${S.name||'they'} tell you that the data does not?`],
[11.9,12.6,()=>`If you are wrong, what will it cost ${them()}?`],
[12.8,13.45,()=>`Could you undo it for ${them()}?`],
[13.7,16,()=>'This is consequence literacy. It begins where the AI’s answer ends.']]}};
CH.counsel={end:-1,last:0,gates:()=>-1,panel:'coun',skip:'Skip',clock:[[0,370],[1,370]],caps:[]};
const PAGES={'ground-truth':'trut','three-tests':'tests','discussion-guide':'guide','educations-reckoning':'reck',privacy:'priv',terms:'terms',founder:'foun'},PARENT={'three-tests':'ground-truth','discussion-guide':'ground-truth','educations-reckoning':'ground-truth'};
for(const k in PAGES)CH[k]={end:-1,last:0,gates:()=>-1,panel:PAGES[k],skip:'Skip',clock:[[0,370],[1,370]],caps:[]};
CH.principles={end:-1,last:0,gates:()=>-1,panel:'princ',skip:'Skip',clock:[[0,370],[1,370]],caps:[]};
const ch=()=>CH[S.ch],vh=()=>innerHeight,limit=()=>ch().gates(),complete=()=>limit()===ch().end;
function size(){const C=ch(),done=complete();for(const k in CH){const e=$(CH[k].panel);e.style.display=k===S.ch&&done?'block':'none'}
 const e=$(C.panel),top=(C.end+1)*vh();e.style.top=top+'px';$('track').style.height=(done?top+e.offsetHeight:(limit()+1)*vh())+'px'}
const at=(T,p)=>{let i=0;while(i<T.length-2&&p>T[i+1][0])i++;const[a,x]=T[i],[b,y]=T[i+1];return x+(y-x)*Math.min(1,Math.max(0,(p-a)/(b-a)))};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const button=(x,f,c)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
function fill(box,i,cap){
 const o=cap[3]||{};box.className='';
 if(o.doors&&S.visit>=0){const d=DOORS[S.visit];box.className='quote';box.append(el('h2','','“'+d.q+'”'),el('p','who',d.who),el('p','saw',d.saw))}
 else box.append(el(i?'h2':'h1','',cap[2]()));
 if(o.note){box.className='wide';box.append(el('p','note',o.note))}
 const row=el('div','pick');
 if(o.start)row.append(button(o.start,()=>{hold();glide(1.3)}),button(ch().skip,()=>finish(),'line'));
 if(o.c!=null&&S.c.length<=o.c)o.o.forEach((t,k)=>row.append(button(t,()=>choose(o.c,k))));
 if(o.doors){DOORS.forEach((d,k)=>{if(k!==S.visit)row.append(button(d.btn,()=>knock(k),S.seen.includes(k)?'seen':''))});if(S.seen.length)row.append(button('Continue',leave,'line'))}
 if(row.children.length)box.append(row);
 if(o.name&&!S.asked){const f=el('form');f.id='who';const n=el('input');n.id='name';n.maxLength=22;n.placeholder='A first name';n.autocomplete='off';n.setAttribute('aria-label','First name of the person who will receive your decision');const b=el('button','','Address the letter');b.type='submit';b.className='go';b.style.margin=0;
  f.append(n,b);f.onsubmit=e=>{e.preventDefault();address(n.value)};box.append(f,el('p','note','The name stays on this page. It is not saved or sent.'));const s=el('div','pick');s.append(button('Continue without a name',()=>address(''),'line'));s.style.marginTop='12px';box.append(s)}
}
function caption(p){
 const C=ch(),i=C.caps.findIndex(c=>p>=c[0]&&p<c[1]),c=C.caps[i],key=c?[S.ch,i,c[2](),S.c.length,S.visit,S.seen.length,S.asked].join('|'):'';
 if(S.visit>=0&&(p<2.86||p>3.9))S.visit=-1;
 if(key!==shown){shown=key;const box=$('cap');box.style.opacity=0;box.style.pointerEvents='none';
  setTimeout(()=>{if(shown!==key)return;box.replaceChildren();if(!c)return;fill(box,i,c);box.style.opacity=1;box.style.pointerEvents='auto'},still?0:c?.[3]?.doors&&S.visit>=0?900:260)}
 const m=Math.round(at(C.clock,p))%1440,ct=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');if($('clock').textContent!==ct)$('clock').textContent=ct;
 const e=complete()&&scrollY>(C.end+.3)*vh();$('foot').classList.toggle('off',e);document.body.classList.toggle('done',complete()&&scrollY>(C.end+1)*vh()-60);$('skip').style.visibility=p<.75?'hidden':'';
 if($('skip').textContent!==C.skip)$('skip').textContent=C.skip}
const glide=to=>scrollTo({top:to*vh(),behavior:still?'auto':'smooth'}),hold=()=>$('cap').focus({preventScroll:true});
function choose(g,k){S.c[g]=k;size();hold();glide([2.45,7.45,10.45][g]+.62)}
function knock(k){S.visit=k;if(!S.seen.includes(k))S.seen.push(k);size();hold();glide(3.45)}
function leave(){S.visit=-1;hold();glide(4.3)}
function address(v){S.name=v.trim().replace(/\s+/g,' ');S.asked=true;size();hold();glide(11.25)}
function finish(id){if(ch().end<0)return;if(S.ch==='judgement')while(S.c.length<3)S.c.push(S.c.length===2?1:0);else{if(!S.seen.length)S.seen.push(0);S.asked=true;S.visit=-1}
 size();const C=ch(),stop=performance.now()+(still?0:500);let mine=true;const quit=()=>mine=false;
 // hold the landing place for half a second, so leftover trackpad momentum cannot drag the page away from it
 const land=()=>{const e=id&&id!==C.panel?$(id):null;scrollTo(0,(C.end+1)*vh()+(e?Math.max(0,e.getBoundingClientRect().top-$(C.panel).getBoundingClientRect().top-(document.querySelector('header').getBoundingClientRect().height+36)):0));if(mine&&performance.now()<stop)requestAnimationFrame(land)};
 addEventListener('pointerdown',quit,{once:true});addEventListener('keydown',quit,{once:true});land();seek();cur=target;$(C.panel).querySelector('h2').focus({preventScroll:true})}
// each video starts only when asked; the one-file version of the site carries the videos inside the page
function player(video,button,msg,store){const v=$(video),b=$(button),m=$(msg);
 b.onclick=()=>{if(!v.src){const e=$(store);if(e){const t=atob(e.textContent.trim()),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}))}else v.src=v.dataset.src}
  m.textContent='';b.hidden=true;v.controls=true;v.focus({preventScroll:true});v.play().catch(e=>{if(e.name!=='AbortError'){b.hidden=false;v.controls=false;m.textContent='The video could not play in this browser. Try Chrome or Safari.'}})};
 v.onended=()=>{v.controls=false;b.hidden=false;v.load()};
 return()=>{v.pause();if(b.hidden)v.onended()}}
const players=[player('fv','fplay','fmsg','fv64'),player('dv','dplay','dmsg','dv64')];
// the founder’s video is one element, shown after the essay and on his own page
const seat=c=>{if(c==='founder')$('foun').prepend($('meet'));else if($('meet').parentNode!==$('essay'))$('essay').insertBefore($('meet'),$('essay').querySelector('.next'))};
function open(chapter,id,fresh=true){players.forEach(stop=>stop());const v=$('veil');v.classList.add('on');setTimeout(()=>{S.ch=chapter;S.visit=-1;
  if(fresh){if(chapter==='judgement')S.c=[];else if(chapter==='consequence'){S.seen=[];S.asked=false;S.name=''}}
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(PARENT[chapter]||chapter)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  shown='';seat(chapter);size();if(id)finish(id);else{scrollTo(0,0);target=cur=0}v.classList.remove('on')},still?0:460)}
function route(h){if(h==='judgement'||h==='start'||!h)open('judgement');else if(h==='consequence')open('consequence');else if(h==='essay')open('consequence','essay');else if(h==='begin')open('judgement','begin',false);else if(h==='principles'||h==='counsel'||PAGES[h])open(h);}
let lastW=innerWidth,lastH=innerHeight,rel=0,mark=null; // how far through a reading page the visitor is, kept when the window changes shape
const seek=()=>{const C=ch();target=Math.min(C.last,scrollY/vh());const e=$(C.panel);if(complete()&&innerWidth===lastW&&innerHeight===lastH){rel=(scrollY-(C.end+1)*vh())/(e.offsetHeight||1);mark=rel>.005?place():null}};
// the paragraph under the reader's eye, so that turning the device does not lose it
const place=()=>{const top=document.querySelector('header').getBoundingClientRect().bottom;for(const y of[.4,.5,.3,.6]){const e=document.elementFromPoint(innerWidth*.3,Math.max(top+4,innerHeight*y))?.closest('.sheet :is(p,h2,h3,label,fieldset,tr,dd,dt,svg,video,#rail)');if(e){const q=e.getBoundingClientRect();return{e,at:(Math.max(q.top,top)-top)/(innerHeight-top)}}}return null};
addEventListener('scroll',seek,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(a){e.preventDefault();history.replaceState(null,'',a.hash==='#start'?'#judgement':a.hash);route(a.hash.slice(1));return}
 if(!e.target.closest?.('button,a,input,h1,h2,p')&&atDoors()){const k=world?.pickDoor(e.clientX,e.clientY)??-1;if(k>=0&&k!==S.visit)knock(k)}});
const atDoors=()=>S.ch==='consequence'&&cur>2.9&&cur<3.85;
addEventListener('pointermove',e=>{document.body.style.cursor=atDoors()&&e.target.id!=='cap'&&(world?.pickDoor(e.clientX,e.clientY)??-1)>=0?'pointer':''},{passive:true});
addEventListener('hashchange',()=>route(location.hash.slice(1)));
let settle=0;addEventListener('resize',()=>{const turned=innerWidth!==lastW||Math.abs(innerHeight-lastH)>150;if(!turned){world?.resize();return}
 if(innerWidth>1140)menu(false);const p=scrollY/lastH,inPage=complete()&&rel>-.02,keep=rel,m=mark;size();scrollTo(0,inPage?(ch().end+1)*vh()+keep*$(ch().panel).offsetHeight:p*vh());if(inPage&&m){const t=document.querySelector('header').getBoundingClientRect().bottom;scrollBy(0,m.e.getBoundingClientRect().top-t-m.at*(innerHeight-t))}lastW=innerWidth;lastH=innerHeight;seek();rel=inPage?keep:rel;mark=inPage?m:null;world?.resize()});
let skipped=0;const skip=()=>{if(performance.now()-skipped>700){skipped=performance.now();finish()}};
$('skip').addEventListener('click',skip);$('skip').addEventListener('pointerup',skip);
// the menu on small screens: three bars open it, the cross closes it
const root=document.documentElement,burger=$('burger');
function menu(on){if(root.classList.contains('menu')===on)return;root.classList.toggle('menu',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Close menu':'Open menu');for(const e of[$('track'),$('foot')])e.inert=on;if(on)$('menu').querySelector('a').focus({preventScroll:true})}
burger.onclick=()=>menu(!root.classList.contains('menu'));
$('menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});document.querySelector('.home').addEventListener('click',()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu')){menu(false);burger.focus();e.stopImmediatePropagation()}},true);
// keyboards and television remotes: down and up move one scene at a time
addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];if(!d||e.ctrlKey||e.metaKey||e.altKey||root.classList.contains('menu')||/^(INPUT|TEXTAREA|VIDEO)$/.test(e.target.tagName))return;
 const C=ch(),opts=[...document.querySelectorAll('#cap .pick button')],k=opts.indexOf(document.activeElement);
 if(k>=0&&/Left|Right/.test(e.key)){e.preventDefault();opts[(k+d+opts.length)%opts.length].focus();return}
 if(!C.caps.length||scrollY>(C.end+.05)*vh())return;const mids=C.caps.map(c=>Math.max(0,c[1]>20?C.end:(c[0]+c[1])/2)),now=target;if(S.visit>=0)S.visit=-1;
 const go=d>0?mids.find(m=>m>now+.12):[...mids].reverse().find(m=>m<now-.12);e.preventDefault();if(go==null&&d>0&&complete())return glide(C.end+1);if(d>0&&!complete()&&opts.length&&(go==null||now>limit()-.35)){const first=opts[k<0?0:Math.min(k+1,opts.length-1)];first.focus();return}if(go!=null)glide(Math.min(go,limit()))});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.body.classList.contains('done'))skip()});$('again').onclick=()=>route('judgement');
const grow=new ResizeObserver(()=>{if(complete())$('track').style.height=(ch().end+1)*vh()+$(ch().panel).offsetHeight+'px'});grow.observe($('princ'));grow.observe($('coun'));for(const k in PAGES)grow.observe($(PAGES[k]));
let was=0;function tick(ms){const dt=Math.min(.1,(ms-was)/1000);was=ms;cur+=(target-cur)*(still?1:1-Math.exp(-dt*4.5));if(Math.abs(target-cur)<.0004)cur=target;caption(cur);if(ch().end>=0&&(!complete()||scrollY<(ch().end+2.1)*vh()))world?.render(cur,ms/1000,S,dt);requestAnimationFrame(tick)}
async function start(d){if(d&&CH[d.ch]){S.ch=d.ch;seat(d.ch);S.c=d.c||[];S.seen=d.seen||[]}else if(location.hash==='#consequence')S.ch='consequence';
 history.scrollRestoration='manual';initPrinciples();initCounsel();initGround();document.querySelectorAll('.sheet').forEach(e=>{const f=$('base').content.cloneNode(true);f.querySelector('img').src=document.querySelector('header img').src;e.append(f)});size();seek();document.querySelector(`nav a[href="#${PARENT[S.ch]||S.ch}"]`).setAttribute('aria-current','page');
 if(document.fonts)await Promise.race([Promise.all(['500 40px Lora','400 40px Lora','600 20px Inter'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
 try{world=buildWorld($('stage'),still)}catch(e){console.warn('3D scene unavailable',e)}
 window.film={go:p=>{scrollTo(0,p*vh());target=cur=p},choose,knock,address,S};requestAnimationFrame(tick);
 if(!d&&(['principles','counsel','essay','begin'].includes(location.hash.slice(1))||PAGES[location.hash.slice(1)]))route(location.hash.slice(1))}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({ch:S.ch,c:S.c,seen:S.seen}));
hot?.ready?hot.ready(start):start(hot?.data);
