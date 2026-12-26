// Dettagli e prestazioni: muri vissuti, rilievo dei materiali, chiesa, foglie secche, coni di luce, pulviscolo, LOD, risoluzione adattiva.
const LIV=['Bassa','Media','Alta','Ultra'],DT={alberi:[],lod:[],coni:null,polv:null,t:0}
const invecchia=m=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vMu;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMu=position;')
 s.fragmentShader='varying vec3 vMu;\n'+RUM_N.replace(/hN/g,'hM').replace(/nN/g,'nM')+'float fM(vec2 p){return nM(p)*.55+nM(p*2.3+7.)*.28+nM(p*5.1+3.)*.17;}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vec2(vMu.x*.83+vMu.z*.97,vMu.y);float casa=nM(floor(vMu.xz*.045)*3.7),y=vMu.y,g=dot(diffuseColor.rgb,vec3(.33));
 float usura=smoothstep(.25,.8,casa),tono=fM(p*.22);diffuseColor.rgb*=.90+.19*tono;
 float cro=smoothstep(.60,.635,fM(p*.62+casa*40.))*smoothstep(3.4,.5,y)*usura;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.485,.455)*(.75+.5*fM(p*3.)),cro*.85);
 float muf=smoothstep(1.25,.0,y+(fM(p*1.7)-.5)*2.1);diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.49,.43),muf*(.35+.5*usura));
 float col=smoothstep(.62,.95,nM(vec2(p.x*2.6,p.y*.10+casa*9.)))*smoothstep(2.,5.5,y);diffuseColor.rgb*=1.-.20*col*(.4+usura);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(g*.95),.05);}`)};m.customProgramCacheKey=()=>'muriVissuti';return m}
// rilievo: la trama stessa fa da altezza, senza scaricare altro
const RIL={'intonaco.jpg':2.2,'pietra.jpg':5,'lastre.jpg':3,'legno.jpg':2.2,'asfalto.jpg':2.2,'sabbia.jpg':2.4,'terra.jpg':3,'coppi.jpg':6,'erba.jpg':3,'siepe.jpg':4}
function rilievo(q){const f=new Map(Object.entries(RIL).filter(([n])=>TX[n]).map(([n,v])=>[TX[n],v])),visti=new Set();S.traverse(o=>{if(!o.isMesh)return;for(const m of [].concat(o.material)){if(visti.has(m)||!m.isMeshLambertMaterial||!f.has(m.map))continue;visti.add(m);const b=q>0?m.map:null;if(m.bumpMap!==b){m.bumpMap=b;m.bumpScale=f.get(m.map);m.needsUpdate=true}}});for(const n in TX)TX[n].anisotropy=[2,6,12,16][q]}
// chiesa di Stella Maris: volumi veri della mappa; portale, rosone, cornici e vetrate sono un'interpretazione
function chiesaDettagli(){const A=[-6.13,157.44],B=[-7.17,174.57],Q=[[-6.13,157.44],[-7.17,174.57],[-27.58,177.75],[-40.3,165.1],[-28.46,151.19]],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=(B[0]-A[0])/L,ez=(B[1]-A[1])/L,nx=ez,nz=-ex,ry=-Math.atan2(ez,ex),b=(a,y,o,w,h,d,c,g,rz=0)=>box(A[0]+ex*a+nx*o,y,A[1]+ez*a+nz*o,w,h,d,c,ry,g,rz),m=L/2,PI=0xe9ddc6,PS=0xc9b898
 Q.forEach(([x,z],i)=>{const [u,v]=Q[(i+1)%5],l=Math.hypot(u-x,v-z),r=-Math.atan2(v-z,u-x),n=[(v-z)/l,-(u-x)/l],P=(a,o)=>[x+(u-x)*a/l+n[0]*o,z+(v-z)*a/l+n[1]*o],bb=(a,y,o,w,h,d,c,g)=>{const p=P(a,o);box(p[0],y,p[1],w,h,d,c,r,g)}
  if(i){bb(l/2,.45,.06,l,.9,.14,PS,bloccoPietra);bb(l/2,5.62,.1,l,.22,.22,PI,bloccoMuro)}else for(const a of [m/2-1.2,L-m/2+1.2])bb(a,.45,.06,m-2.4,.9,.14,PS,bloccoPietra),bb(l/2,5.62,.1,l,.22,.22,PI,bloccoMuro)
  bb(.25,2.9,.1,.6,5.6,.3,PI,bloccoMuro)
  if(i){const k=Math.max(2,Math.round(l/4));for(let j=0;j<k;j++){const a=(j+.5)*l/k;bb(a,3.2,.09,1.0,2.9,.12,PI,bloccoMuro);bb(a,3.2,.13,.72,2.5,.08,0x1d2b3a);for(let q=0;q<5;q++)bb(a,2.2+q*.5,.185,.62,.40,.02,[0x3f6fa8,0xc48a35,0x7c3440,0x3b7a62,0xd9b04a][(q+j)%5]);bb(a,3.2,.2,.04,2.5,.03,0x2a2a2a);bb(a,1.66,.14,1.2,.12,.3,PS,bloccoPietra)}}})
 // portale: resta il corpo scuro della demo dell'autore, con stipiti, timpano e ante a formelle in bronzo; gradini in pietra
 const F=1.02;for(const s of [-1,1]){b(m+s*2.28,2.1,F-.35,.46,4.2,1.3,PI,bloccoMuro);b(m+s*2.28,.22,F-.3,.62,.44,1.4,PS,bloccoPietra);b(m+s*2.28,4.16,F-.3,.62,.2,1.4,PS,bloccoMuro)
  for(let i=0;i<5;i++)for(const t of [-1,1]){b(m+s*1.0+t*.44,.62+i*.80,F+.0,.70,.66,.05,0x39505a);b(m+s*1.0+t*.44,.62+i*.80,F+.03,.50,.46,.03,0x4c6772);b(m+s*1.0+t*.44,.62+i*.80,F+.05,.12,.12,.03,0xb79a58)}b(m+s*.13,1.9,F+.08,.05,.62,.09,0xc9a24b);b(m+s*1.18,4.98,F-.3,2.75,.2,1.45,PI,bloccoMuro,s*-.27)}
 b(m,2.15,F+.02,.05,4.2,.04,0x151d20);b(m,4.42,F-.3,5.2,.32,1.45,PI,bloccoMuro);b(m,4.86,F-.5,2.9,.5,.9,PI,bloccoMuro);b(m,4.86,F-.02,.10,.62,.10,0xb79a58);b(m,4.94,F-.02,.36,.10,.10,0xb79a58)
 b(m,.09,F+.55,6.2,.18,1.5,PS,bloccoPietra);b(m,.24,F+.25,5.5,.14,1.0,PS,bloccoPietra)
 for(const s of [-1,1]){b(m+s*3.1,2.9,.25,.16,.42,.3,0x23211c);LUCI.push([A[0]+ex*(m+s*3.1)+nx*.75,2.95,A[1]+ez*(m+s*3.1)+nz*.75,9])}
 // nicchie con vetrata ai lati del portale
 for(const s of [-1,1]){const a=m+s*4.75;b(a,3.2,.1,1.5,2.7,.14,PI,bloccoMuro);b(a,3.2,.15,1.1,2.3,.08,0x1d2b3a);for(let i=0;i<4;i++)for(let j=0;j<3;j++)b(a-.35+j*.35,2.3+i*.6,.2,.29,.5,.02,[0x3f6fa8,0x3f8fb8,0xd9b04a,0x7c3440,0x3b7a62][(i*2+j)%5])}}
// foglie cadute sotto gli alberi: si vedono solo da vicino
const fogliaS=(()=>{const g=new THREE.CircleGeometry(.5,5);g.rotateX(-Math.PI/2);g.scale(1,1,.55);g.userData.ombra=false;g.userData.vicino=1;return g})()
function foglieSecche(){let k=3;const r=()=>(k=(k*16807)%2147483647)/2147483647;for(const [x,z,H] of DT.alberi)if(Math.hypot(x-60,z-120)<330)for(let i=0;i<13;i++){const t=r()*6.28,q=H*(.10+.42*Math.sqrt(r()));box(x+Math.cos(t)*q,.10+.012*r(),z+Math.sin(t)*q,.10+.07*r(),1,.10+.07*r(),[0xa8763a,0x8a5a2c,0xc29a4a,0x7a6a34,0x9c5a2e][i%5],r()*6.28,fogliaS)}}
// aste di luce sotto i lampioni
function coniLuce(){const L=LUCI.filter(l=>l[1]>3.2&&(l[3]??15)>9),g=new THREE.CylinderGeometry(.10,1,1,20,1,true);g.translate(0,-.5,0)
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,uniforms:{k:{value:0}},vertexShader:'varying float h;varying vec3 n,p;void main(){h=-position.y;vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*vec3(normal.x,.0,normal.z));p=w.xyz;gl_Position=projectionMatrix*w;}',fragmentShader:'uniform float k;varying float h;varying vec3 n,p;void main(){float b=pow(abs(dot(normalize(n),normalize(vec3(p.x,0.,p.z)))),4.2);float a=b*(1.-h)*(1.-h*.55)*smoothstep(.6,2.5,-p.z)*smoothstep(95.,30.,-p.z);gl_FragColor=vec4(vec3(1.,.60,.27)*a*k*.12,0.);\n#include <colorspace_fragment>\n}'})
 DT.coni=new THREE.InstancedMesh(g,m,L.length);const M=new THREE.Matrix4();L.forEach((l,i)=>{M.makeScale(2.3,l[1],2.3).setPosition(l[0],l[1],l[2]);DT.coni.setMatrixAt(i,M)});DT.coni.frustumCulled=false;DT.coni.renderOrder=2;S.add(DT.coni)}
// pulviscolo di giorno, falene e umidità di notte: una nuvola che segue la camera
function pulviscolo(){const N=420,P=[];let k=9;const r=()=>(k=(k*16807)%2147483647)/2147483647;for(let i=0;i<N*3;i++)P.push(r());const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3))
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,uniforms:{vento,cam:{value:new THREE.Vector3()},H:{value:720},tinta:{value:new THREE.Color()}},vertexShader:'uniform float vento,H;uniform vec3 cam;varying float a;void main(){vec3 B=vec3(18.,5.5,18.),q=position*B+vec3(vento*.22+sin(vento*.7+position.y*40.)*.35,sin(vento*.5+position.x*50.)*.3,vento*.12+cos(vento*.6+position.z*40.)*.35);vec3 w=vec3(mod(q.x-cam.x,B.x)-B.x*.5+cam.x,mod(q.y,B.y)+.15,mod(q.z-cam.z,B.z)-B.z*.5+cam.z);vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float d=-v.z;a=smoothstep(.8,2.2,d)*smoothstep(9.,5.,length(w-cam))*(.55+.45*sin(vento*1.7+position.x*90.));gl_PointSize=max(1.2,.020*H/max(d,.5));}',fragmentShader:'uniform vec3 tinta;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tinta*a*smoothstep(1.,.1,d),0.);\n#include <colorspace_fragment>\n}'})
 DT.polv=new THREE.Points(g,m);DT.polv.frustumCulled=false;DT.polv.renderOrder=4;S.add(DT.polv)}
function dettagliCitta(){chiesaDettagli();foglieSecche()}
function dettagliFine(){coniLuce();pulviscolo();rilievo(QUAL)}
function dettagliTick(dt){if(!DT.polv)return;const k=Math.max(0,Math.min(1,(cielo.sera-.6)/.35));DT.coni.visible=k>.02&&QUAL>0;DT.coni.material.uniforms.k.value=k*(.5+.8*cielo.notte)
 DT.polv.visible=QUAL>0&&!air;DT.polv.geometry.setDrawRange(0,[0,170,300,420][QUAL]);const u=DT.polv.material.uniforms;u.cam.value.copy(C.position);u.H.value=R.domElement.height/Math.tan(C.fov*Math.PI/360)*.5;u.tinta.value.setRGB(1,.92,.75).multiplyScalar(.34-.10*cielo.sera).lerp(new THREE.Color(.30,.24,.16),cielo.notte)
 DT.t-=dt;if(DT.t>0)return;DT.t=.4;const lim=[14,24,60,150][QUAL];for(const m of DT.lod){const s=m.boundingSphere,d=Math.max(0,C.position.distanceTo(s.center)-s.radius*.7);if(m.userData.bassa)m.geometry=d>(m.userData.alta.userData.auto?[6,12,30,80][QUAL]:lim)?m.userData.bassa:m.userData.alta;else m.visible=d<m.userData.taglio;if(m.userData.bassa)m.castShadow=d<75}}
// livello adatto al dispositivo la prima volta
function livelloIniziale(){const tocco=navigator.maxTouchPoints>0,mem=navigator.deviceMemory||4;return tocco?1:innerWidth*devicePixelRatio>=2400&&mem>=8?2:mem>=8?2:1}
// risoluzione adattiva: prima si riduce la nitidezza a passi, poi la qualità; se non serve si torna indietro
const AD={scala:1,giu:0,su:0,fps0:0,blocco:0}
function adatta(fps){if(AD.blocco>0){AD.blocco--;return}
 if(AD.fps0){const meglio=fps/AD.fps0;if(meglio<1.06&&fps>=27){AD.scala=Math.min(1,AD.scala+.15);AD.blocco=60;resize()}AD.fps0=0;return}
 if(fps<44&&AD.scala>.62){if(++AD.giu>=4){AD.giu=0;AD.fps0=fps;AD.scala=Math.max(.6,AD.scala-.15);AD.blocco=1;resize()}}else AD.giu=0
 if(fps>57&&AD.scala<1){if(++AD.su>=14){AD.su=0;AD.scala=Math.min(1,AD.scala+.1);resize()}}else AD.su=0}
