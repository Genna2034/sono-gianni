// Cielo, mare, luce del giorno e materiali fotografici.
let ORA=9
const ORE=[ // ora, direzione del sole (o della luna), colore, intensità, cielo, sera 0..1, nebbia, esposizione, notte 0..1
 [7,[-.62,.36,.70],0xffd9a8,3.4,1.25,.22,0xcfdfe8,1.0,0],
 [9,[-.60,.62,.55],0xfff0d2,4.1,1.35,0,0xbdd6e6,.98,0],
 [13,[.30,.95,-.34],0xfff5e4,4.4,1.45,0,0xbdd6e6,.94,0],
 [16,[.62,.60,-.62],0xffe6bd,4.2,1.3,.12,0xcddae0,.98,0],
 [17.5,[.66,.34,-.70],0xffc27c,4.0,1.1,.42,0xecd3b4,1.02,0],
 [20,[.56,.13,-.83],0xff9548,3.6,1.0,.93,0xd9a08c,1.08,0],
 [21,[.56,.03,-.83],0xff6f3a,1.5,.75,1,0xb98a90,1.15,.35],
 [22.5,[-.36,.27,-.89],0xa9c4ff,1.5,.30,1,0x0c1526,1.35,1]]
const cielo={sera:0,notte:0,dir:new THREE.Vector3(.56,.68,-.83).normalize(),tempo:0}
function setOra(h){ORA=h;let i=ORE.findIndex(o=>o[0]>=h);if(i<0)i=ORE.length-1;if(i==0)i=1
 let a=ORE[i-1],b=ORE[i],t=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0]))),L=(u,v)=>u+(v-u)*t
 cielo.dir.set(L(a[1][0],b[1][0]),L(a[1][1],b[1][1]),L(a[1][2],b[1][2])).normalize()
 sun.color.set(a[2]).lerp(new T.Color(b[2]),t);sun.intensity=L(a[3],b[3]);sky.intensity=L(a[4],b[4]);cielo.sera=L(a[5],b[5]);dusk=cielo.sera>.7
 cielo.notte=L(a[8],b[8]);dusk=cielo.sera>.7
 sky.color.set(0xd2e2fa).lerp(new T.Color(0xffbe9a),cielo.sera*.55).lerp(new T.Color(0x7f9bd0),cielo.notte);sky.groundColor.set(0xd9c7a6).lerp(new T.Color(0x8a6a66),cielo.sera*.6).lerp(new T.Color(0x3a4258),cielo.notte)
 let f=new T.Color(a[6]).lerp(new T.Color(b[6]),t);S.fog=new T.Fog(f,air?1300:180,air?6100:7600-800*cielo.sera);S.background=f
 if(cielo.monti)cielo.monti.color.setRGB(1.5,1.55,1.25).lerp(new T.Color(.16,.20,.28),cielo.notte)
 cieloC.set(0x9cc4ee).lerp(new T.Color(0xffb489),cielo.sera).lerp(new T.Color(0x162238),cielo.notte)
 cielo.esp=L(a[7],b[7]);R.toneMappingExposure=cielo.esp*.80;if(typeof lampioni=='function')lampioni(cielo.sera);ambiente();notteOra()}
function luce(){setOra(ORA)}
const RUMORE=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}`
let acqua
function panorama(){
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping
 sun.castShadow=true;sun.shadow.mapSize.setScalar([1024,2048,2048,4096][QUAL])
 Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:300});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;S.add(sun.target)
 let g=new T.PlaneGeometry(1,1,255,511),p=g.attributes.position,cols=[],uvs=[]
 for(let i=0;i<dem.length;i++){
 let e=(i%256+.5-178.438)*58.64,n=(255.416-.5-Math.floor(i/256))*58.64
 let a=-.561*e+.8278*n,b=.8278*e+.561*n
 let mask=Math.min(1,Math.max(0,(Math.max(-450-a,a-3200,b-3300,-160-b))/480))
 let h=dem[i]*mask-3
 p.setXYZ(i,a,h,b)
 let k=new T.Color(0xffffff).lerp(new T.Color(0xd9c9a8),Math.min(.8,Math.max(0,dem[i]-500)/900)).multiplyScalar(.9+.16*Math.sin(i*12.98))
 uvs.push(a/150,b/150);cols.push(k.r,k.g,k.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals()
 const mc_=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:trama('bosco.jpg'),color:new T.Color(1.5,1.55,1.25)})
 mc_.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>',`vec4 g1=texture2D(map,vMapUv),g2=texture2D(map,vMapUv*.23+.37),g3=texture2D(map,vMapUv*3.1);diffuseColor.rgb*=mix(g1.rgb,vec3(dot(g1.rgb,vec3(.4,.5,.1))),.34)*vec3(1.12,1.,.86)*(.45+g2.g*2.1)*(.62+g3.g*1.5);{float ro=smoothstep(.36,.62,g2.r*1.6+g1.r*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.41,.36)*(.6+g3.g*1.6),ro*.38);}`)}
 S.add(new T.Mesh(g,mc_));cielo.monti=mc_;NT.monti=p;mc_.userData.nt=1
 const domeMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,toneMapped:false,uniforms:{evening:{value:0},notte:{value:0},sunDir:{value:cielo.dir},time:{value:0}},vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform float evening,time,notte;uniform vec3 sunDir;
`+RUMORE+`
float cum(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.13+vec2(3.7,9.1);a*=.52;}return s;}
void main(){vec3 d=normalize(dir),L=normalize(sunDir);float h=clamp(d.y,0.,1.),t=pow(h,.46);
vec3 giorno=mix(vec3(.70,.84,.94),vec3(.16,.41,.80),t);
vec3 sera=mix(vec3(1.,.60,.30),vec3(.24,.27,.50),pow(h,.36));sera=mix(sera,vec3(.96,.55,.55),.42*smoothstep(.0,.2,h)*(1.-smoothstep(.2,.65,h)));
vec3 buio=mix(vec3(.15,.19,.27),vec3(.03,.05,.105),pow(h,.45));
vec3 col=mix(mix(giorno,sera,evening),buio,notte);
float s=max(dot(d,L),0.);
vec3 tinta=mix(mix(vec3(1.,.94,.8),vec3(1.,.62,.30),evening),vec3(.62,.72,.95),notte);
col+=tinta*(.22*pow(s,10.)+.20*evening*(1.-notte)*pow(s,3.));
// disco del sole o della luna
float disco=smoothstep(.99965,.99985,s)*(1.-notte);
// nuvole a cumulo: base piatta, cima illuminata, più fitte verso l'orizzonte
vec2 uv=d.xz/(d.y+.10)*vec2(.85)+vec2(time*.004,time*.0015);
float soglia=mix(.50,.44,max(evening*.6,notte));
float c0=cum(uv),c=smoothstep(soglia,soglia+.17,c0),c1=cum(uv-L.xz*.09/(abs(L.y)+.35));
float luceN=clamp(.62+(c0-c1)*3.6,0.,1.),dens=smoothstep(soglia,soglia+.42,c0);
vec3 ombraN=mix(mix(vec3(.66,.74,.84),vec3(.50,.36,.46),evening),vec3(.045,.065,.12),notte),chiaro=mix(mix(vec3(1.,.99,.97),vec3(1.,.70,.46),evening),vec3(.30,.38,.55),notte);
vec3 nubeN=vec3(.035,.045,.075)*(.55+.9*luceN);{float orlo=smoothstep(.0,.30,c)*(1.-smoothstep(.30,.95,c));nubeN+=vec3(.62,.72,.92)*orlo*(.075+.42*pow(s,8.)+.30*pow(s,60.));nubeN+=vec3(.20,.25,.34)*pow(s,26.)*(1.-dens);}
vec3 nube=mix(chiaro,ombraN,clamp(dens*.75+(1.-luceN)*.75,0.,1.))+tinta*pow(s,8.)*(1.-dens)*mix(.35,.9,notte);
nube=mix(nube,nubeN,notte);col=mix(col,nube,c*.93*smoothstep(.0,.10,d.y));
col+=tinta*disco*(1.-c*.9)*6.;
if(notte>.01){vec3 X=normalize(cross(vec3(0.,1.,0.),L)),Y=cross(L,X);vec2 m=vec2(dot(d,X),dot(d,Y))/.048;float q=length(m);
 if(s>0.&&q<1.08){float mare=smoothstep(.42,.66,cum(m*1.7+4.))*.42+.16*cum(m*7.+2.),lim=sqrt(max(0.,1.-q*q));vec3 lu=vec3(1.,.97,.90)*(1.32-mare)*(.72+.28*lim);col=mix(col,lu*.93,smoothstep(1.03,.98,q)*notte*(1.-c*.80));}
 col+=notte*vec3(.55,.68,.95)*(.20*pow(s,700.)+.13*pow(s,70.)+.06*pow(s,8.))*(1.-.6*c);}
// stelle
vec2 sg=floor(d.xz/(d.y+.3)*170.);float st=h1(sg);col+=notte*.7*step(.9965,st)*(1.-c)*smoothstep(.05,.3,d.y)*(.35+.65*h1(sg+7.))*vec3(.8,.88,1.);
gl_FragColor=vec4(pow(max(col,0.),vec3(2.1)),1.);
#include <colorspace_fragment>
}`}),dome=new T.Mesh(new T.SphereGeometry(5600,48,26),domeMat);cielo.dome=dome
 dome.renderOrder=-10;dome.frustumCulled=false;S.add(dome)
 // mare animato: nastro lungo la costa, uv = (metri lungo costa, metri al largo)
 {let P=[],U=[]
  for(let i=1;i<edge.length;i++){let [a,b]=edge[i-1],[c,d]=edge[i];let q=[[a,b+3,-3],[c,d+3,-3],[c,d-6000,6000],[a,b-6000,6000]];for(let j of [0,1,2,0,2,3]){P.push(q[j][0],.012,q[j][1]);U.push(q[j][0],q[j][2])}}
  let wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(P,3));wg.setAttribute('uv',new T.Float32BufferAttribute(U,2))
  acqua=new T.Mesh(wg,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{time:{value:0},evening:{value:0},notte:{value:0},barche:{value:[0,1,2,3,4,5].map(()=>new T.Vector3(0,3,-9999))},sunDir:{value:new T.Vector3()},camPos:{value:new T.Vector3()}}]),
  vertexShader:`varying vec2 vU;varying vec3 vW;
#include <fog_pars_vertex>
void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`varying vec2 vU;varying vec3 vW;uniform float time,evening,notte;uniform vec3 sunDir,camPos,barche[6];
#include <fog_pars_fragment>
`+RUMORE+`
void main(){
float onda=sin(vU.x*.06+time*.8)*.9+sin(vU.x*.17-time*.55)*.45+sin(time*.45)*.8;
float d=vU.y+onda;
vec3 col=mix(vec3(.42,.72,.66),vec3(.08,.50,.60),smoothstep(0.,14.,d));col=mix(col,vec3(.03,.27,.50),smoothstep(10.,90.,d));
float r1=n2(vU*vec2(.22,.6)+vec2(time*.35,time*.22)),r2=n2(vU*vec2(.5,1.3)-vec2(time*.28,time*.1));
col*=.9+.22*(r1*r2*2.);
vec3 v=normalize(camPos-vW);float vic=1./(1.+length(camPos-vW)*.012),r3=n2(vU*vec2(1.9,3.7)+vec2(time*.9,-time*.7)),r4=n2(vU*vec2(4.1,7.3)-vec2(time*1.3,time*.8));vec3 nrm=normalize(vec3((r1-.5)*.34+(r3-.5)*.38*vic+(r4-.5)*.22*vic,1.,(r2-.5)*.34+(r4-.5)*.38*vic+(r3-.5)*.2*vic));
float sp=pow(max(dot(reflect(-normalize(sunDir),nrm),v),0.),mix(140.,46.,notte))*mix(2.6,3.4,notte);
float fres=.03+.97*pow(1.-max(dot(v,nrm),0.),4.);
vec3 cieloR=mix(mix(vec3(.55,.75,.92),vec3(1.,.62,.36),evening),vec3(.17,.22,.32),notte);col=mix(col,vec3(.035,.07,.12),notte);
col=mix(col,cieloR,fres*(.80-.15*evening));
col=mix(col,col*vec3(1.2,.78,.62)+vec3(.10,.03,0.),evening*.6*(1.-notte));
col+=mix(mix(vec3(1.,.95,.8),vec3(1.,.62,.3),evening),vec3(.6,.7,.95),notte)*min(sp*(1.4-.7*evening),mix(9.,.85,notte));
if(notte>.1)for(int i=0;i<6;i++){vec3 lb=barche[i]-vW;float db=length(lb);col+=notte*vec3(1.,.68,.32)*pow(max(dot(reflect(-lb/db,nrm),v),0.),110.)*.55*smoothstep(1500.,200.,db);}
float striscia=smoothstep(.55,.9,n2(vec2(vU.x*.25+time*.1,d*.9-time*.5)));
float schiuma=smoothstep(1.5,0.,abs(d-.2))+striscia*smoothstep(9.,0.,d)*smoothstep(-1.,1.,d)*.75+smoothstep(.2,0.,abs(fract(d*.11-time*.09)-.5)-.44)*striscia*smoothstep(40.,4.,d)*.5;
col=mix(col,mix(vec3(.96),vec3(.26,.32,.43),notte),clamp(schiuma,0.,1.));col=pow(max(col,0.),vec3(1.9));
gl_FragColor=vec4(col,smoothstep(-1.4,.4,d)*.96);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`}));acqua.frustumCulled=false;acqua.renderOrder=1;S.add(acqua)}
 setOra(ORA)
 return dt=>{cielo.tempo+=dt||0;vento.value=cielo.tempo;if(typeof seguiLuci=='function')seguiLuci(dt||0);dettagliTick(dt||0);if(!air)pratoVivo(S,hero.position.x,hero.position.z,QUAL);notteTick();dome.position.copy(C.position);let m=dome.material.uniforms;m.evening.value=cielo.sera;m.notte.value=cielo.notte;m.time.value=cielo.tempo
  let w=acqua.material.uniforms;w.time.value=cielo.tempo;w.evening.value=cielo.sera;w.notte.value=cielo.notte;w.sunDir.value.copy(cielo.dir);w.camPos.value.copy(C.position)
  let hx=hero.position.x,hz=hero.position.z;const q=76/sun.shadow.mapSize.x*4;hx=Math.round(hx/q)*q;hz=Math.round(hz/q)*q;sun.position.set(hx+cielo.dir.x*120,Math.max(14,cielo.dir.y*120),hz+cielo.dir.z*120);sun.target.position.set(hx,0,hz)}
}
const matCache={}
function materialize(g,kind){
 let uv=[],p=g.attributes.position
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),y=p.getY(i)
 if(kind==4)uv.push(x/.92,z/.92);else {const k=[.2,.17,.25,.22,1,.17][kind]||.25;uv.push(kind==2?(x+z)*k:x*k,kind==2?y*k:z*k)}}
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 let mt=matCache[kind]||(matCache[kind]=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:kind==4?scacchi():trama(['sabbia.jpg','asfalto.jpg','intonaco.jpg','erba.jpg','','terra.jpg'][kind])}))
 const EXTRA=kind==5?`vec2 W=vMapUv/.17;float iv=sin(W.x*.21+1.3*sin(W.y*.13))+sin(W.y*.17+1.7*sin(W.x*.11))+.5*sin(W.x*.53+W.y*.41);float ve=smoothstep(.0,.9,iv*.7+.15+(m1-.55)*1.6);vec4 e1=texture2D(erbaT,vMapUv*.9)*vec4(1.,.92,.90,1.);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.86,.80,.70),e1.rgb*1.15,ve);`
 :kind==1?`{vec2 W=vMapUv/.17;float bl=smoothstep(.62,.66,sin(W.x*.9+2.*sin(W.y*.37))*sin(W.y*.61+1.7*sin(W.x*.23)));diffuseColor.rgb*=1.-.16*bl;vec2 G=W*.55+vec2(sin(W.y*1.7)+.5*sin(W.y*4.3),sin(W.x*1.9)+.5*sin(W.x*5.1))*.16;vec2 F=abs(fract(G)-.5);vec2 dG=fwidth(G)+.004;float cr=(1.-smoothstep(.0,dG.x+.007,.5-F.x))*step(.72,fract(sin(dot(floor(G+vec2(.5,0.)),vec2(12.9,78.2)))*43758.5))+(1.-smoothstep(.0,dG.y+.007,.5-F.y))*step(.72,fract(sin(dot(floor(G+vec2(0.,.5)),vec2(39.3,11.1)))*43758.5));diffuseColor.rgb*=1.-.16*min(1.,cr)*clamp(.03/max(dG.x,dG.y),0.,1.);}`:''
 if(kind==3)mt.color.setRGB(1.06,1.03,.98);else mt.color.setScalar([1.08,.74,1.15,1,1.15,1.06][kind]);if(!mt.userData.v&&kind!=2&&kind!=4){mt.userData.v=1;mt.userData.bagnato=kind==1;mt.customProgramCacheKey=()=>'suolo'+kind;mt.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','vec4 a1=texture2D(map,vMapUv),a2=texture2D(map,vMapUv*.19+.31,5.),a3=texture2D(map,vMapUv*.041,5.);float m2=dot(a2.rgb,vec3(.333)),m3=dot(a3.rgb,vec3(.333)),m1=dot(a1.rgb,vec3(.333));diffuseColor.rgb*=a1.rgb*(.55+.45*(m2/max(m1,.05))*1.)*(.8+.2*m3/max(m1,.05));'+EXTRA);if(kind==5){q.uniforms.erbaT={value:trama('erba.jpg')};q.fragmentShader='uniform sampler2D erbaT;\n'+q.fragmentShader}}}
 let m=new T.Mesh(g,mt);m.receiveShadow=true;m.castShadow=kind==2;S.add(m)
}
function scacchi(){let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d');g.fillStyle='#d9d4c6';g.fillRect(0,0,64,64);g.fillStyle='#7f8076';g.fillRect(0,0,32,32);g.fillRect(32,32,32,32);let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

// riflessi dell'ambiente (auto, metalli, Gianni): il cielo stesso, sfocato
let _pm=null,_env=null,_sc=null
function ambiente(){if(!cielo.dome||!R)return;try{_pm=_pm||new T.PMREMGenerator(R);if(!_sc){_sc=new T.Scene();const m=new T.Mesh(cielo.dome.geometry,cielo.dome.material);m.scale.setScalar(.01);_sc.add(m);const g=new T.Mesh(new T.CircleGeometry(60,24),new T.MeshBasicMaterial({color:0x8a8478}));g.rotation.x=-Math.PI/2;g.position.y=-1;_sc.add(g);_sc.userData.g=g}
 const u=cielo.dome.material.uniforms;u.evening.value=cielo.sera;u.notte.value=cielo.notte;_sc.userData.g.material.color.set(0x8a8478).multiplyScalar(1-.85*cielo.notte)
 const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;const e=_pm.fromScene(_sc,.03,.1,100);R.toneMapping=tm;if(_env)_env.dispose();_env=e;S.environment=e.texture}catch(e){}}
