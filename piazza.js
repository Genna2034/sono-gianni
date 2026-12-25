// Piazza Stella Maris (riaperta nel 2026). Aiuole, vialetti, vasche e corpo centrale vengono dalle geometrie OpenStreetMap;
// stella di mare all'ingresso, sedute semicircolari, zampilli con giochi di luce, anfiteatro con palco e locali dalle cronache dell'inaugurazione.
// Misure in altezza, colori e posizione di palco e stella sono indicativi finché non ci sono foto o rilievi.
const PIAZZA={corpi:['1263891889','1263891900','1263891902','1469127466','1263891892'],z0:77.5,getti:null,acqua:null,nel:(x,z)=>x>19&&x<123&&z>76&&z<199}
const centroPoli=q=>[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length]
const inPiazza=q=>{const [x,z]=centroPoli(q);return PIAZZA.nel(x,z)}
function taglia(q,z0){const o=[];q.forEach(([a,b],i)=>{const [c,d]=q[(i+1)%q.length];if(b>=z0)o.push([a,b]);if((b>=z0)!=(d>=z0))o.push([a+(c-a)*(z0-b)/(d-b),z0])});return o}
function lastrico(q,y,k,sc=3.2){const u=q.map(([x,z])=>new THREE.Vector2(x,z));for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(u,[])){const V=i=>[q[i][0],y,q[i][1]],W=i=>[q[i][0]/sc,q[i][1]/sc],A=V(a),B=V(b),C=V(c),su=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0;su?RT.lastre.tri(A,B,C,W(a),W(b),W(c),k):RT.lastre.tri(A,C,B,W(a),W(c),W(b),k)}}
function cordolo(q,h,s,c,y=0,salta=.15){q.forEach(([a,b],i)=>{const [d,e]=q[(i+1)%q.length],L=Math.hypot(d-a,e-b);if(L<salta)return;box((a+d)/2,y+h/2,(b+e)/2,L+s*.6,h,s,c,-Math.atan2(e-b,d-a),bloccoMuro)})}
function piazzaStella(){
 const park=D.a.find(([q,t])=>t=='park'&&PIAZZA.nel(60,150)&&q.some(p=>p[1]>190))[0];lastrico(taglia(park,PIAZZA.z0),.045,[.98,.95,.90])
 // aiuole rialzate con cordolo in cemento chiaro
 for(const [q,t] of D.a)if(t=='green'&&inPiazza(q))cordolo(q,.17,.2,0xe9e4da)
 // vasche: bordo in cemento, specchio d'acqua, zampilli
 const VA=D.a.filter(([q,t])=>t=='water'&&inPiazza(q)).map(a=>a[0]),P=[],getti=[]
 for(const q of VA){cordolo(q,.5,.34,0xf0ece4,0,.05);cordolo(q,.05,.5,0xd8d2c6,.5,.05);const u=q.map(([x,z])=>new THREE.Vector2(x,z));for(const f of THREE.ShapeUtils.triangulateShape(u,[]))for(const i of f)P.push(q[i][0],.36,q[i][1])
  const [cx,cz]=centroPoli(q),R=Math.min(...q.map(p=>Math.hypot(p[0]-cx,p[1]-cz)));if(R<5){getti.push([cx,cz,0,0,3.3]);for(let i=0;i<8;i++){const t=i*Math.PI/4;getti.push([cx+Math.cos(t)*R*.72,cz+Math.sin(t)*R*.72,-Math.cos(t)*R*.55,-Math.sin(t)*R*.55,1.8])}OST.push([cx,cz,R+.55])}
  else{for(let i=0;i<7;i++)getti.push([cx-9+i*3,cz-1.5,0,0,2.2+.9*Math.sin(i*Math.PI/6)]);q.forEach(([a,b],i)=>{const [c,d]=q[(i+1)%q.length];MURI.push([a,b,c,d])})}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const n=new Float32Array(P.length);for(let i=1;i<n.length;i+=3)n[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(n,3))
 const mA=new THREE.MeshStandardMaterial({color:0x1f7f94,roughness:.08,metalness:.0,envMapIntensity:1.5,side:THREE.DoubleSide,emissive:0x2fd0ff,emissiveIntensity:0});mA.onBeforeCompile=s=>{s.uniforms.vento=vento;s.vertexShader='varying vec3 vPW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPW=position;');s.fragmentShader='varying vec3 vPW;uniform float vento;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>','vec3 on=vec3(sin(vPW.x*5.+vento*2.7)+sin(vPW.z*7.1-vento*3.3+vPW.x*2.),0.,cos(vPW.z*5.7+vento*2.3)+cos(vPW.x*6.3-vento*3.1));normal=normalize((viewMatrix*vec4(normalize(vec3(on.x*.05,1.,on.z*.05)),0.)).xyz);')}
 const sp=new THREE.Mesh(g,mA);sp.receiveShadow=true;S.add(sp);PIAZZA.acqua=mA
 {const N=34,A=[],B=[],F=[];for(const [x,z,vx,vz,h] of getti)for(let i=0;i<N;i++){A.push(x,.38,z);B.push(vx+(rf()-.5)*.35,h*(.92+.16*rf()),vz+(rf()-.5)*.35);F.push(i/N+rf()*.02)}
  const k=new THREE.BufferGeometry();k.setAttribute('position',new THREE.Float32BufferAttribute(A,3));k.setAttribute('v',new THREE.Float32BufferAttribute(B,3));k.setAttribute('f',new THREE.Float32BufferAttribute(F,1))
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{vento,luceP:{value:new THREE.Color(1,1,1)},giochi:{value:0}},vertexShader:'attribute vec3 v;attribute float f;uniform float vento;varying float a;varying float q;void main(){float t=fract(vento*.8+f);vec3 p=position+vec3(v.x*t,v.y*4.*t*(1.-t),v.z*t);q=position.x*.35+position.z*.2;a=(1.-t*.55);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(95./-m.z*(.6+t),1.5,26.);}',
   fragmentShader:'uniform float giochi,vento;uniform vec3 luceP;varying float a;varying float q;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 c=mix(luceP,(.5+.5*cos(6.283*(vento*.07+q*.1+vec3(0.,.33,.67))))*1.5+.15,giochi);gl_FragColor=vec4(c,a*.55*smoothstep(.5,.1,d));\n#include <colorspace_fragment>\n}'})
  const pt=new THREE.Points(k,m);pt.frustumCulled=false;S.add(pt);PIAZZA.getti=m}
 // i quattro corpi a croce della piazza (tre locali ciascuno), con tetto piano sottile, tende e tavolini
 for(const id of PIAZZA.corpi.slice(0,4)){const Q=D.b.find(b=>b[3]==id)[0],[cx,cz]=centroPoli(Q),a0=-.06;box(cx,3.32,cz,8.6,.26,8.6,0xf4f0e8,a0,bloccoMuro);for(let k=0;k<4;k++){const t=a0+k*Math.PI/2,c=Math.cos(t),s=Math.sin(t),X=(u,v)=>cx+c*u+s*v,Z=(u,v)=>cz-s*u+c*v,b=(u,y,v,w,h,d,col,geo)=>box(X(u,v),y,Z(u,v),w,h,d,col,t,geo)
   b(4.7,1.6,0,3.9,3.2,4.2,0xf6f2ea,bloccoMuro);b(4.9,3.32,0,5.2,.24,5.4,0xf7f4ee,bloccoMuro);b(4.9,3.18,0,5.0,.06,5.2,0xb98552)
   for(const v of [-2.55,2.55])b(7.2,1.6,v,.16,3.2,.16,0x4b5258);b(4.7,.2,0,4.0,.4,4.3,0xb9b2a6)
   LUCI.push([X(7.4,0),2.9,Z(7.4,0),9]);const vet=(a,b,c,d)=>RT.vivi.quad([X(a,b),.35,Z(a,b)],[X(c,d),.35,Z(c,d)],[X(c,d),3.05,Z(c,d)],[X(a,b),3.05,Z(a,b)],.268,.002,.482,.33);vet(6.72,1.35,6.72,-1.35);vet(3.5,2.17,6.2,2.17);vet(6.2,-2.17,3.5,-2.17)
   // tavolini
   for(const v of [-1.4,1.4]){if(vicinoPercorso(X(9,v),Z(9,v),1.9))continue;b(9,.74,v,.75,.05,.75,0xffffff,cyl);b(9,.38,v,.07,.74,.07,0x55595c);for(const e of [-.62,.62]){b(9+e,.45,v,.42,.05,.42,0x2f8f83);b(9+e*1.32,.72,v,.05,.5,.42,0x2f8f83);b(9+e,.22,v,.3,.44,.3,0x8b9093)}OST.push([X(9,v),Z(9,v),.75])}}
  for(const [x1,z1,x2,z2] of [[-6.7,-2.2,6.7,2.2],[-2.2,-6.7,2.2,6.7]])for(const [a,b,c,d] of [[x1,z1,x2,z1],[x2,z1,x2,z2],[x2,z2,x1,z2],[x1,z2,x1,z1]]){const f=(u,v)=>[cx+Math.cos(a0)*u+Math.sin(a0)*v,cz-Math.sin(a0)*u+Math.cos(a0)*v];MURI.push([...f(a,b),...f(c,d)])}}
 // anfiteatro: gradoni ad arco attorno al vialetto e palco coperto
 {const cx=77,cz=97.5,arc=(r,h,l,c,t0,t1)=>{const n=Math.round((t1-t0)*r/1.5);for(let i=0;i<n;i++){const t=t0+(i+.5)*(t1-t0)/n;box(cx+Math.cos(t)*r,h/2,cz+Math.sin(t)*r,l,h,(t1-t0)*r/n+.06,c,-t,bloccoMuro)}}
  for(let i=0;i<4;i++){arc(9+i*1.6,.42*(i+1),1.6,i%2?0xe4ded2:0xf0ebe0,.45,Math.PI-.45);arc(8.75+i*1.6,.42*(i+1)+.05,.7,0xb0794a,.5,Math.PI-.5)}
  for(let i=0;i<9;i++){const t=.45+i*(Math.PI-.9)/8,u=.45+(i+1)*(Math.PI-.9)/8;if(i<8)MURI.push([cx+Math.cos(t)*8.2,cz+Math.sin(t)*8.2,cx+Math.cos(u)*8.2,cz+Math.sin(u)*8.2])}
  box(cx,.4,90,10,.8,6,0xe9e2d4,0,bloccoMuro);box(cx,.83,90,10.1,.07,6.1,0xbd825c);for(const a of [-4.7,4.7])for(const b of [-2.7,2.7])box(cx+a,2.9,90+b,.18,4.2,.18,0x596168);box(cx,5.05,90,10.6,.16,6.8,0xf5f2ec,0,cube,.035);box(cx,2.9,87.2,9.2,3.9,.08,0x24465c);for(let i=0;i<5;i++)LUCI.push([cx-4+i*2,4.7,92.6,i==2?11:0]);MURI.push([72,87,82,87],[82,87,82,93],[82,93,72,93],[72,93,72,87])}
 // stella di mare nel lastrico dell'ingresso, abbracciata da sedute semicircolari; la gemella davanti al portale della chiesa
 const stella=(cx,cz,R,sed)=>{const p=[];for(let i=0;i<10;i++){const t=i*Math.PI/5-Math.PI/2,r=i%2?R*.42:R;p.push([cx+Math.cos(t)*r,cz+Math.sin(t)*r])}for(let i=0;i<10;i++){const [a,b]=p[i],[c,d]=p[(i+1)%10],k=i%2?[.09,.33,.62]:[.28,.62,.82];RT.piani.tri([cx,.075,cz],[c,.075,d],[a,.075,b],[0,0],[1,0],[0,1],k)}
  if(sed)for(const s of [-1,1])for(let i=0;i<9;i++){const t=s*(Math.PI/2)+(i-4)*.21,r=R+.75;box(cx+Math.cos(t)*r,.24,cz+Math.sin(t)*r,.5,.48,.72,0xf2eee6,-t,bloccoMuro);box(cx+Math.cos(t)*r,.5,cz+Math.sin(t)*r,.56,.05,.74,0xb67c4b,-t)}}
 stella(28.5,167.8,1.9,true);stella(-2.6,166,1.5,false)
 // panchine e alberature nelle aiuole
 for(const [q,t] of D.a)if(t=='green'&&inPiazza(q)){const [cx,cz]=centroPoli(q),X=q.map(p=>p[0]),Z=q.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z);let k=0
  for(let a=x0+1.6;a<x1;a+=6.4)for(let b=z0+2;b<z1;b+=6.8){k++;const X1=a+1.3*Math.sin(k*3.1+cx),Z1=b+1.3*Math.sin(k*5.3+cz);if(verde(X1,Z1)<1||!suoloLibero(X1,Z1,1.1)||vicinoPercorso(X1,Z1,2.2))continue;const ty=[0,2,4,0,3,4][(k+Math.round(cx))%6],H=ty==2?6.5:ty==4?1.7:ty==3?4.2:5.4+Math.sin(k);albero(X1,Z1,H,ty);OST.push([X1,Z1,ty==4?.7:.3])}}
 for(const [a,b,r] of [[57.6,112,1.57],[44.6,150.6,0],[52,150.6,0],[57.6,146,1.57],[36.6,133,1.57],[96.5,150,1.57],[70,150,0],[88,150,0]]){if(vicinoPercorso(a,b,1.5))continue;const c=Math.cos(r),s=Math.sin(r);box(a,.46,b,1.9,.07,.48,0xbd825c,r);box(a-s*.24,.78,b-c*.24,1.9,.36,.06,0xbd825c,r);for(const e of [-.75,.75])box(a+c*e,.22,b-s*e,.08,.44,.46,0x4a5055,r);OST.push([a,b,.8])}
 // lampioni bassi moderni
 for(const [a,b] of [[56.6,104],[56.6,120],[56.6,150],[36.2,120],[36.2,150],[22.6,167.8],[41,170.4],[64.5,157],[88,157],[97.5,140],[64,100],[90,100],[98,170],[80,186]]){if(vicinoPercorso(a,b,.9))continue;box(a,1.9,b,.12,3.8,.12,0x3b4247);box(a,3.84,b,.62,.07,.62,0x3b4247,0,cyl);box(a,3.76,b,.46,.07,.46,0xfff0d0,0,cyl);LUCI.push([a,3.6,b,12]);OST.push([a,b,.15])}
}
function piazzaLuci(sera,notte){if(!PIAZZA.getti)return;const k=Math.max(0,Math.min(1,(sera-.6)/.35));PIAZZA.getti.uniforms.giochi.value=k;PIAZZA.getti.uniforms.luceP.value.setRGB(1,1,1).multiplyScalar(1-.3*sera);PIAZZA.acqua.emissiveIntensity=.35*k}
