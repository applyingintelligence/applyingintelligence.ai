import * as T from './three.module.min.js';
// City scene. Units are metres. The camera starts in an office at z=326 and travels towards -z.
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+R()*(b-a),one=a=>a[R()*a.length|0];
const C=h=>new T.Color(h),V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const CAM1=[ // moment, position, look-at, field of view
[0,.5,111,310.6,-.2,107.3,296,58],[1.2,.4,110.9,309.6,0,107.6,299,54],[2.45,.25,110.75,308.1,0,108.4,302,46],[2.9,0,110.7,305.5,0,107,290,50],
[3.4,0,107,297,0,82,170,54],[4,0,68,165,0,42,20,58],[4.5,0,24,-55,0,13,-190,58],[5,3,6.5,-225,0,5,-322,50],[5.6,5,2.6,-288,.3,4,-324,46],
[6.4,1.8,2.1,-305,-.6,2.4,-324,42],[7.45,-8.5,3.2,-298,1.6,2,-320,50],[8.2,1,3,-299,0,3.2,-324,46],[8.9,0,42,-250,0,12,-345,52],
[9.7,0,125,-120,0,10,-400,52],[10.45,0,190,-30,0,0,-430,52],[11.7,0,215,40,0,20,-520,50],[12.5,0,214,46,0,30,-520,50],[14,0,205,70,0,110,-520,50]];
const SKY1=[ // moment, zenith, horizon, sun colour, sun strength, ambient, lit windows, sun direction
[0,'#4a62a8','#ffb899','#ffb27a',2.6,1.15,.34,-.42,.13,-.9],[3.4,'#5b83c9','#ffd0a8','#ffc48e',3.1,1.35,.2,-.6,.3,-.75],[5,'#5f9fe0','#dcebf2','#fff0d6',3.3,1.7,.05,-.55,.62,.55],
[8.2,'#5f9fe0','#dcebf2','#fff0d6',3.3,1.7,.05,-.5,.68,.52],[9.4,'#4b4f94','#ff9d78','#ff9a68',2.3,1.1,.24,.75,.2,-.5],[10.6,'#1b2456','#7d5c92','#8f86d8',.9,.85,.42,.7,.3,-.4],[12.4,'#0b1233','#2b3668','#8fa4e8',.6,.62,.4,.5,.6,-.3],[14,'#0b1233','#2b3668','#8fa4e8',.6,.62,.4,.5,.6,-.3]]
 .map(k=>[k[0],C(k[1]),C(k[2]),C(k[3]),...k.slice(4)]);
const CAM2=[ // chapter two, from night back to sunrise
[0,0,215,60,0,70,-500,50],[1,0,140,-70,0,20,-345,50],[1.9,2,24,-262,0,5,-324,50],[2.65,1,3,-303,-.3,3,-324,46],[3.5,.4,4.2,-280,.4,5.2,-324,50],
[4.3,.4,4.6,-278.5,.4,5.4,-324,50],[5.1,0,60,-215,0,120,-520,52],[6,0,118,-70,0,186,-520,50],[8.8,0,122,-95,0,190,-520,50],[9.7,0,88,-160,0,30,-400,50],
[10.55,-6.5,4.2,-296,-9.75,3.2,-324,48],[11.3,-8.2,1.9,-316.4,-9.75,1.55,-324,46],[13.5,-8.8,1.7,-317.6,-9.75,1.5,-324,45],[14.4,-9.6,1.8,-318.3,-9.75,1.62,-324,45],[15.6,-8,3.6,-300,-9.75,6,-324,48]];
const SKY2=[[0,'#0b1233','#2b3668','#8fa4e8',.6,.62,.4,.5,.6,-.3],[2.2,'#0b1233','#2b3668','#8fa4e8',.75,.95,.42,.45,.7,.4],[5,'#0b1233','#2b3668','#8fa4e8',.7,.8,.42,.45,.7,.4],[9.4,'#0b1233','#2b3668','#8fa4e8',.7,.8,.42,.45,.7,.4],
[10.6,'#33407f','#c98aa0','#ffab8a',1,1.15,.3,-.6,.2,.75],[12,'#4f69b0','#ffb899','#ffb27a',2.3,1.35,.2,-.6,.24,.75],[14,'#5b83c9','#ffd0a8','#ffc48e',3,1.5,.12,-.55,.34,.75],[15.6,'#5b83c9','#ffd0a8','#ffc48e',3.1,1.5,.1,-.55,.4,.75]]
 .map(k=>[k[0],C(k[1]),C(k[2]),C(k[3]),...k.slice(4)]);
// where the camera stands when the visitor knocks: position, look-at
const DOORS=[-19.5,10.25,20.25].map(x=>[x-1.9,2.1,-313.2,x-1.7,1.5,-324]);
function cam(p,CAM=CAM1){let i=0;while(i<CAM.length-2&&p>CAM[i+1][0])i++;const a=CAM[i],b=CAM[i+1],h=b[0]-a[0],t=cl((p-a[0])/h),o=[];
 const s=(k,j)=>{const A=CAM[k-1],Z=CAM[k+1];if(!A||!Z)return 0;const d0=(CAM[k][j]-A[j])/(CAM[k][0]-A[0]),d1=(Z[j]-CAM[k][j])/(Z[0]-CAM[k][0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)};
 for(let j=1;j<8;j++){const t2=t*t,t3=t2*t;o.push((2*t3-3*t2+1)*a[j]+(t3-2*t2+t)*h*s(i,j)+(3*t2-2*t3)*b[j]+(t3-t2)*h*s(i+1,j))}return o}
function paint(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const glowTex=()=>paint(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.18,'#ffffffb0');g.addColorStop(.5,'#ffffff26');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});

export function buildWorld(host,still){
 const small=innerWidth<700,ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;host.append(ren.domElement);
 const sc=new T.Scene(),cm=new T.PerspectiveCamera(50,1,.1,4000);sc.fog=new T.Fog('#fff',150,1500);
 const sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;sc.add(sun,sun.target);
 const hemi=new T.HemisphereLight('#fff','#8a7a78',1);sc.add(hemi);
 const U={top:{value:C('#000')},hor:{value:C('#000')},sunC:{value:C('#000')},sunD:{value:V(0,1,0)},night:{value:0},lit:{value:.2}};
 // Sky
 const sky=new T.Mesh(new T.SphereGeometry(3000,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:U,
  vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 top,hor,sunC,sunD;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.7));float s=max(dot(v,normalize(sunD)),0.);
  c+=sunC*(pow(s,6.)*.22+pow(s,60.)*.35+smoothstep(.9994,.9997,s)*2.*(1.-night))*(1.-night*.8);
  vec2 q=v.xz/(y+.16)*1.5;float k=n(q*1.1)*.5+n(q*2.3)*.3+n(q*5.1)*.2;k=smoothstep(.5,.8,k)*smoothstep(.02,.2,y)*(1.-night*.8);c=mix(c,mix(hor*1.12,sunC,.35),k*.55);
  vec2 g=v.xy/abs(v.z)*170.;float st=step(.9965,h(floor(g)))*smoothstep(.45,.0,length(fract(g)-.5));c+=st*night*smoothstep(.05,.4,y)*.8;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));sky.renderOrder=-1;sc.add(sky);
 // Facades: windows are computed in the shader from world position
 const facade=()=>{const m=new T.MeshLambertMaterial();m.onBeforeCompile=s=>{s.uniforms.uLit=U.lit;s.uniforms.uSky=U.hor;s.uniforms.uNight=U.night;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;flat varying vec3 wN;flat varying float wS,wH;').replace('#include <begin_vertex>',`#include <begin_vertex>
  mat4 iMx=mat4(1.);
  #ifdef USE_INSTANCING
  iMx=instanceMatrix;
  #endif
  vec4 wq=modelMatrix*iMx*vec4(position,1.);wP=wq.xyz;wN=normal;wS=fract(sin(dot(iMx[3].xz,vec2(12.98,78.2)))*4375.5);wH=iMx[1][1];`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
  varying vec3 wP;flat varying vec3 wN;flat varying float wS,wH;uniform float uLit,uNight;uniform vec3 uSky;vec3 gE;
  float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}`).replace('#include <color_fragment>',`#include <color_fragment>
  gE=vec3(0.);
  if(abs(wN.y)<.5){float tall=step(30.,wH);vec2 cs=mix(vec2(2.9,3.3),vec2(2.2,3.5),tall);vec2 uv=vec2(abs(wN.x)>.5?wP.z:wP.x,wP.y)/cs;vec2 id=floor(uv),f=fract(uv);vec2 fw=max(fwidth(uv),vec2(.002));
  vec2 a=mix(vec2(.29,.2),vec2(.1,.16),tall),b=mix(vec2(.71,.78),vec2(.9,.86),tall);
  vec2 e=smoothstep(a-fw,a+fw,f)*(1.-smoothstep(b-fw,b+fw,f));float w=e.x*e.y;float far=smoothstep(.25,.9,max(fw.x,fw.y));w=mix(w,(b.x-a.x)*(b.y-a.y),far);
  float r=hh(vec3(id,wS*91.+wN.x*3.+wN.z));float on=mix(step(r,uLit),uLit,far)*step(3.,wP.y);
  vec2 a2=a-.035,b2=b+.035;vec2 e2=smoothstep(a2-fw,a2+fw,f)*(1.-smoothstep(b2-fw,b2+fw,f));diffuseColor.rgb*=1.-.25*(e2.x*e2.y)*(1.-w)*(1.-far)*(1.-tall);
  vec3 glass=mix(vec3(.07,.1,.16),uSky*.55,.35+.35*r);diffuseColor.rgb=mix(diffuseColor.rgb,glass,w*.9);
  gE=w*on*mix(vec3(1.,.62,.28),vec3(1.,.82,.58),fract(r*17.))*(.75+uNight*.35);
  diffuseColor.rgb*=.62+.38*smoothstep(0.,9.,wP.y);}`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=gE;')};return m};
 const FM=facade(),box=new T.BoxGeometry(1,1,1).translate(0,.5,0),
  tri=new T.Shape([new T.Vector2(-.5,0),new T.Vector2(.5,0),new T.Vector2(0,1)]),roofG=new T.ExtrudeGeometry(tri,{depth:1,bevelEnabled:false}).translate(0,0,-.5);
 const lam=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();
 function inst(geo,mat,list,shadow=true){const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((b,i)=>{M4.compose(V(b[0],b[1],b[2]),Q.setFromEuler(E.set(0,b[7]||0,0)),V(b[3],b[4],b[5]));m.setMatrixAt(i,M4);m.setColorAt(i,b[6])});m.castShadow=m.receiveShadow=shadow;m.frustumCulled=false;sc.add(m);return m}
 const add=(g,m,x,y,z,sx=1,sy=1,sz=1,p=sc)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const wall=['#e8d9c4','#d9b99b','#c98f74','#efe6da','#b9a79a','#d4a27f','#c7c3bd','#e3c9a6','#a8655a'].map(C),tower=['#8fa1b5','#b8bec7','#6f8299','#c9c4bb','#93887f'].map(C),tile=['#a4523d','#b9654a','#8c4438','#6d5a5a','#9a5a48'].map(C);
 const B=[],F=[],trees=[],marks=[];
 for(let gx=-13;gx<=13;gx++)for(let gz=0;gz<27;gz++){const cx=gx*54+(gx<0?-13:gx>0?13:0),cz=262-gz*54;if(gx===0){if(cz<-365)for(const a of[-1,1])for(const b of[-1,1]){const w=rr(17,20),d=rr(17,20),h=rr(9,16),x=a*12,z=cz+b*10.5;B.push([x,0,z,w,h,d,one(wall)]);F.push([x,h,z,w+1,rr(4,6),d+1,one(tile)])}continue}
  if(cz>28&&cz<98)continue;const old=cz<28,park=R()<.045&&Math.abs(gx)>1;
  if(park){for(let i=0;i<16;i++)trees.push([cx+rr(-19,19),0,cz+rr(-19,19),rr(2.6,4.6)]);continue}
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){const w=rr(17,20.4),d=rr(17,20.4),x=cx+(a-.5)*21,z=cz+(b-.5)*21;
   if(Math.abs(x)<52&&z>-350&&z<-258)continue;
   if(old){const h=rr(9,17)*(R()<.06?1.8:1),c=one(wall);B.push([x,0,z,w,h,d,c]);if(h<20){const turn=R()<.5;F.push([x,h,z,turn?d+1:w+1,rr(4,6.5),turn?w+1:d+1,one(tile),turn?Math.PI/2:0])}
    if(R()<.3)marks.push([x+rr(-6,6),4,z+d/2+.8])}
   else{let h=rr(16,48)*(R()<.22?1.55:1);if(Math.abs(x)<70)h=Math.min(h,40+(262-cz)*.05);B.push([x,0,z,w,h,d,one(tower)]);if(R()<.6)B.push([x+rr(-4,4),h,z+rr(-4,4),5,3,5,one(tower)])}}}
 // the row of houses on Marta's square
 let hx=-57;for(const w of[11,9.5,12,10,9.5])hx=(w===10?0:B.push([hx+w/2,0,-331,w-.05,rr(10,14),13,one(wall)]),w===10?0:F.push([hx+w/2,B.at(-1)[4],-331,w+.6,rr(4,5.5),13.8,one(tile)]),hx+w);
 hx=25;for(const w of[12,10,5])hx=(B.push([hx+w/2,0,-331,w-.05,rr(10,14),13,one(wall)]),F.push([hx+w/2,B.at(-1)[4],-331,w+.6,rr(4,5.5),13.8,one(tile)]),hx+w);
 for(let i=0;i<4;i++)for(const s of[-1,1]){B.push([s*57,0,-268-i*15,11,rr(10,14),14.9,one(wall)]);F.push([s*57,B.at(-1)[4],-268-i*15,15.4,rr(4,5.5),11.6,one(tile),Math.PI/2])}
 inst(box,FM,B);inst(roofG,lam('#fff'),F);
 // church and hills
 const stone=lam('#d9cfc2');add(box,stone,-150,0,-470,13,44,13);add(new T.ConeGeometry(10,30,4).rotateY(Math.PI/4).translate(0,15,0),lam('#4d6d72'),-150,44,-470);add(box,stone,-150,0,-492,18,20,34);
 const hill=lam('#7c8794');for(let i=0;i<17;i++){const h=add(new T.SphereGeometry(1,20,10),hill,-1900+i*240+rr(-60,60),-40,-1450-rr(0,200),rr(380,620),rr(85,150),200);h.castShadow=false}
 // ground, river, avenue
 const ground=add(new T.PlaneGeometry(5000,5000).rotateX(-Math.PI/2),lam('#8b8886'),0,0,-500);ground.castShadow=false;
 const river=add(new T.PlaneGeometry(3000,58).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#fff'}),0,.12,63);river.castShadow=river.receiveShadow=false;
 add(box,lam('#b9ada2'),0,.1,63,24,2.2,62);for(const s of[-1,1])add(box,lam('#d9cfc2'),s*12,2,63,.8,1.5,62);
 const road=add(box,lam('#5d5f68'),0,0,-10,15,.14,500);road.castShadow=false;const dash=[];for(let z=235;z>-255;z-=9)if(z<30||z>96)dash.push([0,.15,z,.25,.03,3.6,C('#e9e4da')]);inst(box,lam('#fff'),dash,false);
 for(let z=240;z>-252;z-=13)if(z<26||z>100)for(const s of[-1,1])trees.push([s*10.6,0,z+rr(-1,1),rr(2,3)]);
 // the square
 const cob=paint(512,512,(x,w)=>{x.fillStyle='#b5a99c';x.fillRect(0,0,w,w);for(let j=0;j<16;j++)for(let i=-1;i<16;i++){x.fillStyle=['#c9bdae','#bdb0a2','#c2b7ab','#d1c5b6'][R()*4|0];x.beginPath();x.roundRect(i*32+(j%2)*16+2,j*32+2,28,28,6);x.fill()}});cob.wrapS=cob.wrapT=T.RepeatWrapping;cob.repeat.set(22,14);
 const sq=add(new T.PlaneGeometry(100,62).rotateX(-Math.PI/2),lam('#fff',{map:cob}),0,.16,-290);sq.castShadow=false;
 const asp=add(box,lam('#6d6e74'),0,.1,-315.2,100,.12,7);asp.castShadow=false;const fresh=add(box,lam('#33353d'),-1.5,.12,-315.2,24,.13,6.6);fresh.castShadow=false;
 for(const x of[-17,17,-30,30])trees.push([x,0,-290,3.1]);trees.push([-39,0,-306,2.5],[39,0,-305,2.6]);
 const tg=new T.IcosahedronGeometry(1,3);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)),k=1+.13*Math.sin(v.x*7+v.y*5)*Math.cos(v.z*6+v.y*3);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}const n=tg.attributes.normal;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize();n.setXYZ(i,v.x,v.y,v.z)}}
 const leaf=[],trunk=[],gr=['#6f8f4e','#86a35a','#5c7f50','#9aae62'].map(C);for(const[x,y,z,s]of trees){trunk.push([x,0,z,.28,s*1.5,.28,C('#5e4a3e')]);const c=one(gr);leaf.push([x,s*1.9,z,s,s*1.05,s,c],[x+s*.5,s*1.5,z+s*.3,s*.7,s*.66,s*.7,c],[x-s*.5,s*1.6,z-s*.2,s*.72,s*.7,s*.7,c])}
 inst(tg,lam('#fff'),leaf);inst(box,lam('#fff'),trunk);
 // Marta's bakery
 const shop=new T.Group();sc.add(shop);const blue=lam('#1f5a63'),cream=lam('#f3e7d2');
 add(box,lam('#ecd6b4'),0,0,-331,10,11.5,13,shop);const rf=add(roofG,lam('#a4523d'),0,11.5,-331,10.8,5,13.8,shop);
 add(box,blue,0,0,-324.35,9.4,4.5,.5,shop);add(box,cream,0,4.5,-324.3,9.8,.22,.75,shop);
 for(const x of[-2.9,0,2.9]){add(box,cream,x,6.2,-324.48,1.75,2.7,.12,shop);add(box,lam('#33465a'),x,6.38,-324.4,1.35,2.34,.1,shop);add(box,cream,x,6.38,-324.33,.07,2.34,.06,shop);add(box,lam('#5a3b32'),x,5.75,-324.05,1.7,.4,.5,shop);for(let i=0;i<5;i++)add(tg,lam(one(['#e2574c','#f4b8c4','#ffd166'])),x-.66+i*.33,6.24,-323.98,.17,.17,.17,shop)}
 const inside=paint(1400,620,(x,w,h)=>{let g=x.createRadialGradient(560,190,30,640,300,860);g.addColorStop(0,'#fff0bd');g.addColorStop(.4,'#ffc566');g.addColorStop(1,'#c96a24');x.fillStyle=g;x.fillRect(0,0,w,h);
  const loaf=(a,b,s,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,46*s,25*s,0,Math.PI,0);x.lineTo(a+44*s,b+9*s);x.quadraticCurveTo(a,b+15*s,a-44*s,b+9*s);x.fill();x.strokeStyle='#ffe2a6b0';x.lineWidth=4*s;for(const d of[-18,0,18]){x.beginPath();x.moveTo(a+(d-6)*s,b-17*s);x.lineTo(a+(d+6)*s,b-4*s);x.stroke()}};
  for(const y of[150,265,380]){x.fillStyle='#7a3d1a';x.fillRect(790,y+12,570,13);for(let i=0;i<5;i++)loaf(848+i*112,y,1,['#a85a22','#bd6c2b','#94491a'][(i+y)%3])}
  x.strokeStyle='#5c2c14';x.lineWidth=5;for(const a of[300,700]){x.beginPath();x.moveTo(a,0);x.lineTo(a,70);x.stroke();x.fillStyle='#3d6b70';x.beginPath();x.moveTo(a-52,112);x.quadraticCurveTo(a-40,66,a,64);x.quadraticCurveTo(a+40,66,a+52,112);x.fill();x.fillStyle='#fffbe6';x.beginPath();x.ellipse(a,114,44,11,0,0,7);x.fill()}
  // Marta, at the counter
  x.fillStyle='#4a2418';x.beginPath();x.moveTo(385,620);x.bezierCurveTo(380,430,400,345,470,325);x.lineTo(540,325);x.bezierCurveTo(612,345,630,430,626,620);x.fill();x.fillStyle='#8a4a30';x.beginPath();x.roundRect(484,270,42,70,16);x.fill();x.fillStyle='#9c573a';x.beginPath();x.ellipse(505,232,44,55,0,0,7);x.fill();
  x.fillStyle='#2c1712';x.beginPath();x.moveTo(459,236);x.bezierCurveTo(448,150,560,150,552,236);x.bezierCurveTo(540,196,500,190,459,236);x.fill();x.beginPath();x.arc(505,158,24,0,7);x.fill();
  x.fillStyle='#f6ead5';x.beginPath();x.moveTo(462,372);x.lineTo(548,372);x.lineTo(586,620);x.lineTo(424,620);x.fill();x.strokeStyle='#f6ead5';x.lineWidth=11;x.beginPath();x.moveTo(468,376);x.lineTo(480,326);x.moveTo(542,376);x.lineTo(530,326);x.stroke();
  x.strokeStyle='#8a4a30';x.lineWidth=27;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(402,412);x.lineTo(380,505);x.lineTo(470,512);x.moveTo(608,412);x.lineTo(636,505);x.lineTo(548,512);x.stroke();
  x.fillStyle='#6b3416';x.fillRect(0,540,w,80);x.fillStyle='#8f4a20';x.fillRect(0,528,w,16);loaf(510,518,1.35,'#c9762f');for(let i=0;i<5;i++)loaf(60+i*62,519,.75,'#b5662a');for(let i=0;i<9;i++)loaf(720+i*78,519,.85,['#b5662a','#a0551f'][i%2])});
 const glassM=new T.MeshBasicMaterial({map:inside}),pane=add(new T.PlaneGeometry(5.6,2.5),glassM,-1.45,2.1,-324.06,1,1,1,shop);
 for(const[x,y,a,b]of[[-1.45,.78,5.95,.16],[-1.45,3.35,5.95,.14],[-4.34,.8,.16,2.6],[1.42,.8,.16,2.6],[-1.45,.8,.08,2.6]])add(box,cream,x,y,-324.02,a,b,.14,shop);
 const doorM=new T.MeshBasicMaterial({color:'#ffc873'});add(box,cream,3.1,.15,-324.1,1.8,3.2,.12,shop);add(box,lam('#17434b'),3.1,.15,-324,1.5,3.02,.1,shop);add(new T.PlaneGeometry(1.05,1.75),doorM,3.1,2.05,-323.93,1,1,1,shop);add(tg,lam('#e8b84a'),2.55,1.25,-323.88,.06,.06,.06,shop);
 const sign=paint(1200,150,(x,w,h)=>{x.fillStyle='#1f5a63';x.fillRect(0,0,w,h);x.fillStyle='#ffe7b8';x.font='500 108px Lora,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Marta’s Bakery',w/2,h/2+6)});add(new T.PlaneGeometry(6.4,.8),new T.MeshLambertMaterial({map:sign}),0,5.18,-324.42,1,1,1,shop);
 const stripe=paint(512,64,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f6ead5':'#d8503f';x.fillRect(i*32,0,32,h)}});const aw=add(new T.PlaneGeometry(6.4,1.75),lam('#fff',{map:stripe,side:T.DoubleSide}),-1.45,3.42,-323.35,1,1,1,shop);aw.rotation.x=-1.05;
 add(box,lam('#7b4a2d'),-3.4,.16,-322.6,1.5,.75,.6,shop);for(let i=0;i<5;i++)add(tg,lam('#c98240'),-3.95+i*.28,.98,-322.6,.2,.12,.24,shop);
 const works=[],wk=(...a)=>{const o=add(...a);works.push(o);return o};
 const cone=new T.ConeGeometry(.24,.75,16).translate(0,.375,0);for(const[x,z]of[[-9,-312.2],[-10.2,-313],[9.4,-312.4]]){wk(cone,lam('#f26b2a'),x,.22,z);wk(box,lam('#f26b2a'),x,.2,z,.6,.06,.6)}
 for(let i=0;i<2;i++){wk(box,lam('#fff',{map:stripe}),-8.5,.75+i*.45,-317.8+i*.2,2.6,.26,.08)}wk(box,lam('#555'),-9.6,.2,-317.7,.09,1.3,.09);wk(box,lam('#555'),-7.4,.2,-317.7,.09,1.3,.09);
 // a figure behind a counter, in the same hand as Marta
 const bust=(x,dx,o)=>{x.save();x.translate(dx-505,0);x.fillStyle=o.top;x.beginPath();x.moveTo(385,620);x.bezierCurveTo(380,430,400,345,470,325);x.lineTo(540,325);x.bezierCurveTo(612,345,630,430,626,620);x.fill();
  x.fillStyle=o.neck;x.beginPath();x.roundRect(484,270,42,70,16);x.fill();o.behind?.(x);x.fillStyle=o.skin;x.beginPath();x.ellipse(505,232,44,55,0,0,7);x.fill();o.hair(x);o.extra?.(x);
  x.strokeStyle=o.top;x.lineCap='round';x.lineJoin='round';x.lineWidth=40;x.beginPath();x.moveTo(402,410);x.lineTo(378,498);x.moveTo(608,410);x.lineTo(638,498);x.stroke();x.strokeStyle=o.neck;x.lineWidth=26;x.beginPath();x.moveTo(380,504);x.lineTo(462,512);x.moveTo(636,504);x.lineTo(556,512);x.stroke();x.restore()};
 const room=(a,b,c,f)=>paint(1400,620,(x,w,h)=>{const g=x.createRadialGradient(600,170,30,640,300,860);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,w,h);f(x,w,h);x.fillStyle='#5c2f1a';x.fillRect(0,540,w,80);x.fillStyle='#80482a';x.fillRect(0,528,w,16)});
 const gown=(x,a,b,c)=>{x.fillStyle='#6b4630';x.fillRect(a-5,b+120,10,300);x.fillStyle=c;x.beginPath();x.moveTo(a-34,b);x.quadraticCurveTo(a,b+22,a+34,b);x.lineTo(a+26,b+118);x.bezierCurveTo(a+66,b+210,a+88,b+300,a+98,b+372);x.quadraticCurveTo(a,b+396,a-98,b+372);x.bezierCurveTo(a-88,b+300,a-66,b+210,a-26,b+118);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=5;for(const d of[-46,-14,20,52]){x.beginPath();x.moveTo(a+d*.35,b+130);x.quadraticCurveTo(a+d*.8,b+250,a+d*1.2,b+370);x.stroke()}x.fillStyle='#6b4630';x.beginPath();x.ellipse(a,b-14,11,20,0,0,7);x.fill()};
 const wheel=(x,a,b,q)=>{x.strokeStyle='#33262a';x.lineWidth=11;x.beginPath();x.arc(a,b,q,0,7);x.stroke();x.strokeStyle='#33262a90';x.lineWidth=2.5;for(let i=0;i<12;i++){x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(i*.524)*q,b+Math.sin(i*.524)*q);x.stroke()}};
 const bike=(x,a,b,c)=>{wheel(x,a,b,74);wheel(x,a+214,b,74);x.strokeStyle=c;x.lineWidth=13;x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(a+66,b-92);x.lineTo(a+178,b-98);x.lineTo(a+100,b+4);x.closePath();x.moveTo(a+100,b+4);x.lineTo(a+58,b-118);x.moveTo(a+214,b);x.lineTo(a+172,b-130);x.stroke();x.strokeStyle='#33262a';x.lineWidth=12;x.beginPath();x.moveTo(a+36,b-122);x.lineTo(a+82,b-122);x.moveTo(a+172,b-130);x.lineTo(a+206,b-142);x.stroke()};
 const lampS=(x,a,c)=>{x.strokeStyle='#4a2a1c';x.lineWidth=5;x.beginPath();x.moveTo(a,0);x.lineTo(a,62);x.stroke();x.fillStyle=c;x.beginPath();x.moveTo(a-54,106);x.quadraticCurveTo(a,28,a+54,106);x.fill();x.fillStyle='#fffbe6';x.beginPath();x.ellipse(a,107,46,10,0,0,7);x.fill()};
 const NB=[
 {x:-19.5,w:10,wall:'#c98f8a',front:'#6b2f4a',awn:'#6b2f4a',sign:'Ilse Brandt, Dressmaker',art:room('#fff3d2','#f7c58c','#b8654e',(x)=>{lampS(x,560,'#6b2f4a');for(let i=0;i<9;i++){x.fillStyle=['#d8503f','#3d6b70','#f0c24b','#8a5a8c','#e9a5a0','#4a6fa5'][i%6];x.beginPath();x.roundRect(34+i*34,150+(i%3)*14,26,250-(i%3)*14,9);x.fill()}x.fillStyle='#6b3a24';x.fillRect(20,400,330,14);gown(x,880,128,'#fdf3ea');gown(x,1085,128,'#9fc1c9');gown(x,1285,128,'#e9a5a0');
   bust(x,560,{top:'#31456b',skin:'#e8b796',neck:'#d39d7c',hair:x=>{x.fillStyle='#d9d6d6';x.beginPath();x.moveTo(456,240);x.bezierCurveTo(446,150,564,150,554,240);x.bezierCurveTo(540,200,474,194,456,240);x.fill();x.beginPath();x.arc(540,166,27,0,7);x.fill()},extra:x=>{x.strokeStyle='#f0c24b';x.lineWidth=11;x.beginPath();x.moveTo(470,328);x.quadraticCurveTo(462,430,474,520);x.moveTo(540,328);x.quadraticCurveTo(550,400,542,455);x.stroke()}})})},
 {x:10.25,w:10.5,wall:'#e3c9a6',front:'#1d4f7a',awn:'#e08a2e',sign:'Tomas Cycles',art:room('#fff6dc','#ffd28a','#b86a34',(x)=>{lampS(x,470,'#1d4f7a');x.strokeStyle='#4a2a1c';x.lineWidth=6;x.beginPath();x.moveTo(940,0);x.lineTo(940,120);x.moveTo(1130,0);x.lineTo(1130,120);x.stroke();bike(x,870,212,'#d8503f');bike(x,1010,448,'#2f7f86');wheel(x,140,190,86);wheel(x,250,390,70);
   bust(x,560,{top:'#47687a',skin:'#c98e68',neck:'#b1764f',hair:x=>{x.fillStyle='#4b2e22';x.beginPath();x.moveTo(462,232);x.quadraticCurveTo(466,306,505,306);x.quadraticCurveTo(546,306,549,232);x.quadraticCurveTo(536,262,505,258);x.quadraticCurveTo(474,262,462,232);x.fill();x.fillStyle='#d8503f';x.beginPath();x.moveTo(456,212);x.bezierCurveTo(456,150,556,150,555,212);x.fill();x.beginPath();x.roundRect(440,205,92,12,6);x.fill()},extra:x=>{x.fillStyle='#24384a';x.beginPath();x.roundRect(454,410,102,210,12);x.fill();x.strokeStyle='#24384a';x.lineWidth=15;x.beginPath();x.moveTo(464,414);x.lineTo(478,330);x.moveTo(546,414);x.lineTo(532,330);x.stroke()}})})},
 {x:20.25,w:9.5,wall:'#d8d3c4',front:'#2d5a45',awn:'#2d5a45',sign:'Noor’s Books',art:room('#fff0c8','#f5bd72','#9c5230',(x)=>{const cs=['#a83e34','#2f6b70','#e0a83a','#6b3f63','#3f5d8a','#d97a4a','#efe0c4'];const row=(a,b,y)=>{x.fillStyle='#5c2f1a';x.fillRect(a,y,b-a,12);for(let u=a+6;u<b-24;){const w=13+R()*17,h=62+R()*34;x.fillStyle=one(cs);x.fillRect(u,y-h,w,h);u+=w+2}};for(const y of[140,262,384,506]){row(20,390,y);row(770,1380,y)}lampS(x,585,'#2d5a45');
   bust(x,585,{top:'#8c3f35',skin:'#a86f4a',neck:'#8f5a3a',behind:x=>{x.fillStyle='#241512';for(const[a,b,q]of[[452,214,34],[462,176,36],[505,158,42],[548,176,36],[558,214,34],[450,252,28],[560,252,28]]){x.beginPath();x.arc(a,b,q,0,7);x.fill()}},hair:x=>{x.fillStyle='#241512';x.beginPath();x.moveTo(459,226);x.bezierCurveTo(455,160,555,160,551,226);x.quadraticCurveTo(505,180,459,226);x.fill()},extra:x=>{x.strokeStyle='#f4e3b2';x.lineWidth=5;for(const a of[486,525]){x.beginPath();x.arc(a,234,15,0,7);x.stroke()}x.beginPath();x.moveTo(501,234);x.lineTo(510,234);x.stroke();x.fillStyle='#fff6e2';x.beginPath();x.moveTo(425,470);x.lineTo(505,492);x.lineTo(585,470);x.lineTo(585,518);x.lineTo(505,536);x.lineTo(425,518);x.fill()}})})}];
 const plain=(o,g,h)=>{add(box,lam(o.wall),0,0,-331,o.w-.05,h,13,g);add(roofG,lam('#8c4438'),0,h,-331,o.w+.6,4.8,13.8,g);for(const y of h>12?[6.2,9.6]:[6.2])for(const x of[-2.9,0,2.9]){add(box,cream,x,y,-324.48,1.6,2.4,.12,g);add(box,lam('#2b3a52'),x,y+.16,-324.4,1.25,2.08,.1,g);add(box,cream,x,y+.16,-324.33,.07,2.08,.06,g)}};
 const spillT=glowTex(),spills=[],hits=[];const spillAt=(x,z,w=12)=>{const m=add(new T.PlaneGeometry(w,8).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:spillT,color:'#ffb050',transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}),x,.31,z);m.castShadow=m.receiveShadow=false;spills.push(m);return m};
 for(const o of NB){const g=new T.Group();g.position.x=o.x;sc.add(g);plain(o,g,o.w>10?13:o.w>9.8?12.6:11.4);const f=lam(o.front);add(box,f,0,0,-324.35,o.w-.6,4.5,.5,g);add(box,cream,0,4.5,-324.3,o.w-.2,.22,.75,g);
  o.pm=new T.MeshBasicMaterial({map:o.art});add(new T.PlaneGeometry(5.6,2.5),o.pm,-1.35,2.1,-324.06,1,1,1,g);for(const[x,y,a,b]of[[-1.35,.78,5.95,.16],[-1.35,3.35,5.95,.14],[-4.24,.8,.16,2.6],[1.52,.8,.16,2.6]])add(box,cream,x,y,-324.02,a,b,.14,g);
  add(box,cream,3.1,.15,-324.1,1.8,3.2,.12,g);add(box,lam('#2a2430'),3.1,.15,-324,1.5,3.02,.1,g);add(new T.PlaneGeometry(1.05,1.75),new T.MeshBasicMaterial({color:'#ffc873'}),3.1,2.05,-323.93,1,1,1,g);
  const sg=paint(1200,150,(x,w,h)=>{x.fillStyle=o.front;x.fillRect(0,0,w,h);x.fillStyle='#ffe7b8';x.textAlign='center';x.textBaseline='middle';x.font='500 '+(o.sign.length>16?86:104)+'px Lora,Georgia,serif';x.fillText(o.sign,w/2,h/2+6)});add(new T.PlaneGeometry(6.4,.8),lam('#fff',{map:sg,emissive:'#fff',emissiveMap:sg,emissiveIntensity:.25}),0,5.18,-324.42,1,1,1,g);
  const st=paint(512,64,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f6ead5':o.awn;x.fillRect(i*32,0,32,h)}});add(new T.PlaneGeometry(6.4,1.5),lam('#fff',{map:st,side:T.DoubleSide}),-1.35,3.5,-323.4,1,1,1,g).rotation.x=-1.15;
  spillAt(o.x-1.3,-321.5);const hit=new T.Mesh(new T.BoxGeometry(o.w,7,2),new T.MeshBasicMaterial());hit.position.set(o.x,3.5,-324);hit.visible=false;sc.add(hit);hits.push(hit)}
 // the visitor's own door: x = -9.75
 const dg=new T.Group();dg.position.x=-9.75;sc.add(dg);{const i=B.findIndex(b=>Math.abs(b[0]+9.75)<.01&&b[2]===-331);dg.userData.i=i}
 add(box,lam('#e4d3bb'),0,0,-324.42,9.3,4.6,.3,dg);add(box,cream,0,4.6,-324.4,9.5,.2,.5,dg);add(box,lam('#cbbfb0'),0,.15,-323.5,2.9,.18,1.5,dg);add(box,lam('#cbbfb0'),0,.15,-323.9,2.4,.34,.8,dg);
 for(const x of[-1.02,1.02])add(box,cream,x,.45,-324.12,.28,3.2,.4,dg);add(box,cream,0,3.6,-324.1,2.5,.3,.5,dg);
 const hall=paint(520,1120,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffe9b4');g.addColorStop(.6,'#ffc873');g.addColorStop(1,'#d98a45');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#c97b3c';x.beginPath();x.moveTo(0,h);x.lineTo(120,930);x.lineTo(400,930);x.lineTo(w,h);x.fill();x.fillStyle='#f6d596';x.fillRect(120,250,280,680);x.strokeStyle='#b8763d80';x.lineWidth=5;x.strokeRect(120,250,280,680);x.fillStyle='#8a5a3c';x.fillRect(330,360,46,60);
  // someone, standing in their own doorway
  x.fillStyle='#3a3350';x.beginPath();x.moveTo(196,690);x.lineTo(330,690);x.lineTo(326,1068);x.lineTo(274,1068);x.lineTo(264,800);x.lineTo(252,1068);x.lineTo(200,1068);x.fill();x.fillStyle='#2a1d1a';x.beginPath();x.roundRect(188,1056,68,24,10);x.roundRect(270,1056,68,24,10);x.fill();
  x.fillStyle='#b0503f';x.beginPath();x.moveTo(186,720);x.bezierCurveTo(176,520,178,452,234,436);x.lineTo(292,436);x.bezierCurveTo(350,452,350,520,340,720);x.quadraticCurveTo(263,740,186,720);x.fill();x.strokeStyle='#b0503f';x.lineWidth=42;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(200,486);x.lineTo(170,600);x.lineTo(192,700);x.moveTo(326,486);x.lineTo(378,560);x.lineTo(410,470);x.stroke();
  x.fillStyle='#9a6243';x.beginPath();x.arc(194,722,20,0,7);x.arc(412,448,20,0,7);x.fill();x.fillRect(246,396,34,54);x.fillStyle='#ad7350';x.beginPath();x.ellipse(263,360,42,52,0,0,7);x.fill();x.fillStyle='#2f1d18';x.beginPath();x.moveTo(220,370);x.bezierCurveTo(204,284,322,284,306,370);x.bezierCurveTo(298,330,240,322,220,370);x.fill()});
 const hallM=new T.MeshBasicMaterial({map:hall});add(new T.PlaneGeometry(1.8,3.15),hallM,0,2.05,-324.2,1,1,1,dg);const leafD=new T.Group();leafD.position.set(-.88,.5,-324.08);dg.add(leafD);const red=lam('#b23a34');add(box,red,.88,0,0,1.76,3.1,.1,leafD);for(const y of[.25,1.5])for(const x of[.5,1.26])add(box,lam('#9c302c'),x,y,.03,.52,y<1?1:1.25,.08,leafD);add(tg,lam('#e8b84a'),1.6,1.35,.12,.055,.055,.055,leafD);add(box,lam('#e8b84a'),.88,1.32,.09,.3,.07,.03,leafD);
 const fan=new T.MeshBasicMaterial({color:'#ffc873'});for(const x of[-2.9,2.9]){add(box,cream,x,1.3,-324.2,1.7,2.5,.12,dg);add(new T.PlaneGeometry(1.35,2.15),fan,x,2.55,-324.06,1,1,1,dg);add(box,cream,x,1.47,-324.04,.07,2.15,.05,dg);add(box,cream,x,2.5,-324.04,1.35,.07,.05,dg);add(box,lam('#5a3b32'),x,1.02,-323.9,1.7,.36,.45,dg);for(let i=0;i<6;i++)add(tg,lam(one(['#e2574c','#f4b8c4','#fff3df'])),x-.7+i*.28,1.46,-323.82,.16,.16,.16,dg)}
 for(const x of[-1.65,1.65]){add(new T.CylinderGeometry(.28,.2,.5,18).translate(0,.25,0),lam('#a4523d'),x,.33,-323.4,1,1,1,dg);add(tg,lam('#5c7f50'),x,1.25,-323.4,.42,.55,.42,dg)}
 const doorSpill=spillAt(-9.75,-320.8,7);
 const sqLight=new T.PointLight('#ffb870',0,60,1.4);sqLight.position.set(0,7,-309);sc.add(sqLight);
 // Michigan: 400 lights, each standing for about 100 cases
 const mic=new T.BufferGeometry();{const P0=[],P1=[],P2=[],ra=[],rb=[];const sh=n=>{const a=[...Array(n).keys()];for(let i=n-1;i;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},A=sh(400),Bb=sh(220);
  for(let i=0;i<400;i++){P0.push(rr(-420,420),rr(4,14),rr(-760,-330));P1.push((i%25-12)*17,292-(i/25|0)*11.5,-520);P2.push((i%20-9.5)*21,284-(i/20|0)*15,-520);ra.push(A[i]<340?1:0);rb.push(i<220?(Bb[i]<97?1:0):-1)}
  mic.setAttribute('position',new T.Float32BufferAttribute(P0,3));mic.setAttribute('g1',new T.Float32BufferAttribute(P1,3));mic.setAttribute('g2',new T.Float32BufferAttribute(P2,3));mic.setAttribute('ra',new T.Float32BufferAttribute(ra,1));mic.setAttribute('rb',new T.Float32BufferAttribute(rb,1))}
 const XU={map:{value:spillT},px:{value:1},sx:{value:1},on:{value:0},rise:{value:0},turnA:{value:0},sw:{value:0},turnB:{value:0},time:{value:0}};
 const xm=new T.Points(mic,new T.ShaderMaterial({uniforms:XU,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 g1,g2;attribute float ra,rb;uniform float px,sx,on,rise,turnA,sw,turnB,time;varying vec3 c;varying float a;void main(){float k=fract(position.x*.137);float u=smoothstep(k*.45,k*.45+.55,rise);vec3 g=mix(g1,g2,sw);g.x*=sx;vec3 q=mix(position,g,u);q.y+=sin(time*.9+k*30.)*.7;
  vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;float tA=ra*smoothstep(k*.6,k*.6+.4,turnA)*(1.-sw),tB=step(.5,rb)*smoothstep(k*.6,k*.6+.4,turnB);float t=max(tA,tB),kept=mix((1.-ra)*turnA*(1.-sw),step(-.5,rb)*(1.-step(.5,rb))*turnB,sw);
  c=mix(vec3(.72,.82,1.),vec3(1.,.36,.03),t);a=on*mix(1.,step(-.5,rb),sw)*(1.-kept*.68)*(.9+.1*sin(time*2.+k*50.));gl_PointSize=px*(15.+t*9.)*a*mix(1.,1.25,sw)*mix(.18,1.,sx);}`,
  fragmentShader:'uniform sampler2D map;varying vec3 c;varying float a;void main(){float g=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4((c*g*1.6+mix(vec3(1.),c*c,step(c.b,.5)*.75)*pow(g,4.)*.8)*a,1.);\n#include <colorspace_fragment>\n}'}));xm.frustumCulled=false;sc.add(xm);
 // street lamps
 const glow=glowTex(),lampM=new T.MeshBasicMaterial({color:'#fff'});const lamps=[];for(const x of[-34,34,-26.8,27.4])lamps.push([x,-307]);for(const[x,z]of lamps){add(box,lam('#2c333f'),x,.1,z,.13,4.4,.13);add(tg,lampM,x,4.75,z,.27,.32,.27)}
 const spill=add(new T.PlaneGeometry(13,9).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:glow,color:'#ffb050',transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}),-1.4,.3,-321.5);spill.castShadow=spill.receiveShadow=false;
 // steam from the chimney
 add(box,lam('#8c4438'),3,14,-329,1.1,3.4,1.1,shop);const puffs=[...Array(7)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:'#fff',transparent:true,depthWrite:false}));sc.add(s);return s});
 // the 412 businesses; the first is Marta's
 while(marks.length<411)marks.push([rr(-600,600),5,rr(-1000,10)]);marks.sort((a,b)=>Math.hypot(a[0],(a[2]+430)*.8)-Math.hypot(b[0],(b[2]+430)*.8));marks.length=411;marks.unshift([-1.4,4,-321]);
 const mp=new Float32Array(1236),ms=new Float32Array(412);marks.forEach((m,i)=>{mp.set([m[0],m[1]+11,m[2]],i*3);ms[i]=i?R():-1});
 const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));mg.setAttribute('s',new T.BufferAttribute(ms,1));
 const MU={map:{value:glow},px:{value:1},show:{value:0},off:{value:0},person:{value:0},marta:{value:1},time:{value:0}};
 const mm=new T.Points(mg,new T.ShaderMaterial({uniforms:MU,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
  vertexShader:`attribute float s;uniform float px,show,off,person,marta,time;varying vec3 c;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float me=step(s,-.5),r=max(s,0.);
  float on=mix(1.-smoothstep(r-.05,r+.05,off*1.1),marta,me);float pick=step(r,person)*(1.-me);c=mix(vec3(1.,.5,.1),vec3(.75,.93,1.),pick*step(.001,person));
  a=on*smoothstep(r-.1,r+.1,show*1.2)*(.85+.15*sin(time*1.6+r*40.))*(1.+me*.6);gl_PointSize=px*(9.+5200./-m.z)*(1.+me*.7+pick*step(.001,person)*.35)*a;}`,
  fragmentShader:'uniform sampler2D map;varying vec3 c;varying float a;void main(){float g=texture2D(map,gl_PointCoord).a;gl_FragColor=vec4((c*g*1.3+pow(g,4.)*.8)*min(a,1.),1.);\n#include <colorspace_fragment>\n}'}));mm.frustumCulled=false;sc.add(mm);
 // the office
 const off=new T.Group();sc.add(off);const dark=lam('#5b4a48'),wood=lam('#8a5a3c'),metal=lam('#3b3d4a');
 add(box,lam('#6d5448'),0,108.2,316,30,.6,34,off);add(box,lam('#b9a496'),0,113.4,316,30,.6,34,off);add(box,lam('#98867c'),-9.5,108,316,.4,6,34,off);add(box,lam('#98867c'),9.5,108,316,.4,6,34,off);
 for(const x of[-7,-3.2,3.2,7])add(box,metal,x,108.8,300,.16,4.7,.24,off);add(box,metal,0,108.8,300,19,.35,.4,off);add(box,metal,0,113,300,19,.45,.4,off);add(box,lam('#77839a'),0,0,316,34,108.2,34);
 add(box,wood,0,109.55,304.6,3.4,.09,1.5,off);for(const x of[-1.55,1.55])add(box,metal,x,108.8,304.6,.09,.76,1.2,off);
 const list=paint(900,620,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.fillStyle='#1d2745';x.font='500 58px Lora,Georgia,serif';x.fillText('End credit',56,96);x.font='500 210px Lora,Georgia,serif';x.fillText('412',48,300);x.font='400 34px Inter,sans-serif';x.fillText('small businesses',58,356);for(let i=0;i<11;i++){x.fillStyle='#1d274555';x.fillRect(520,64+i*42,130+(i*67)%130,9);x.fillStyle='#d8503f';x.fillRect(800,62+i*42,44,13)}x.fillStyle='#ffb54a';x.beginPath();x.roundRect(56,470,788,96,48);x.fill();x.fillStyle='#1d2745';x.font='600 38px Inter,sans-serif';x.textAlign='center';x.fillText('Approve',450,532)});
 const tab=new T.Group();tab.position.set(.1,109.66,304.75);tab.rotation.x=.62;off.add(tab);add(box,lam('#20222c'),0,0,0,1.08,.035,.76,tab);const scr=new T.Mesh(new T.PlaneGeometry(1,.69).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:list}));scr.position.y=.04;tab.position.y+=.2;tab.add(scr);
 const cyl=new T.CylinderGeometry(1,.85,1,28).translate(0,.5,0);add(cyl,cream,-1.05,109.64,304.7,.1,.2,.1,off);add(cyl,lam('#3a1f14'),-1.05,109.83,304.7,.088,.012,.088,off);
 add(cyl,lam('#d9cfc2'),-4.6,108.8,302,.5,.9,.5,off);for(let i=0;i<13;i++){const l=add(tg,lam('#4d7a55'),-4.6+Math.sin(i*2.4)*.55,110.2+i*.13,302+Math.cos(i*2.4)*.5,.13,.62,.32,off);l.rotation.set(Math.cos(i)*.7,i*2.4,Math.sin(i*2)*.8)}
 add(box,lam('#a8655a'),6.6,109.1,303.4,2.6,.5,1.1,off);add(box,lam('#a8655a'),6.6,109.4,303.9,2.6,.9,.3,off);
 // the letter
 const env=paint(600,400,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle='#cbb9a5';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.beginPath();x.moveTo(0,0);x.lineTo(300,220);x.lineTo(600,0);x.stroke();x.fillStyle='#d8503f';x.beginPath();x.arc(300,212,34,0,7);x.fill()});
 const letter=new T.Mesh(new T.BoxGeometry(1.2,.8,.02),new T.MeshLambertMaterial({map:env,emissive:'#fff',emissiveMap:env,emissiveIntensity:.35}));letter.castShadow=true;sc.add(letter);
 const envN=(()=>{const c=document.createElement('canvas');c.width=900;c.height=600;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();let penned=null;
 function pen(n){if(n===penned)return;penned=n;const c=envN.image,x=c.getContext('2d'),w=900,h=600;x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle='#cbb9a5';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#d8503f';x.fillRect(752,56,92,112);x.strokeStyle='#fffaf0';x.lineWidth=5;x.strokeRect(764,68,68,88);x.fillStyle='#1d2745';x.textAlign='center';x.textBaseline='middle';let s=230;do{x.font=`500 ${s}px Lora,Georgia,serif`;s-=6}while(x.measureText(n).width>770&&s>40);x.fillText(n,450,335);envN.needsUpdate=true}
 const ray=new T.Raycaster(),pt=new T.Vector2();
 function pickDoor(x,y){pt.set(x/W*2-1,1-y/H*2);ray.setFromCamera(pt,cm);hits.forEach(h=>h.visible=true);const h=ray.intersectObjects(hits)[0];hits.forEach(h=>h.visible=false);return h?hits.indexOf(h.object):-1}
 let vw=0,vd=null,open=0,lastCh='';
 let W=0,H=0,mo=1,cold=0,offN=0,per=0;
 function resize(){W=host.clientWidth;H=host.clientHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,small?1.5:1.75));ren.setSize(W,H,false);cm.aspect=W/H;MU.px.value=XU.px.value=H/900*ren.getPixelRatio();XU.sx.value=Math.min(1,W/H*.72)}
 resize();const cA=C('#000'),look=V(0,0,0);
 function render(p,t,S,dt){const ch=S.c,two=S.ch==='consequence';
  if(still)t=0;const k=cam(p,two?CAM2:CAM1),portrait=cl(1.25-W/H,0,.8);cm.position.set(k[0],k[1],k[2]);const inR=two?0:1-ss(2.9,3.3,p);
  if(two){const go=S.visit>=0&&p>2.8&&p<4.2;if(go){const d=DOORS[S.visit];if(!vd||vw<.02)vd=[...d];const m=still?1:1-Math.exp(-dt*2.6);vd=vd.map((v,i)=>v+(d[i]-v)*m)}vw=still?+go:cl(vw+(go?dt:-dt)/1.7);const m=ss(0,1,vw);if(vd&&m){const back=portrait*4.5;for(let i=0;i<6;i++)k[i]+=(vd[i]+(i===2?back:0)-(i===3?3.1*(1-cl(portrait*2)):0)-(i===4?portrait*1.2:0)-k[i])*m;k[6]+=(44-k[6])*m}cm.position.set(k[0],k[1],k[2])}
  if(!still){cm.position.x+=Math.sin(t*.35)*.05*(1+k[1]*.012*(1-inR));cm.position.y+=Math.sin(t*.5)*.035}
  look.set(k[3],k[4],k[5]);cm.fov=k[6]+portrait*(two&&p>4.6&&p<9.4?12:24);cm.lookAt(look);cm.setViewOffset(W,H,0,H*(two?(p>4.6&&p<9.2?.03:.1):p<12.4?.085:.085*(1-ss(12.4,13,p))),W,H);cm.near=k[1]>20&&(two||p>3.4)?1:.1;cm.updateProjectionMatrix();
  const SKY=two?SKY2:SKY1;let i=0;while(i<SKY.length-2&&p>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],f=ss(a[0],b[0],p),L=j=>a[j]+(b[j]-a[j])*f;
  U.top.value.lerpColors(a[1],b[1],f);U.hor.value.lerpColors(a[2],b[2],f);U.sunC.value.lerpColors(a[3],b[3],f);U.sunD.value.set(L(7),L(8),L(9)).normalize();U.lit.value=L(6);U.night.value=two?1-ss(9.6,11.2,p):ss(9.8,12,p);
  sun.color.copy(U.sunC.value);sun.intensity=L(4);hemi.color.copy(U.top.value).lerp(U.hor.value,.55).lerp(cA.set('#fff'),.35);hemi.intensity=L(5)*(1.25+inR*1.1);
  sc.fog.color.copy(U.hor.value);sc.fog.near=two||p>8.6?260:120;sc.fog.far=two||p>8.6?1700:1350;river.material.color.copy(U.hor.value).lerp(U.top.value,.35);
  const wide=k[1]>20||!two&&p<4.4,rad=wide?330:62,c=wide?V(0,0,Math.max(-420,k[2]-240)):V(0,0,-305);sun.target.position.copy(c);sun.position.copy(c).addScaledVector(U.sunD.value,900);
  const s=sun.shadow.camera;if(s.right!==rad){s.left=s.bottom=-rad;s.right=s.top=rad;s.near=100;s.far=1900;s.updateProjectionMatrix()}
  off.visible=!two&&p<3.7;works.forEach(o=>o.visible=!two);if(S.ch!==lastCh){lastCh=S.ch;letter.material.map=letter.material.emissiveMap=two?envN:env;letter.material.needsUpdate=true;mo=ch[1]===1&&two?0:1}sky.position.copy(cm.position);
  // consequences ease towards the visitor's choices
  const e=still?1:1-Math.exp(-dt*2),wantM=ch[1]===1&&(two||p>7.7)?0:1;mo+=(wantM-mo)*e;offN+=((ch[2]===0&&p>10.7?1:0)-offN)*e*.6;per+=((ch[2]===1&&p>10.7?.148:ch[2]===2&&p>10.7?1:0)-per)*e*.6;
  glassM.color.setScalar(.1+.95*mo);glassM.color.b*=1+.5*(1-mo);doorM.color.set('#ffc873').multiplyScalar(.12+.88*mo);
  const dusk=two?1-ss(10.4,12,p):ss(8.9,10,p);sqLight.intensity=two?dusk*95:0;spills.forEach(m=>m.material.opacity=.12+.6*dusk);spill.material.opacity=mo*(.28+.5*dusk);lampM.color.set('#c9c4b8').lerp(cA.set('#ffd9a0'),two?dusk:cl(dusk+1-ss(3,4.8,p)));
  puffs.forEach((q,j)=>{const u=(t*.09+j/7)%1;q.position.set(3+u*2.6+Math.sin(u*5+j)*.3,17.6+u*7,-329);q.scale.setScalar(1.4+u*4.5);q.material.opacity=mo*.5*Math.sin(u*Math.PI)*(two||p>4.3?1:0)});
  MU.show.value=ss(8.75,9.7,p);MU.off.value=offN;MU.person.value=per;MU.marta.value=mo;MU.time.value=t;mm.visible=!two&&p>8.7;xm.visible=two&&p>5&&p<9.7;XU.on.value=ss(5,5.6,p)*(1-ss(9.1,9.65,p));XU.rise.value=ss(5.3,6.4,p);XU.turnA.value=ss(6.8,7.25,p);XU.sw.value=ss(7.72,8,p);XU.turnB.value=ss(8.1,8.55,p);XU.time.value=t;open+=((two&&p>13.65?1:0)-open)*(still?1:1-Math.exp(-dt*1.5));leafD.rotation.y=-open*1.75;doorSpill.material.opacity=open*.9;
  // letter flies ahead of the camera, then lands at the door
  const g=ss(4.85,5.55,p),q=cam(Math.min(5.2,p+.17)),d=V(q[0]-k[0],q[1]-k[1],q[2]-k[2]).normalize();letter.visible=two?p>10.66&&S.asked:p>2.7&&p<8.7;
  const lead=7+ss(3.2,4,p)*3.5,side=Math.sin(p*7)*1.3;letter.position.set(k[0]+d.x*lead+side+.9,k[1]+d.y*lead+.5+Math.sin(p*9+t*.8)*.45,k[2]+d.z*lead).lerp(V(2.2,.42,-323.1),g);
  letter.rotation.set((Math.sin(p*8+t*.7)*.55-.25)*(1-g)-.32*g,Math.sin(p*6+t*.5)*.6*(1-g)-.25*g,Math.sin(p*5+t*.6)*.4*(1-g));letter.scale.setScalar((.35+.65*ss(2.7,3.3,p))*(1-.38*g));
  if(two&&S.asked){pen(S.name);const h=ss(10.66,11.3,p);letter.position.set(k[0]+1.2,k[1]+2.4,k[2]-3).lerp(V(-9.2,.77,-323.6),h);letter.position.y+=Math.sin(h*Math.PI)*.5;letter.rotation.set(-.16*h+(1-h)*.7,(1-h)*1.4,(1-h)*.9);letter.scale.setScalar(.74);letter.rotation.y-=.12*h}
  ren.render(sc,cm)}
 return{render,resize,pickDoor}}
