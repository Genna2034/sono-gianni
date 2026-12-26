// Curve di riferimento dell'inseguimento, tracciate su piste e vialetti della mappa: [andata Lido→Parco, ritorno Parco→Lido]
const PERCORSI=[[[0,9.6],[14,9],[30,8.3],[48,7.8],[54,9.6],[56,15],[56,21],[56,27],[57,38],[57.6,47],[54.5,50.8],[45,51],[38,52],[34.3,55],[34,63],[34.6,72],[32,76.6],[26,77.8],[20.5,78.6],[18.4,83],[19,100],[19.5,120],[19.8,131],[17.6,137],[17,142],[18,155],[19,167],[19,185],[19,195],[21,200.4],[30,201.2],[45,202.2],[57,202.8],[62,201],[63,196],[62.5,188],[62,181]],
[[62,181],[61.5,170],[61,151],[60,138],[59,126],[59,102],[58.3,74],[58,62],[58,51],[57,38],[56,27],[56,20],[55,14],[50,10],[42,9],[30,9],[16,9.3],[4,9.6]]]
function vicinoPercorso(x,z,r){for(let p of PERCORSI)for(let i=1;i<p.length;i++){let [a,b]=p[i-1],[c,d]=p[i],u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));if(Math.hypot(x-a-u*t,z-b-v*t)<r)return true}return false}
const fac=[],uvs=[],frasca=new THREE.IcosahedronGeometry(.5,1),ciuffo=new THREE.IcosahedronGeometry(.5,0)   // chiome leggere: 80 e 20 triangoli
function panelUV(P,U,points,tex){
 for(let j of [0,1,2,0,2,3]){P.push(...points[j]);U.push(...tex[j])}}
function photographic(P,U,name){
 let map=name.isTexture?name:new T.TextureLoader().load(name+'.png');map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let mt=new T.MeshLambertMaterial({map,side:T.DoubleSide}),cells=new Map()
 // stessi settori da 300 m degli edifici
 for(let i=0;i<P.length/9;i++){let key=Math.floor(P[i*9]/300)+'_'+Math.floor(P[i*9+2]/300),c=cells.get(key);if(!c)cells.set(key,c=[[],[]]);for(let j=0;j<9;j++)c[0].push(P[i*9+j]);for(let j=0;j<6;j++)c[1].push(U[i*6+j])}
 for(let [,[p,u]] of cells){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals()
 let m=new T.Mesh(g,mt);m.receiveShadow=true;S.add(m)}}
function details(){
 let P=[],U=[]
 function tile(x,y,z,w,h,pts){panelUV(P,U,[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],pts.map(([a,b])=>[a/960,1-b/720]))}
 tile(-2.61,3.32,.19,5.22,1.52,[[224,290],[650,317],[651,209],[224,180]])
 tile(2.67,.02,.43,3.4,3.04,[[695,614],[959,594],[959,310],[699,302]])
 tile(-4.81,.02,.43,2.1,3.04,[[0,622],[175,614],[192,279],[0,272]])
 tile(1.63,.13,1.025,.61,1,[[554,591],[605,600],[626,488],[577,485]])
 photographic(P,U,'armonia')
 let dark=0x284a43,stone=0xe7d9bd
 function lamp(x,z){if(vicinoPercorso(x,z,3))return;OST.push([x,z,.2]);box(x,2.6,z,.095,5.2,.095,dark,0,cyl);box(x,4.53,z+.45,.072,.07,.98,dark);box(x,4.35,z+.89,.07,.42,.07,dark);box(x,4.13,z+.89,.59,.22,.59,dark,0,cone);box(x,4.04,z+.89,.37,.11,.37,0xffefd0,0,ball)
 for(let i=0;i<10;i++){let t=i*.157;box(x,5.13-.6*Math.sin(t),z+.85*(1-Math.cos(t)),.04,.115,.04,dark,Math.PI/2,cyl,-t)}}
 function tree(x,z,H,tipo=0,dist=3.6){if(vicinoPercorso(x,z,dist)||PIAZZA.nel(x,z))return;OST.push([x,z,tipo==4?.6:.3]);albero(x,z,H,tipo)}
 mappaSuolo();piazzaStella()
 // lungomare: filare di palme lato mare, come sul lungomare vero (non davanti all'ingresso del lido)
 for(let i=-209;i<900;i+=22)if(Math.abs(i)>16)tree(i,5.4-i*.051,6.4+.9*Math.sin(i),2,2.3)
 const masso=conMat(new T.IcosahedronGeometry(.62,1),matMondo('pietra.jpg',.35,1.1));{const p=masso.attributes.position;for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i),k=1+.22*Math.sin(a*9+b*5)*Math.cos(c*8+b*3);p.setXYZ(i,a*k,b*k,c*k)}masso.computeVertexNormals()}
 // arredo del lungomare vicino al lido: panchine, fioriere, cestini, bici appoggiate
 for(let i=-86;i<120;i+=5.5){const k=Math.round((i+86)/5.5),z=4.55-i*.051;if(Math.abs(i)<15||vicinoPercorso(i,z,1.5))continue
  if(k%4==1){box(i,.46,z,1.9,.07,.48,0x9a6238,.051);box(i,.80,z+.24,1.9,.36,.06,0x9a6238,.051);for(const e of [-.75,.75])box(i+e,.22,z,.08,.44,.46,0x2c3338,.051);OST.push([i,z,.8])}
  else if(k%4==3){box(i,.27,z,1.5,.54,.62,0xd9d2c4,.051,bloccoMuro);for(let j=0;j<5;j++)box(i-.55+j*.28,.78+.1*Math.sin(j*2+k),z,.72,.68,.68,0xffffff,j*1.7+k,[FG.oleandro,FG.bouganville,FG.larga][(j+k)%3]);OST.push([i,z,.75])}
  else if(k%8==2){box(i,.45,z,.42,.9,.42,0x35524a,0,cyl);box(i,.92,z,.48,.06,.48,0x22342f,0,cyl);OST.push([i,z,.3])}}
 // fianchi del lido: doghe, tavole da surf, casse e lanterne
 for(const s of [-1,1]){for(let j=0;j<8;j++)box(s*10.84,.18+j*.17,-5.5,.09,.12,11.2,j%2?0x8a5a38:0x7a4d2f);for(const zz of [-10.8,-7.2,-3.7,-.2])box(s*10.86,1.5,zz,.14,3,.16,0x6d4429)
  const cT=[0x2f8f83,0xe9e2cf,0xd9643a];for(let j=0;j<3;j++)box(s*11.05,1.25,-8.9+j*.75,.09,2.4,.56,cT[j],0,ball,s*.10)
  for(let j=0;j<5;j++)box(s*(11.35+.1*(j%2)),.2+.4*Math.floor(j/3),-2.2-(j%3)*.72,.62,.38,.62,[0xb98a52,0xa87843][j%2],j*.2);for(const zz of [-5.4,-1.4]){box(s*10.95,2.35,zz,.16,.3,.16,0x2a2620);LUCI.push([s*11.05,2.4,zz,8,1])}OST.push([s*11.3,-2.9,.9],[s*11.2,-8.2,1])}
 // massi di protezione fra spiaggia e strada, lontano dal lido
 for(let i=-300;i<900;i+=2.6)if(Math.abs(i)>48){let r=.5+.5*Math.abs(Math.sin(i*7.3)),zz=shore(i)+68+1.6*Math.sin(i*3.1);if(incrocio(i,zz,null,.9))continue;box(i,r*.22,zz,r*1.5,r*.8,r*1.15,[0xffffff,0xd8d4cc,0xf0ece4,0xc8c4bc][Math.floor(Math.abs(i))%4],i,masso);if(Math.floor(i*10)%3==0)OST.push([i,zz,r*.6])}
 // giardini: pini, palme e alberi accanto alle case del quartiere (solo dove non ci sono strade o edifici)
 {const dentro=(X,Z)=>blocks.some(([a,b,c,d,q])=>{if(X<a-1||X>b+1||Z<c-1||Z>d+1)return false;let ins=false;for(let i=0,j=q.length-1;i<q.length;j=i++){let [u,v]=q[i],[r,s]=q[j];if((v>Z)!=(s>Z)&&X<(r-u)*(Z-v)/(s-v)+u)ins=!ins}return ins||true&&X>a&&X<b&&Z>c&&Z<d&&ins})
  const suStrada=(X,Z)=>roads.some(([a,b,u,v,L])=>{let t=Math.max(0,Math.min(1,((X-a)*u+(Z-b)*v)/L/L));return Math.hypot(X-a-u*t,Z-b-v*t)<6})
  let n=0;for(let [a,b,c,d,q] of blocks){n++;let cx=(a+b)/2,cz=(c+d)/2;if(Math.hypot(cx-60,cz-150)>520||n%3==0)continue
   let X=n%4<2?a-2.6:b+2.6,Z=n%3?c-2.4:d+2.4;if(Z<30||dentro(X,Z)||suStrada(X,Z)||X>12&&X<138&&Z>20&&Z<198)continue
   tree(X,Z,[8.5,5,6.6,4.6,3][n%5],[1,0,2,3,4][n%5],4)}}
 // muretti di recinzione con ringhiera o siepe, pilastri e cancello: il tratto più tipico delle vie della Marina.
 // Nascono attorno alle case del quartiere, mai su strade, vialetti, parco, lido o corsia dell'inseguimento.
 {const LW={primary:10,secondary:8,residential:6.5,service:4,footway:1.8,path:1.4,pedestrian:5,cycleway:2.6,river:32,stream:5,rail:4,track:3},vie=[]
  for(let [q,t] of D.r)for(let j=1;j<q.length;j++){let [a,b]=q[j-1],[c,d]=q[j];if(Math.hypot((a+c)/2-60,(b+d)/2-150)<640)vie.push([a,b,c-a,d-b,(LW[t]||6)/2+1.35])}
  const dVia=(X,Z)=>{let m=1e9;for(let [a,b,u,v,w] of vie){let t=Math.max(0,Math.min(1,((X-a)*u+(Z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(X-a-u*t,Z-b-v*t)-w)}return m}
  const inCasa=(X,Z,salta)=>blocks.some(k=>{if(k===salta)return false;let [a,b,c,d,q]=k;if(X<a-.6||X>b+.6||Z<c-.6||Z>d+.6)return false;let ins=false;for(let i=0,j=q.length-1;i<q.length;j=i++){let [u,v]=q[i],[r,s]=q[j];if((v>Z)!=(s>Z)&&X<(r-u)*(Z-v)/(s-v)+u)ins=!ins}return ins})
  const muro=[0xe9e2d2,0xdcd4c2,0xf1ede4,0xcfc9bb],ferro=[0x2f4a3e,0x2b2b2b,0x5a4634,0xf2f2ee];let n=0;const RP=[],RU=[]
  for(let k of blocks){n++;const [a,b,c,d,q]=k,cx=(a+b)/2,cz=(c+d)/2,area=(b-a)*(d-c)
   if(Math.hypot(cx-60,cz-150)>500||area<45||area>900||cz<34||n%7==0)continue
   let L=0,ux=1,uz=0;for(let j=0;j<q.length;j++){let p=q[j],r=q[(j+1)%q.length],l=Math.hypot(r[0]-p[0],r[1]-p[1]);if(l>L){L=l;ux=(r[0]-p[0])/l;uz=(r[1]-p[1])/l}}
   let s0=1e9,s1=-1e9,t0=1e9,t1=-1e9;for(let [X,Z] of q){let s=X*ux+Z*uz,t=-X*uz+Z*ux;s0=Math.min(s0,s);s1=Math.max(s1,s);t0=Math.min(t0,t);t1=Math.max(t1,t)}
   const m=2.2+.5*(n%3);s0-=m;s1+=m;t0-=m;t1+=m;const P=(s,t)=>[s*ux-t*uz,s*uz+t*ux],ang=[[s0,t0,s1,t0],[s1,t0,s1,t1],[s1,t1,s0,t1],[s0,t1,s0,t0]],siepe=n%3==0,km=muro[n%4],kf=ferro[n%4]
   // il cancello va sul lato più vicino a una via
   let latoVia=0,dm=1e9;ang.forEach(([e,f,g,h],i)=>{let [X,Z]=P((e+g)/2,(f+h)/2),dd=dVia(X,Z);if(dd<dm){dm=dd;latoVia=i}})
   ang.forEach(([e,f,g,h],lato)=>{const [x1,z1]=P(e,f),[x2,z2]=P(g,h),len=Math.hypot(x2-x1,z2-z1),np=Math.max(1,Math.round(len/1.1)),dx=(x2-x1)/len,dz=(z2-z1)/len,ry=-Math.atan2(dz,dx)
    let ok=[];for(let i=0;i<np;i++){let f2=(i+.5)/np,X=x1+(x2-x1)*f2,Z=z1+(z2-z1)*f2;ok.push(dVia(X,Z)>0&&!inCasa(X,Z,k)&&!vicinoPercorso(X,Z,3.4)&&!(X>10&&X<140&&Z>18&&Z<200)&&Z>30)}
    for(let i=0;i<np;){if(!ok[i]){i++;continue}let j=i;while(j<np&&ok[j])j++
     let A=i/np*len,B=j/np*len;i=j;if(B-A<2.2)continue
     const tratto=(A,B)=>{let mx=x1+dx*(A+B)/2,mz=z1+dz*(A+B)/2,l=B-A;box(mx,.42,mz,l,.84,.22,n%5==2?0xffffff:km,ry,n%5==2?bloccoPietra:bloccoMuro);box(mx,.87,mz,l+.04,.07,.26,0xbdb7aa,ry)
      if(siepe){box(mx,1.28,mz,l-.1,.86,.52,0xffffff,ry,bloccoSiepe);for(let f2=A+.4;f2<B-.2;f2+=.95)box(x1+dx*f2,1.66,z1+dz*f2,1.35,.42,.86,0xe6f4d4,f2,FG.bassa);for(let f2=A+.8;f2<B-.4;f2+=1.5)for(let s of [-1,1])box(x1+dx*f2-dz*.26*s,1.25,z1+dz*f2+dx*.26*s,.9,.85,.4,0xdcecc8,ry,FG.bassa)}
      else{let p=[[x1+dx*A,.9,z1+dz*A],[x1+dx*B,.9,z1+dz*B],[x1+dx*B,1.56,z1+dz*B],[x1+dx*A,1.56,z1+dz*A]],u=[[0,0],[l/.22,0],[l/.22,1],[0,1]];for(let j2 of [0,1,2,0,2,3]){RP.push(...p[j2]);RU.push(...u[j2])}}
      MURI.push([x1+dx*A,z1+dz*A,x1+dx*B,z1+dz*B])}
     const pil=f2=>{box(x1+dx*f2,.85,z1+dz*f2,.36,1.7,.36,n%5==2?0xffffff:km,ry,n%5==2?bloccoPietra:bloccoMuro);box(x1+dx*f2,1.74,z1+dz*f2,.46,.08,.46,n%2?0xb4573a:0xcfcabf,ry)}
     if(lato==latoVia&&B-A>6.5){let mid=(A+B)/2;tratto(A,mid-1.25);tratto(mid+1.25,B);pil(mid-1.25);pil(mid+1.25)
      box(x1+dx*mid,.9,z1+dz*mid,2.2,1.5,.05,kf,ry);box(x1+dx*mid,1.68,z1+dz*mid,2.3,.06,.08,kf,ry);MURI.push([x1+dx*(mid-1.25),z1+dz*(mid-1.25),x1+dx*(mid+1.25),z1+dz*(mid+1.25)])}
     else tratto(A,B)
     pil(A);pil(B)
     // oleandri e bouganville che sporgono dal muro
     for(let f2=A+1;f2<B-1;f2+=4.2)if((n*7+lato*3+Math.floor(f2*5))%5<2){const X=x1+dx*f2,Z=z1+dz*f2,k=[FG.bouganville,FG.oleandro,FG.larga][(n+lato+Math.floor(f2))%3];for(let i2=0;i2<4;i2++){let t=i2*1.6+f2;box(X+Math.cos(t)*.55*Math.abs(dx)+Math.cos(t)*.12,1.55+.4*Math.sin(i2*2.1+f2),Z+Math.sin(t)*.55*Math.abs(dz)+Math.sin(t)*.12,1.25,1.05,1.05,0xffffff,t,k)}}}})}
  // tutte le ringhiere in un'unica rete con una piccola texture trasparente: due triangoli per tratto
  if(RP.length){let c=document.createElement('canvas');c.width=16;c.height=64;let g=c.getContext('2d');g.fillStyle='#26382f';g.fillRect(6,0,3,64);g.fillRect(0,2,16,5);g.fillRect(0,50,16,4)
   let tx=new T.CanvasTexture(c);tx.wrapS=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;tx.magFilter=T.NearestFilter
   let ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(RP,3));ge.setAttribute('uv',new T.Float32BufferAttribute(RU,2));ge.computeVertexNormals()
   let me=new T.Mesh(ge,new T.MeshLambertMaterial({map:tx,alphaTest:.4,side:T.DoubleSide}));me.castShadow=true;me.frustumCulled=false;S.add(me)}}
 {const libero=(X,Z,m)=>!blocks.some(([a,b,c,d])=>X>a-m&&X<b+m&&Z>c-m&&Z<d+m)&&!MURI.some(([a,b,c,d])=>{let u=c-a,v=d-b,t=Math.max(0,Math.min(1,((X-a)*u+(Z-b)*v)/(u*u+v*v||1)));return Math.hypot(X-a-u*t,Z-b-v*t)<m}),fili=[];let ka=0,kp=0
  for(let [q,t,nome] of D.r){if(!['residential','secondary','tertiary','unclassified'].includes(t))continue;const w=LARG[t]||6;let prima=null,rest=9
   for(let j=1;j<q.length;j++){const [a,b]=q[j-1],[c,d]=q[j],L=Math.hypot(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L;if(Math.hypot((a+c)/2-60,(b+d)/2-150)>620)continue
    for(let f=6;f<L-6;f+=6.4){ka++;const s=Math.sin(ka*12.9)*43758,r=s-Math.floor(s);if(r>.34)continue;const lato=r<.17?1:-1,o=w/2-1.0,X=a+ux*f-uz*o*lato,Z=b+uz*f+ux*o*lato
     if(vicinoPercorso(X,Z,4.4)||incrocio(X,Z,q,3.4)||Z<20||!libero(X,Z,1.1)||[[19.5,120],[13,62],[5,30],[0,9]].some(([e,g])=>Math.hypot(X-e,Z-g)<9))continue
     box(X,.03,Z,1,1,1,[0xf2f3f4,0xb9bec4,0x23272d,0x1d3f7a,0x9c1f22,0x6f7a80,0xe9e4d6,0x27506b][ka%8],-Math.atan2(uz,ux)+(lato>0?Math.PI:0),autoG);for(const s of [-.45,.45])MURI.push([X-ux*2-uz*s,Z-uz*2+ux*s,X+ux*2-uz*s,Z+uz*2+ux*s])}
    for(rest;rest<L;rest+=30){const X=a+ux*rest+uz*(w/2+1.25),Z=b+uz*rest-ux*(w/2+1.25);if(incrocio(X,Z,q,.6)||vicinoPercorso(X,Z,2.2)||!libero(X,Z,.25)||Z<16){prima=null;continue}
     kp++;OST.push([X,Z,.18]);box(X,3.7,Z,.2,7.4,.2,0x9a948a,0,cyl);const ry=-Math.atan2(uz,ux);box(X,7.05,Z,.09,.09,1.3,0x6b665e,ry);
     if(kp%2==0){box(X-uz*.75,6.35,Z+ux*.75,.07,.07,1.5,0x7c8285,ry);box(X-uz*1.5,6.3,Z+ux*1.5,.22,.12,.6,0xc9cdd0,ry);LUCI.push([X-uz*1.5,6.2,Z+ux*1.5])}
     const te=[-.55,0,.55].map(k=>[X-uz*k,7.12,Z+ux*k]);if(prima)for(let k=0;k<3;k++){const A=prima[k],B=te[k];for(let i=0;i<8;i++){const P=u=>[A[0]+(B[0]-A[0])*u,A[1]-2.6*u*(1-u),A[2]+(B[2]-A[2])*u];fili.push(...P(i/8),...P((i+1)/8))}}prima=te}
    rest-=L}}
  giardini();dettagliCitta()
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fili,3));S.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x24282c,transparent:true,opacity:.75})))
  // ciuffi d'erba nel parco, lungo i muri e sul bordo della spiaggia
  const s2=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v)};for(let i=0;i<2600;i++){const X=14+122*s2(i),Z=22+176*s2(i+9999),h=.22+.3*s2(i+555);if(incrocio(X,Z,null,.2)||PIAZZA.nel(X,Z)&&verde(X,Z)<1)continue;box(X,-.01,Z,h*1.5,h,h*1.5,[0xffffff,0xf4e8c0,0xe2f0c8][i%3],i,erbettaG)}
  for(let i=0;i<MURI.length;i+=2){const [a,b,c,d]=MURI[i],k=s2(i);const X=a+(c-a)*k,Z=b+(d-b)*k;box(X+.2*Math.sin(i),-.02,Z+.2*Math.cos(i),.5,.3+.2*k,.5,0xf0e6bc,i,erbettaG)}
  for(let i=0;i<500;i++){const X=-260+640*s2(i+31),Z=shore(X)+58+13*s2(i+77);if(Math.abs(X)<26)continue;box(X,-.02,Z,.6,.35+.35*s2(i+5),.6,0xf6e7b4,i,erbettaG)}}
 for(let i=-34;i<105;i+=16)lamp(i,193.5+i*.043)
 for(let i=-32;i<100;i+=13)if(i< -29||i>0)tree(i,187+Math.sin(i)*4,7+Math.sin(i))
 for(let i=0;i<16;i++)tree(24+110*((i*.618)%1),30+48*((i*.382)%1),[7.5,9,6.6,5][i%4],[0,1,2,3][i%4]);for(let i=0;i<30;i++)tree(22+112*((i*.618+.3)%1),28+165*((i*.382+.1)%1),2.4,4);for(let i=0;i<22;i++)tree(26+i%5*15+4*Math.sin(i),85+Math.floor(i/5)*17,7.4+1.6*Math.cos(i),i%4==1?1:0)
 for(let a of [68,75,84]){
 box(a,1,167,2,.16,2,0xf4af22);box(a,2.99,167,3,1.11,3,a==75?0xef5531:0x2562a2,0,new T.ConeGeometry(.5,1,4))
 for(let s of [-1,1])for(let t of [-1,1])box(a+s*.88,1.28,167+t*.88,.13,2.56,.13,0xe69019)
 box(a-1.95,.58,167,2.58,.12,.91,0xf45c16,0,cube,.42)}
 let q=D.b.find(b=>b[3]=='108536178')[0]
 for(let j=0;j<q.length;j++){let a=q[j],b=q[(j+1)%q.length];tri([a[0],6.1,a[1]],[b[0],6.1,b[1]],[-24,13,165],0x674039)}
 build(2)
 function cross(x,h,z){box(x,h,z,.14,2,.14,dark);box(x,h+.3,z,.14,.15,1.1,dark)}
 cross(-24,13.85,165)
 for(let s of [-1,1]){box(-6.19,2.8,166+s*6,.68,5.6,.68,stone);box(-5.96,2.15,166+s,1.1,4.3,1.95,0x28383e)}
 box(-5.5,5.66,166,3.2,.64,17,0x4c372f)
 for(let i=0;i<2;i++){let h=10+i*2,z=146+i*3;box(-12,h/2,z,2,h,2.5,stone)
 for(let s of [-1,1]){box(-12,h+1,z+s,2,2,.43,stone);box(-12,h+2.45,z+s*.55,2,.32,1.62,stone,Math.PI/2,cube,s*.64)}
 box(-12,h+1,z,1,1,1,0x4e4539,0,cone);cross(-12,h+3.68,z)}
}
function street(){
 let lat=39.910044+(.8278*x+.561*z)/111035,lon=15.767055+(-.561*x+.8278*z)/85500
 window.open('https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+'%2C'+lon+'&heading='+((235.88-yaw*180/Math.PI+3600)%360)+'&pitch=0','_blank','noopener')}
function vista(a,b,t){if(!G.free)return;air=false;luce();go(a,b,t);tilt=.045;first=true;locate()}
// lampade di strada: testa luminosa e, vicino a Gianni, poche luci vere che lo seguono
const LUCI=[]
// luci calde all'ingresso del lido quando scende la sera
let luciSera=[],luciMobili=[],aloni=null,pozze=null
function lampioni(sera){
 if(!luciSera.length){for(let [a,b,c] of [[0,2.6,-4],[0,3.4,3],[-7,2.6,-13],[7,2.6,-13]]){let l=new T.PointLight(0xffb765,0,18,1.5);l.position.set(a,b,c);S.add(l);luciSera.push(l)}
  for(let i=0;i<4;i++){let l=new T.PointLight(0xffb060,0,28,1.3);S.add(l);luciMobili.push(l)}
  for(let i=-34;i<105;i+=16)LUCI.push([i,4.0,193.5+i*.043+.89]);for(let x=-220;x<950;x+=22)if(Math.abs(x)>8)LUCI.push([x,4.8,7-x*.051])
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,236,200,1)');r.addColorStop(.16,'rgba(255,196,110,.75)');r.addColorStop(.5,'rgba(255,150,60,.16)');r.addColorStop(1,'rgba(255,130,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64)
  const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(LUCI.flatMap(l=>l.slice(0,3)),3));aloni=new T.Points(b,new T.PointsMaterial({map:new T.CanvasTexture(c),size:3.4,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,color:new T.Color(1.7,1.35,1)}));aloni.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nmvPosition.xyz*=1.-.5/max(1.,length(mvPosition.xyz));gl_Position=projectionMatrix*mvPosition;')};aloni.frustumCulled=false;S.add(aloni)
  const pg=new T.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);pozze=new T.InstancedMesh(pg,new T.MeshBasicMaterial({map:aloni.material.map,color:0xffa95a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3}),LUCI.length);const m=new T.Matrix4();LUCI.forEach((l,i)=>{m.makeScale(l[3]??15,1,l[3]??15).setPosition(l[0],.13,l[2]);pozze.setMatrixAt(i,m)});pozze.frustumCulled=false;S.add(pozze);dettagliFine()}
 let k=Math.max(0,Math.min(1,(sera-.6)/.35));for(let l of luciSera)l.intensity=Math.max(0,sera-.45)*(34-20*cielo.notte)
 for(let l of luciMobili)l.intensity=k*(34-6*cielo.notte)*(l.userData.f||1);aloni.visible=k>.02;aloni.material.opacity=k;pozze.visible=k>.02;piazzaLuci(sera,cielo.notte);pozze.material.opacity=k*(.16+.20*cielo.notte);if(typeof matVivi!='undefined'&&matVivi)matVivi.emissiveIntensity=k*1.9}
let tLuci=0
function seguiLuci(dt){tLuci-=dt;if(tLuci>0||!luciMobili.length||luciMobili[0].intensity<=0)return;tLuci=.4;const X=hero.position.x,Z=hero.position.z;LUCI.filter(l=>!l[4]).map(l=>[Math.hypot(l[0]-X,l[2]-Z),l]).sort((a,b)=>a[0]-b[0]).slice(0,4).forEach(([,l],i)=>{const q=luciMobili[i];q.position.set(l[0],l[1]-.3,l[2]);q.userData.f=Math.min(1,Math.pow((l[3]??15)/14,2));q.intensity=Math.max(0,Math.min(1,(cielo.sera-.6)/.35))*(34-6*cielo.notte)*q.userData.f+.001})}
