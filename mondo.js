// Materiali, vegetazione, case, auto e arredi della città. Le trame in mat/ nascono dalle 81 scene dell'autore (strumenti/materiali.py, infissi.py).
const TX={},vento={value:0},accese={value:0}
function trama(n,rip=true){if(TX[n])return TX[n];const t=new THREE.TextureLoader().load('mat/'+n);if(rip)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;return TX[n]=t}
// materiale con trama in coordinate del mondo: i blocchi di qualsiasi misura mostrano la stessa grana
function matMondo(file,scala,colore=1,opz={}){
 const m=new THREE.MeshLambertMaterial(Object.assign({map:trama(file)},opz));if(Array.isArray(colore))m.color.setRGB(...colore);else m.color.setScalar(colore)
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
{mat4 mm=modelMatrix;
#ifdef USE_INSTANCING
mm=modelMatrix*instanceMatrix;
#endif
vec3 wp=(mm*vec4(position,1.)).xyz,wn=normalize(mat3(mm)*(normal/vec3(dot(mm[0].xyz,mm[0].xyz),dot(mm[1].xyz,mm[1].xyz),dot(mm[2].xyz,mm[2].xyz))));
vMapUv=abs(wn.y)>.6?wp.xz*${scala.toFixed(4)}:vec2(dot(wp.xz,normalize(vec2(wn.z,-wn.x)+1e-5)),wp.y)*${scala.toFixed(4)};
#ifdef USE_BUMPMAP
vBumpMapUv=vMapUv;
#endif
}`)};m.customProgramCacheKey=()=>'mondo'+scala;return m}
function conMat(g,m){g.userData.mat=m;return g}
const bloccoMuro=conMat(new THREE.BoxGeometry(),matMondo('intonaco.jpg',.33,1.12)),bloccoPietra=conMat(new THREE.BoxGeometry(),matMondo('pietra.jpg',.5,1.25)),bloccoSiepe=conMat(new THREE.BoxGeometry(),matMondo('siepe.jpg',.62,[1.7,1.75,1.5])),bloccoTronco=conMat(new THREE.CylinderGeometry(.36,.5,1,9),matMondo('legno.jpg',.9,[.95,1.35,1.9]))
// ---------- foglie: gruppi di carte con ritaglio, normali "a palla" per una luce morbida ----------
let _semeF=11;const rf=()=>(_semeF=(_semeF*16807)%2147483647)/2147483647
const matFoglie=new THREE.MeshLambertMaterial({map:trama('foglie.webp',false),alphaTest:.42,side:THREE.DoubleSide,vertexColors:true,color:new THREE.Color(1.75,1.75,1.6)})
matFoglie.onBeforeCompile=s=>{s.uniforms.vento=vento
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float vento;').replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
float fv=instanceMatrix[3].x*.7+instanceMatrix[3].z*.9;transformed.xz+=vec2(sin(vento*1.3+fv+position.y*3.),cos(vento*1.1+fv*1.3+position.x*3.))*.018*(position.y+.6);
#endif`)
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')}
function chioma(cel,n,dim=.62,schiaccia=1){
 const P=[],N=[],U=[],K=[],I=[],cx=cel%3/3,cy=1-Math.floor(cel/3)/2,v=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3(),q=new THREE.Quaternion()
 for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=i*2.39996,ray=.25+.17*Math.cbrt(rf());v.set(Math.cos(t)*r,y,Math.sin(t)*r)
  const d=v.clone().add(new THREE.Vector3(rf()-.5,rf()-.5,rf()-.5).multiplyScalar(1.1)).normalize();q.setFromUnitVectors(new THREE.Vector3(0,0,1),d);const g=rf()*6.28,s=dim*(.8+.4*rf())/2;a.set(Math.cos(g)*s,Math.sin(g)*s,0).applyQuaternion(q);b.set(-Math.sin(g)*s,Math.cos(g)*s,0).applyQuaternion(q)
  const o=v.clone().multiplyScalar(ray),k=.62+.42*(o.y/.42*.5+.5),base=P.length/3
  for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const p=o.clone().addScaledVector(a,sx).addScaledVector(b,sy);P.push(p.x,p.y*schiaccia,p.z);const nn=p.clone().normalize();nn.y+=.25;nn.normalize();N.push(nn.x,nn.y,nn.z);U.push(cx+(sx*.49+.5)/3,cy-(.5-sy*.49)/2);const kk=k*(.8+.2*Math.min(1,p.length()/.5));K.push(kk,kk,kk)}
  I.push(base,base+1,base+2,base,base+2,base+3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);return conMat(g,matFoglie)}
function palma(){ // corona di fronde curve
 const P=[],N=[],U=[],K=[],I=[];for(let f=0;f<26;f++){const an=f*2.4,liv=f/26,alza=1.15-liv*1.75,L=.92+.16*rf(),ca=Math.cos(an),sa=Math.sin(an);let x=0,y=.02+.05*(1-liv),e=alza;const w=.21,base=P.length/3
  for(let i=0;i<=6;i++){const u=i/6;for(const s of [-1,1]){P.push(ca*x-sa*s*w,y-Math.abs(s)*.05*u,sa*x+ca*s*w);const n=[-Math.sin(e)*ca*.4,Math.cos(e)*.6+.6,-Math.sin(e)*sa*.4],l=Math.hypot(...n);N.push(n[0]/l,n[1]/l,n[2]/l);U.push((1+u*.985+.005)/3,.5-(.5+s*.47)/2);const k=(.72+.38*(1-liv))*(.75+.25*u);K.push(k,k,k)}
   x+=Math.cos(e)*L/6;y+=Math.sin(e)*L/6;e-=.34}
  for(let i=0;i<6;i++){const a=base+i*2;I.push(a,a+1,a+3,a,a+3,a+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);return conMat(g,matFoglie)}
const FG={larga:chioma(0,34),olivo:chioma(1,34),oleandro:chioma(2,22),bouganville:chioma(3,22),pino:chioma(5,34,.66),bassa:chioma(0,16,.7),palma:palma()}
for(const [k,c,n,d] of [['larga',0,11,1.02],['olivo',1,11,1.02],['oleandro',2,8,.98],['bouganville',3,8,.98],['pino',5,11,1.08],['bassa',0,6,1.05]])FG[k].userData.basso=chioma(c,n,d)
const erbettaG=(()=>{const P=[],N=[],U=[],I=[];for(let i=0;i<3;i++){const a=i*Math.PI/3,c=Math.cos(a)*.5,s=Math.sin(a)*.5,b=i*4;P.push(-c,0,-s,c,0,s,c,1,s,-c,1,-s);for(let k=0;k<4;k++)N.push(0,1,0);U.push(0,0,1,0,1,1,0,1);I.push(b,b+1,b+2,b,b+2,b+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.MeshLambertMaterial({map:trama('erbetta.webp',false),alphaTest:.4,side:THREE.DoubleSide});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};g.userData.ombra=false;return conMat(g,m)})()
function albero(x,z,H,tipo){ // 0 latifoglia · 1 pino a ombrello · 2 palma · 3 olivo · 4 cespuglio fiorito
 if(tipo!=4)DT.alberi.push([x,z,H]);const s=x*12.98+z*78.2,h=i=>{const v=Math.sin(s+i*37.7)*43758.5;return v-Math.floor(v)}
 if(tipo==1){box(x,H*.4,z,.42,H*.8,.42,0xa08674,0,bloccoTronco);for(let i=0;i<3;i++)box(x+.35*Math.cos(i*2.1+s),H*.8,z+.35*Math.sin(i*2.1+s),.14,H*.3,.14,0x8a7464,i*2.1+s,bloccoTronco,.55)
  for(let i=0;i<9;i++){const t=i*2.4+s,r=i?H*(.18+.17*h(i)):0;box(x+Math.cos(t)*r,H*(.93+.06*h(i+9)-(i?.05:0)),z+Math.sin(t)*r,H*.46,H*.22,H*.46,i%2?0xf4fff0:0xd8ecd0,t,FG.pino)}return}
 if(tipo==2){box(x,H*.42,z,.5,H*.84,.5,0xc4ab8c,0,bloccoTronco);for(let i=0;i<5;i++)box(x,H*(.70+i*.028),z,.62+i*.03,.12,.62+i*.03,0x9a8264,i,bloccoTronco);box(x,H*.84,z,H*.46,H*.42,H*.46,0xf2ffe6,s,FG.palma);return}
 if(tipo==4){for(let i=0;i<4;i++){const t=i*1.7+s;box(x+Math.cos(t)*H*.2,H*(.42+.22*h(i)),z+Math.sin(t)*H*.2,H*.62,H*.62,H*.62,0xffffff,t,h(7)>.45?FG.oleandro:i%2?FG.bouganville:FG.bassa)}return}
 const oliva=tipo==3;box(x,H*.24,z,oliva?.5:.34,H*.5,oliva?.5:.34,oliva?0x8b8075:0xb09a84,0,bloccoTronco)
 for(let i=0;i<4;i++){const t=i*1.57+s;box(x+Math.cos(t)*H*.09,H*.55,z-Math.sin(t)*H*.09,.13,H*.28,.13,oliva?0x8b8075:0xa8927c,t,bloccoTronco,-.5)}
 const n=oliva?10:15;for(let i=0;i<n;i++){const t=i*2.4+s,r=i?H*(.13+.19*h(i)):0,gg=H*(.30+.15*h(i+20));box(x+Math.cos(t)*r,H*(.72+.17*Math.cos(i*2.1)+.05*h(i+5)),z+Math.sin(t)*r,gg,gg*.86,gg,[0xffffff,0xdff0cc,0xf6ffd8,0xcfe2c0][i%4],t,oliva?FG.olivo:FG.larga)}}
// ---------- raccolte di triangoli con uv proprie, divise in settori da 200 m ----------
class Rete{constructor(){this.P=[];this.U=[];this.K=[]}
 quad(a,b,c,d,u0,v0,u1,v1,k0=[1,1,1],k1=k0){this.P.push(...a,...b,...c,...a,...c,...d);this.U.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1);this.K.push(...k0,...k0,...k1,...k0,...k1,...k1)}
 tri(a,b,c,ua,ub,uc,k=[1,1,1]){this.P.push(...a,...b,...c);this.U.push(...ua,...ub,...uc);this.K.push(...k,...k,...k)}
 fine(mt,ombra=true,riceve=true){const cel=new Map(),{P,U,K}=this;for(let i=0;i<P.length/9;i++){const key=Math.floor(P[i*9]/200)+'_'+Math.floor(P[i*9+2]/200);let c=cel.get(key);if(!c)cel.set(key,c=[[],[],[]]);for(let j=0;j<9;j++){c[0].push(P[i*9+j]);c[2].push(K[i*9+j])}for(let j=0;j<6;j++)c[1].push(U[i*6+j])}
  for(const [p,u,k] of cel.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(k,3));g.computeVertexNormals();const m=new THREE.Mesh(g,mt);m.castShadow=ombra;m.receiveShadow=riceve;S.add(m)}}}
const RT={muri:new Rete,coppi:new Rete,piani:new Rete,spenti:new Rete,vivi:new Rete,ringhiere:new Rete,strada:new Rete,lastre:new Rete}
const col3=(hex,f=1)=>{const c=new THREE.Color(hex);return [c.r*f,c.g*f,c.b*f]}
const INTONACI=[0xf6f2ea,0xf3e4c0,0xf2d385,0xf6f3ee,0xebbca4,0xf4ecd8,0xe59a82,0xf7f4ef,0xf0c766,0xe9dcc4,0xd97a5c,0xf3efe4,0xe8a65a]
function convessa(q){let s=0;for(let i=0;i<q.length;i++){const [a,b]=q[i],[c,d]=q[(i+1)%q.length],[e,f]=q[(i+2)%q.length],k=(c-a)*(f-d)-(d-b)*(e-c);if(Math.abs(k)<.4)continue;if(!s)s=Math.sign(k);else if(Math.sign(k)!=s)return false}return true}
function casaVera(q0,h,id){
 // toglie i vertici doppi, orienta il poligono e costruisce muri, zoccolo, infissi, balconi, cornicione e tetto
 let q=q0.filter((p,i)=>{const r=q0[(i+1)%q0.length];return Math.hypot(p[0]-r[0],p[1]-r[1])>.25});if(q.length<3)return
 const area=THREE.ShapeUtils.area(q.map(([x,z])=>new THREE.Vector2(x,z)));if(area<0)q=q.slice().reverse()   // ora la normale esterna è (dz,-dx)
 const A=Math.abs(area),n=+id||0,ch=i=>{const v=Math.sin(n*.0137+i*91.7)*43758.5;return v-Math.floor(v)},tinta=INTONACI[Math.floor(ch(1)*INTONACI.length)],cx=q.reduce((s,p)=>s+p[0],0)/q.length,cz=q.reduce((s,p)=>s+p[1],0)/q.length
 const vicino=Math.hypot(cx-60,cz-120)<560,piani=Math.max(1,Math.round(h/3.15)),hp=h/piani,zoc=ch(2)<.55,tegole=A>38&&A<420&&q.length<=8&&convessa(q)&&ch(3)<.78&&piani<4,c0=col3(tinta,.80),c1=col3(tinta,1.0),scuri=ch(4)<.6
 q.forEach(([x,z],j)=>{const [u,v]=q[(j+1)%q.length],dx=u-x,dz=v-z,L=Math.hypot(dx,dz),ex=dx/L,ez=dz/L,nx=ez,nz=-ex,p=(a,y,o=0)=>[x+ex*a+nx*o,y,z+ez*a+nz*o],W=(r,a,b,y0,y1,o,k0,k1)=>r.quad(p(b,y0,o),p(a,y0,o),p(a,y1,o),p(b,y1,o),b/3,y0/3,a/3,y1/3,k0,k1)
  W(RT.muri,0,L,-.1,1.4,0,c0,c1);W(RT.muri,0,L,1.4,h,0,c1,c1)
  if(zoc)W(RT.piani,0,L,-.05,.62,.03,[.40,.39,.37],[.47,.46,.44])
  if(piani>1&&L>3)for(let f=1;f<piani;f++)if(ch(5)<.5)W(RT.muri,0,L,f*hp-.09,f*hp+.03,.035,col3(0xf7f3ea,.95))
  if(!tegole){ // cornicione e parapetto
   W(RT.muri,0,L,h-.02,h+.72,.10,col3(0xf1ece1,.95));RT.muri.quad(p(0,h-.02,0),p(L,h-.02,0),p(L,h-.02,.1),p(0,h-.02,.1),0,0,L/3,.1,[.35,.33,.3]);RT.muri.quad(p(L,h+.72,.12),p(0,h+.72,.12),p(0,h+.72,-.14),p(L,h+.72,-.14),0,0,L/3,.1,col3(0xe6e0d4));W(RT.muri,L,0,h,h+.72,-.12,col3(0xddd6c8))}
  if(L<2.2||L>120)return
  const m=Math.max(1,Math.round(L/3.7)),pas=L/m
  for(let i=0;i<m;i++)for(let f=0;f<piani;f++){const s=ch(j*31+i*7+f*13+17),mx=(i+.5)*pas,y=f*hp;if(s<.07&&m>2)continue
   let cel;if(f==0){if(i==Math.floor(ch(8+j)*m)&&(j%2==0||L>9))cel=5;else if(s<.30&&pas>2.6)cel=ch(9)<.5?6:7;else if(s<.36&&pas>2.6&&piani>1)cel=9;else cel=s<.78?8:0}
   else cel=s<.17?10:s<.36?(scuri?0:2):s<.58?(scuri?1:2):s<.80?(scuri?3:11):4
   if(cel==5&&vicino){const P=p(mx+1.25,2.55,.14);box(P[0],P[1],P[2],.16,.26,.16,0x2a2620);LUCI.push([...p(mx+1.25,2.6,.3),7])}
   const balc=[3,4,11].includes(cel),b=1.4,o=.035,cxx=cel%4,cy=Math.floor(cel/4),largo=Math.min(b,pas/2),r=(vicino?ch(j*5+i*3+f*11)<.55:ch(i+f*3+j)<.5)?RT.vivi:RT.spenti,yb=y+(f?.0:-.02),du=largo/b*.5
   r.quad(p(mx+largo,yb,o),p(mx-largo,yb,o),p(mx-largo,yb+2.8,o),p(mx+largo,yb+2.8,o),(cxx+.5-du)/4,1-(cy+1)/3,(cxx+.5+du)/4,1-cy/3)
   if(balc&&f&&vicino){const w=Math.min(pas-.25,3.1)/2,ry=-Math.atan2(dz,dx),P=p(mx,y-.04,.55);box(P[0],P[1],P[2],w*2,.15,1.1,0xeee8dc,ry,bloccoMuro)
    const bar=(A,B,l)=>RT.ringhiere.quad([A[0],y+.02,A[2]],[B[0],y+.02,B[2]],[B[0],y+1.02,B[2]],[A[0],y+1.02,A[2]],0,0,l/.9,1);bar(p(mx-w,0,1.06),p(mx+w,0,1.06),w*2);bar(p(mx-w,0,.03),p(mx-w,0,1.06),1.03);bar(p(mx+w,0,.03),p(mx+w,0,1.06),1.03)
    if(ch(i*3+f+j*9)<.42){const g=p(mx+(ch(i+40)-.5)*w*1.4,0,.86);box(g[0],y+.18,g[2],.34,.3,.3,0xb5613c,ry,cyl);box(g[0],y+.62,g[2],.85,.8,.85,0xffffff,i,[FG.oleandro,FG.bassa,FG.bouganville][(i+f+n)%3])}
    if(ch(i*5+f*3+j)<.22){const g=p(mx,0,1.09);box(g[0],y+.55,g[2],.9,.75,.03,[0xe8e4da,0x7fa6c9,0xd9776a][i%3],ry)}}
  }})
 if(tegole){const e=.55,fuori=q.map(([x,z],i)=>{const [a,b]=q[(i+q.length-1)%q.length],[c,d]=q[(i+1)%q.length];let u=x-a,v=z-b,l=Math.hypot(u,v)||1,n1=[v/l,-u/l];u=c-x;v=d-z;l=Math.hypot(u,v)||1;let n2=[v/l,-u/l],mx=n1[0]+n2[0],mz=n1[1]+n2[1],k=e*2/(mx*mx+mz*mz+.2);return [x+mx*k,z+mz*k]})
  const lati=fuori.map((p,i)=>{const r=fuori[(i+1)%fuori.length];return Math.hypot(p[0]-r[0],p[1]-r[1])}),tk=col3(0xffffff,.92+.3*ch(6)),y0=h-.1
  const falda=(a,b,c,d)=>{const ex=b[0]-a[0],ez=b[2]-a[2],l=Math.hypot(ex,ez)||1,uv=P=>{const s=((P[0]-a[0])*ex+(P[2]-a[2])*ez)/l,wx=P[0]-a[0]-ex*s/l,wz=P[2]-a[2]-ez*s/l,t=Math.hypot(wx,wz,P[1]-a[1]);return [s/1.9,t/3]};RT.coppi.tri(b,a,c,uv(b),uv(a),uv(c),tk);if(d)RT.coppi.tri(b,c,d,uv(b),uv(c),uv(d),tk)}
  const V3=(p,y)=>[p[0],y,p[1]]
  if(fuori.length==4){const i=lati[0]+lati[2]<lati[1]+lati[3]?0:1,[a,b,c,d]=[0,1,2,3].map(k=>fuori[(k+i)%4]),corto=(lati[i]+lati[(i+2)%4])/2,lungo=(lati[(i+1)%4]+lati[(i+3)%4])/2,al=y0+corto*.5*.42,t=Math.min(.5,corto*.5/lungo)
   const m1=[(a[0]+b[0])/2,(a[1]+b[1])/2],m2=[(c[0]+d[0])/2,(c[1]+d[1])/2],r1=[m1[0]+(m2[0]-m1[0])*t,m1[1]+(m2[1]-m1[1])*t],r2=[m2[0]+(m1[0]-m2[0])*t,m2[1]+(m1[1]-m2[1])*t]
   falda(V3(a,y0),V3(b,y0),V3(r1,al));falda(V3(c,y0),V3(d,y0),V3(r2,al));falda(V3(b,y0),V3(c,y0),V3(r1,al),V3(r2,al));falda(V3(d,y0),V3(a,y0),V3(r2,al),V3(r1,al))
   if(vicino&&ch(12)<.7)box(r1[0],al-.1,r1[1],.55,1.1,.55,0xe9dfcf,0,bloccoMuro),box(r1[0],al+.5,r1[1],.75,.1,.75,0xb4573a)}
  else{const al=y0+Math.min(2.6,Math.sqrt(A)*.17);fuori.forEach((p,i)=>falda(V3(p,y0),V3(fuori[(i+1)%fuori.length],y0),[cx,al,cz]))}
  // sottogronda e bordo dei coppi
  fuori.forEach((p,i)=>{const r=fuori[(i+1)%fuori.length],l=lati[i];RT.piani.quad(V3(r,y0-.1),V3(p,y0-.1),V3(p,y0+.02),V3(r,y0+.02),0,0,l,1,[.42,.2,.13])});const u=fuori.map(([x,z])=>new THREE.Vector2(x,z));for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(u,[]))RT.piani.tri(V3(fuori[a],y0-.1),V3(fuori[b],y0-.1),V3(fuori[c],y0-.1),[0,0],[0,1],[1,1],[.60,.56,.5])}
 else{const u=q.map(([x,z])=>new THREE.Vector2(x,z));for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(u,[]))RT.piani.tri([q[a][0],h,q[a][1]],[q[c][0],h,q[c][1]],[q[b][0],h,q[b][1]],[0,0],[0,1],[1,1],ch(7)<.4?[.52,.24,.17]:[.56,.54,.5])
  if(vicino&&A>70){box(cx,h+1.2,cz,2.6,2.4,2.4,tinta,ch(3)*3,bloccoMuro);box(cx+1.8,h+.8,cz,.9,1.2,.9,0xe8eef2,0,cyl);box(cx-.6,h+3.2,cz,.04,2,.04,0x555555);for(let k=0;k<4;k++)box(cx-.6,h+3.4+k*.2,cz,.9-.15*k,.02,.02,0x777777)}}}
// ---------- auto in sosta ----------
const autoFa=(basso,mt)=>{const parti=[],P=[],N=[],K=[],I=[]
 // profilo laterale [x,y] di carrozzeria e abitacolo; larghezze diverse per dare volume
 const estrudi=(pr,w0,w1,ymax,ymin,c)=>{const base=P.length/3,m=pr.length,lar=y=>w0+(w1-w0)*Math.max(0,(y-ymin)/(ymax-ymin));const cen=pr.reduce((s,p)=>[s[0]+p[0]/m,s[1]+p[1]/m],[0,0])
  for(let i=0;i<m;i++){const [a,b]=pr[i],[d,e]=pr[(i+1)%m],k=P.length/3,c2=typeof c=='function'?c(i):c;P.push(a,b,-lar(b),d,e,-lar(e),d,e,lar(e),a,b,lar(b));for(let q=0;q<4;q++)K.push(...c2);I.push(k,k+1,k+2,k,k+2,k+3)}
  for(const s of [-1,1]){const k=P.length/3,c2=typeof c=='function'?c(-1):c;P.push(cen[0],cen[1],s*lar(cen[1])*1.0);K.push(...c2);for(const [a,b] of pr){P.push(a,b,s*lar(b));K.push(...c2)}for(let i=0;i<m;i++)s<0?I.push(k,k+1+(i+1)%m,k+1+i):I.push(k,k+1+i,k+1+(i+1)%m)}}
 const V=[1,1,1],G=[.035,.045,.055]
 const loft=(sez,c,pow=2.6)=>{const M=basso?10:20,b=P.length/3;for(const [x,y0,y1,w0,w1] of sez)for(let i=0;i<M;i++){const t=(i+.5)/M*Math.PI*2,C=Math.cos(t),Si=Math.sin(t),e=2/pow,sx=Math.sign(C)*Math.pow(Math.abs(C),e),sy=Math.sign(Si)*Math.pow(Math.abs(Si),e),u=sy*.5+.5,w=w0+(w1-w0)*u;P.push(x,y0+(y1-y0)*u,sx*w);const q=typeof c=='function'?c(x,u):c;K.push(...q)}
  for(let a=0;a<sez.length-1;a++)for(let i=0;i<M;i++){const p=b+a*M+i,q=b+a*M+(i+1)%M;I.push(p,p+M,q,q,p+M,q+M)}
  for(const [a,inv] of [[0,1],[sez.length-1,0]])for(let i=1;i<M-1;i++){const o=b+a*M;inv?I.push(o,o+i,o+i+1):I.push(o,o+i+1,o+i)}}
 loft([[-2.08,.42,.60,.62,.60],[-2.05,.34,.68,.76,.72],[-1.93,.28,.78,.84,.76],[-1.6,.26,.87,.87,.77],[-1.0,.25,.95,.88,.78],[-.4,.25,.98,.88,.79],[.6,.25,.99,.88,.79],[1.3,.25,.99,.88,.79],[1.75,.27,.97,.87,.78],[1.95,.31,.90,.83,.75],[2.03,.38,.76,.74,.68]],V,4.6)
 loft([[-1.06,.90,.96,.74,.72],[-.75,.90,1.17,.76,.66],[-.38,.90,1.38,.77,.61],[-.02,.90,1.44,.77,.59],[.27,.90,1.452,.77,.59],[.275,.90,1.452,.773,.593],[.345,.90,1.452,.773,.593],[.35,.90,1.452,.77,.59],[.7,.90,1.45,.77,.59],[1.02,.90,1.42,.768,.59],[1.025,.90,1.42,.771,.593],[1.15,.90,1.39,.763,.593],[1.2,.90,1.36,.758,.593],[1.205,.90,1.36,.754,.59],[1.55,.90,1.13,.74,.63],[1.72,.90,.97,.70,.66]],x=>(x>.272&&x<.348)||(x>1.022&&x<1.203)?V:G,5)
 loft([[-.42,1.36,1.39,.60,.57],[-.2,1.37,1.465,.625,.57],[.2,1.38,1.485,.63,.57],[.8,1.38,1.485,.63,.57],[1.12,1.36,1.44,.62,.57],[1.25,1.32,1.36,.59,.56]],V,3.4)
 const cubo=(x,y,z,w,h,d,c)=>{const b=new THREE.BoxGeometry(w,h,d),k=P.length/3,p=b.attributes.position;for(let i=0;i<p.count;i++){P.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);K.push(...c)}for(const i of b.index.array)I.push(k+i)}
 const gemma=(x,y,z,a,b,d,c)=>{const g=new THREE.SphereGeometry(1,basso?6:14,basso?4:8),k=P.length/3,p=g.attributes.position;for(let i=0;i<p.count;i++){P.push(p.getX(i)*a+x,p.getY(i)*b+y,p.getZ(i)*d+z);K.push(...c)}for(const i of g.index.array)I.push(k+i)}
 for(const s of [-1,1]){if(basso){gemma(-1.93,.66,s*.63,.14,.07,.16,[2,2,1.9]);gemma(1.90,.77,s*.62,.12,.09,.16,[.85,.03,.02]);continue}gemma(-1.90,.655,s*.63,.155,.085,.185,[.16,.17,.18]);gemma(-1.945,.665,s*.63,.125,.055,.13,[2.6,2.6,2.5]);gemma(-1.97,.40,s*.62,.07,.05,.09,[1.4,1.4,1.2]);gemma(1.90,.77,s*.62,.12,.09,.16,[.85,.03,.02]);gemma(-.60,1.0,s*.90,.075,.075,.10,V);for(const x of [-.72,.31,1.18])cubo(x,.66,s*.872,.011,.52,.02,[.03,.03,.03]);cubo(.23,.36,s*.875,1.9,.012,.02,[.03,.03,.03]);for(const x of [.16,1.02])cubo(x,.80,s*.878,.17,.026,.03,[.7,.72,.74]);cubo(.24,.945,s*.80,1.9,.018,.02,[.62,.64,.66]);for(const x of [.16,.98])cubo(x,1.17,s*.685,.07,.46,.05,x>.5?V:G);cubo(-.58,.95,s*.82,.05,.04,.10,V);cubo(.0,.29,s*.83,1.9,.10,.08,[.05,.05,.05])}
 if(!basso){cubo(-2.05,.43,0,.06,.17,1.05,[.03,.03,.035]);for(let i=0;i<3;i++)cubo(-2.075,.38+i*.05,0,.03,.012,1.0,[.35,.36,.38]);cubo(-2.07,.66,0,.04,.055,.72,[.04,.04,.045]);cubo(-2.095,.66,0,.02,.07,.07,[1.4,1.4,1.45]);cubo(2.0,.46,0,.06,.22,1.45,[.06,.06,.06]);cubo(2.03,.64,0,.03,.11,.5,[1.8,1.8,1.7]);cubo(-2.07,.52,0,.03,.11,.5,[1.8,1.8,1.7])}
 for(const x of [-1.28,1.24])for(const s of [-1,1]){for(const [r,w,c,o,ox=0,oy=0] of basso?[[.325,.23,[.022,.022,.024],0],[.215,.02,[.42,.43,.45],.118]]:[[.325,.23,[.022,.022,.024],0],[.225,.02,[.62,.63,.65],.118],[.372,.10,[.012,.012,.012],.052],[.05,.02,[.3,.3,.32],.133],...[0,1,2,3,4].map(i=>[.058,.012,[.03,.03,.035],.1245,.14*Math.cos(i*1.2566),.14*Math.sin(i*1.2566)])]){const g=new THREE.CylinderGeometry(r,r,w,basso?12:r>.2?26:8);g.rotateX(Math.PI/2);const k=P.length/3,p=g.attributes.position;for(let i=0;i<p.count;i++){P.push(p.getX(i)+x+ox,p.getY(i)+.33+oy,p.getZ(i)+s*(.77+o));K.push(...c)}for(const i of g.index.array)I.push(k+i)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();return conMat(g,mt||new THREE.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.35,envMapIntensity:1.35,side:THREE.DoubleSide}))}
const autoG=autoFa(false);autoG.userData.basso=autoFa(true,autoG.userData.mat);autoG.userData.auto=1
// vetrini, ringhiere e chiusura delle reti
let matVivi,matSpenti,matRing
function chiudiCitta(){
 const o={map:trama('infissi.webp',false),transparent:true,alphaTest:.02,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}
 matSpenti=new THREE.MeshLambertMaterial(o);matVivi=new THREE.MeshLambertMaterial(Object.assign({emissiveMap:trama('infissi_luce.jpg',false),emissive:0xffffff,emissiveIntensity:0},o))
 const riflesso=m=>m.onBeforeCompile=s=>{s.uniforms.cieloC={value:cieloC};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 cieloC;').replace('#include <opaque_fragment>',`{vec3 c=diffuseColor.rgb;float vetro=smoothstep(.0,.02,c.b-c.r)*smoothstep(.09,.05,c.r);float fr=pow(1.-max(dot(normalize(vViewPosition),normal),0.),2.5);outgoingLight+=vetro*cieloC*(.10+.55*fr);}
#include <opaque_fragment>`)};riflesso(matSpenti);riflesso(matVivi)
 RT.muri.fine(invecchia(new THREE.MeshLambertMaterial({map:trama('intonaco.jpg'),vertexColors:true,color:new THREE.Color(1.22,1.22,1.22)})));RT.coppi.fine(new THREE.MeshLambertMaterial({map:trama('coppi.jpg'),vertexColors:true,color:new THREE.Color(1.25,1.2,1.15)}));RT.piani.fine(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}))
 RT.lastre.fine(new THREE.MeshLambertMaterial({userData:{bagnato:1},map:trama('lastre.jpg'),side:THREE.DoubleSide,vertexColors:true,color:new THREE.Color(1.2,1.18,1.14)}),false);RT.strada.fine(new THREE.MeshLambertMaterial({userData:{bagnato:1},map:scacchi(),side:THREE.DoubleSide,vertexColors:true}),false);RT.spenti.fine(matSpenti,false);RT.vivi.fine(matVivi,false)
 const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');g.fillStyle='#20292a';g.fillRect(0,2,128,9);g.fillRect(0,108,128,7);for(let i=0;i<8;i++){g.fillRect(i*16+5,4,5,106)}g.strokeStyle='#20292a';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.arc(i*32+15.5,30,8,0,7);g.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.wrapS=THREE.RepeatWrapping;tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;matRing=new THREE.MeshLambertMaterial({map:tx,alphaTest:.35,side:THREE.DoubleSide});RT.ringhiere.fine(matRing)
 for(const k in RT)RT[k]=new Rete}
const cieloC=new THREE.Color(.5,.7,.95)
// ---------- verde vivo: mappa del suolo, alberi nei giardini, erba folta attorno a Gianni ----------
const incoltoF=(x,z)=>Math.sin(x*.21+1.3*Math.sin(z*.13))+Math.sin(z*.17+1.7*Math.sin(x*.11))+.5*Math.sin(x*.53+z*.41) // stessa formula nel materiale della terra
const SUOLO={x:-320,z:-20,w:2080,h:1348,p:.5,d:null}
function mappaSuolo(){const c=document.createElement('canvas');c.width=SUOLO.w;c.height=SUOLO.h;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='rgb(120,0,0)';g.fillRect(0,0,SUOLO.w,SUOLO.h);g.scale(1/SUOLO.p,1/SUOLO.p);g.translate(-SUOLO.x,-SUOLO.z)
 const poli=q=>{g.beginPath();q.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.closePath()}
 for(const [q,t] of [...D.a].sort((a,b)=>(b[1]=='park')-(a[1]=='park'))){poli(q);g.fillStyle=t=='water'||t=='beach'?'rgb(0,0,0)':'rgb(250,0,0)';g.fill()}
 {const park=D.a.find(([q,t])=>t=='park'&&q.some(p=>p[1]>190));poli(taglia(park[0],PIAZZA.z0));g.fillStyle='rgb(0,0,0)';g.fill();for(const [q,t] of D.a)if(t=='green'&&inPiazza(q)){poli(q);g.fillStyle='rgb(250,0,0)';g.fill()}}
 g.strokeStyle='rgb(0,0,0)';g.fillStyle='rgb(0,0,0)';g.lineCap=g.lineJoin='round'
 for(const [q,t] of D.r){g.lineWidth=(LARG[t]||6)+(['residential','secondary','tertiary','unclassified','primary'].includes(t)?3.6:.5);g.beginPath();q.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.stroke()}
 g.lineWidth=.9;for(const [q] of D.b){poli(q);g.fill();g.stroke()}
 g.fillRect(SUOLO.x,SUOLO.z,2000,14);g.fillRect(-26,-20,52,20.5);g.fillRect(63,158,26,20) // lungomare, sagrato, giochi
 const s=g.getImageData(0,0,SUOLO.w,SUOLO.h).data,o=new Uint8Array(SUOLO.w*SUOLO.h);for(let i=0;i<o.length;i++)o[i]=s[i*4]<60?0:s[i*4]>200?2:1;SUOLO.d=o}
function verde(x,z){const i=Math.floor((x-SUOLO.x)/SUOLO.p),j=Math.floor((z-SUOLO.z)/SUOLO.p);if(!SUOLO.d||i<0||j<0||i>=SUOLO.w||j>=SUOLO.h)return 0;const v=SUOLO.d[j*SUOLO.w+i];return v==2?1:v==1?Math.max(0,Math.min(1,incoltoF(x,z)*.7+.15)):0}
const suoloLibero=(x,z,r)=>{for(let k=0;k<8;k++){const i=Math.floor((x+r*Math.cos(k*.785)-SUOLO.x)/SUOLO.p),j=Math.floor((z+r*Math.sin(k*.785)-SUOLO.z)/SUOLO.p);if(i<0||j<0||i>=SUOLO.w||j>=SUOLO.h||!SUOLO.d[j*SUOLO.w+i])return false}return true}
function giardini(){const r=i=>{const v=Math.sin(i*91.7)*43758.5;return v-Math.floor(v)};let n=0
 for(let X=-300,k=0;X<700;X+=8)for(let Z=24;Z<640;Z+=8){k++;const x=X+6*r(k),z=Z+6*r(k+.5),q=r(k+.25),lont=Math.hypot(x-60,z-150)>330;if(q>(lont?.22:.36)||(x>20&&x<140&&z>24&&z<182))continue
  if(!suoloLibero(x,z,1.5)||vicinoPercorso(x,z,2.6)||MURI.some(([a,b,c,d])=>Math.abs((a+c)/2-x)+Math.abs((b+d)/2-z)<2.2))continue
  const t=[0,3,4,2,1,4,3,0,4][k%9];if(t==1&&!suoloLibero(x,z,4))continue;const h=t==4?1.6+r(k+.7):t==1?8+3*r(k+.7):t==2?6+2.5*r(k+.7):t==3?3.8+1.5*r(k+.7):4.8+2.4*r(k+.7);albero(x,z,h,t);if(t!=4)OST.push([x,z,.3]);n++}
 return n}
let pratoM=null,pratoX=1e9,pratoZ=1e9
function pratoVivo(S,hx,hz,q){const N=q?84:44,P=q?.36:.55
 if(!pratoM||pratoM.userData.N!=N){if(pratoM)S.remove(pratoM);pratoM=new THREE.InstancedMesh(erbettaG,erbettaG.userData.mat||pratoMat(),N*N);pratoM.userData.N=N;pratoM.frustumCulled=false;pratoM.receiveShadow=true;pratoM.castShadow=false;S.add(pratoM);pratoX=1e9}
 if(Math.hypot(hx-pratoX,hz-pratoZ)<1.1)return;pratoX=hx;pratoZ=hz
 const m=new THREE.Matrix4(),c=new THREE.Color(),R=N*P/2,i0=Math.floor(hx/P-N/2),j0=Math.floor(hz/P-N/2);let k=0
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=(i0+i)*127.1+(j0+j)*311.7,h1=Math.abs(Math.sin(a)*43758.5)%1,h2=Math.abs(Math.sin(a+1.7)*24634.6)%1,x=(i0+i+h1)*P,z=(j0+j+h2)*P,v=verde(x,z);if(v<=.25||h1>v*1.2)continue
  const f=Math.min(1,(R-Math.hypot(x-hx,z-hz))/5);if(f<=0)continue;const s=(.13+.17*h2*v)*f,w=.5*f+.1,t=h1*6.28;m.set(Math.cos(t)*w,0,Math.sin(t)*w,x,0,s,0,-.035,-Math.sin(t)*w,0,Math.cos(t)*w,z,0,0,0,1);pratoM.setMatrixAt(k,m);const sec=Math.max(0,1-v)*.7+.35*h2;c.setRGB(1.0+.38*sec,.98+.10*sec,.70+.06*sec);pratoM.setColorAt(k++,c)}
 pratoM.count=k;pratoM.instanceMatrix.needsUpdate=true;if(pratoM.instanceColor)pratoM.instanceColor.needsUpdate=true}
