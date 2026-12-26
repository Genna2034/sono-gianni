// Finitura cinematografica: alone delle luci, ombre di contatto, sfocatura dello sfondo, colore. Si spegne da sola in qualità «Leggera».
const post=(()=>{
 const P={ok:false,dof:0,fuoco:6},cam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2)),sc=new T.Scene();quad.frustumCulled=false;sc.add(quad)
 const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 v;\n'+fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false})
 let W=0,H=0,A,AO,B1,B2,DF,RF
 const rt=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),Object.assign({type:T.HalfFloatType,depthBuffer:false},o))
 const LIN='uniform float near,far;float lin(float d){float z=d*2.-1.;return 2.*near*far/(far+near-z*(far-near));}\n'
 const mAO=mk(LIN+`uniform sampler2D tD;uniform vec2 px;uniform float fy;
 void main(){vec2 vv=(floor(v/px)+.5)*px;float d=lin(texture2D(tD,vv).x);if(d>70.){gl_FragColor=vec4(1.);return;}
 float r=clamp(.55*fy/d,.004,.11),a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,o=0.;
 vec3 c=vec3((vv*2.-1.)*vec2(px.y/px.x,1.)/fy,1.)*d;vec2 e=px*2.;vec3 dx=vec3(((vv+vec2(e.x,0.))*2.-1.)*vec2(px.y/px.x,1.)/fy,1.)*lin(texture2D(tD,vv+vec2(e.x,0.)).x)-c,dy=vec3(((vv+vec2(0.,e.y))*2.-1.)*vec2(px.y/px.x,1.)/fy,1.)*lin(texture2D(tD,vv+vec2(0.,e.y)).x)-c;
 vec3 n=normalize(cross(dy,dx));
 for(int i=0;i<10;i++){float f=(float(i)+.5)/10.,t=a+f*14.;vec2 q=(floor((vv+vec2(cos(t)*px.x/px.y,sin(t))*r*f)/px)+.5)*px;float z=lin(texture2D(tD,q).x);vec3 p=vec3((q*2.-1.)*vec2(px.y/px.x,1.)/fy,1.)*z-c;float l=length(p);o+=max(0.,dot(n,p)/(l+.001)-.12)*smoothstep(1.1,.0,l);}
 gl_FragColor=vec4(vec3(clamp(1.-o*.21,0.,1.)),1.);}`,{tD:{value:null},px:{value:new T.Vector2()},near:{value:.1},far:{value:6500},fy:{value:1}})
 const mLuce=mk(`uniform sampler2D t;uniform vec2 px;uniform float soglia;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;c+=min(texture2D(t,v+o).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(soglia,soglia*2.2,l),1.);}`,{t:{value:null},px:{value:new T.Vector2()},soglia:{value:1}})
 const mSf=mk(`uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,v)*.196;for(int i=1;i<5;i++){float w=i==1?.175:i==2?.121:i==3?.066:.028;c+=(texture2D(t,v+d*float(i))+texture2D(t,v-d*float(i)))*w;}gl_FragColor=c;}`,{t:{value:null},d:{value:new T.Vector2()}})
 const COC='float coc(float d,float f){return smoothstep(f*1.5+1.,f*4.+14.,d)*smoothstep(45.,18.,f);}\n'
 const mMas=mk(LIN+COC+`uniform sampler2D t,tD;uniform float fuoco;void main(){float k=coc(lin(texture2D(tD,v).x),fuoco)+.0005;gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(9.))*k,k);}`,{t:{value:null},tD:{value:null},fuoco:{value:6},near:{value:.1},far:{value:6500}})
 const mRif=mk(LIN+RUM_N+`uniform sampler2D t,tD;uniform float fy,asp,tempo,passi;uniform mat4 camW,vis;
 uniform vec2 px;
 void corpo(vec2 v){vec4 s=texture2D(t,v);float w=smoothstep(2.,3.,s.a),m=clamp(s.a-3.,0.,1.);if(w<.05){gl_FragColor=vec4(0.);return;}
 float d=lin(texture2D(tD,v).x);vec3 P=vec3((v*2.-1.)*vec2(asp,1.)/fy*d,-d);if(d>90.){gl_FragColor=vec4(0.);return;}
 vec3 W=(camW*vec4(P,1.)).xyz;vec2 o=vec2(nN(W.xz*2.3)-.5,nN(W.xz*2.3+31.)-.5)*.6+vec2(nN(W.xz*9.)-.5,nN(W.xz*9.+17.)-.5);
 vec3 n=normalize((vis*vec4(normalize(vec3(o.x,1.,o.y)*vec3(mix(.085,.018,m),1.,mix(.085,.018,m))),0.)).xyz),V=normalize(P),Rr=reflect(V,n);
 float F=(.17+.80*pow(1.-clamp(dot(-V,n),0.,1.),3.2))*mix(.42,1.,m)*smoothstep(90.,45.,d);
 float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),l=.12+.2*j,st=.22;vec3 c=vec3(.012,.018,.032);vec2 q=v;bool preso=false;
 for(int i=0;i<30;i++){if(float(i)>passi)break;vec3 Q=P+Rr*l;if(Q.z>-.15)break;q=Q.xy*fy/vec2(asp,1.)/-Q.z*.5+.5;if(q.x<0.||q.x>1.||q.y>1.||q.y<0.)break;float z=lin(texture2D(tD,q).x);if(-Q.z>z+.03&&-Q.z-z<st*1.6+.35){preso=true;break;}l+=st;st*=1.17;}
 if(!preso){q=Rr.xy*fy/vec2(asp,1.)/-min(Rr.z,-.001)*.5+.5;float z=(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)?lin(texture2D(tD,q).x):0.;preso=z>120.;}
 if(preso){float b=smoothstep(0.,.08,q.x)*smoothstep(1.,.92,q.x)*smoothstep(1.,.86,q.y);c=mix(c,min(texture2D(t,q).rgb,vec3(5.)),b);}
 gl_FragColor=vec4(c*F,F);}
 void main(){corpo((floor(v/px)+.5)*px);}`,{px:{value:new T.Vector2()},t:{value:null},tD:{value:null},fy:{value:1},asp:{value:1},tempo:{value:0},passi:{value:20},camW:{value:null},vis:{value:null},near:{value:.1},far:{value:6500}})
 const mFin=mk(LIN+COC+`uniform sampler2D t,tD,tAO,b1,b2,tF,tR;uniform vec2 px;uniform float esp,alone,dof,fuoco,sera,notte,tempo;
 vec3 filmico(vec3 x){return clamp((x*(2.35*x+.06))/(x*(2.25*x+.62)+.13),0.,1.);}
 void main(){float dz=texture2D(tD,v).x,d=lin(dz);vec3 c=texture2D(t,v).rgb;
 if(notte>.5){float w=smoothstep(2.,3.,texture2D(t,v).a);c+=texture2D(tR,v).rgb*w;}
 float ao=0.;for(int i=0;i<4;i++)ao+=texture2D(tAO,v+vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px*1.5).x;ao*=.25;
 float k=dof*coc(d,fuoco);vec4 sf=texture2D(tF,v);c=mix(c*mix(vec3(.62,.66,.78)*ao+vec3(.38,.34,.22)*ao*ao,vec3(1.),smoothstep(35.,70.,d)),sf.rgb/max(sf.a,.0004),k);
 c+=(texture2D(b1,v).rgb*.55+texture2D(b2,v).rgb*.75)*alone;
 c=filmico(c*esp);
 c=mix(c,c*c*(3.-2.*c),.42*notte);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(1.10,1.02,notte));
 c+=mix(vec3(-.002,.003,.010),vec3(.016,.006,-.012),smoothstep(.05,.75,l))*(1.+sera);
 vec2 q=v-.5;c*=1.-dot(q,q)*mix(.42,.75,notte);
 c+=(fract(sin(dot(gl_FragCoord.xy+tempo,vec2(12.9,78.2)))*43758.5)-.5)*.008;
 gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),1.);}`,{t:{value:null},tD:{value:null},tAO:{value:null},b1:{value:null},b2:{value:null},tR:{value:null},tF:{value:null},px:{value:new T.Vector2()},esp:{value:1},alone:{value:1},dof:{value:0},fuoco:{value:6},sera:{value:0},notte:{value:0},tempo:{value:0},near:{value:.1},far:{value:6500}})
 const passa=(m,dst)=>{quad.material=m;R.setRenderTarget(dst);R.render(sc,cam)}
 function misura(){const s=R.getDrawingBufferSize(new T.Vector2());if(s.x==W&&s.y==H)return;W=s.x;H=s.y;for(const x of [A,AO,B1,B2,DF,RF])if(x)for(const q of [].concat(x))q.dispose()
  A=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:[0,2,4,4][QUAL],depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)});AO=rt(W/2,H/2,{type:T.UnsignedByteType});B1=[rt(W/4,H/4),rt(W/4,H/4)];B2=[rt(W/12,H/12),rt(W/12,H/12)];RF=[rt(W/2,H/2),rt(W/2,H/2)];DF=[rt(W/3,H/3),rt(W/3,H/3)]}
 P.disegna=dt=>{
  if(QUAL==0||P.rotto){R.setRenderTarget(null);R.render(S,C);return}
  try{misura();R.setRenderTarget(A);R.render(S,C);const auto=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false
   const u=mAO.uniforms;u.tD.value=A.depthTexture;u.px.value.set(1/W,1/H);u.near.value=C.near;u.far.value=C.far;u.fy.value=1/Math.tan(C.fov*Math.PI/360);passa(mAO,AO)
   mLuce.uniforms.t.value=A.texture;mLuce.uniforms.px.value.set(1/W,1/H);mLuce.uniforms.soglia.value=1.15-.45*cielo.notte;passa(mLuce,B1[0])
   const sf=(a,s,d1,d2,w,h)=>{mSf.uniforms.t.value=s;mSf.uniforms.d.value.set(d1/w,0);passa(mSf,a[1]);mSf.uniforms.t.value=a[1].texture;mSf.uniforms.d.value.set(0,d2/h);passa(mSf,a[0])}
   sf(B1,B1[0].texture,1.2,1.2,W/4,H/4);sf(B2,B1[0].texture,1.2,1.2,W/12,H/12);sf(B2,B2[0].texture,1.6,1.6,W/12,H/12)
   const vuole=G.cam&&!G.gara&&!air?1:0;P.dof+=(vuole-P.dof)*Math.min(1,(dt||.016)*3);const fc=C.userData.l?C.position.distanceTo(C.userData.l):6;if(P.dof>.01){const m=mMas.uniforms;m.t.value=A.texture;m.tD.value=A.depthTexture;m.fuoco.value=fc;m.near.value=C.near;m.far.value=C.far;passa(mMas,DF[0]);sf(DF,DF[0].texture,1.1,1.1,W/3,H/3)}
   if(cielo.notte>.5){const m=mRif.uniforms;m.t.value=A.texture;m.tD.value=A.depthTexture;m.fy.value=u.fy.value;m.asp.value=W/H;m.px.value.set(1/W,1/H);m.passi.value=RIDOTTA?14:[0,20,30,30][QUAL];m.camW.value=C.matrixWorld;m.vis.value=C.matrixWorldInverse;m.near.value=C.near;m.far.value=C.far;passa(mRif,RF[0]);sf(RF,RF[0].texture,.55,1.9,W/2,H/2)}
   const f=mFin.uniforms;f.tR.value=RF[0].texture;f.t.value=A.texture;f.tD.value=A.depthTexture;f.tAO.value=AO.texture;f.b1.value=B1[0].texture;f.b2.value=B2[0].texture;f.tF.value=DF[0].texture;f.px.value.set(1/W*2,1/H*2);f.esp.value=cielo.esp||1;f.alone.value=.30+.5*cielo.sera;f.dof.value=P.dof;f.fuoco.value=C.userData.l?C.position.distanceTo(C.userData.l):6;f.sera.value=cielo.sera;f.notte.value=cielo.notte;f.tempo.value=(cielo.tempo*60)%997;f.near.value=C.near;f.far.value=C.far
   passa(mFin,null);R.shadowMap.autoUpdate=auto}
  catch(e){console.error(e);P.rotto=true;R.setRenderTarget(null);R.render(S,C)}}
 return P})()
