// Personaggi e biciclette. Gianni usa il modello Meshy (ossa mixamorig); il resto del cast è
// modellato in 3D per procedura sulle tavole di riferimento: PROVVISORIO finché l'autore non autorizza nuovi modelli.
let cast=[],tale=[]
const A={},attori=[],bici=[]
const Y3=new T.Vector3(0,1,0),_pq=new T.Quaternion(),_wq=new T.Quaternion(),_qq=new T.Quaternion()
const _pa=new T.Vector3(),_pb=new T.Vector3(),_pe=new T.Vector3(),_v1=new T.Vector3(),_v2=new T.Vector3(),_ax=new T.Vector3(),_t1=new T.Vector3(),_t2=new T.Vector3()
function ruotaMondo(o,q){o.parent.getWorldQuaternion(_pq);o.getWorldQuaternion(_wq);o.quaternion.copy(_pq.invert()).multiply(q).multiply(_wq);o.updateMatrixWorld(true)}
// Cinematica inversa a due segmenti (spalla-gomito-mano, anca-ginocchio-piede) in coordinate mondo.
function ik2(a,b,e,tgt,pole){
 a.getWorldPosition(_pa);b.getWorldPosition(_pb);e.getWorldPosition(_pe)
 let la=_pa.distanceTo(_pb),lb=_pb.distanceTo(_pe),d=Math.max(Math.abs(la-lb)+.002,Math.min(la+lb-.002,_pa.distanceTo(tgt)))
 let K=Math.acos(Math.max(-1,Math.min(1,(la*la+lb*lb-d*d)/(2*la*lb))))
 _v1.subVectors(_pa,_pb).normalize();_v2.subVectors(_pe,_pb).normalize()
 let cur=Math.acos(Math.max(-1,Math.min(1,_v1.dot(_v2))));_ax.crossVectors(_v1,_v2)
 if(_ax.lengthSq()<1e-6)_ax.crossVectors(_v1,pole);_ax.normalize()
 ruotaMondo(b,_qq.setFromAxisAngle(_ax,K-cur));e.getWorldPosition(_pe)
 _v1.subVectors(_pe,_pa).normalize();_v2.subVectors(tgt,_pa).normalize();ruotaMondo(a,_qq.setFromUnitVectors(_v1,_v2))
 b.getWorldPosition(_pb);_t1.subVectors(_pb,_pa);_t1.addScaledVector(_v2,-_t1.dot(_v2));_t2.copy(pole).addScaledVector(_v2,-pole.dot(_v2))
 if(_t1.lengthSq()>1e-6&&_t2.lengthSq()>1e-6){let ang=Math.atan2(_ax.crossVectors(_t1,_t2).dot(_v2),_t1.dot(_t2));ruotaMondo(a,_qq.setFromAxisAngle(_v2,ang))}}
const matC={};function mc(c){return matC[c]||(matC[c]=new T.MeshLambertMaterial({color:c}))}
const geoC={};function capsula(r,len){let k=r+'_'+len;if(!geoC[k]){let g=new T.CapsuleGeometry(r,Math.max(.001,len-2*r),4,10);g.translate(0,-len/2,0);geoC[k]=g}return geoC[k]}
const sfera=new T.SphereGeometry(.5,18,14)
function pezzo(geo,m,par,px,py,pz,sx=1,sy=1,sz=1){let o=new T.Mesh(geo,typeof m=='number'?mc(m):m);o.position.set(px,py,pz);o.scale.set(sx,sy,sz);o.castShadow=true;par.add(o);return o}
function grp(par,px=0,py=0,pz=0){let o=new T.Group();o.position.set(px,py,pz);par.add(o);return o}
function tubo(par,a,b,r,m){let o=new T.Mesh(cyl,typeof m=='number'?mc(m):m),d=new T.Vector3().subVectors(b,a);o.scale.set(r*2,d.length(),r*2);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(Y3,d.normalize());o.castShadow=true;par.add(o);return o}
const P3=(a,b,c)=>new T.Vector3(a,b,c)
// ---------------- Gianni ----------------
const gianni={pronto:false,ossa:{},azioni:{},attiva:null,model:null,hipY:1}
async function actors(){
 const loader=new GLTFLoader()
 const [base,anim]=await Promise.all([loader.loadAsync('personaggi/gianni.glb'),fetch('personaggi/animazioni.json').then(r=>r.json())])
 let model=base.scene;model.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(model,true),scale=1.78/(bounds.max.y-bounds.min.y)
 model.scale.multiplyScalar(scale);model.position.y-=bounds.min.y*scale;model.rotation.y=Math.PI
 model.traverse(o=>{if(o.isMesh){voltoGianni(o.material);o.castShadow=true;o.frustumCulled=false;if(o.material.map)o.material.map.anisotropy=4}})
 gianni.model=model;gianni.baseY=model.position.y
 for(let n of ['Hips','Spine','Spine1','Spine2','Neck','Head','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'])gianni.ossa[n]=model.getObjectByName('mixamorig'+n)
 const mixer=gianni.mixer=new T.AnimationMixer(model),clips={}
 for(let nome in anim){let tr=[]
  for(let [osso,tipo,t,v] of anim[nome]){
   if(tipo=='translation'){if(/Hips/.test(osso))for(let j=3;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]};tr.push(new T.VectorKeyframeTrack(osso+'.position',t,v))}
   else tr.push(new T.QuaternionKeyframeTrack(osso+'.quaternion',t,v))}
  clips[nome]=new T.AnimationClip(nome,-1,tr)}
 // Posa di riposo: media delle rotazioni della camminata (braccia lungo i fianchi, gambe unite) + respiro.
 {let tr=[]
  for(let [osso,tipo,t,v] of anim.Walking){let n=tipo=='translation'?3:4,m=new Array(n).fill(0),c=v.length/n
   for(let j=0;j<c;j++){let s=1;if(n==4){let d=0;for(let k=0;k<4;k++)d+=v[k]*v[j*4+k];if(d<0)s=-1}for(let k=0;k<n;k++)m[k]+=s*v[j*n+k]}
   if(n==4){let l=Math.hypot(...m);m=m.map(a=>a/l)}else m=m.map(a=>a/c)
   let m2=m.slice();m2[0]+=n==3?1e-4:2e-3;if(n==4){let l=Math.hypot(...m2);m2=m2.map(a=>a/l)}
   // il mixer riscrive un osso solo se il valore cambia: una variazione impercettibile ripristina la posa a ogni fotogramma
   tr.push(n==3?new T.VectorKeyframeTrack(osso+'.position',[0,1.3,2.6],[...m,...m2,...m]):new T.QuaternionKeyframeTrack(osso+'.quaternion',[0,1.3,2.6],[...m,...m2,...m]))}
  clips.Riposo=new T.AnimationClip('Riposo',-1,tr)}
 for(let n in clips)gianni.azioni[n]=mixer.clipAction(clips[n])
 hero.children.forEach(o=>o.visible=o===shadow);hero.add(model);shadow.visible=false
 gianni.attiva=gianni.azioni.Riposo.play();mixer.update(0);model.updateMatrixWorld(true)
 gianni.hipY=gianni.ossa.Hips.getWorldPosition(new T.Vector3()).y-hero.position.y
 gianni.pronto=true;document.body.dataset.gianni='ready'
}
const _hr=new T.Vector3(),_hu=new T.Vector3(),_hf=new T.Vector3()
function mano(lato,lx,ly,lz,px,py,pz){ // porta una mano di Gianni in un punto (coordinate dell'eroe)
 const o=gianni.ossa,L=lato<0?'Left':'Right';hero.updateMatrixWorld(true)
 _t1.set(lx,ly,lz);hero.localToWorld(_t1);const tg=_t1.clone(),pole=new T.Vector3(px,py,pz).transformDirection(hero.matrixWorld)
 ik2(o[L+'Arm'],o[L+'ForeArm'],o[L+'Hand'],tg,pole)}
function animaGianni(dt){
 if(gianni.volto){let t=G.t,ap=gianni.parla?Math.max(0,.45+.55*Math.sin(t*16)*Math.sin(t*4.9)):0,e=G.pose=='esulta';gianni.volto.value.set((t+1.3)%4.1<.13?1:0,ap,e||gianni.parla?.8:.2,e?.8:G.gara?-.9:.1)}
 if(!gianni.pronto){limbs.forEach((m,i)=>m.rotation.x=G.moving?Math.sin(G.t*10)*.52*([1,-1,-1,1][i]):0);return}
 const az=gianni.azioni,inSella=G.pose=='bici'||G.pose=='seduto'
 let vuole=inSella?az.Riposo:G.animForza?az[G.animForza]:G.running?az.Running:G.moving?az.Walking:az.Riposo
 if(vuole!==gianni.attiva){gianni.attiva.fadeOut(.18);gianni.attiva=vuole.reset().fadeIn(.18).play()}
 az.Walking.timeScale=1.42;az.Running.timeScale=1.3
 gianni.mixer.update(dt)
 const o=gianni.ossa,m=gianni.model,t=G.t
 m.position.set(0,gianni.baseY,0);m.rotation.x=0
 if(gianni.attiva===az.Riposo&&!inSella){o.Spine1.rotateX(Math.sin(t*1.7)*.014);o.Head.rotateY(Math.sin(t*.43)*.1);o.LeftArm.rotateX(Math.sin(t*1.7)*.02);o.RightArm.rotateX(-Math.sin(t*1.7)*.02)}
 const p=G.pose
 if(p=='telefono')mano(1,.13,1.6,-.1,.9,-.7,.2)
 else if(p=='indica')mano(1,.2,1.42,-.85,.6,-.8,.1)
 else if(p=='esulta'){let w=Math.sin(t*9)*.08;mano(1,.34+w,2.08,-.05,.9,-.2,.3);mano(-1,-.34+w,2.08,-.05,-.9,-.2,.3)}
 else if(p=='vassoio'){mano(1,.17,1.12,-.42,.8,-.6,.2);mano(-1,-.17,1.12,-.42,-.8,-.6,.2)}
 else if(p=='abbraccio')mano(1,.6,1.46,.06,.3,-.9,.4)
 else if(p=='ferma'){mano(1,.3,1.25,-.6,.7,-.7,.1);mano(-1,-.3,1.25,-.6,-.7,-.7,.1)}
 else if(p=='bici'&&G.bici)inSellaGianni(G.bici)}
function inSellaGianni(b){
 const o=gianni.ossa,m=gianni.model
 hero.position.copy(b.g.position);hero.rotation.y=b.g.rotation.y;hero.rotation.z=b.inc.rotation.z
 m.position.set(0,gianni.baseY+(b.sella.y*b.k+.075-gianni.hipY),b.sella.z*b.k-.02);hero.updateMatrixWorld(true)
 _hr.set(1,0,0).transformDirection(hero.matrixWorld);_hu.set(0,1,0).transformDirection(hero.matrixWorld);_hf.set(0,0,-1).transformDirection(hero.matrixWorld)
 const pieg=b.sprint?1.2:.95
 ruotaMondo(o.Spine,_qq.setFromAxisAngle(_hr,-pieg*.5));ruotaMondo(o.Spine1,_qq.setFromAxisAngle(_hr,-pieg*.3));ruotaMondo(o.Spine2,_qq.setFromAxisAngle(_hr,-pieg*.2));ruotaMondo(o.Neck,_qq.setFromAxisAngle(_hr,pieg*.55))
 pedala({arms:[[o.LeftArm,o.LeftForeArm,o.LeftHand],[o.RightArm,o.RightForeArm,o.RightHand]],legs:[[o.LeftUpLeg,o.LeftLeg,o.LeftFoot],[o.RightUpLeg,o.RightLeg,o.RightFoot]]},b,.1)}
// mani sulle manopole, piedi sui pedali
function pedala(rig,b,alza=.07){
 b.g.updateMatrixWorld(true)
 _hr.set(1,0,0).transformDirection(b.g.matrixWorld);_hu.set(0,1,0);_hf.set(0,0,-1).transformDirection(b.g.matrixWorld)
 for(let i=0;i<2;i++){let s=i?1:-1
  let tg=(i?b.pedR:b.pedL).getWorldPosition(new T.Vector3()).addScaledVector(_hu,alza),pole=_hf.clone().addScaledVector(_hr,s*.3).addScaledVector(_hu,.25)
  ik2(...rig.legs[i],tg,pole)
  tg=(i?b.gripR:b.gripL).getWorldPosition(new T.Vector3()).addScaledVector(_hu,.05).addScaledVector(_hf,-.07);pole=_hu.clone().multiplyScalar(-1).addScaledVector(_hr,s*.7).addScaledVector(_hf,-.2)
  ik2(...rig.arms[i],tg,pole)}}
// ---------------- Cast 3D ricavato dalle tavole ----------------
// strumenti/corpi.py trasforma ogni figura delle tavole in un corpo 3D (sezioni della sagoma + tavola proiettata).
// Qui i corpi vengono legati a uno scheletro semplice, lo stesso che muove camminata, gesti e pedalata.
const CORPI={};let corpiPronti=Promise.all([fetch('personaggi/cast/corpi.json').then(r=>r.json()),fetch('personaggi/cast/corpi.bin').then(r=>r.arrayBuffer())]).then(([ms,buf])=>{for(let m of ms){m.buf=buf;CORPI[m.id]=m}})
function geoCorpo(m){if(m.geo)return m.geo
 const n=m.nv,q=new Int16Array(m.buf,m.o,n*3),u=new Uint16Array(m.buf,m.o+n*6,n*2),j=new Uint8Array(m.buf,m.o+m.oj,n*4),w=new Uint8Array(m.buf,m.o+m.oj+n*4,n*4),p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=q[i]/17500
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2,true));g.setAttribute('skinIndex',new T.BufferAttribute(j,4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4,true))
 g.setIndex(new T.BufferAttribute(new Uint16Array(m.buf,m.o+m.oi,m.ni),1));g.computeVertexNormals()
 // normali mediate fra i vertici doppi delle cuciture
 const N=g.attributes.normal,map=new Map();for(let i=0;i<n;i++){let k=q[i*3]+'_'+q[i*3+1]+'_'+q[i*3+2],e=map.get(k);if(!e)map.set(k,e=[0,0,0,[]]);e[0]+=N.getX(i);e[1]+=N.getY(i);e[2]+=N.getZ(i);e[3].push(i)}
 for(let e of map.values()){let l=Math.hypot(e[0],e[1],e[2])||1;for(let i of e[3])N.setXYZ(i,e[0]/l,e[1]/l,e[2]/l)}
 m.map=new T.TextureLoader().load('personaggi/cast/'+m.id+'.jpg');m.map.colorSpace=T.SRGBColorSpace;m.map.anisotropy=8
 return m.geo=g}
// Volto vivo: palpebre, bocca, sopracciglia e sorriso deformano la tavola nel punto giusto (coordinate uv di occhi e bocca).
function matVolto(m,o){
 const mt=new T.MeshLambertMaterial({map:m.map,side:T.FrontSide}),e=m.eyes,u=mt.userData.u={uE:{value:new T.Vector4(...e[0],...e[1])},uM:{value:new T.Vector2(...m.mouth)},uP:{value:new T.Vector3(m.px[0],m.px[1],m.ed)},uX:{value:new T.Vector4(0,0,0,0)},uT:{value:o.tinta||0},uG:{value:o.sole?1:0}}
 mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u)
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform vec4 uE,uX;uniform vec2 uM;uniform vec3 uP;uniform float uT,uG;
vec2 inOcchi(vec2 p,vec2 c){return (p-c)/uP.xy/uP.z;}
vec3 ruotaTinta(vec3 c,float a){float s=sin(a),k=cos(a);vec3 w=vec3(.577);return max(vec3(0.),c*k+cross(w,c)*s+w*dot(w,c)*(1.-k));}`).replace('#include <map_fragment>',`
vec2 tu=vMapUv;vec2 oa=inOcchi(tu,uE.xy),ob=inOcchi(tu,uE.zw),bo=inOcchi(tu,uM);
// sopracciglia (uX.w): inclinazione ; sorriso (uX.z): angoli della bocca
float fa=exp(-pow(length((oa-vec2(0.,.30))/vec2(.42,.17)),4.)),fb=exp(-pow(length((ob-vec2(0.,.30))/vec2(.42,.17)),4.));
tu.y-=uX.w*uP.y*uP.z*.20*(fa*clamp(oa.x+.35,0.,1.)*-1.+fb*clamp(.35-ob.x,0.,1.)*-1.)*-1.;
float fm=exp(-pow(length(bo/vec2(.62,.42)),4.));tu.y-=uX.z*uP.y*uP.z*.20*fm*(bo.x*bo.x*3.2-.12);
// parlato (uX.y): il mento scende, si apre la bocca
float giu=smoothstep(.02,-.10,bo.y)*exp(-pow(length((bo+vec2(0.,.35))/vec2(.75,.62)),4.));tu.y+=uX.y*uP.y*uP.z*.17*giu;
vec4 sampledDiffuseColor=texture2D(map,tu);
float ap=uX.y*.13;vec2 bq=(bo+vec2(0.,ap*.55+.01))/vec2(.24,max(ap,.001));float dentro=(1.-smoothstep(.7,1.05,length(bq)))*step(.02,uX.y);
sampledDiffuseColor.rgb=mix(sampledDiffuseColor.rgb,mix(vec3(.05,.012,.01),vec3(.55,.5,.45),smoothstep(.25,.5,bq.y)*step(length(bq),.8)),dentro);
// battito di ciglia (uX.x): pelle presa sotto l'occhio
for(int i=0;i<2;i++){vec2 q=i==0?oa:ob;vec2 c=i==0?uE.xy:uE.zw;float d=length(q/vec2(.27,.135));float pal=(1.-smoothstep(.75,1.,d))*step(.12-q.y,uX.x*.27);
 vec3 pelle=texture2D(map,c+vec2(q.x*.7,-.27)*uP.xy*uP.z).rgb*.93;sampledDiffuseColor.rgb=mix(sampledDiffuseColor.rgb,pelle*(1.-.45*smoothstep(.10,.0,abs(q.y+.10))),pal);}
if(uT!=0.){vec3 c=sampledDiffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),sat=(mx-mn)/(mx+.001);float pelle=step(c.g,c.r)*step(c.b,c.g)*smoothstep(.3,.45,sat)*(1.-smoothstep(.9,.97,sat))*smoothstep(1.25,1.6,c.r/(c.g+.001))*smoothstep(.02,.05,mx);sampledDiffuseColor.rgb=mix(ruotaTinta(c,uT),c,pelle);}
if(uG>.5){float l=min(length(max(abs(oa-vec2(0.,-.04))-vec2(.20,.10),0.)),length(max(abs(ob-vec2(0.,-.04))-vec2(.20,.10),0.)));float pn=step(abs(oa.y-.05),.035)*step(-1.1,oa.x)*step(ob.x,1.1);float g=max(1.-smoothstep(.13,.16,l),pn);sampledDiffuseColor.rgb=mix(sampledDiffuseColor.rgb,vec3(.012,.012,.016)+.10*smoothstep(-.2,.25,oa.y+oa.x*.15),g);}
diffuseColor*=sampledDiffuseColor;`)}
 mt.customProgramCacheKey=()=>'volto';return mt}
// Volto di Gianni: palpebre e bocca nelle coordinate a riposo del suo modello
function voltoGianni(mt){const u=gianni.volto={value:new T.Vector4()}
 mt.onBeforeCompile=sh=>{sh.uniforms.uX=u
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform vec4 uX;').replace('#include <begin_vertex>',`#include <begin_vertex>
vR=position;float fr=step(0.,position.z)*step(.79,position.y)*step(abs(position.x),.045);transformed.y-=fr*uX.y*.0042*smoothstep(.8315,.826,position.y);
transformed.y+=fr*uX.w*.0022*smoothstep(.876,.882,position.y)*smoothstep(.900,.886,position.y);transformed.y+=fr*uX.z*.0022*smoothstep(.004,.013,abs(position.x))*smoothstep(.018,.012,abs(position.x))*smoothstep(.007,.0,abs(position.y-.831));`)
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;uniform vec4 uX;').replace('#include <map_fragment>',`#include <map_fragment>
if(vR.z>0.&&vR.y>.8){vec2 a=(vR.xy-vec2(-.0197,.8742))/vec2(.0072,.0036),b=(vR.xy-vec2(.0180,.8745))/vec2(.0072,.0036);
for(int i=0;i<2;i++){vec2 q=i==0?a:b;float pal=(1.-smoothstep(.8,1.05,length(q)))*step(1.-q.y,uX.x*2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.225,.14)*(1.-.5*smoothstep(.35,.0,abs(q.y+.75))),pal);}
vec2 m=(vR.xy-vec2(-.0008,.8302-uX.y*.0014))/vec2(.0085,.0001+.0030*uX.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.012,.01),(1.-smoothstep(.7,1.05,length(m)))*step(.05,uX.y));}`)};mt.needsUpdate=true}
const ASPETTO={}
const UMORI={neutro:[0,0,1],felice:[.8,.35,1],sorpreso:[-.1,.8,1.2],arrabbiato:[-.8,-1,.85],triste:[-1,.7,.9],furbo:[.6,-.55,.8],serio:[-.35,-.4,.95]} // sorriso, sopracciglia, apertura occhi
class Figura{
 constructor(id,o,h=1.75,nome=''){
  o=o||{};Object.assign(this,{id,o,h,nome,stato:'fermo',fase:0,seed:Math.random()*9,parla:false,umore:[...UMORI.neutro],vuole:UMORI.neutro,coda:null,solido:true,r:.3,hy:.93})
  this.g=new T.Group();const corpo=this.corpo=grp(this.g);this.k=h/1.75;corpo.scale.setScalar(this.k)
  const hips=this.hips=grp(corpo,0,.93,0),spine=this.spine=grp(hips);this.testa=grp(spine,0,.56,0);this.arms=[];this.legs=[]
  for(let s of [-1,1]){let sh=grp(spine,s*.21,.47,0),el=grp(sh,0,-.28,0),ha=grp(el,0,-.25,0);this.arms.push([sh,el,ha])}
  for(let s of [-1,1]){let lg=grp(hips,s*.1,0,0),kn=grp(lg,0,-.44,0),ft=grp(kn,0,-.42,0);this.legs.push([lg,kn,ft])}
  S.add(this.g);attori.push(this);corpiPronti.then(()=>this.monta())}
 monta(){
  const m=CORPI[this.o.base||this.id];if(!m)return;const geo=geoCorpo(m),J=k=>m.j[k];this.hy=m.hip;this.hips.position.set(0,m.hip,0)
  this.testa.position.set(m.head[0],m.head[1]-m.hip,m.head[2])
  const catena=(a,k,oy)=>{let p=[0,oy,0];for(let i=0;i<3;i++){let q=J(k+i);a[i].position.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]);p=q}}
  catena(this.arms[0],3,m.hip);catena(this.arms[1],6,m.hip);catena(this.legs[0],9,m.hip);catena(this.legs[1],12,m.hip)
  const ossa=[this.hips,this.spine,this.testa,...this.arms[0],...this.arms[1],...this.legs[0],...this.legs[1]]
  for(let o of ossa)o.rotation.set(0,0,0);this.corpo.rotation.set(0,0,0)
  // matrici di riposo: posizioni assolute nel sistema del corpo (nessuna rotazione a riposo)
  const inv=ossa.map(o=>{let x=0,y=0,z=0;for(let p=o;p!==this.corpo;p=p.parent){x+=p.position.x;y+=p.position.y;z+=p.position.z}return new T.Matrix4().makeTranslation(-x,-y,-z)})
  this.mat=matVolto(m,this.o);const me=this.mesh=new T.SkinnedMesh(geo,this.mat);me.castShadow=me.receiveShadow=true;me.boundingSphere=new T.Sphere(new T.Vector3(0,.9,0),1.6);this.corpo.add(me)
  me.bind(new T.Skeleton(ossa,inv),new T.Matrix4());me.bindMode='attached'}
 metti(x,z,rot){this.g.position.set(x,.055,z);if(rot!==undefined)this.g.rotation.y=rot;this.g.visible=true;this.coda=null;if(this.stato=='cammina'||this.stato=='corre')this.stato='fermo';return this}
 via(){this.g.visible=false;this.coda=null;this.sella=null;return this}
 guarda(x,z){this.g.rotation.y=Math.atan2(-(x-this.g.position.x),-(z-this.g.position.z));return this}
 fai(stato){this.stato=stato;return this}
 mood(u){this.vuole=UMORI[u]||UMORI.neutro;return this}
 // cammina lungo una lista di punti; la promessa si chiude all'arrivo
 vai(punti,vel=1.5,stato){if(typeof punti[0]=='number')punti=[punti];return new Promise(ok=>{this.coda={punti:punti.slice(),vel,ok};this.stato=stato||(vel>3?'corre':'cammina')})}
 agg(dt){
  const g=this.g;if(!g.visible)return
  const t=G.t+this.seed,[aL,aR]=this.arms,[lL,lR]=this.legs,k=this.k
  if(this.coda){let c=this.coda,[tx,tz]=c.punti[0],dx=tx-g.position.x,dz=tz-g.position.z,d=Math.hypot(dx,dz),st=c.vel*dt
   if(d<=st){g.position.x=tx;g.position.z=tz;c.punti.shift();if(!c.punti.length){this.coda=null;if(this.stato=='cammina'||this.stato=='corre')this.stato='fermo';c.ok()}}
   else{g.position.x+=dx/d*st;g.position.z+=dz/d*st;let ty=Math.atan2(-dx,-dz),e=((ty-g.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;g.rotation.y+=e*Math.min(1,dt*10)}
   this.fase+=st/(.36*k*(this.stato=='corre'?1.7:1))}
  for(let a of [aL,aR,lL,lR])for(let o of a)o.rotation.set(0,0,0)
  this.spine.rotation.set(Math.sin(t*1.6)*.012,0,0);this.hips.position.set(0,this.hy,0);this.hips.rotation.set(0,0,0);this.corpo.rotation.set(0,0,0);this.corpo.position.set(0,0,0);this.testa.rotation.set(0,0,0)
  aL[1].rotation.x=aR[1].rotation.x=.12
  const s=this.stato,ph=this.fase
  if(s=='cammina'||s=='corre'){let A=s=='corre'?.95:.52,B=s=='corre'?1.5:.85
   lL[0].rotation.x=Math.sin(ph)*A;lR[0].rotation.x=-Math.sin(ph)*A
   lL[1].rotation.x=-(.1+B*Math.max(0,Math.cos(ph)));lR[1].rotation.x=-(.1+B*Math.max(0,-Math.cos(ph)))
   aL[0].rotation.x=-Math.sin(ph)*A*.8;aR[0].rotation.x=Math.sin(ph)*A*.8;aL[1].rotation.x=aR[1].rotation.x=s=='corre'?1.4:.3
   this.hips.position.y=this.hy-.025*Math.abs(Math.sin(ph));this.spine.rotation.x=s=='corre'?-.2:-.04;this.spine.rotation.y=Math.sin(ph)*.08}
  else if(s=='esulta'){let w=Math.sin(t*9);aL[0].rotation.set(2.8,0,-.3-w*.15);aR[0].rotation.set(2.8,0,.3-w*.15);this.hips.position.y=this.hy+Math.abs(Math.sin(t*7))*.07}
  else if(s=='applaude'){let w=.12*Math.sin(t*16);aL[0].rotation.set(1.05,0,.42+w);aR[0].rotation.set(1.05,0,-.42-w);aL[1].rotation.x=aR[1].rotation.x=1.1}
  else if(s=='indica'){aR[0].rotation.set(1.5,0,.1);aR[1].rotation.x=.05}
  else if(s=='saluta'){aR[0].rotation.set(0,0,2.6+Math.sin(t*8)*.25);aR[1].rotation.z=.4}
  else if(s=='telefono'){aR[0].rotation.set(.75,0,.25);aR[1].rotation.x=2.35}
  else if(s=='mani_alte'){aL[0].rotation.set(0,0,-2.6);aR[0].rotation.set(0,0,2.6)}
  else if(s=='fianchi'){aL[0].rotation.z=-.55;aR[0].rotation.z=.55;aL[1].rotation.set(.3,0,1.5);aR[1].rotation.set(.3,0,-1.5)}
  else if(s=='racchetta'){aR[0].rotation.set(.9+.5*Math.sin(t*5),0,.3);aR[1].rotation.x=.9;lL[0].rotation.x=.15;lR[0].rotation.x=-.15;lL[1].rotation.x=lR[1].rotation.x=-.25;this.hips.position.y=this.hy-.03}
  else if(s=='seduto'){for(let l of [lL,lR]){l[0].rotation.x=1.5;l[1].rotation.x=-1.5}this.hips.position.y=.5;aL[1].rotation.x=aR[1].rotation.x=.9}
  else if(s=='steso'){this.corpo.rotation.x=-1.5;this.corpo.position.y=.22*k;aL[0].rotation.set(2.7,0,-.5);aR[0].rotation.set(2.7,0,.5);lL[0].rotation.x=.1;lR[0].rotation.x=-.15}
  else if(s=='scivola'){this.corpo.rotation.x=1.15;this.corpo.position.y=.1;aL[0].rotation.set(-1.9,0,-.8);aR[0].rotation.set(-2.1,0,.8);lL[0].rotation.x=1.2;lR[0].rotation.x=.7}
  else if(s=='bici'&&this.sella){let b=this.sella;g.position.copy(b.g.position);g.rotation.y=b.g.rotation.y;g.rotation.z=b.inc.rotation.z
   this.hips.position.set(0,(b.sella.y*b.k+.07)/k,(b.sella.z*b.k+.02)/k);this.spine.rotation.x=-.5;this.testa.rotation.x=.42
   for(let l of [lL,lR])l[1].rotation.x=-.3;aL[1].rotation.x=aR[1].rotation.x=.3;g.updateMatrixWorld(true);pedala(this,b)}
  else if(this.parla){aR[0].rotation.set(.55+.18*Math.sin(t*5),0,.1);aR[1].rotation.x=1.25+.25*Math.sin(t*7.3)}
  if(s!='bici')g.rotation.z=0
  // volto: battito di ciglia, sopracciglia, sorriso, parlato
  for(let i=0;i<3;i++)this.umore[i]+=(this.vuole[i]-this.umore[i])*Math.min(1,dt*9)
  if(this.mat){let ap=this.parla?Math.max(0,.45+.55*Math.sin(t*17)*Math.sin(t*5.3)):0;if(this.vuole===UMORI.sorpreso)ap=Math.max(ap,.75);const [sor,sop,occ]=this.umore,c=t%3.7
   this.mat.userData.u.uX.value.set(c<.14?1:Math.max(0,1-occ)*1.1,ap,sor,sop)}
  if(s=='fermo'||s=='applaude'||this.parla){this.testa.rotation.y=Math.sin(t*.47)*.16;this.testa.rotation.z=Math.sin(t*.31)*.03;this.hips.position.x=Math.sin(t*.5)*.012}else this.hips.position.x=0
  if(this.parla)this.testa.rotation.x=Math.sin(t*6)*.04}}
// ---------------- Biciclette ----------------
class Bici{
 constructor({col=0xc22a1c,k=1,cestino,stella,nastro,mtb,nome}={}){
  Object.assign(this,{k,nome,vel:0,solido:true,r:.5})
  const g=this.g=new T.Group(),inc=this.inc=grp(g),u=grp(inc);u.scale.setScalar(k);this.u=u
  const tel=mc(col),nero=mc(0x16181b),arg=mc(0xb9c0c6),Rr=.34
  this.sella=P3(0,.93,.27)
  const bb=P3(0,.3,.09),post=P3(0,.84,.25),testaS=P3(0,.92,-.34),testaG=P3(0,.7,-.39),retro=P3(0,Rr,.52)
  tubo(u,bb,P3(0,.9,.265),.02,tel);tubo(u,post,testaS,.02,tel);tubo(u,bb,testaG,.024,tel)
  for(let s of [-1,1]){tubo(u,bb.clone().setX(s*.03),retro.clone().setX(s*.05),.012,tel);tubo(u,P3(s*.02,.8,.24),retro.clone().setX(s*.05),.011,tel)}
  pezzo(cube,nero,u,0,.94,.28,.13,.045,.27);tubo(u,testaG,P3(0,.98,-.325),.026,tel)
  const ruota=par=>{let w=grp(par);let t=new T.Mesh(new T.TorusGeometry(Rr-.03,mtb?.04:.028,8,26),nero);t.rotation.y=Math.PI/2;t.castShadow=true;w.add(t)
   let c=new T.Mesh(new T.TorusGeometry(Rr-.065,.008,5,22),arg);c.rotation.y=Math.PI/2;w.add(c)
   for(let i=0;i<5;i++){let sp=new T.Mesh(cyl,arg);sp.scale.set(.006,(Rr-.07)*2,.006);sp.rotation.x=i*Math.PI/5;w.add(sp)}
   pezzo(cyl,arg,w,0,0,0,.05,.08,.05).rotation.z=Math.PI/2;return w}
  this.rp=ruota(u);this.rp.position.copy(retro)
  const sterzo=grp(u,0,.99,-.33);sterzo.rotation.x=.25;const gira=this.gira=grp(sterzo)
  for(let s of [-1,1])tubo(gira,P3(s*.05,-.08,0),P3(s*.05,-.675,0),.013,tel)
  tubo(gira,P3(-.05,-.08,0),P3(.05,-.08,0),.014,tel);tubo(gira,P3(0,-.1,0),P3(0,.09,0),.016,arg);tubo(gira,P3(-.29,.09,.02),P3(.29,.09,.02),.013,arg)
  for(let s of [-1,1])tubo(gira,P3(s*.2,.09,.02),P3(s*.3,.09,.02),.019,nero)
  this.ra=ruota(gira);this.ra.position.set(0,-.675,0)
  this.gripL=grp(gira,-.25,.1,.02);this.gripR=grp(gira,.25,.1,.02)
  const ped=this.ped=grp(u,bb.x,bb.y,bb.z);pezzo(cyl,arg,ped,0,0,0,.17,.02,.17).rotation.z=Math.PI/2
  tubo(ped,P3(-.07,0,0),P3(-.07,.165,0),.011,arg);tubo(ped,P3(.07,0,0),P3(.07,-.165,0),.011,arg)
  this.pedL=grp(ped,-.13,.165,0);this.pedR=grp(ped,.13,-.165,0)
  this.pl=pezzo(cube,nero,this.pedL,0,0,0,.1,.022,.085);this.pr=pezzo(cube,nero,this.pedR,0,0,0,.1,.022,.085)
  // segni di riconoscimento
  if(cestino){let c=mc(0xc9a36a);pezzo(cube,c,gira,0,-.02,-.2,.3,.02,.22);for(let s of [-1,1]){pezzo(cube,c,gira,s*.15,.08,-.2,.015,.2,.22);pezzo(cube,c,gira,0,.08,-.2+s*.11,.3,.2,.015)}}
  if(stella){let sh=new T.Shape();for(let i=0;i<10;i++){let r=i%2?.022:.05,a=i*Math.PI/5;sh[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
   let st=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false}),new T.MeshLambertMaterial({color:0xffd21f,emissive:0x8a6a00}));st.position.set(.13,.155,.03);st.rotation.x=-.5;gira.add(st);pezzo(sfera,0xd9d9d9,gira,.13,.115,.03,.05,.035,.05)}
  if(nastro){this.nastri=[];for(let s of [-1,1])for(let i=0;i<3;i++){let n=pezzo(cube,0xffdd1f,gira,s*(.3+.004*i),.02,.02+(i-1)*.012,.012,.16,.004);n.geometry=nastroGeo;this.nastri.push(n)}}
  if(mtb)pezzo(cube,0x16181b,u,0,.62,-.02,.03,.1,.34)
  this.lucchetto=null
  S.add(g);bici.push(this)}
 metti(x,z,rot=0,inPiedi=true){this.g.position.set(x,.055,z);this.g.rotation.y=rot;this.inc.rotation.z=inPiedi?0:.14;this.g.visible=true;this.gira.rotation.y=inPiedi?0:.5;return this}
 via(){this.g.visible=false;return this}
 // avanza di d metri: ruote e pedali girano in proporzione alla distanza percorsa (5,2 m per pedalata)
 avanza(d,pedalando=true){let a=d/(.34*this.k);this.rp.rotation.x-=a;this.ra.rotation.x-=a;if(pedalando){this.ped.rotation.x-=d/(5.2*this.k)*Math.PI*2;this.pl.rotation.x=this.pr.rotation.x=-this.ped.rotation.x}
  if(this.nastri)this.nastri.forEach((n,i)=>n.rotation.x=.5*Math.min(1,Math.abs(this.vel)/5)+.2*Math.sin(G.t*9+i))}
 // posa lungo una curva: posizione, direzione, sterzo e piega
 posa(px,pz,dir,sterzo=0,piega=0){this.g.visible=true;this.g.position.set(px,.055,pz);this.g.rotation.y=dir;this.gira.rotation.y=sterzo;this.inc.rotation.z=piega}}
const nastroGeo=new T.BoxGeometry();nastroGeo.translate(0,-.5,0)
function lucchettoRotto(x,z){let g=new T.Group();let a=new T.Mesh(new T.TorusGeometry(.07,.014,6,14,Math.PI*1.5),mc(0xd3251b));a.rotation.x=Math.PI/2;a.position.y=.02;g.add(a);let b=pezzo(cube,0xd3251b,g,.09,.02,.05,.07,.035,.05);b.rotation.y=.6;g.position.set(x,.07,z);S.add(g);return g}
// ---------------- fumetti nel mondo ----------------
const bolleVive=[]
function bolla(dove,testo,durata=2.2,classe=''){let e=document.createElement('div');e.className='bolla '+classe;e.textContent=testo;bolle.append(e);bolleVive.push({e,dove,fine:G.t+durata});return e}
function onomatopea(testo,dove){let e=document.createElement('div');e.className='ono';e.textContent=testo;let px=50,py=42
 if(dove){let p=proietta(dove,1.4);if(p){px=p[0]/innerWidth*100;py=p[1]/innerHeight*100}}
 e.style.left=Math.max(22,Math.min(78,px))+'%';e.style.top=Math.max(20,Math.min(70,py))+'%';boom.append(e);setTimeout(()=>e.remove(),1300);if(typeof suona=='function')suona('botto')}
function proietta(dove,su=0){let p=dove.isVector3?_t1.copy(dove):dove.g?_t1.copy(dove.g.position).setY(dove.g.position.y+(dove.h||1.8)+.25):dove===hero?_t1.copy(hero.position).setY(hero.position.y+2.05):_t1.copy(dove.position);p.y+=su;p.project(C);if(p.z>1||p.z<-1)return null;return [(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]}
G.ticks.add(dt=>{for(let a of attori)a.agg(dt)
 for(let i=bolleVive.length-1;i>=0;i--){let b=bolleVive[i];if(G.t>b.fine){b.e.remove();bolleVive.splice(i,1);continue}let p=proietta(b.dove);b.e.style.display=p?'':'none';if(p){b.e.style.left=p[0]+'px';b.e.style.top=p[1]+'px'}}})
async function locals(){
 [cast,tale]=await Promise.all(['cast','capitoli'].map(n=>fetch(n+'.json').then(r=>r.json())))
 for(let [id,nome,ruolo,,,,,,X,Z,h] of cast.slice(1)){let f=A[id]=new Figura(id,{},h,nome);f.ruolo=ruolo;f.casa=[X,Z];f.metti(X,Z,0).via()}
 document.body.dataset.cast='ready'}
const pronto=Promise.all([corpiPronti,actors().catch(e=>{console.error(e);document.body.dataset.gianni='errore'}),locals()])
