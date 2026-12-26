// Sono Gianni! — motore: scena, mondo, movimento, camera. La città nasce dai dati OSM in citta.js.
const T=THREE,S=new T.Scene(),C=new T.PerspectiveCamera(60,1,.12,6500),R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),el=R.domElement
el.id='game';document.body.prepend(el)
let QUAL=1,RIDOTTA=false;const QFISSA=new URLSearchParams(location.search).get('q');try{QUAL=+(localStorage.getItem('gianni.qualita')??livelloIniziale())}catch(e){}
if(QFISSA!==null)QUAL=+QFISSA;
function resize(){R.setPixelRatio(Math.min([1,1.5,2,3][QUAL],devicePixelRatio)*AD.scala);R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<.8?74:C.aspect<1.2?66:60;C.updateProjectionMatrix()}
addEventListener('resize',resize);resize()
const sun=new T.DirectionalLight(0xffedcd,2),sky=new T.HemisphereLight(0xfffaff,0xffddb5,1.8)
S.add(sun,sky)
let dusk=false,air=false
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,12,9),cyl=new T.CylinderGeometry(.5,.5,1,12),cone=new T.CylinderGeometry(.1,.5,1,12),mat=new T.MeshLambertMaterial({side:T.DoubleSide}),batch=new Map(),tmp=new T.Object3D()
function box(x,y,z,w,h,d,c,ry=0,g=cube,rz=0){if(g===cube&&(c===0xbd825c||c===0xc08d60||c===0xc79367))g=plank;tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(0,ry,rz);tmp.updateMatrix();if(!batch.has(g))batch.set(g,[]);batch.get(g).push([tmp.matrix.clone(),new T.Color(c)])}
function flush(){for(let [g,a] of batch){const M=g===plank?matLegno:g.userData.mat||mat,LS=g.userData.basso?72:160,cel=new Map();for(let e of a){let m=e[0].elements,k=Math.floor(m[12]/LS)+'_'+Math.floor(m[14]/LS);if(!cel.has(k))cel.set(k,[]);cel.get(k).push(e)}
 for(let l of cel.values()){let m=new T.InstancedMesh(g,M,l.length);l.forEach(([p,c],i)=>{m.setMatrixAt(i,p);m.setColorAt(i,c)});m.castShadow=g.userData.ombra!==false;m.receiveShadow=true;m.computeBoundingSphere();if(g.userData.basso){m.userData.alta=g;m.userData.bassa=g.userData.basso;DT.lod.push(m)}else if(g.userData.vicino||g===erbettaG){m.userData.taglio=g===erbettaG?130:28;DT.lod.push(m)}S.add(m)}}batch.clear()}
const matLegno=matMondo('legno.jpg',.8,[2.5,4.4,8.2])
const plank=cube.clone(),timber=trama("legno.jpg");const wood=0xbd825c,cream=0xfff5dc,green=0x078974
// PRIMA_FILA: ombrelloni animati del capitolo 2. OST: ostacoli circolari [x,z,raggio] (pali, vasi, arredi).
// ombrellone a otto spicchi con volant e stecche
const ombrelloneG=(()=>{const P=[],K=[],n=8,r=1.55,v=new T.Color(0x0d7f63),b=new T.Color(0xf4f1e6),pt=(i,R,y)=>[Math.cos(i*2*Math.PI/n)*R,y,Math.sin(i*2*Math.PI/n)*R],t=(a,b2,c,k)=>{P.push(...a,...b2,...c);for(let i=0;i<3;i++)K.push(k.r,k.g,k.b)}
 for(let i=0;i<n;i++){const k=i%2?b:v,a=pt(i,r,-.18),c=pt(i+1,r,-.18),m1=pt(i,r*.55,.10),m2=pt(i+1,r*.55,.10),o=[0,.34,0];t(o,m2,m1,k);t(m1,m2,c,k);t(m1,c,a,k);for(let j=0;j<4;j++){const L=(u,y)=>[a[0]+(c[0]-a[0])*u,-.18+y,a[2]+(c[2]-a[2])*u],u=j/4,w=(j+1)/4,q=(j+.5)/4;t(L(u,0),L(w,0),L(w,-.12),k);t(L(u,0),L(w,-.12),L(u,-.12),k);t(L(u,-.12),L(w,-.12),L(q,-.2),k)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.computeVertexNormals();g.userData.mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});return g})()
const PRIMA_FILA=[8,13,18],OST=[],MURI=[]   // MURI: muretti dei giardini [x1,z1,x2,z2], fermano il passo
let V=[],K=[]
function tri(a,b,c,k){V.push(...a,...b,...c);let v=new T.Color(k);for(let i=0;i<3;i++)K.push(v.r,v.g,v.b)}
function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
function surface(q,h,k){let u=q.map(([x,z])=>new T.Vector2(x,z)),p=q.map(([x,z])=>[x,h,z]);for(let [a,b,c] of T.ShapeUtils.triangulateShape(u,[]))tri(p[a],p[b],p[c],k)}
// Gli edifici (kind 2) sono divisi in settori di 300 m: il motore scarta quelli fuori dall'inquadratura.
function build(kind){
 const emit=(v,k)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));materialize(g,kind)}
 if(kind==2){let cells=new Map();for(let i=0;i<V.length;i+=9){let key=Math.floor(V[i]/300)+'_'+Math.floor(V[i+2]/300),c=cells.get(key);if(!c)cells.set(key,c=[[],[]]);for(let j=0;j<9;j++){c[0].push(V[i+j]);c[1].push(K[i+j])}}
  for(let [,[v,k]] of cells)emit(v,k)}
 else emit(V,K)
 V=[];K=[]}
const SABBIA=0xffffff   // per lo sguardo d'insieme: spiaggia grigio-beige come sul lungomare vero
quad([-5500,-.05,7500],[7500,-.05,7500],[7500,-.05,-60],[-5500,-.05,-60],0xffffff);build(5)
for(let [q,t] of D.a)if(!['water','beach'].includes(t))surface(q,t=='park'?-.005:inPiazza(q)?.065:t=='green'?.012:-.004,{park:0xffffff,pitch:0xd8f0b8,wood:0xb8c49a,scrub:0xe6dcae}[t]||0xeaf2d4);build(3)
for(let [q,t] of D.a)if((t=='water'&&!inPiazza(q))||t=='beach')surface(q,-.031,t=='water'?0x389fab:SABBIA)
const edge=D.coast
function shore(x){let i=edge.findIndex(a=>a[0]>x),[a,b]=edge[i-1],[c,d]=edge[i];return b+(x-a)*(d-b)/(c-a)}
for(let i=1;i<edge.length;i++){let [x,z]=edge[i-1],[u,v]=edge[i];for(let [l,r,k] of [[-6000,-36,0x208ab2],[-36,-9,0x26b5c5],[-9,-.6,0x77daca],[-.6,0,0xd8d8d2],[0,7,0x9a958c],[7,71,SABBIA]])quad([x,-.02,z+l],[u,-.02,v+l],[u,-.02,v+r],[x,-.02,z+r],k)}
build(0);let roads=[],SC=[];
// griglia delle strade: serve a interrompere i marciapiedi agli incroci
const LARG={primary:10,secondary:8,residential:6.5,service:4,footway:1.8,path:1.4,pedestrian:5,cycleway:2.6,river:32,stream:5,rail:4,track:3},GRI=new Map()
for(let [q,t] of D.r)if(t!='river')for(let j=1;j<q.length;j++){let [a,b]=q[j-1],[c,d]=q[j],s=[a,b,c-a,d-b,(LARG[t]||6)/2,q];for(let X=Math.floor((Math.min(a,c)-9)/40);X<=Math.floor((Math.max(a,c)+9)/40);X++)for(let Z=Math.floor((Math.min(b,d)-9)/40);Z<=Math.floor((Math.max(b,d)+9)/40);Z++){let k=X+'_'+Z;(GRI.get(k)||GRI.set(k,[]).get(k)).push(s)}}
function incrocio(X,Z,q,m,soloVie){for(let [a,b,u,v,w,p] of GRI.get(Math.floor(X/40)+'_'+Math.floor(Z/40))||[]){if(p===q||soloVie&&w<1.5)continue;let t=Math.max(0,Math.min(1,((X-a)*u+(Z-b)*v)/(u*u+v*v||1)));if(Math.hypot(X-a-u*t,Z-b-v*t)<w+m)return true}return false}
const SCACCHI=/Nazionale|Kennedy|Galilei|Alvaro|Preti|Fermi|Croce|Matteotti|Orrico|Mancini|Mazzini|Pucci/
for(let [q,t,n] of D.r){
 let w=({primary:10,secondary:8,residential:6.5,service:4,footway:1.8,path:1.4,pedestrian:5,cycleway:2.6,river:32,stream:5,rail:4,track:3})[t]||6
 let k=['river','stream'].includes(t)?0x4ab4c3:t=='cycleway'?0xffb49a:t=='rail'?0x6a635c:w<4||t=='pedestrian'?0xf2dcc0:0xffffff
 for(let j=1;j<q.length;j++){
 let [x,z]=q[j-1],[u,v]=q[j],dx=u-x,dz=v-z,L=Math.hypot(dx,dz);if(!L)continue
 if(n)roads.push([x,z,dx,dz,L,n])
 function strip(width,y,col,o=0){let p=(a,b)=>[x+(dx*a-dz*(o+b))/L,y,z+(dz*a+dx*(o+b))/L];let h=width/2;quad(p(-.1,h),p(L+.1,h),p(L+.1,-h),p(-.1,-h),col)}
 if(['residential','secondary','tertiary','unclassified'].includes(t)&&L>1)for(let side of [-1,1]){
  let np=Math.max(1,Math.round(L/1.2)),P=(f,o)=>[x+(dx*f-dz*o*side)/L,z+(dz*f+dx*o*side)/L],i0=-1,sc=/Guarasci/.test(n)||SCACCHI.test(n)
  for(let i=0;i<=np;i++){let ok=false;if(i<np){let [X,Z]=P((i+.5)*L/np,w/2+.8);ok=!incrocio(X,Z,q,.75,true)}
   if(ok&&i0<0)i0=i;if(!ok&&i0>=0){let A=i0*L/np,B=i*L/np,a0=w/2,a1=w/2+1.6,y=.085,p=(f,o,h)=>{let [X,Z]=P(f,o);return [X,h,Z]},R=sc?RT.strada:RT.lastre
    const Q=(a,b,c,d,k)=>{let uv=v=>[v[0]/(sc?.92:3.2),v[2]/(sc?.92:3.2)],o=side>0?[a,b,c,a,c,d]:[a,c,b,a,d,c];for(let i=0;i<6;i+=3)R.tri(o[i],o[i+1],o[i+2],uv(o[i]),uv(o[i+1]),uv(o[i+2]),k)}
    Q(p(A,a0+.14,y),p(B,a0+.14,y),p(B,a1,y),p(A,a1,y),[1,1,1])
    let K=RT.piani,ch=[.62,.60,.56],q4=(a,b,c,d,k)=>side>0?K.quad(a,b,c,d,0,0,1,1,k):K.quad(b,a,d,c,0,0,1,1,k);q4(p(A,a0,y+.012),p(B,a0,y+.012),p(B,a0+.15,y+.012),p(A,a0+.15,y+.012),ch);q4(p(B,a0,y+.012),p(A,a0,y+.012),p(A,a0,-.02),p(B,a0,-.02),[.42,.41,.38]);i0=-1}}}
 if(t!='cycleway'&&t!='rail'&&!['river','stream'].includes(t)&&(w<4||t=='pedestrian')){let h=w/2,p=(a,b)=>[x+(dx*a-dz*b)/L,.036,z+(dz*a+dx*b)/L],A=p(-.1,h),B=p(L+.1,h),E=p(L+.1,-h),F=p(-.1,-h),uv=v=>[v[0]/3.2,v[2]/3.2];RT.lastre.tri(A,B,E,uv(A),uv(B),uv(E),[1.06,1.03,.98]);RT.lastre.tri(A,E,F,uv(A),uv(E),uv(F),[1.06,1.03,.98])}
 else strip(w,t=='stream'||t=='river'?-.01:w<4||t=='pedestrian'?.036:t=='service'?.026:.03,k)
 if(['primary','secondary','tertiary'].includes(t)||t=='rail')for(let s of [-1,1])strip(.12,.041,0xffffff,s*(t=='rail'?.74:w/2-.28))
 if(['primary','secondary'].includes(t))for(let f=2;f<L-2;f+=7){let p=(a,b)=>[x+(dx*a-dz*b)/L,.042,z+(dz*a+dx*b)/L];quad(p(f,.06),p(f+3,.06),p(f+3,-.06),p(f,-.06),0xffffff)}
 }}
build(1)
// intonaci visti in paese: bianco, crema, giallo chiaro, rosa salmone (stesse colonne dell'atlante delle facciate)
let blocks=[],palette=[0xf1ede4,0xf2e3bd,0xeed58c,0xe9b79e]
for(let [q,hh,ll,id] of D.b){
 let X=q.map(a=>a[0]),Z=q.map(a=>a[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Z),d=Math.max(...Z)
 let h=Math.min(60,parseFloat(hh)||3.1*parseFloat(ll)||((b-a)*(d-c)<72?3:6.4+3*(id%3)))
 if(id=="108536178"){h=6;blocks.push([a,b,c,d,q]);surface(q,h,0xcfc8ba);for(let j=0;j<q.length;j++){let [x,z]=q[j],[u,v]=q[(j+1)%q.length];quad([x,-.1,z],[u,-.1,v],[u,h,v],[x,h,z],0xe9cf9a)}}
 else if(PIAZZA.corpi.includes(id)){}
 else{blocks.push([a,b,c,d,q]);casaVera(q,h,id)}
}
build(2)

for(let s of [-1,1]){
 box(6.6*s,1.53,-5.5,8,3.06,11,0xf2e5cf)
 box(6.65*s,1.65,.02,6.8,1.94,.09,0x30414b)
 for(let j=0;j<6;j++)box(s*(3.45+j*1.25),1.64,.1,.07,2,.1,cream)
 for(let j=0;j<5;j++)box(s*6.6,.18+j*.16,.23,7.6,.1,.12,wood)
 for(let j=0;j<3;j++)box(s*(3+j*3.6),.61,.3,.16,1.22,.16,cream)
 box(s*2.52,1.5,0,.24,3,.32,wood);box(s*2.18,2.52,0,.15,1.22,.18,wood,0,cube,-s*.75)
 box(s*2.78,.27,.87,.62,.54,.62,0xde7241,0,cyl)
 for(let i=0;i<13;i++)box(s*2.78,1,.87,.11,1.52,.11,0x42633a,i*2.4,ball,i*.073)
}
for(let s of [-1,1]){
 for(let j=0;j<4;j++){let z=-1.3-j*2.7;box(0,2.81,z,5.1,.19,.16,wood);box(s*2.4,1.44,z,.18,2.88,.18,wood)}
 for(let j=0;j<7;j++){box(s*(3.25+j*1.06),2.72,.21,.97,.18,.57,cream);box(s*(3.25+j*1.06),2.6,.47,.97,.15,.06,j%2?cream:0x85694d)}
 for(let j=0;j<14;j++)box(s*2.8,1.21,.86,.065,1.32,.15,j%2?0x687a42:0x354c29,j*2.4,cone,j*.077)
 for(let j=0;j<5;j++){let x=s*(4+j*1.45);box(x,3.48,-1,.055,.62,.06,0x443425);box(x,3.17,-1,.23,.23,.23,cream,0,ball)}
 box(s*3.86,1.52,.32,1.44,.82,.08,wood);box(s*3.86,1.52,.38,1.35,.76,.05,cream)
 for(let j=0;j<7;j++)box(s*3.86,1.8-j*.09,.414,j%2?1.12:.9,.025,.02,0x65554a)
}
for(let s of [-1,1]){box(6.6*s,.55,-11.06,8,1.1,.1,wood);box(6.6*s,1.12,-11.2,8.1,.07,.42,0xc79367);box(6.6*s,1.85,-11.03,7.2,1.3,.06,0x30414b);for(let j=0;j<8;j++)box(s*(3.1+j*1.0),2.72,-11.55,.98,.06,1.1,j%2?cream:green,0,cube)}
box(0,3.15,-5.5,21.6,.32,11.5,cream);box(0,2.94,-.02,5.3,.24,.31,wood)
for(let i=0;i<7;i++)box(0,3.44+i*.205,0,5.2,.166,.14,wood)
for(let i=0;i<135;i++)box(0,.044,4-i*.265,4.9,.05,.255,i%2?0xc08d60:0xc79367)

function sign(txt,x,y,z,w,h){let a=document.createElement('canvas');a.width=1024;a.height=160;let g=a.getContext('2d');g.fillStyle='white';g.font='600 135px sans-serif';g.textAlign='center';g.fillText(txt,512,130,1000);let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(a),transparent:true,toneMapped:false}));m.position.set(x,y,z);S.add(m)}
sign('ARMONIA',0,4.19,.1,4.44,1.04);sign('STABILIMENTO BALNEARE',0,3.58,.1,4.45,.32);sign('4',2.4,4.59,.1,1.6,.24)
box(1.93,.62,.9,.72,1.24,.12,wood);box(1.93,.65,.98,.63,1.06,.04,0x273c38);sign('BAR',1.93,.9,1.02,.52,.21)
for(let x=-32;x<34;x+=5)if(Math.abs(x)>3)for(let z=-20;z>-61;z-=5){
 if(z==-20&&PRIMA_FILA.includes(x))continue;OST.push([x,z,.22])
 box(x,1.1,z,.06,2.2,.06,cream,0,cyl);box(x,2.28,z,1,1,1,0xffffff,0,ombrelloneG)
 for(let s of [-1,1]){box(x+s,.3,z,.82,.1,1.92,cream);box(x+s,.36,z,.74,.05,1.87,green)}
}
for(let x=-220;x<950;x+=22){if(Math.abs(x)<8)continue;let z=7-x*.051;OST.push([x,z,.25]);box(x,2.4,z,.11,4.8,.11,0x39505c);box(x,4.8,z,.55,.55,.55,cream,0,ball)}
details();chiudiCitta();flush()
// vasi e pilastri dell'ingresso
for(let s of [-1,1])OST.push([s*2.78,.87,.42],[s*2.52,0,.25])
const hero=new T.Group();S.add(hero)
function part(x,y,z,w,h,d,c,g=ball,parent=hero){let m=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
let limbs=[],skin=0xc47a52
part(0,1.15,0,.62,.83,.4,0x203047);part(0,1.68,0,.48,.54,.48,skin);part(0,1.85,.04,.52,.33,.51,0x382620);part(0,1.72,.16,.44,.28,.21,0x382620)
part(0,1.1,.18,.42,.55,.21,0xe66b33,cube)
for(let s of [-1,1]){let leg=new T.Group(),arm=new T.Group();hero.add(leg,arm);leg.position.set(.13*s,.86,0);arm.position.set(.31*s,1.37,0);limbs.push(leg,arm);part(0,-.38,0,.21,.78,.23,0x334a60,cube,leg);part(0,-.77,-.05,.23,.15,.36,cream,cube,leg);part(0,-.29,0,.16,.69,.19,skin,ball,arm);part(0,-.09,0,.21,.33,.25,0x203047,ball,arm)}
let shadow=new T.Mesh(new T.CircleGeometry(.49,24),new T.MeshBasicMaterial({color:0x372521,transparent:true,opacity:.27}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.09;hero.add(shadow)
let first=false,x=0,z=10,yaw=0,keys={},phase=0,drag=null,tilt=.17
// Stato di gioco. t = tempo di gioco (fermo in pausa). mode: walk | bici | cine. lock>0 blocca i comandi.
const G={t:0,paused:true,mode:'walk',lock:0,free:false,gara:false,cam:null,ticks:new Set(),zone:null,moving:false,running:false,pose:null,dyn:[],fps:60}
const inp={jx:0,jy:0,run:false}
function blocked(X,Z){
 if(G.zone)return G.zone(X,Z)
 if(X< -390||X>3140||Z>3250||Z<shore(X)||Math.abs(X)>2.17&&Math.abs(X)<10.9&&Z> -11.2&&Z<.42)return true
 for(let [a,b,c,d,q] of blocks){if(X<a||X>b||Z<c||Z>d)continue
 let inside=false;for(let i=0,j=q.length-1;i<q.length;j=i++){let [u,v]=q[i],[r,s]=q[j];if((v>Z)!=(s>Z)&&X<(r-u)*(Z-v)/(s-v)+u)inside=!inside}if(inside)return true}return false}
// urto = edifici + ostacoli fissi (OST) + ostacoli dinamici (G.dyn: personaggi, bici, tavoli)
function urto(X,Z){
 if(blocked(X,Z))return true
 if(!G.zone)for(let [a,b,r] of OST)if((X-a)*(X-a)+(Z-b)*(Z-b)<(r+.28)*(r+.28))return true
 if(!G.zone)for(let [a,b,c,d] of MURI){if(X<Math.min(a,c)-.5||X>Math.max(a,c)+.5||Z<Math.min(b,d)-.5||Z>Math.max(b,d)+.5)continue;let u=c-a,v=d-b,t=Math.max(0,Math.min(1,((X-a)*u+(Z-b)*v)/(u*u+v*v||1)));if(Math.hypot(X-a-u*t,Z-b-v*t)<.38)return true}
 for(let o of G.dyn){let a=o.x!==undefined?o.x:o.g.position.x,b=o.z!==undefined?o.z:o.g.position.z,r=(o.r||.3)+.28;if(o.g&&!o.g.visible)continue;if((X-a)*(X-a)+(Z-b)*(Z-b)<r*r)return true}
 return false}
function go(a,b,t=0){if(!G.free)return;sposta(a,b,t);panel.close()}
function sposta(a,b,t=yaw){first=false;if(!G.zone){a=Math.max(-380,Math.min(3130,a));b=Math.max(shore(a)+2,Math.min(3240,b))}
 for(let r=0;r<100;r+=1)for(let k=0;k<16;k++){let X=a+r*Math.cos(k*.393),Z=b+r*Math.sin(k*.393);if(!urto(X,Z)){x=X;z=Z;yaw=t;tilt=.17;hero.rotation.y=t;hero.position.set(x,.055,z);camSalto=true;return}}}
// ---------- comandi ----------
const azioni={}
addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(k==' '||k.startsWith('arrow'))e.preventDefault();if(e.repeat)return;keys[k]=1;if(azioni[k])azioni[k](e)})
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);addEventListener('blur',()=>keys={})
el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch(_){};drag=[e.clientX,e.clientY,e.pointerId]};el.onlostpointercapture=()=>drag=null
el.onpointermove=e=>{if(!drag||e.pointerId!==drag[2]||G.mode!='walk'||G.cam)return;yaw-=(e.clientX-drag[0])*.006;tilt=Math.min(.62,Math.max(-.13,tilt+(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY,e.pointerId]}
{// joystick analogico: spinto a fondo fa correre
 let id=null,R0=52
 const set=e=>{let b=joy.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,l=Math.hypot(dx,dy)||1,m=Math.min(l,R0);inp.jx=dx/l*m/R0;inp.jy=dy/l*m/R0;knob.style.transform=`translate(${inp.jx*R0}px,${inp.jy*R0}px)`}
 joy.onpointerdown=e=>{id=e.pointerId;try{joy.setPointerCapture(id)}catch(_){};set(e)};joy.onpointermove=e=>{if(e.pointerId===id)set(e)}
 joy.onlostpointercapture=joy.onpointerup=()=>{id=null;inp.jx=inp.jy=0;knob.style.transform=''}
 bCorri.onclick=()=>{inp.run=!inp.run;bCorri.setAttribute('aria-pressed',inp.run)}
 addEventListener('touchstart',()=>document.body.classList.add('touch'),{once:true,passive:true})
 if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch')}
// ---------- mappa ----------
function atlas(){
 keys={};mapNote.textContent=G.free?'Tocca la mappa per spostarti. Mare in basso, nord ↗.':'In modalità storia la mappa mostra solo dove sei e dove devi andare: niente teletrasporto.'
 mapVai.hidden=!G.free;panel.showModal()
 let g=map.getContext('2d');g.fillStyle='#efe6d4';g.fillRect(0,0,1000,1000)
 // in storia la mappa stringe sul quartiere
 const k=G.free?3.6:.62,ox=G.free?-400:-270,oz=G.free?3350:330
 const X=a=>(a-ox)/k,Y=b=>(oz-b)/k
 function path(q,c,w){g.beginPath();for(let [a,b] of q)g.lineTo(X(a),Y(b));if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}}
 for(let [q,t] of D.a)path(q,t=='water'?'#65c5d9':t=='beach'?'#f0d7a3':'#bccfa7')
 path([...edge,[4800,-500],[-1200,-500]],'#65c5d9')
 for(let [q] of D.b)path(q,'#ac795d')
 for(let [q,t] of D.r)path(q,['river','stream'].includes(t)?'#54b3c9':t=='rail'?'#923c38':'#536676',(t=='river'?9:t=='primary'?3:1.45)*(G.free?1:t=='footway'?1.2:4))
 g.font='bold 23px sans-serif';g.lineWidth=5;g.strokeStyle='white';g.fillStyle='#102333'
 let nomi=G.free?[[0,-119,'Lido Armonia'],[60,480,'Corso Aldo Moro'],[750,58,'Lungomare'],[2010,1140,'Fiume Noce']]:[[-28,-22,'Lido Armonia'],[26,62,'Via Cilea'],[-140,214,'Via Guarasci'],[66,118,'Piazza Stella Maris'],[120,22,'Lungomare']]
 for(let [a,b,n] of nomi){g.strokeText(n,X(a),Y(b));g.fillText(n,X(a),Y(b))}
 if(meta.on){g.beginPath();g.arc(X(meta.x),Y(meta.z),16,0,7);g.fillStyle='#ffcf32';g.fill();g.stroke();g.strokeStyle='#102333';g.lineWidth=3;g.stroke()}
 g.beginPath();g.arc(X(x),Y(z),12,0,7);g.lineWidth=5;g.strokeStyle='white';g.stroke();g.fillStyle='#ef4228';g.fill()
 let lat=(39.910044+(.8278*x+.561*z)/111035).toFixed(6),lon=(15.767055+(-.561*x+.8278*z)/85500).toFixed(6)
 gps.textContent=G.zone?'':'Posizione indicativa · '+lat+', '+lon;google.href='https://www.google.com/maps/search/?api=1&query='+lat+','+lon;google.hidden=!!G.zone}
map.onclick=e=>{if(!G.free)return;let b=map.getBoundingClientRect();go((e.clientX-b.left)/b.width*3600-400,3350-(e.clientY-b.top)/b.height*3600)}
function locate(){let best=45,name='Tortora Marina'
 if(G.zone)name=G.zoneNome||''
 else{for(let [a,b,u,v,L,n] of roads){let t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/L/L)),d=Math.hypot(x-a-u*t,z-b-v*t);if(d<best){best=d;name=n}}
 if(x>12&&x<138&&z>20&&z<198&&best>6)name='Piazza Stella Maris';if(z<shore(x)+54)name='Spiaggia';if(Math.abs(x)<19&&z<12)name='Lido Armonia'}
 loc.textContent=name;loc.hidden=!name}
setInterval(locate,500)
// ---------- meta (obiettivo), punti di interazione ----------
const meta={on:false,x:0,z:0,g:new T.Group()}
{let m=new T.MeshBasicMaterial({color:0xffcf32,transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide})
 let col=new T.Mesh(new T.CylinderGeometry(.9,.9,7,24,1,true),m);col.position.y=3.5
 let ring=new T.Mesh(new T.RingGeometry(.9,1.25,32),new T.MeshBasicMaterial({color:0xffcf32,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.12
 meta.g.add(col,ring);meta.g.visible=false;S.add(meta.g)}
function setMeta(a,b,raggio=1){meta.on=a!==undefined&&a!==null;meta.g.visible=meta.on;if(meta.on){meta.x=a;meta.z=b;meta.g.position.set(a,0,b);meta.g.scale.set(raggio,1,raggio)}}
const hots=new Set()
let hotOra=null
function azione(){if(hotOra&&!G.lock&&!G.paused){let h=hotOra;hotOra=null;bAzione.hidden=true;if(h.una)hots.delete(h);h.fn()}}
bAzione.onclick=azione;azioni.e=azioni.enter=azione
// ---------- ciclo ----------
let pin=new T.Mesh(new T.SphereGeometry(7),new T.MeshBasicMaterial({color:0xff4024}));S.add(pin);const updateSky=panorama();let last=performance.now(),camSalto=true
const camP=new T.Vector3(),camL=new T.Vector3(),v3=new T.Vector3()
function tetto(px,py,pz){return Math.abs(px)<11.3&&pz> -11.7&&pz<1&&py>2.42&&py<4.6}
function passo(dt){
 G.t+=dt
 let libero=G.mode=='walk'&&!G.lock
 let f=0,r=0,run=false
 if(libero){f=(keys.w||keys.arrowup||0)-(keys.s||keys.arrowdown||0)-inp.jy;r=(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0)+inp.jx
  let m=Math.hypot(f,r);run=!!keys.shift||inp.run||Math.hypot(inp.jx,inp.jy)>.92;if(m>1){f/=m;r/=m}
  if(!G.cam)yaw+=((keys.q||0)-(keys.e||0))*dt*2}
 let u=Math.sin(yaw),v=Math.cos(yaw),m=Math.hypot(f,r)
 G.moving=m>.12;G.running=G.moving&&run
 if(G.moving){let sp=dt*(air?95:run?(G.velCorsa||6.8):2.8)*(G.lento||1),dx=(r*v-f*u)*sp,dz=(-r*u-f*v)*sp
  if(!urto(x+dx,z))x+=dx;if(!urto(x,z+dz))z+=dz
  let ty=Math.atan2(-dx,-dz),d=((ty-hero.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;hero.rotation.y+=d*Math.min(1,dt*14)}
 if(G.mode=='walk')hero.position.set(x,G.zone?G.zoneY||.055:.055,z)
 for(let fn of G.ticks)fn(dt)
 // interazioni
 if(libero){let best=null,bd=1e9
  for(let h of hots){let d=Math.hypot(x-h.x,z-h.z);if(d<h.r&&d<bd){best=h;bd=d}}
  if(best&&best.auto){hots.delete(best);best.fn()}
  else if(best!==hotOra){hotOra=best;bAzione.hidden=!best;if(best)bAzione.textContent=best.etichetta+(document.body.classList.contains('touch')?'':' (E)')}}
 else if(hotOra){hotOra=null;bAzione.hidden=true}
 if(meta.on){meta.g.rotation.y+=dt;meta.g.children[0].material.opacity=.26+.1*Math.sin(G.t*4)}
 aiuto.style.visibility=libero&&G.t<aiutoFino?'visible':'hidden'
 animaGianni(dt)
 camera(dt)}
function camera(dt){
 let u=Math.sin(yaw),v=Math.cos(yaw),k=12
 hero.visible=!air&&!G.nascosto;pin.visible=air;pin.position.set(x,16,z)
 if(G.cam){camP.copy(G.cam.p);camL.copy(G.cam.l);k=G.cam.k||3.5;if(G.cam.cut){G.cam.cut=false;camSalto=true}}
 else{
  let hx=hero.position.x,hz=hero.position.z,dist=air?290:4.6
  if(!air)for(let t=.65;t<dist;t+=.28){let a=hx+u*t,b=hz+v*t;if(!G.zone&&b<shore(a))continue;if(blocked(a,b)){dist=t-.2;break}}
  let cy=air?295:1.6+tilt*dist,sotto=tetto(hx,2.5,hz)
  if(!air&&(sotto||tetto(hx+u*dist,cy,hz+v*dist)))cy=Math.min(cy,2.38)   // la camera non attraversa la tettoia
  if(!air&&dist<1.15)hero.visible=false
  camP.set(hx+u*dist,cy,hz+v*dist);camL.set(hx,air?0:1.23,hz)
  if(first&&!air){hero.visible=false;camP.set(hx,1.72,hz);camL.set(hx-u,1.72-tilt,hz-v);k=40}}
 if(camSalto){C.position.copy(camP);C.userData.l=camL.clone();camSalto=false}
 let a=1-Math.exp(-k*dt);C.position.lerp(camP,a);(C.userData.l||(C.userData.l=camL.clone())).lerp(camL,a);C.lookAt(C.userData.l)
 // freccia dell'obiettivo
 if(meta.on){let dx=meta.x-hero.position.x,dz=meta.z-hero.position.z,d=Math.hypot(dx,dz);C.getWorldDirection(v3);let ang=Math.atan2(dx,dz)-Math.atan2(v3.x,v3.z)
  freccia.style.transform='rotate('+(-ang*180/Math.PI-90)+'deg)';freccia.hidden=false;objDist.textContent=(d>3?Math.round(d)+' m':'')+(G.objExtra||'')}
 else{freccia.hidden=true;objDist.textContent=''}}
let quadri=0,tFps=performance.now(),aiutoFino=25,lenti=0
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.07,(now-last)/1000);last=now
 quadri++;if(now-tFps>1000){G.fps=quadri*1000/(now-tFps);quadri=0;tFps=now}
 // se il dispositivo fatica per alcuni secondi, la qualità scende da sola di un gradino
 if(quadri==0&&!G.paused&&!G.senzaDisegno&&typeof AUTO!='undefined'&&!AUTO&&QFISSA===null){adatta(G.fps);lenti=G.fps<21&&AD.scala<=.62?lenti+1:0;RIDOTTA=AD.scala<.8;if(lenti>=5&&QUAL>0){lenti=0;SALVA.imp.qualita=QUAL-1;applica();if(typeof avvisa=='function')avvisa('Grafica alleggerita per mantenere il gioco fluido (si cambia in Impostazioni).',3.5)}}
 if(!G.paused&&!panel.open&&!document.hidden&&!G.senzaDisegno)passo(dt)
 if(G.senzaDisegno)return
 updateSky(dt);post.disegna(dt)}
