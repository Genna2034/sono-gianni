// Notte di luna: controluce, asfalto bagnato, luci del paese, lampare al largo, luminarie sul lungomare.
// Le lucine sulle colline e le barche sono scenografia: non indicano case o punti reali.
const NT={n:{value:0},luna:{value:new THREE.Vector3(0,1,0)},camW:{value:new THREE.Matrix4()},luci:null,vetrine:[],barche:[]}
const RUM_N='float hN(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hN(i),hN(i+vec2(1.,0.)),f.x),mix(hN(i+vec2(0.,1.)),hN(i+vec2(1.,1.)),f.x),f.y);}\n'
function notturna(m,contro){
 if(m.userData.nt||!(m.isMeshLambertMaterial||m.isMeshStandardMaterial))return;m.userData.nt=1
 const prima=m.onBeforeCompile,chiave=m.customProgramCacheKey.call(m),bagna=!!m.userData.bagnato
 m.onBeforeCompile=function(s,r){prima.call(m,s,r);s.uniforms.nN_=NT.n;s.uniforms.lunaV=NT.luna;s.uniforms.camW=NT.camW
  s.fragmentShader='uniform float nN_;uniform vec3 lunaV;uniform mat4 camW;\n'+RUM_N+s.fragmentShader.replace('#include <opaque_fragment>',`float pozza=0.;
if(nN_>.01){vec3 Vv=normalize(vViewPosition),wp=(camW*vec4(-vViewPosition,1.)).xyz,nw=mat3(camW)*normal;
 float fr=pow(1.-clamp(abs(dot(Vv,normal)),0.,1.),2.6),die=smoothstep(-.1,.75,dot(-Vv,lunaV))*smoothstep(-.35,.5,dot(normal,lunaV));
 outgoingLight+=nN_*fr*die*vec3(.42,.56,.86)*${contro?'2.6':'.30'}*(.12+dot(diffuseColor.rgb,vec3(.33)));
 float parete=1.-smoothstep(.35,.8,abs(nw.y)),basso=exp(-max(wp.y,0.)*.30),macchia=(.25+.95*nN(wp.xz*.085))*smoothstep(-34.,-9.,wp.z);
 outgoingLight+=nN_*diffuseColor.rgb*vec3(1.,.52,.20)*${contro?'.05':'.30'}*parete*basso*macchia;
 ${bagna?'pozza=smoothstep(.42,.68,nN(wp.xz*.42)*.62+nN(wp.xz*1.35+9.)*.38);outgoingLight*=mix(1.,mix(.62,.34,pozza),nN_);':''}}
#include <opaque_fragment>`)}
 if(bagna){const f=m.onBeforeCompile;m.onBeforeCompile=function(s,r){f(s,r);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(nN_>.5)gl_FragColor.a=3.+pozza;')}}
 m.customProgramCacheKey=()=>chiave+'|n'+(contro?1:0)+(bagna?1:0);m.needsUpdate=true}
function vestiNotte(){S.traverse(o=>{if(!o.isMesh)return;for(const m of [].concat(o.material))notturna(m,!!o.isSkinnedMesh)})}
// ---------- tutte le lucine in un solo oggetto ----------
function lucine(){
 const P=[],K=[],Z=[],ps=(x,y,z,c,s,f=Math.random())=>{P.push(x,y,z);K.push(...c);Z.push(s,f)}
 let sm=7;const r=()=>(sm=(sm*16807)%2147483647)/2147483647,caldo=()=>{const k=r();return k<.72?[1,.62+.12*r(),.26+.1*r()]:k<.93?[1,.86,.62]:[.72,.85,1]}
 // paese e colline: punti sul terreno vero, raccolti in grappoli
 {const p=NT.monti;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y<1||y>430||z<240)continue;const g=Math.sin(x*.0031+1.3)+Math.sin(z*.0043+x*.0011)+.8*Math.sin(x*.0101+z*.0077),d=Math.max(0,.16+g*.28)*(1-y/470);const n=d>r()?1+Math.floor(3.2*r()*d*2):0
   for(let k=0;k<n;k++)ps(x+58*(r()-.5),y+5+7*r(),z+58*(r()-.5),caldo().map(v=>v*(.7+1.2*r())),3.2+3*r())}}
 // costa lontana, a destra e a sinistra del golfo
 for(let i=0;i<520;i++){const s=i%2?1:-1,x=s*(1500+3300*Math.pow(r(),.8));ps(x,3+38*r()*r(),(s>0?260:-300)+260*r()-(s<0?0:.05*x),caldo(),4+3*r())}
 // luminarie sul lungomare: festoni fra un lampione e l'altro
 const F=[];for(let x=-220;x<330;x+=22){const a=[x,4.75,7-x*.051],b=[x+22,4.75,7-(x+22)*.051];for(let i=0;i<=20;i++){const u=i/20,q=[a[0]+22*u,4.75-3.6*u*(1-u)*(Math.abs(x+11)<20?.35:1),a[2]+(b[2]-a[2])*u];if(i){F.push(...NT._q,...q)}NT._q=q;if(i<20)ps(q[0],q[1]-.07,q[2],[1.25,.80,.36],.34)}}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(F,3));const fili=new THREE.LineSegments(fg,new THREE.LineBasicMaterial({color:0x15181b}));NT.fili=fili;S.add(fili)
 // palme del lungomare avvolte di lucine
 for(let i=-209;i<330;i+=22)if(Math.abs(i)>16){const zz=5.4-i*.051,H=6.4+.9*Math.sin(i);for(let k=0;k<58;k++){const u=k/58,t=u*52;ps(i+.27*Math.cos(t),.5+u*(H*.74),zz+.27*Math.sin(t),[1.2,.74,.30],.22)}}
 // tettoia del lido
 for(let i=0;i<54;i++)ps(-10.7+i*.404,2.98,.42,[1.3,.85,.42],.27);for(let i=0;i<54;i++)ps(-10.7+i*.404,2.98,-11.35,[1.3,.85,.42],.27)
 // lampare al largo
 for(const [x,d] of [[-150,330],[-40,520],[-260,640],[70,410],[180,700],[-420,880]]){const z=shore(x)-d;NT.barche.push([x,3.2,z]);ps(x,3.4,z,[3.2,2.5,1.5],5);ps(x+3,2.4,z,[1.6,1.1,.5],2.4)
  const b=new THREE.Mesh(new THREE.BoxGeometry(9,1.5,2.6),new THREE.MeshLambertMaterial({color:0x1b2a36}));b.position.set(x,.9,z);b.userData.barca=1;S.add(b);NT.scafi=(NT.scafi||[]);NT.scafi.push(b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('tinta',new THREE.Float32BufferAttribute(K,3));g.setAttribute('q',new THREE.Float32BufferAttribute(Z,2))
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,uniforms:{vento,k:{value:0},H:{value:720}},vertexShader:'attribute vec3 tinta;attribute vec2 q;uniform float vento,H;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);m.xyz*=1.-min(.4,.12*length(m.xyz))/length(m.xyz);gl_Position=projectionMatrix*m;float px=q.x*H/-m.z;gl_PointSize=max(px,H*.0032);float far=clamp(px/(H*.0032),.0,1.);c=tinta*(.82+.18*sin(vento*(1.+3.*q.y)+q.y*60.))*mix(.55,1.,far)*exp(m.z*.00012);}',fragmentShader:'uniform float k;varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);gl_FragColor=vec4(c*(a*a*.55+smoothstep(.42,.12,d)*2.4)*k,0.);\n#include <colorspace_fragment>\n}'})
 NT.luci=new THREE.Points(g,m);NT.luci.frustumCulled=false;NT.luci.renderOrder=3;S.add(NT.luci)
 // vetrine del lido accese, con scaffali e bottiglie
 const c=document.createElement('canvas');c.width=512;c.height=146;const h=c.getContext('2d'),gr=h.createLinearGradient(0,0,0,146);gr.addColorStop(0,'#ffd98f');gr.addColorStop(.55,'#f0a24a');gr.addColorStop(1,'#8a4a1c');h.fillStyle=gr;h.fillRect(0,0,512,146);for(let i=0;i<6;i++){const q=h.createRadialGradient(45+i*85,12,2,45+i*85,12,60);q.addColorStop(0,'rgba(255,250,225,.95)');q.addColorStop(1,'rgba(255,220,150,0)');h.fillStyle=q;h.fillRect(0,0,512,110)}
 h.fillStyle='#5a3216';for(const y of [62,98])h.fillRect(0,y,512,5);for(let i=0;i<60;i++){const x=6+i*8.5+3*r(),y=i%2?62:98,a=12+15*r();h.fillStyle=['#2f5a34','#7a2f1e','#c98a2f','#e8dcc0','#31506a'][Math.floor(r()*5)];h.fillRect(x,y-a,5,a);h.fillRect(x+1.5,y-a-5,2,5)}h.fillStyle='#3d2210';h.fillRect(0,122,512,24)
 const tv=new THREE.CanvasTexture(c);tv.colorSpace=THREE.SRGBColorSpace;const mv=new THREE.MeshBasicMaterial({map:tv,transparent:true,opacity:0,depthWrite:false});NT.mv=mv
 for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.PlaneGeometry(6.7,1.88),mv);a.position.set(6.65*s,1.65,.072);S.add(a);const b=new THREE.Mesh(new THREE.PlaneGeometry(7.1,1.26),mv);b.rotation.y=Math.PI;b.position.set(6.6*s,1.85,-11.07);S.add(b)}}
function notteOra(){ // chiamata da setOra
 NT.n.value=cielo.notte;const k=Math.max(0,Math.min(1,(cielo.sera-.7)/.3));if(!NT.luci&&k>0&&NT.monti&&hero)lucine();if(!NT.luci)return
 if(cielo.notte>0)vestiNotte();NT.luci.visible=k>0;NT.luci.material.uniforms.k.value=k;NT.mv.opacity=k;NT.mv.color.setScalar(.8+.5*cielo.notte);for(const b of NT.scafi)b.visible=k>.3
 if(acqua){const u=acqua.material.uniforms;NT.barche.forEach((b,i)=>u.barche.value[i].set(...b))}}
function notteTick(){if(!NT.luci||!NT.luci.visible)return;NT.luna.value.copy(cielo.dir).transformDirection(C.matrixWorldInverse);NT.camW.value.copy(C.matrixWorld);NT.luci.material.uniforms.H.value=R.getDrawingBufferSize(new THREE.Vector2()).y/Math.tan(C.fov*Math.PI/360)*.5}
