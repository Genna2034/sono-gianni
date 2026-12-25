// I dieci capitoli di «Sono Gianni! • I ladri di biciclette» e gli oggetti di scena.
// Schema di ogni capitolo: ingresso → dialogo → attività → ricompensa → uscita. Ogni fase è un checkpoint salvato.
// ---------- oggetti di scena permanenti ----------
function texS(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const SLOT=[-5.2,-6.4,-7.6],RZ=3.35   // posti alla rastrelliera
{const m=mc(0x8b9399);tubo(S,P3(-8.4,.6,2.5),P3(-4.4,.6,2.5),.03,m);for(let a=-8.4;a<=-4.39;a+=.8)tubo(S,P3(a,0,2.5),P3(a,.6,2.5),.025,m);OST.push([-8.4,2.5,.1],[-4.4,2.5,.1])
 let c=document.createElement('canvas');c.width=256;c.height=96;let g=c.getContext('2d');g.fillStyle='#0d5c8f';g.fillRect(0,0,256,96);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('🚲 BICI',128,62)
 let p=new T.Mesh(new T.PlaneGeometry(.9,.34),new T.MeshBasicMaterial({map:texS(c),toneMapped:false}));p.position.set(-6.4,1.5,.5);S.add(p)}
const bRosa=new Bici({col:0xc22a1c,cestino:true,nome:'rossa con il cestino'}),bNico=new Bici({col:0x2456c4,k:.84,stella:true,nome:'blu con il campanello a stella'}),bMia=new Bici({col:0x18a79c,k:.84,nastro:true,nome:'verde acqua con il nastro giallo'}),bLido=new Bici({col:0xe8651a,mtb:true,nome:'del lido'})
const lucchetto=lucchettoRotto(SLOT[0],3.9)
// ombrelloni della prima fila (si aprono nel capitolo 2)
const ombrelloni=PRIMA_FILA.map(px=>{const g=new T.Group(),tela=grp(g,0,2.3,0);pezzo(cyl,cream,g,0,1.1,0,.06,2.2,.06);pezzo(ombrelloneG,ombrelloneG.userData.mat,tela,0,-.02,0)
 for(let s of [-1,1]){pezzo(cube,cream,g,s,.3,0,.82,.1,1.92);pezzo(cube,green,g,s,.36,0,.74,.05,1.87)}
 g.position.set(px,0,-20);S.add(g);OST.push([px,-20,.22]);const o={g,tela,a:1,vuole:1,x:px,z:-20};return o})
G.ticks.add(dt=>{for(let o of ombrelloni){o.a+=(o.vuole-o.a)*Math.min(1,dt*4);let a=o.a;o.tela.scale.set(.14+.86*a,1.9-.9*a,.14+.86*a);o.tela.position.y=1.75+.55*a}})
// tavoli del bar
const TAV=[[4.6,-14.8],[7.6,-14.8],[10.6,-14.8]],piatti=[]
for(let [a,b] of TAV){pezzo(cyl,cream,S,a,.76,b,1.15,.05,1.15);pezzo(cyl,0x8b9399,S,a,.38,b,.09,.76,.09);pezzo(cyl,0x8b9399,S,a,.02,b,.6,.04,.6);OST.push([a,b,.5])
 for(let s of [-1,1]){pezzo(cube,wood,S,a+s*.95,.45,b,.42,.05,.42);pezzo(cube,wood,S,a+s*1.14,.72,b,.05,.55,.42);pezzo(cube,wood,S,a+s*.95,.22,b,.36,.44,.36)}
 let pg=grp(S,a,.8,b);pg.visible=false;piatti.push(pg)}
// casa di fantasia: PROVVISORIA, lontana dalla mappa (nessuna abitazione reale è stata collocata)
const casa={g:new T.Group(),x:-150,z:-2600}
{const g=casa.g,W=0xf3ead7;g.position.set(casa.x,0,casa.z);S.add(g);g.visible=false
 let pav=new T.Mesh(new T.PlaneGeometry(7,5.5),new T.MeshStandardMaterial({map:timber,roughness:.8}));pav.rotation.x=-Math.PI/2;pav.position.y=.06;pav.receiveShadow=true;g.add(pav)
 pezzo(cube,0xb9c7b0,g,0,-.2,0,9,.5,7.5);{let pr=pezzo(cyl,0x9cc07a,g,0,-.06,0,150,.1,150);pr.castShadow=false;pr.receiveShadow=true;for(let i=0;i<9;i++){let a=i*.7+.4,r=14+3*(i%3);pezzo(cyl,0x715238,g,Math.cos(a)*r,1.2,-Math.abs(Math.sin(a)*r)-4,.3,2.4,.3);pezzo(sfera,[0x456331,0x718644,0x405e32][i%3],g,Math.cos(a)*r,3.2,-Math.abs(Math.sin(a)*r)-4,3,2.6,3)}}
 for(let [a,b,w] of [[-2.35,-2.8,2.3],[2.35,-2.8,2.3]])pezzo(cube,W,g,a,1.35,b,w,2.7,.12)
 pezzo(cube,W,g,0,.45,-2.8,2.4,.9,.12);pezzo(cube,W,g,0,2.4,-2.8,2.4,.6,.12);pezzo(cube,0xffffff,g,0,.93,-2.76,2.5,.06,.22)
 let vetro=new T.Mesh(new T.PlaneGeometry(2.4,1.2),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.35}));vetro.position.set(0,1.5,-2.8);g.add(vetro);pezzo(cube,0xffffff,g,0,1.5,-2.78,.06,1.2,.06)
 pezzo(cube,W,g,-3.56,1.35,0,.12,2.7,5.7);pezzo(cube,W,g,3.56,1.35,-1,.12,2.7,3.7);pezzo(cube,W,g,3.56,2.4,1.5,.12,.6,1.3);pezzo(cube,W,g,3.56,1.35,2.5,.12,2.7,.7)
 casa.porta=pezzo(cube,0x7a4f2e,g,3.54,1.05,1.5,.08,2.1,1.2);pezzo(sfera,0xe2b93b,g,3.46,1.05,1.1,.08,.08,.08)
 // letto, comodino, sveglia
 pezzo(cube,0x8a5a36,g,-2.4,.28,-1.6,1.7,.3,2.1);pezzo(cube,0xffffff,g,-2.4,.5,-1.6,1.6,.18,2);pezzo(cube,0x2f6fb3,g,-2.4,.56,-1.2,1.64,.16,1.3);pezzo(cube,0xfdfdfd,g,-2.4,.66,-2.3,1,.14,.45);pezzo(cube,0x8a5a36,g,-2.4,.7,-2.68,1.7,1,.1)
 pezzo(cube,0x8a5a36,g,-1.15,.3,-2.4,.55,.5,.5);casa.sveglia=grp(g,-1.15,.68,-2.4);pezzo(cyl,0xd92b2b,casa.sveglia,0,0,0,.2,.1,.2).rotation.x=Math.PI/2;pezzo(cyl,0xffffff,casa.sveglia,0,0,.052,.15,.01,.15).rotation.x=Math.PI/2;for(let s of [-1,1])pezzo(sfera,0xe2b93b,casa.sveglia,s*.08,.11,0,.08,.06,.08)
 // tavolo con chiavi e telefono
 pezzo(cyl,0xa8703f,g,.9,.76,-1.5,1.2,.06,1.2);pezzo(cyl,0x6b4526,g,.9,.38,-1.5,.12,.76,.12);pezzo(cyl,0x6b4526,g,.9,.08,-1.5,.6,.04,.6)
 casa.chiavi=grp(g,.7,.82,-1.4);let an=new T.Mesh(new T.TorusGeometry(.05,.01,6,14),mc(0xc9c9c9));an.rotation.x=Math.PI/2;casa.chiavi.add(an);pezzo(cube,0xe2b93b,casa.chiavi,.08,0,.02,.1,.012,.03);pezzo(cube,0xd92b2b,casa.chiavi,-.06,0,-.05,.05,.014,.07)
 casa.telefono=pezzo(cube,0x15181c,g,1.15,.81,-1.6,.09,.015,.17);casa.pompa=grp(g,2.9,.1,-2.3);pezzo(cyl,0x2d6cdf,casa.pompa,0,.3,0,.07,.6,.07);pezzo(cube,0x111111,casa.pompa,0,.62,0,.26,.03,.04);pezzo(cube,0x111111,casa.pompa,0,.02,0,.3,.03,.1)
 // scarpiera, armadio, tappeto, pianta
 pezzo(cube,0x8a5a36,g,3.2,.3,-.4,.5,.6,1.4);casa.scarpe=[];[[0xe8e8e8,-.8],[0x1d7ad1,-.4],[0x333333,0]].forEach(([c,dz],i)=>{let s=grp(g,3.15,.65,dz);for(let k of [-1,1])pezzo(cube,c,s,0,0,k*.07,.26,i==2?.2:.09,.1);casa.scarpe.push(s)})
 pezzo(cube,0x6b4526,g,-3.1,1.1,1.6,.7,2.2,1.5);pezzo(cube,0xc24d3a,g,.2,.075,.6,2.6,.02,1.7);pezzo(cyl,0xb5653a,g,-3,.25,-.3,.4,.5,.4);for(let i=0;i<7;i++)pezzo(sfera,0x3d7a3a,g,-3+.12*Math.cos(i*2.4),.75+.1*(i%3),-.3+.12*Math.sin(i*2.4),.3,.42,.3)
 let c=document.createElement('canvas');c.width=512;c.height=200;let k=c.getContext('2d');k.fillStyle='#ffe98a';k.fillRect(0,0,512,200);k.strokeStyle='#102333';k.lineWidth=10;k.strokeRect(5,5,502,190);k.fillStyle='#102333';k.textAlign='center';k.font='bold 44px sans-serif';k.fillText('CASA DI FANTASIA',256,84);k.font='bold 30px sans-serif';k.fillText('scenografia provvisoria',256,138)
 let q=new T.Mesh(new T.PlaneGeometry(1.7,.66),new T.MeshBasicMaterial({map:texS(c),toneMapped:false}));q.position.set(-2.35,1.9,-2.73);g.add(q)
 casa.luce=new T.PointLight(0xfff1d6,0,14,1.4);casa.luce.position.set(0,2.5,.5);g.add(casa.luce)
 const mob=[[-3.3,-1.5,-2.7,-.5],[-1.5,-.8,-2.7,-2.1],[.2,1.6,-2.2,-.8],[2.85,3.5,-1.2,.4],[-3.5,-2.7,.8,2.4],[-3.3,-2.7,-.6,0],[2.7,3.1,-2.5,-2.1]]
 casa.zona=(X,Z)=>{X-=casa.x;Z-=casa.z;if(X<-3.2||X>3.2||Z<-2.5||Z>2.45)return true;for(let [a,b,c,d] of mob)if(X>a&&X<b&&Z>c&&Z<d)return true;return false}}
function entraCasa(){casa.g.visible=true;casa.luce.intensity=30;G.zone=casa.zona;G.zoneNome='Casa di fantasia (provvisoria)';G.zoneY=.07;yaw=0;tilt=.17
 const v=C.aspect<1;G.cam={p:new T.Vector3(casa.x,v?9.6:5.4,casa.z+(v?9.4:6.6)),l:new T.Vector3(casa.x,.7,casa.z-.5),k:4,cut:true}}
const HC=(a,b)=>[casa.x+a,casa.z+b]
function esciCasa(){casa.g.visible=false;casa.luce.intensity=0;G.zone=null;G.zoneNome='';camLibera()}
// gonfiabile del parco, auto della polizia, pallina e bocce
const gonf=new T.Group();{const g=gonf;g.position.set(72,0,176.5);S.add(g);pezzo(cube,0xffd21f,g,0,.6,0,6,1.2,5);pezzo(cube,0xff7a1a,g,0,1.25,0,5.2,.14,4.2);pezzo(cube,0x2f6fd6,g,0,2.2,-2.3,6,2,.5)
 for(let a of [-1,1])for(let b of [-1,1]){pezzo(cyl,a*b>0?0xe63a2e:0x2f6fd6,g,a*2.7,1.9,b*2.2,1.1,3.8,1.1);pezzo(cone,0xffd21f,g,a*2.7,4.3,b*2.2,1.3,1,1.3)}
 pezzo(cube,0xe63a2e,g,-3.6,.35,0,1.4,.7,3).rotation.z=.35;OST.push([72,176.5,3.4])}
const polizia=new T.Group();{const g=polizia;S.add(g);g.visible=false;pezzo(cube,0xf4f6f8,g,0,.62,0,4.3,.62,1.8);pezzo(cube,0x1c2b3a,g,-.15,1.2,0,2.3,.56,1.62);pezzo(cube,0x2a8fd6,g,0,.62,0,4.32,.2,1.82);pezzo(cube,0x2f6fd6,g,-.15,1.55,0,.5,.12,1.1)
 for(let a of [-1.35,1.35])for(let b of [-.9,.9])pezzo(cyl,0x151515,g,a,.33,b,.66,.22,.66).rotation.x=Math.PI/2
 let c=document.createElement('canvas');c.width=256;c.height=64;let k=c.getContext('2d');k.fillStyle='#fff';k.font='bold 44px sans-serif';k.textAlign='center';k.fillText('POLIZIA',128,48);let mt=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,color:0x12305a})
 for(let s of [-1,1]){let p=new T.Mesh(new T.PlaneGeometry(1.5,.38),mt);p.position.set(0,.84,s*.915);if(s<0)p.rotation.y=Math.PI;g.add(p)}}
const palla=pezzo(sfera,0xfff06a,S,0,-5,0,.09,.09,.09),bocce=[0,1,2,3].map(i=>pezzo(sfera,i==3?0xffffff:i==2?0x2f6fd6:0xc22a1c,S,0,-5,0,i==3?.1:.2,i==3?.1:.2,i==3?.1:.2))
const vassoio=new T.Group();pezzo(cyl,0xb9c0c6,vassoio,0,0,0,.42,.02,.42);pezzo(cyl,0xffffff,vassoio,.05,.05,0,.09,.07,.09);pezzo(cyl,0x3a1f12,vassoio,.05,.086,0,.075,.005,.075);vassoio.position.set(0,1.14,-.45);vassoio.visible=false;hero.add(vassoio)
// passanti generici
const passanti=[]
function creaPassanti(){ // comparse: corpi del cast con vestiti di altro colore e occhiali da sole
 [['vincenzo',2.2,1.76],['passante',3.4,1.66],['mariano',2.6,1.8],['enea',1.5,1.74],['agente',1.9,1.7],['fortunato',4.2,1.8]].forEach(([base,tinta,h],i)=>{let f=new Figura('passante'+i,{base:base=='agente'?'aldo':base,tinta,sole:1},h,'Passante');f.solido=false;f.via();passanti.push(f)})}
// racchetta di Fortunato
function daiRacchetta(f){if(f.racchetta)return;let r=grp(f.arms[1][2],0,-.06,0);pezzo(cyl,0xd9482b,r,0,-.16,0,.22,.02,.22).rotation.x=Math.PI/2;pezzo(cyl,0x8a5a36,r,0,-.02,0,.03,.12,.03);f.racchetta=r}
function scenaBase(){for(let o of ombrelloni)o.vuole=1;polizia.visible=false;palla.position.y=-5;bocce.forEach(b=>b.position.y=-5);lucchetto.visible=false;vassoio.visible=false;piatti.forEach(p=>{p.visible=false;p.clear()});gonf.scale.set(1,1,1)}
// ---------- piccoli aiuti di regia ----------
function inSella(fig,b){fig.sella=b;fig.fai('bici');fig.g.visible=true}
function scendi(fig,px,pz,rot){fig.sella=null;fig.g.rotation.z=0;fig.fai('fermo').metti(px,pz,rot)}
function biciVa(b,punti,vel){if(typeof punti[0]=='number')punti=[punti];return tieni(new Promise(ok=>{let pts=punti.slice();const f=dt=>{let [tx,tz]=pts[0],p=b.g.position,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz),st=vel*dt*(AUTO?30:1);b.vel=vel
  if(d<=st){p.x=tx;p.z=tz;pts.shift();if(!pts.length){G.ticks.delete(f);b.vel=0;b.gira.rotation.y=0;ok()}}
  else{p.x+=dx/d*st;p.z+=dz/d*st;let ty=Math.atan2(-dx,-dz),e=((ty-b.g.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;b.g.rotation.y+=e*Math.min(1,dt*6);b.gira.rotation.y=e*.6;b.avanza(st)}};G.ticks.add(f);St.oggetti.push({tick:f})}))}
function solidi(...o){G.dyn=o.filter(a=>a&&a.solido!==false)}
function parcheggia(b,slot){return b.metti(SLOT[slot],RZ,0)}
function unoDi(punti){return tieni(new Promise(ok=>{const hs=punti.map((p,i)=>{let h={x:p[0],z:p[1],r:p[2]||1.5,etichetta:p[3]||'Esamina',fn:()=>{hs.forEach(k=>hots.delete(k));ok(i)}};hots.add(h);St.oggetti.push({hot:h});return h});if(AUTO)setTimeout(()=>{if(hots.has(hs[0])){hs.forEach(k=>hots.delete(k));ok(0)}},60)}))}
function folla(){// bagnanti sotto gli ombrelloni: vita di spiaggia
 [[-7,-25.6,0,'seduto'],[13,-30.8,2,'fermo'],[-17,-35.5,1,'seduto'],[23,-25.8,3,'fermo'],[-12,-41,.5,'seduto'],[28,-36,2.6,'fermo']].forEach(([a,b,r,s],i)=>passanti[i].metti(a,b,r).fai(s).mood('felice'))}
async function lampoFoto(){suona('scatto');buioEl.style.background='#fff';buioEl.style.transitionDuration='60ms';buioEl.classList.add('on');await pausa(.12);buioEl.style.transitionDuration='500ms';buioEl.classList.remove('on');await pausa(.5);buioEl.style.background=''}
// ---------- percorsi dell'inseguimento (curve di riferimento sulle vie reali della mappa) ----------
const C7=new Curva(PERCORSI[0]),C8=new Curva(PERCORSI[1])
const T7=[C7.vicino(19,84),C7.vicino(21,200.4),C7.L-6]   // Via Cilea, Via Guarasci, Parco
// ---------- attività ripetibili (storia e mondo libero) ----------
async function giocaOmbrelloni(){for(let o of ombrelloni){o.vuole=0;o.a=0}
 for(let i=0;i<3;i++){const o=ombrelloni[i];await raggiungi(o.x+.2,o.z+1.5,1.7,'Apri gli ombrelloni della prima fila ('+i+'/3)');eroeGuarda(o.x,o.z);G.lock++;G.pose='ferma'
  try{await giocoBarra({titolo:'Ombrellone '+(i+1)+' di 3',testo:'Ferma il cursore nella fascia verde per aprirlo.',giri:1,suColpo:async()=>{o.vuole=1;onomatopea('FLOP!',new T.Vector3(o.x,2.2,o.z));await pausa(.6)}})}finally{G.lock--;G.pose=null}}
 obiettivo('')}
async function giocaRacchettoni(){const f=A.fortunato;daiRacchetta(f);f.metti(0,-43,Math.PI).fai('racchetta');eroe(0,-36.2,0,'ferma');G.lock++
 cam(7.4,2.5,-37.2,0,1.25,-39.8,3);palla.position.set(0,1.3,-36.6)
 try{return await giocoRitmo({scambi:5,palla,da:new T.Vector3(-.25,1.25,-42.5),a:new T.Vector3(.25,1.2,-36.7),suScambio:(mio,n)=>{if(mio){G.pose='indica';setTimeout(()=>{if(G.pose=='indica')G.pose='ferma'},260);if(n==3)bolla(A.aldo,'Con la ciabatta era più facile!',2.2)}}})}
 finally{G.lock--;G.pose=null;palla.position.y=-5;f.fai('fermo');camLibera()}}
async function giocaBocce(){const a=A.aldo;a.metti(-2.4,-47.5,-1.2).fai('fianchi');eroe(0,-47,0);G.lock++
 cam(5.2,3.4,-45.5,0,.4,-52,3);const pallino=bocce[3];pallino.position.set(0,.12,-54);let migliore=9
 try{for(let i=0;i<3;i++){const b=bocce[i%2?2:0];b.position.set(.2,.9,-47.6)
   await giocoBarra({titolo:'Bocce · lancio '+(i+1)+' di 3',testo:'Dosa la forza: la fascia gialla è il pallino.',giri:1,zonaFissa:.7,bottone:'Lancia!',suColpo:async(_,v)=>{const zf=-47.6-v*9.2,z0=b.position.z,t0=G.t;await finche(()=>{let u=Math.min(1,(G.t-t0)/1.1),e=1-(1-u)*(1-u);b.position.z=z0+(zf-z0)*e;b.position.y=.16+.75*Math.max(0,1-u*2.2)*(1-u);b.rotation.x-=.2*(1-u);return u>=1});migliore=Math.min(migliore,Math.abs(zf+54));suona('tocco')}})}
  a.fai('indica');cam(2.6,1.6,-51.5,0,.3,-54,3);await pausa(.8)
  const ciab=(migliore/.28).toFixed(1).replace('.',',')
  await dice('aldo',migliore<.9?'Fermi tutti, misuro io… *'+ciab+' ciabatte* dal pallino. Punto tuo, purtroppo.':'Misuro io, con lo strumento ufficiale… *'+ciab+' ciabatte*. Con calma si migliora, Già!',{umore:'serio'})
  return {migliore}}
 finally{G.lock--;bocce.forEach(b=>b.position.y=-5);a.fai('fermo');camLibera()}}
async function giocaPranzo(){const ge=A.gennaro;G.lock++;if(C.aspect<1)cam(7.6,8.6,-25.5,7.6,.4,-15.6,3);else cam(5.2,3.9,-19.6,7.6,.7,-14.8,3)
 const tutti=['Acqua','Panino','Caffè','Gelato','Insalata'],caso=n=>Array.from({length:n},()=>[tutti[Math.random()*tutti.length|0],Math.random()*3|0])
 const giri=[[['Acqua',0],['Panino',1],['Panino',2],['Caffè',1]],caso(assistita()?3:5)]
 const tele=['E parte Gianni dalla cucina, palla… anzi, vassoio al piede!','Secondo tempo! Il pubblico ha ancora fame!']
 try{return await giocoMemoria({giri,suGiro:g=>bolla(ge,tele[g]||'Ancora!',3.2),suTavolo:(i,cosa)=>{const pg=piatti[i];pg.visible=true;const n=pg.children.length,col={Acqua:0x9fd8ff,Panino:0xe2b56b,Caffè:0x4a2a18,Gelato:0xffc0d8,Insalata:0x6fbf5a}[cosa];pezzo(cosa=='Acqua'?cyl:sfera,col,pg,-.3+.2*(n%4),.06,-.15+.25*((n/4)|0),.13,cosa=='Acqua'?.22:.1,.13)}})}
 finally{G.lock--;camLibera()}}
// =====================================================================================
const CAP=[
{ora:'08:00',h:8,titolo:'Il risveglio dell’eroe',luogo:'Casa di fantasia → Lido Armonia',fasi:[
 async()=>{ // ingresso: la costa all'alba, poi la casa
  G.nascosto=true;G.lock++;setOra(7);hero.position.set(0,.055,-40);cam(-150,30,-120,70,2,-10,2,true)
  folla();await buio(false,900);const t0=G.t,vola=()=>{G.cam.p.set(-150+(G.t-t0)*9,30-(G.t-t0)*.8,-120+(G.t-t0)*2)};G.ticks.add(vola);St.oggetti.push({tick:vola})
  await didascalia('Tortora Marina… perla della costa calabrese.');await didascalia('Una mattina tranquilla… o almeno così sembra.')
  G.ticks.delete(vola);cam(0,2.4,13,0,3.4,0,.6);await didascalia('Qui, ogni giorno, qualcuno veglia sul quartiere.');await buio(true)
  for(let p of passanti)p.via();G.nascosto=false;G.lock--;setOra(8)
  entraCasa();eroe(...HC(-1.4,-.4),1.2);await buio(false);suona('sveglia');bolla(casa.sveglia,'DRIIIN!',2.5,'escl');await didascalia('Il suo nome è Gianni.',2.4)
  const squilla=setInterval(()=>{if(!G.paused){suona('sveglia');bolla(casa.sveglia,'DRIIIN!',1,'escl')}},1900);St.oggetti.push({fn:()=>clearInterval(squilla)})
  await interagisci(...HC(-1.15,-1.75),1.15,'Spegni la sveglia','Spegni la sveglia');clearInterval(squilla);suona('tocco');await dice('gianni','Buongiorno, Tortora! Vediamo che combina oggi il quartiere.')
  // chiavi e scarpe in qualsiasi ordine; dopo 30 secondi si evidenzia quello che manca
  let manca={chiavi:HC(.75,-.55),scarpe:HC(2.5,-.45)},tInizio=G.t,aiutato=null
  const testoObj=()=>'Trova le chiavi e scegli le scarpe ('+(2-Object.keys(manca).length)+'/2)'
  const aiuto=()=>{const k=Object.keys(manca);if(k.length&&G.t-tInizio>30&&aiutato!==k[0]&&!G.lock){aiutato=k[0];obiettivo(testoObj(),...manca[k[0]]);avvisa('Un aiuto: segui il cerchio giallo.')}};G.ticks.add(aiuto);St.oggetti.push({tick:aiuto})
  while(Object.keys(manca).length){const k=Object.keys(manca);aiutato=null;obiettivo(testoObj())
   const i=await unoDi(k.map(n=>[...manca[n],1.15,n=='chiavi'?'Prendi le chiavi':'Scegli le scarpe']))
   if(k[i]=='chiavi'){casa.chiavi.visible=false;suona('ok');await dice('gianni','Chiavi prese. Ieri le ho cercate mezz’ora: erano in tasca.');delete manca.chiavi}
   else{let ok=false;while(!ok){const s=await scegli('gianni','Che scarpe metto oggi?',['Ciabatte','Scarpe da ginnastica','Scarponi da sci'],{auto:1})
     if(s==0)await dice('gianni','Comode… ma se poi c’è da correre? No, oggi no.');else if(s==2)await dice('gianni','Ad agosto?! A Tortora?! …Nooo.');else{ok=true;casa.scarpe[1].visible=false;suona('ok');await dice('gianni','Scarpe da ginnastica. Non si sa mai: magari oggi c’è da correre.')}}
    delete manca.scarpe}}
  G.ticks.delete(aiuto)
  await interagisci(...HC(2.75,1.5),1.2,'Esci di casa','Esci: ti aspettano al lido');await buio(true)},
 async()=>{ // la via per il mare: l'incontro con Rosa parte una sola volta, dalla distanza di interazione
  esciCasa();casa.chiavi.visible=casa.scarpe[1].visible=true;eroe(19.5,120,0);const r=A.passante.metti(13.2,62.5,2.6).mood('felice');passanti[0].metti(22,96,3).fai('fermo');passanti[3].metti(15.5,74,1).fai('fermo');solidi(r,passanti[0],passanti[3])
  await buio(false);avvisa('Casa di fantasia: scenografia provvisoria. Da qui in poi le vie sono quelle vere.',4)
  obiettivo('Scendi verso il mare lungo Via Cilea',13.2,62.5,1.6)
  await tieni(new Promise(ok=>{let h={x:13.2,z:62.5,r:3.4,auto:true,fn:ok};hots.add(h);St.oggetti.push({hot:h});if(AUTO)setTimeout(()=>{sposta(14.5,64.5);},60)}))
  obiettivo('');eroeGuarda(13.2,62.5);r.guarda(x,z);inquadra(r,1,2.6);bolla(r,'!',1,'escl')
  await dice('passante','Già, quant’hê pagato ’sta maglietta?',{umore:'furbo'});G.pose='indica';await dice('gianni','*A 9 e 99!*');G.pose=null
  await dice('passante','E ti sta pure bene! Vai, vai, che Enea ti aspetta al lido.',{umore:'felice'});camLibera();r.fai('saluta')
  A.enea.metti(.9,3.2,Math.PI);await raggiungi(0,7.6,2.6,'Raggiungi l’ingresso del Lido Armonia');await buio(true)}]},
{ora:'09:00',h:9,titolo:'Benvenuti all’Armonia',luogo:'Ingresso e spiaggia',fasi:[
 async()=>{const e=A.enea.metti(.9,3.2,Math.PI).mood('felice');for(let o of ombrelloni){o.vuole=0;o.a=0};parcheggia(bRosa,0);folla();eroe(.2,8,0);solidi(e,bRosa)
  await buio(false);inquadra(e,-1,2.4);e.fai('saluta')
  await dice('enea','Ti aspettavo! Mi dai una mano con la prima fila?');e.fai('fermo');await dice('gianni','E come fate senza di me?')
  await dice('enea','Tre ombrelloni da aprire, prima fila, a destra della passerella. Occhio al vento!')
  // i ragazzi arrivano con le loro bici, già riconoscibili
  G.lock++;const n=A.bimbo,m=A.bimba;bNico.metti(40,9,Math.PI/2);bMia.metti(44,9.4,Math.PI/2);inSella(n,bNico);inSella(m,bMia);cam(-1.5,2.1,9.5,-6.2,.9,3.6,2.5);suona('campanello')
  await Promise.all([biciVa(bNico,[[-3,8.6],[SLOT[1],5.5],[SLOT[1],RZ]],5),biciVa(bMia,[[0,9],[SLOT[2]+.6,6.2],[SLOT[2],RZ]],4.6)])
  scendi(n,-6.1,5.3,Math.PI);scendi(m,-7.4,5.5,Math.PI);n.guarda(x,z);m.guarda(x,z);bNico.metti(SLOT[1],RZ,0);bMia.metti(SLOT[2],RZ,0)
  await dice('bimbo','Ciao Gianni! La mia è quella col *campanello a stella*. Senti: drin drin!',{umore:'felice'});suona('campanello')
  await dice('bimba','E la mia ha il *nastro giallo* sul manubrio. L’ho legato io!',{umore:'felice'})
  await dice('enea','Mettetele alla rastrelliera, accanto alla rossa col *cestino* della signora Rosa. Qui sono al sicuro.');G.lock--;camLibera()
  await didascalia('La rastrelliera è a sinistra dell’ingresso. La passerella di legno porta dritta alla spiaggia.',4.2)},
 async()=>{const e=A.enea.metti(.9,3.2,Math.PI);parcheggia(bRosa,0);parcheggia(bNico,1);parcheggia(bMia,2);A.bimbo.metti(-6.1,5.3,2.6);A.bimba.metti(-7.4,5.5,2.9);folla();if(Math.hypot(x,z-8)>30||G.zone)eroe(.2,6,0);solidi(e,bRosa,bNico,bMia,A.bimbo,A.bimba)
  await buio(false);await giocaOmbrelloni();daiTacca('enea','Enea conta su di te');await pausa(1.2)},
 async()=>{const e=A.enea.metti(1.2,-12.6,0);folla();const cli=passanti[1].metti(19.6,-18.4,-1.2).fai('seduto');if(z>-8||G.zone)eroe(16,-17.5,1.5);solidi(e)
  await buio(false);await raggiungi(1.2,-14.4,2,'Torna da Enea, dietro il bar');inquadra(e,1,2.4)
  const s=await scegli('enea','Già che ci sei: un caffè all’ombrellone 3. Ce la fai *senza rovesciarlo*?',['Lascia fare a me!','Stavolta passo'],{auto:0});camLibera()
  if(s==0){let caffe=1,rotPrima=hero.rotation.y;vassoio.visible=true;G.pose='vassoio';pannello('<h3>☕ Caffè nella tazzina</h3><meter min="0" max="1" low=".35" high=".6" optimum="1" value="1" style="width:100%;height:20px"></meter><p>Cammina piano: se corri o giri di scatto, si rovescia.</p>',true)
   const tk=dt=>{let dr=Math.abs(((hero.rotation.y-rotPrima+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)/Math.max(dt,.001);rotPrima=hero.rotation.y;if(G.running)caffe-=dt*.45;if(dr>4&&G.moving)caffe-=dt*.3;caffe=Math.max(0,caffe);if(mini.children[1])mini.children[1].value=caffe;vassoio.rotation.z=G.running?.12*Math.sin(G.t*20):0};G.ticks.add(tk);St.oggetti.push({tick:tk})
   await raggiungi(18.6,-17.6,1.6,'Porta il caffè al cliente dell’ombrellone 3');G.ticks.delete(tk);chiudiPannello();vassoio.visible=false;G.pose=null
   if(caffe>=(assistita()?.3:.6)){SALVA.bonus.vassoio=true;salva();suona('vittoria');cli.fai('applaude');await dice('gianni','Nemmeno una goccia. Cameriere dell’anno!');avvisa('⭐ Bonus: caffè consegnato senza rovesciarlo')}
   else await dice('gianni','Mezzo caffè… diciamo che è un ristretto. Offre la casa!')}
  else await dice('enea','Tranquillo, ci penso io. Tu goditi la spiaggia.')
  await buio(true)}]},
{ora:'10:30',h:10.5,titolo:'La sfida degli amici',luogo:'Spiaggia',fasi:[
 async()=>{const f=A.fortunato.metti(.9,-38.5,Math.PI),a=A.aldo.metti(-2.2,-38,Math.PI-.4).fai('fianchi');daiRacchetta(f);folla();eroe(0,-33.5,0);solidi(f,a)
  await buio(false);await raggiungi(0,-36,2.2,'Raggiungi Fortunato e Aldo in spiaggia');inquadra(f,1,2.8)
  await dice('fortunato','Aldo dice che con una ciabatta ti batte pure a racchettoni.',{umore:'furbo'});await dice('gianni','Allora gli conviene non perderla!')
  await dice('aldo','Io propongo le bocce. Sport serio, per gente seria.',{umore:'serio'})
  const s=await scegli('gianni','A cosa giochiamo?',['Racchettoni con Fortunato','Bocce con Aldo'],{auto:0});SALVA.scelte.sfida=s;camLibera()
  if(s==0){await giocaRacchettoni();a.metti(-2.2,-38,Math.PI-.4);inquadra(f,1,2.8);await dice('fortunato','Cinque di fila! Segno io: Gianni uno, ciabatta zero.',{umore:'felice'})}
  else{await giocaBocce();f.metti(2,-46,-2)}
  camLibera();daiTacca('amici','gli amici fanno il tifo');await pausa(1.4);await buio(true)},
 async()=>{ // in fondo all'inquadratura: due cappucci accanto alle bici (tavola 2 del fumetto)
  G.lock++;G.nascosto=true;parcheggia(bRosa,0);parcheggia(bNico,1);parcheggia(bMia,2);hero.position.set(-6,.055,6)
  const l1=A.ladro1.metti(-16,6.4,-Math.PI/2).mood('furbo'),l2=A.ladro2.metti(-18,7,-Math.PI/2).mood('arrabbiato')
  cam(-1.6,1.5,8.6,-6.6,1,3.4,2.5,true);await buio(false);await didascalia('…ma qualcosa sta per cambiare.',2.6)
  await Promise.all([l1.vai([[-7,5.6],[-5.5,4.6]],1.7),l2.vai([[-9,6.2],[-4.4,5.2]],1.7)]);l1.guarda(SLOT[0],RZ);l2.guarda(-8,9)
  await dice('ladro1','Prendi quella rossa!',{guarda:false});await dice('ladro2','Svelto, nessuno ci vede!',{guarda:false,umore:'arrabbiato'})
  onomatopea('CLAC!',new T.Vector3(SLOT[0],1,RZ));lucchetto.visible=true;await pausa(.9);inSella(l1,bRosa);await Promise.all([biciVa(bRosa,[[-5.2,6.5],[-30,8.6]],5.5),l2.vai([[-30,7.6]],5.2)])
  await didascalia('I LADRI DI BICICLETTE SONO TORNATI.',3);G.lock--;G.nascosto=false;await buio(true)}]},
{ora:'12:00',h:12,titolo:'Qualcosa non torna',luogo:'Rastrelliera',fasi:[
 async()=>{const ma=A.mariano.metti(-4.1,5,2.4),n=A.bimbo.metti(-6.9,5.7,Math.PI),m=A.bimba.metti(-8,5.6,Math.PI),e=A.enea.metti(-1.4,3.4,2),r=A.passante.metti(-3,7.2,2.2).mood('triste')
  parcheggia(bNico,1);parcheggia(bMia,2);lucchetto.visible=true;eroe(1.5,8.5,1.2);solidi(ma,n,m,e,r,bNico,bMia)
  await buio(false);inquadra(r,-1,3);await dice('passante','Enea! Hai visto la mia bici?',{umore:'triste'});await dice('enea','Era qui un attimo fa!',{umore:'sorpreso'})
  inquadra(ma,1,2.8);ma.fai('indica');await dice('mariano','Qui c’è un pezzo di lucchetto. La bici rossa dov’è?',{umore:'serio'});ma.fai('fermo');await dice('gianni','Prima sentiamo i ragazzi.');camLibera()},
 async()=>{const ma=A.mariano.metti(-4.1,5,2.4),n=A.bimbo.metti(-6.9,5.7,Math.PI),m=A.bimba.metti(-8,5.6,Math.PI),e=A.enea.metti(-1.4,3.4,2),r=A.passante.metti(-3,7.2,2.2)
  parcheggia(bNico,1);parcheggia(bMia,2);lucchetto.visible=true;if(Math.hypot(x+4,z-7)>25||G.zone)eroe(-2,8,1);solidi(ma,n,m,e,r,bNico,bMia);await buio(false)
  const ind={lucchetto:[SLOT[0],4.3,1.3,'Esamina il lucchetto'],stella:[SLOT[1],4.6,1.1,'Esamina il campanello'],nastro:[SLOT[2],4.6,1.1,'Esamina il nastro']}
  while(Object.keys(ind).length){const k=Object.keys(ind);obiettivo('Esamina i tre indizi alla rastrelliera ('+(3-k.length)+'/3)',ind[k[0]][0],ind[k[0]][1],.8)
   const i=await unoDi(k.map(n=>ind[n])),q=k[i];obiettivo('');G.lock++
   if(q=='lucchetto'){cam(SLOT[0]+1.2,.9,5.2,SLOT[0],.1,3.9,3);await dice('mariano','Tagliato di netto: ci vuole una tronchese. Era il *lucchetto rosso* della bici di Rosa, quella col cestino.',{umore:'serio'})}
   if(q=='stella'){cam(SLOT[1]+.9,1.5,4.3,SLOT[1],.95,3,3);suona('campanello');await dice('bimbo','La mia ha il *campanello a stella*! Lo riconosco tra mille.')}
   if(q=='nastro'){cam(SLOT[2]+.9,1.5,4.3,SLOT[2],.95,3,3);await dice('bimba','La mia ha il *nastro giallo* sul manubrio. Ah… e ho dimenticato lo zaino al bar!')}
   G.lock--;camLibera();delete ind[q]}
  inquadra(e,1,2.8);e.fai('telefono');await dice('enea','Avviso subito le autorità. Ragazzi, voi restate qui con me.');await dice('gianni','Chi ha preso la rossa tornerà per le altre due. Teniamo gli occhi aperti.')
  camLibera();daiTacca('indizi','occhio da detective');await pausa(1.4);await buio(true)}]},
{ora:'13:30',h:13.5,titolo:'Il pranzo degli eroi',luogo:'Bar del lido',fasi:[
 async()=>{const ge=A.gennaro.metti(2.8,-16.6,-2.2).mood('felice');A.aldo.metti(TAV[0][0]-.95,TAV[0][1],-Math.PI/2).fai('seduto');A.fortunato.metti(TAV[0][0]+.95,TAV[0][1],Math.PI/2).fai('seduto');A.mariano.metti(TAV[1][0]-.95,TAV[1][1],-Math.PI/2).fai('seduto');A.vincenzo.metti(TAV[1][0]+.95,TAV[1][1],Math.PI/2).fai('seduto');A.bimbo.metti(TAV[2][0]-.95,TAV[2][1],-Math.PI/2).fai('seduto');A.bimba.metti(TAV[2][0]+.95,TAV[2][1],Math.PI/2).fai('seduto')
  folla();eroe(1,-13.4,-1.9);solidi(ge);await buio(false);inquadra(ge,-1,2.6)
  await dice('gennaro','Un’acqua, due panini, un caffè. Gianni, mi segui?');await dice('gianni','Dal secondo panino in poi sì.');camLibera()
  await giocaPranzo();suona('vittoria');for(let k of ['aldo','fortunato','mariano','vincenzo','bimbo','bimba'])A[k].mood('felice')
  cam(5.2,3.2,-19,7.6,.9,-14.8,3);G.lock++
  await dice('gennaro','Fischio finale! Servizio impeccabile, il pubblico applaude!',{umore:'felice'});suona('applauso')
  await dice('mariano','Ieri sul lungomare giravano due tipi col cappuccio. Ad agosto, col cappuccio…',{umore:'serio',guarda:false})
  await dice('vincenzo','Se li vedo dal parco vi faccio un fischio.',{guarda:false});await dice('bimba','Gianni, la mia ruota è un po’ sgonfia…',{umore:'triste',guarda:false})
  await dice('gianni','Ho una pompa a casa. Vado e torno!');G.lock--;camLibera();await buio(true)}]},
{ora:'16:00',h:16,titolo:'Pronto, Gianni?',luogo:'Casa di fantasia → Via Cilea',fasi:[
 async()=>{entraCasa();eroe(...HC(2.2,-1.6),1.6);await buio(false);await didascalia('Gianni è passato da casa a prendere la pompa per la bici di Mia.',3)
  suona('telefono');const sq=setInterval(()=>{if(!G.paused){suona('telefono');bolla(casa.telefono,'DRIIN!',1,'escl')}},1700);St.oggetti.push({fn:()=>clearInterval(sq)})
  await interagisci(...HC(.9,-.55),1.2,'Rispondi','Rispondi al telefono');clearInterval(sq);G.pose='telefono';eroeGuarda(casa.x,casa.z+6);await didascalia('GIANNI RISPONDE.',1.6)
  await dice('gianni','Pronto Enea?');await dice('enea','Stanno rubando le bici! Sono almeno due, vanno verso il lungomare!',{nome:'Enea · al telefono',umore:'sorpreso'})
  await dice('gianni','Restate al lido. Arrivo!');G.pose=null;await didascalia('Gianni scatta fuori di casa, determinato e veloce.',2.6);await buio(true)},
 async()=>{ // tre punti a piedi, schivando i passanti; in assistita niente cronometro
  const pt=[[19,100,'la curva alta di Via Cilea'],[12.5,60.5,'la piega verso il mare'],[5.2,30,'l’ultimo tratto']],frasi=['Scusi!','Piano, Già!','Uè Già, addò vai ’i pressa?','Permesso!','Attento!','Ma dove corri?']
  const giri=[[[17,112],[22,112]],[[20.5,92],[16.5,88]],[[16,72],[20,70]],[[9,61.5],[13,58]],[[3.4,46],[7.4,44]],[[6.8,24],[3.2,22]]]
  passanti.forEach((p,i)=>{p.metti(...giri[i][0]);const gira=()=>p.vai([giri[i][1],giri[i][0]],1.1+.25*(i%3)).then(gira,()=>{});gira()})
  const e=A.enea.metti(1.4,6.2,Math.PI);bLido.metti(-2.6,7.4,Math.PI/2);A.bimbo.metti(-3.6,3.6,Math.PI).mood('triste');A.bimba.metti(-5,3.8,Math.PI).mood('triste')
  esciCasa();eroe(19.5,128,0);await buio(false);let fatto=+(SALVA.scelte.cilea||0),tLim=78,t0=G.t,urtoT=0
  if(fatto)eroe(pt[fatto-1][0],pt[fatto-1][1],0)
  const tk=dt=>{for(let p of passanti){if(!p.g.visible)continue;if(Math.hypot(p.g.position.x-x,p.g.position.z-z)<.8&&G.t>urtoT){urtoT=G.t+1.5;G.lento=.3;bolla(p,frasi[passanti.indexOf(p)%frasi.length],1.5);bolla(hero,'Permesso!',1.2);suona('errore')}}
   if(G.t>urtoT-.4)G.lento=1
   if(!assistita()){let r=Math.max(0,tLim-(G.t-t0));G.objExtra=' · ⏱ '+Math.ceil(r)+' s'
    if(r<=0){t0=G.t;avvisa('Riprendi fiato: riparti dall’ultimo punto, senza fretta.',3);if(fatto)sposta(pt[fatto-1][0],pt[fatto-1][1],0);else sposta(19.5,128,0)}}}
  G.ticks.add(tk);St.oggetti.push({tick:tk,fn:()=>{G.lento=1;G.objExtra=''}})
  for(;fatto<3;fatto++){await raggiungi(pt[fatto][0],pt[fatto][1],3.2,'Corri al lido! Punto '+(fatto+1)+' di 3: '+pt[fatto][2]);SALVA.scelte.cilea=fatto+1;salva();t0=G.t;avvisa('✔ Punto '+(fatto+1)+' di 3',1.4)}
  await raggiungi(1.2,8.4,2.6,'Raggiungi Enea al varco dell’Armonia');G.ticks.delete(tk);G.lento=1;G.objExtra='';SALVA.scelte.cilea=0
  for(let p of passanti)p.coda=null;e.fai('indica').guarda(-2.6,7.4);inquadra(e,-1,2.6)
  await dice('enea','Sono scappati con le bici di Nico e Mia! Prendi quella del lido: è la più veloce che ho!',{umore:'sorpreso',guarda:false});camLibera();e.fai('fermo')
  await interagisci(-2.6,8.3,1.7,'Sali in sella','Sali sulla bici arancione del lido');await buio(true)}]},
{ora:'16:15',h:16.25,titolo:'A 9 e 99!',luogo:'Lungomare → Parco Stella Maris',fasi:[0,1,2].map(seg=>async()=>{
  const l1=A.ladro1,l2=A.ladro2,s0=seg?T7[seg-1]:0,s1=T7[seg],pos=C7.a(s0)
  bLido.metti(pos.x,pos.z,pos.dir);G.bici=bLido;G.pose='bici';G.mode='bici';x=pos.x;z=pos.z;hero.position.set(x,.055,z);inSella(l1,bNico);inSella(l2,bMia);C7.a(s0+16,.9,pos);bNico.posa(pos.x,pos.z,pos.dir);C7.a(s0+19,-.9,pos);bMia.posa(pos.x,pos.z,pos.dir)
  const v=A.vincenzo.metti(24.5,197.4,-2.2),e=A.enea.metti(1.6,6.4,Math.PI).fai('esulta');A.bimbo.metti(-2.4,5,Math.PI).fai('esulta');A.bimba.metti(-3.6,5.2,Math.PI).fai('esulta')
  // tifosi lungo il percorso (mai sulla corsia)
  ;[[30,12.2,0],[58.5,30,-1.5],[40,54.5,0],[15.2,96,1.6],[22.6,150,-1.6],[40,205.6,0]].forEach(([a,b,r],i)=>passanti[i].metti(a,b,r).fai(i%2?'esulta':'applaude').mood('felice'))
  const tifo=setInterval(()=>{if(G.paused)return;for(let p of passanti)if(Math.hypot(p.g.position.x-x,p.g.position.z-z)<14&&!p.detto){p.detto=1;bolla(p,['Wow!','Vai Già!','Forza Gianni!','Prendili!'][Math.random()*4|0],1.8)}},400);St.oggetti.push({fn:()=>{clearInterval(tifo);passanti.forEach(p=>p.detto=0)}})
  camSalto=true;await buio(false)
  if(seg==0){G.lock++;cam(-4.5,1.7,13,1,1.2,9.4,3,true);await didascalia('E Gianni si muove.',1.8);bolla(hero,'FERMI!',1.6);onomatopea('FERMI!');await pausa(1.1);avvisa(assistita()?'Assistita: Gianni pedala da solo. Tu sterza e usa «A 9 e 99!».':'Tieni premuto Pedala (o W), sterza per schivare i coni. «A 9 e 99!» quando serve lo scatto.',4.5);G.lock--}
  const coni=[[[22,.9],[40,-1],[70,.7],[98,-.9],[124,1],[150,-.6]],[[14,1],[36,-1],[58,.6],[84,-.8],[104,.9]],[[10,-.8],[26,.9],[44,-.6]]][seg].map(([a,b])=>[s0+a,b])
  await corsa({curva:C7,s0,s1,ladri:[{fig:l1,bici:bNico,avanti:16},{fig:l2,bici:bMia,avanti:19}],coni,
   tappe:seg==1?[{s:s1-26,nome:'Vincenzo ti fa strada',fn:()=>{v.fai('indica');bolla(v,'Sono al parco! Da questa parte, Già!',3);suona('fischio');setTimeout(()=>bolla(hero,'A 9 e 99!',1.8),1500)}}]:[]})
  suona('ok');avvisa('✔ Checkpoint: '+['Via Cilea','Via Guarasci','Parco Stella Maris'][seg],2);await pausa(.3)})},
{ora:'16:25',h:16.6,titolo:'Uno è fuori gioco',luogo:'Parco Stella Maris → Lido Armonia',fasi:[
 async()=>{ // il primo finisce nel gonfiabile
  const l1=A.ladro1,l2=A.ladro2,v=A.vincenzo,p0=C7.a(C7.L-8);bLido.metti(p0.x,p0.z,p0.dir);G.bici=bLido;G.pose='bici';G.mode='bici';x=p0.x;z=p0.z;hero.position.set(x,.055,z)
  inSella(l1,bNico);inSella(l2,bMia);bNico.metti(63,187,-1.2);bMia.metti(61.4,177.5,0);v.metti(57.6,187.5,-.6);G.lock++
  cam(64.6,2.3,186.6,70,1.5,178,2.5,true);await buio(false)
  await biciVa(bNico,[[65.5,182],[68.2,178.6]],9);onomatopea('BOING!',new T.Vector3(69,2,178));l1.sella=null;l1.fai('esulta').mood('sorpreso');bNico.metti(67.6,179.6,-1,false)
  const t0=G.t;await finche(()=>{let u=Math.min(1,(G.t-t0)/.9);l1.g.position.set(68.2+3.6*u,.055+1.3+2.6*Math.sin(u*Math.PI),178.6-1.9*u);l1.g.rotation.x=u*6.28;gonf.scale.y=1+.12*Math.sin(u*9)*(1-u);return u>=1});l1.g.rotation.x=0;l1.fai('seduto').mood('triste');l1.g.position.y=1.3;gonf.scale.y=1
  await didascalia('Uno è fuori gioco, ne resta ancora uno…',2.8)
  cam(59,2.2,184,61.4,1.2,176,3);await dice('ladro2','Dovevi girare prima del gonfiabile!',{umore:'arrabbiato',guarda:false});await dice('gianni','*Fermiii!*')
  biciVa(bMia,[[61.2,160]],8).catch(()=>{});v.fai('indica').guarda(61,150);inquadra(v,1,3.4,2)
  await dice('vincenzo','Scappa verso il lido! Taglia dal *vialetto centrale* del parco: esce proprio davanti all’Armonia!',{guarda:false})
  for(;;){const s=await scegli('gianni','Da che parte?',['⬅ Verso la chiesa','⬇ Vialetto centrale','➡ Verso i gonfiabili'],{auto:1,evidenzia:assistita()?1:-1});if(s==1)break;await dice('vincenzo','No no, *di là*! Guarda dove indico!',{guarda:false})}
  G.lock--;await buio(true)},
 async()=>{ // rientro al lido e frenata nella zona segnata davanti all'insegna
  const l1=A.ladro1.metti(71.8,176.7,2).fai('seduto').mood('triste'),l2=A.ladro2,p0=C8.a(2);l1.g.position.y=1.3;bNico.metti(67.6,179.6,-1,false);A.vincenzo.metti(57.6,187.5,-.4).fai('applaude')
  bLido.metti(p0.x,p0.z,p0.dir);G.bici=bLido;G.pose='bici';G.mode='bici';x=p0.x;z=p0.z;hero.position.set(x,.055,z);inSella(l2,bMia)
  A.enea.metti(-2.2,5.4,Math.PI);A.bimbo.metti(-3.6,4.4,Math.PI);A.bimba.metti(-4.8,4.6,Math.PI);[[63,150,1.6],[55.6,100,-1.6],[60.6,60,1.6],[53.4,30,-1.6],[38,12.6,0],[20,12.6,0]].forEach(([a,b,r],i)=>passanti[i].metti(a,b,r).fai('applaude'))
  camSalto=true;await buio(false);avvisa('Stagli dietro, poi FRENA dentro la zona verde davanti all’insegna.',4)
  await corsa({curva:C8,s0:2,ladri:[{fig:l2,bici:bMia,avanti:13}],coni:[[38,.9],[70,-.9],[112,.8],[150,-.7]],frenata:{da:C8.L-19,a:C8.L-5}})
  // gag a fumetti, senza ferite: il ladro scivola sulla sabbia e Gianni lo ferma
  G.lock++;const pb=bMia.g.position.clone();cam(-1.5,1.9,14.5,3.5,.9,8.6,3,true);onomatopea('SWISSH!',pb);l2.sella=null;bMia.metti(pb.x-1.2,pb.z-1.4,1.2,false);l2.metti(pb.x,pb.z,Math.PI/2).fai('scivola').mood('sorpreso')
  await l2.vai([[Math.max(1.5,pb.x-4.5),8.4]],5,'scivola');l2.fai('steso')
  const hx=l2.g.position.x+1.1;bLido.metti(hx+2.2,10.7,Math.PI/2,false);eroe(hx,8.9,Math.PI/2,'ferma');eroeGuarda(l2.g.position.x,l2.g.position.z);onomatopea('PLAF!');await pausa(.9)
  await dice('gianni','*Ti ho preso!*');await didascalia('Lo ferma dritto davanti al Lido Armonia.',2.4);await dice('gianni','Ora è finita.')
  await dice('ladro2','Non pensavo arrivassi fin qui…',{umore:'triste',guarda:false});G.pose=null
  const e=A.enea;e.vai([[hx+1.6,7]],3.4).then(()=>e.fai('esulta'),()=>{});A.bimbo.vai([[hx+2.6,6.2]],3.6).then(()=>A.bimbo.fai('esulta'),()=>{});A.bimba.vai([[hx+3.4,7.4]],3.4).then(()=>A.bimba.fai('esulta'),()=>{})
  await didascalia('Enea e i ragazzi giungono sorridenti.',2.4);suona('applauso');await dice('enea','Fantastico, Gianni!',{umore:'felice'});G.lock--;await buio(true)}]},
{ora:'17:00',h:17,titolo:'L’eroe del quartiere',luogo:'Ingresso dell’Armonia',fasi:[
 async()=>{const ag=A.agente.metti(4.6,8.6,2.2),n=A.bimbo.metti(-3,5.2,Math.PI).mood('felice'),m=A.bimba.metti(-1.4,5,Math.PI).mood('felice'),r=A.passante.metti(.4,5.1,Math.PI).mood('felice'),e=A.enea.metti(2.4,4.6,Math.PI)
  polizia.visible=true;polizia.position.set(11,.02,14.2);A.ladro1.metti(9.4,11.6,0).fai('mani_alte').mood('triste');A.ladro2.metti(10.8,11.4,0).fai('mani_alte').mood('triste')
  const bb=[bNico,bMia,bRosa];bb.forEach((b,i)=>b.metti(-2.6+i*1.5,8.6,0));eroe(2.2,8.2,-1.2);solidi(ag,n,m,r,e,...bb);suona('sirena')
  await buio(false);await didascalia('La polizia prende in custodia i ladri e restituisce le biciclette.',3.4);inquadra(ag,-1,2.8)
  await dice('agente','Ci sono anche le bici recuperate. Chi riconosce la sua?');await dice('gianni','Nico, raccontaci del campanello.');await dice('bimbo','Ha la forma di una stella e fa *drin drin*!',{umore:'felice'});suona('campanello')
  G.lock++;cam(-1.1,3,13.6,-1.1,.8,7.4,3)
  await giocoAbbina({bici:['⭐ Blu · campanello a stella','🎀 Verde acqua · nastro giallo','🧺 Rossa · cestino'],chi:['Nico','Mia','Signora Rosa'],indizi:['pensa a cosa diceva Nico del campanello.','Mia aveva legato qualcosa di giallo al manubrio.','il lucchetto rosso era della bici col cestino… della signora.'],
   suCoppia:async i=>{const f=[n,m,r][i];await f.vai([[-2.6+i*1.5,7.5]],2.6);f.fai('esulta');bolla(f,'Grazie Gianni!',2)}})
  G.lock--;camLibera()},
 async()=>{ // ricompensa: foto di gruppo e medaglia
  const ag=A.agente,ord=['bimbo','bimba','passante','enea','aldo','fortunato','gennaro','mariano','vincenzo','agente'];setOra(17.4);G.lock++
  const posti=[[-1.15,6.5],[1.15,6.5],[-2.7,6.2],[-1.6,4.7],[-3.1,4.6],[-4.6,4.9],[1.6,4.7],[3,4.6],[4.4,4.8],[2.7,6.2]];ord.forEach((k,i)=>A[k].metti(posti[i][0],posti[i][1],Math.PI).fai('fermo').mood('felice'));bNico.metti(-3.6,6.6,2.6);bMia.metti(3.6,6.6,-2.6);bRosa.metti(5.2,5.6,-2.4)
  eroe(0,5.5,Math.PI);const vv=C.aspect<1;cam(0,1.75,vv?17:13.4,0,1.35,5.4,3,true);await buio(false)
  await dice('agente','Ottimo lavoro, Gianni!',{umore:'felice',guarda:false});await dice('gianni','È stato un piacere.');await dice('bimbo','Grazie Gianni!',{guarda:false})
  await didascalia('Tutti in posa davanti all’insegna… tre, due, uno…',2.6)
  const scatta=async comico=>{ord.forEach((k,i)=>A[k].fai(comico?['esulta','saluta','applaude'][i%3]:i%4==0?'saluta':'fermo'));G.pose=comico?'esulta':null;if(comico)bolla(A.aldo,'🩴 E la ciabatta?!',2);await pausa(.7);passo(0);const cp=C.position.clone(),cq=C.quaternion.clone();R.setPixelRatio(1);R.setSize(1024,768,false);C.aspect=4/3;C.fov=44;C.updateProjectionMatrix();C.position.set(0,1.62,14.2);C.lookAt(0,1.75,5);updateSky(0);post.disegna(0);const d=el.toDataURL('image/jpeg',.88);resize();C.position.copy(cp);C.quaternion.copy(cq);await lampoFoto();return d}
  let foto=await scatta(false);suona('vittoria')
  for(;;){const s=await mostraFoto(foto);if(s!='comico')break;SALVA.bonus.scattoComico=true;salva();foto=await scatta(true)}
  G.pose=null;G.lock--;await buio(true)}]},
{ora:'20:00',h:20,titolo:'Il tramonto dell’Armonia',luogo:'Battigia',fasi:[
 async()=>{const zr=shore(0)+3.2,e=A.enea.metti(.2,zr,0).mood('felice'),n=A.bimbo.metti(6,zr+9,0);eroe(-.45,zr,0);G.lock++;G.pose='abbraccio';hero.rotation.y=0
  cam(-3.4,1.8,zr+4.6,5,2,zr-12,1.2,true);await buio(false,1200);await pausa(1.2)
  await dice('enea','Che tramonto incredibile…',{guarda:false});await dice('gianni','Già… è un bel posto questo.');await pausa(1)
  await n.vai([[1.9,zr+1.4]],1.5);n.guarda(x,z);G.pose=null;eroeGuarda(1.9,zr+1.4);cam(.4,1.5,zr+5.6,.7,1.2,zr,1.6)
  await dice('bimbo','Gianni, quanto costa diventare un supereroe?',{umore:'sorpreso'});await pausa(1.5)   // la pausa prima della battuta
  G.pose='indica';await dice('gianni','*A 9 e 99!*');onomatopea('A 9 e 99!');n.fai('esulta').mood('felice');e.fai('applaude');await pausa(1.6);G.pose='abbraccio';eroeGuarda(0,zr-30)
  cam(-3.4,1.8,zr+4.6,5,2,zr-12,.5);await didascalia('Tortora Marina può dormire tranquilla.',3);await didascalia('Gianni non è solo un eroe…',2.8);await didascalia('…è uno di noi.',2.8)
  cam(-6,3.4,zr+9,6,2.4,zr-30,.25);carta.innerHTML='<h1>Gianni non è solo un eroe.<br>È uno di noi.</h1><small style="margin-top:14px">Fine</small>';carta.hidden=false;carta.style.alignContent='start';carta.style.paddingTop='18vh'
  suona('vittoria');await pausa(5);carta.hidden=true;carta.style.alignContent='';carta.style.paddingTop='';G.lock--;await mostraCrediti();await buio(true)}]}]
// ---------- mondo libero dopo i titoli: sfide ripetibili, il furto non riparte ----------
function allestisciLibero(){
 const e=A.enea.metti(.9,3.2,Math.PI).mood('felice'),f=A.fortunato.metti(1.4,-34,Math.PI),a=A.aldo.metti(-2.4,-45.5,2).fai('fianchi'),ge=A.gennaro.metti(2.8,-16.6,-2.2),ma=A.mariano.metti(-4.1,5,2.4),v=A.vincenzo.metti(44,196,2),n=A.bimbo.metti(-6.9,5.7,Math.PI),m=A.bimba.metti(-8,5.6,Math.PI),r=A.passante.metti(-6,9,1.6)
 daiRacchetta(f);parcheggia(bRosa,0);parcheggia(bNico,1);parcheggia(bMia,2);bLido.metti(-2.6,7.4,Math.PI/2);folla();solidi(e,f,a,ge,ma,v,n,m,r,bRosa,bNico,bMia)
 obiettivo(SALVA.finale?'Mondo libero: parla con gli amici per rigiocare le sfide':'Esplora Tortora Marina. La storia ti aspetta nel menu.')
 const frasi={mariano:'Lucchetto nuovo, e stavolta è d’acciaio.',vincenzo:'Dal parco si vede tutto il quartiere. Bello, eh?',bimbo:'Drin drin! Funziona ancora!',bimba:'Il nastro giallo porta fortuna.',passante:SALVA.finale?'E la maglietta, Già? Sempre a 9 e 99?':'Buongiorno, Già!'}
 const giochi=[[e,'Ombrelloni',async()=>{await dice('enea','Prima fila da riaprire? Fai tu, che sei pratico.');await giocaOmbrelloni();await dice('enea','Perfetti. Grazie Già!')}],
  [f,'Racchettoni',async()=>{await giocaRacchettoni();f.metti(1.4,-34,Math.PI);eroe(0,-32,0);await dice('fortunato','E sono altri cinque. Segno!')}],
  [a,'Bocce',async()=>{await giocaBocce();a.metti(-2.4,-45.5,2).fai('fianchi');eroe(0,-44,0)}],
  [ge,'Pranzo',async()=>{await dice('gennaro','Si torna in campo! Comande in arrivo.');await giocaPranzo();await dice('gennaro','Triplice fischio. Bravo!')}]]
 const rimetti=()=>{for(let [fig,nome,fn] of giochi){let h={x:fig.g.position.x,z:fig.g.position.z,r:2.1,etichetta:'Gioca: '+nome,fn:async()=>{hots.clear();try{await fn()}catch(err){if(err!==STOP)console.error(err);return}rimetti()}};hots.add(h)}
  for(let k in frasi){let fig=A[k],h={x:fig.g.position.x,z:fig.g.position.z,r:1.9,etichetta:'Parla',fn:async()=>{hots.clear();try{await dice(k,frasi[k])}catch(err){return}rimetti()}};hots.add(h)}
  let hb={x:-2.6,z:8.3,r:1.6,etichetta:'Giro in bici',fn:async()=>{hots.clear();try{await giroLibero()}catch(err){if(err!==STOP)console.error(err);return}rimetti()}};hots.add(hb)}
 rimetti()}
async function giroLibero(){const anello=new Curva([...C7.punti,...C8.punti.slice(1)]);G.bici=bLido;await buio(true);G.pose='bici';G.mode='bici';camSalto=true;await buio(false);avvisa('Giro del quartiere: Lungomare, Via Cilea, Via Guarasci, Parco e ritorno.',3.5)
 await corsa({curva:anello,s0:0,ladri:[],coni:[],frenata:{da:anello.L-19,a:anello.L-5}});await buio(true);bLido.metti(-2.6,7.4,Math.PI/2);eroe(-1,9,0);await buio(false)}
creaPassanti()
