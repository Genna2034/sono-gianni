// Minigiochi e gara in bici. Ogni gioco restituisce una promessa; riprova e modalità assistita non tolgono nulla.
function assistita(){return SALVA.imp.assistita}
function pannello(html,alto){mini.innerHTML=html;mini.hidden=false;mini.className=alto?'alto':'';return mini}
function chiudiPannello(){mini.hidden=true;mini.innerHTML='';G.tasto=null}
function tastoGioco(fn){G.tasto=fn}
// Barra a tempo: ferma il cursore nella fascia verde. Dopo due errori la fascia si allarga.
function giocoBarra({titolo,testo,giri=3,larg=.2,vel=.85,suColpo,zonaFissa,bottone='Adesso!'}){
 return tieni(new Promise(ok=>{
  let fatti=0,errori=0,sbagliConsec=0,w=assistita()?larg+.13:larg,z0=0,t0=G.t,fermo=false,esiti=[]
  pannello('<h3></h3><p></p><div class="puntini"></div><div class="barra"><div class="zona"></div><div class="cursore"></div></div><div class="riga"><button class="giallo" id="gColpo"></button></div>')
  const [h,p,pun,bar]=mini.children,zona=bar.children[0],cur=bar.children[1],btn=document.getElementById('gColpo')
  h.textContent=titolo;btn.textContent=bottone
  const nuova=()=>{z0=zonaFissa!==undefined?zonaFissa-w/2:.12+Math.random()*(.76-w);zona.style.left=z0*100+'%';zona.style.width=w*100+'%';p.textContent=testo;pun.innerHTML=Array.from({length:giri},(_,i)=>'<i class="'+(i<fatti?'on':'')+'"></i>').join('');t0=G.t-Math.random()*2;fermo=false}
  const pos=()=>{let u=((G.t-t0)*vel*(assistita()?.75:1))%2;return u>1?2-u:u}
  const tick=()=>{if(!fermo)cur.style.left=pos()*100+'%';if(AUTO&&!fermo&&pos()>z0+w*.3&&pos()<z0+w*.7)colpo()}
  const fine=()=>{G.ticks.delete(tick);chiudiPannello();ok({errori,esiti})}
  async function colpo(){if(fermo)return;fermo=true;let v=pos(),dentro=v>=z0&&v<=z0+w;esiti.push(v)
   if(dentro||zonaFissa!==undefined){fatti++;sbagliConsec=0;suona('ok');if(suColpo)await suColpo(fatti-1,v,dentro)}
   else{errori++;sbagliConsec++;suona('errore');p.textContent=sbagliConsec>=2?'Quasi! Ti allargo la fascia verde.':'Mancato di poco: riprova con calma.';if(sbagliConsec>=2){w=Math.min(.5,w+.12);sbagliConsec=0}
    await new Promise(r=>setTimeout(r,AUTO?10:700))}
   if(fatti>=giri)fine();else nuova()}
  btn.onclick=colpo;tastoGioco(colpo);G.ticks.add(tick);St.oggetti.push({tick,fn:chiudiPannello});nuova()}))}
// Racchettoni: tocca quando l'anello rosso combacia con il cerchio verde (la pallina arriva su Gianni).
function giocoRitmo({scambi=5,palla,da,a,suScambio,titolo='Racchettoni'}){
 return tieni(new Promise(ok=>{
  let fatti=0,errori=0,fin=assistita()?.36:.21,volo=assistita()?1.5:1.15,fase='andata',t0=G.t,colpito=false
  pannello('<h3></h3><p></p><div class="cerchio"><div class="anello"></div><b>0</b></div><div class="riga"><button class="giallo" id="gColpo">Colpisci!</button></div>')
  const [h,p,cer]=mini.children,an=cer.children[0],num=cer.children[1],btn=document.getElementById('gColpo')
  h.textContent=titolo;p.textContent='Tocca quando la pallina attraversa il cerchio.'
  const arco=(u,p0,p1)=>{palla.position.lerpVectors(p0,p1,u);palla.position.y+=Math.sin(u*Math.PI)*2.1}
  const tick=()=>{let u=(G.t-t0)/volo
   if(fase=='andata'){arco(Math.min(1,u),a,da);an.style.width=an.style.height='250%';an.style.opacity=.15;if(u>=1){fase='ritorno';t0=G.t;colpito=false;suona('pallina');if(suScambio)suScambio(false)}}
   else if(fase=='ritorno'){arco(Math.min(1,u),da,a);let s=100+150*Math.max(0,1-u);an.style.width=an.style.height=s+'%';an.style.opacity=1
    if(AUTO&&u>=1&&!colpito)colpo();if(u>1+fin/volo&&!colpito){errori++;suona('errore');p.textContent=errori>=2?'Tranquillo: ti do più tempo sul cerchio.':'Sfuggita! Fortunato rimette in gioco.';if(errori>=2)fin=Math.min(.5,fin+.08);fase='andata';t0=G.t-volo*.2}}}
  function colpo(){if(fase!='ritorno'||colpito)return;let u=(G.t-t0)/volo,scarto=Math.abs(u-1)*volo
   if(scarto<=fin){colpito=true;fatti++;num.textContent=fatti;suona('pallina');if(suScambio)suScambio(true,fatti);p.textContent=['Uno!','Due!','Tre!','Quattro!','Cinque!','Sei!','Sette!'][fatti-1]||fatti+'!'
    if(fatti>=scambi){G.ticks.delete(tick);setTimeout(()=>{chiudiPannello();ok({errori})},AUTO?10:500)}else{fase='andata';t0=G.t}}
   else if(u<1-fin/volo){p.textContent='Troppo presto: aspetta che l’anello stringa.'}}
  btn.onclick=colpo;tastoGioco(colpo);G.ticks.add(tick);St.oggetti.push({tick,fn:chiudiPannello})}))}
// Pranzo: una sola attività di memoria. Gennaro chiama gli ordini, tu li porti ai tavoli nello stesso ordine.
function giocoMemoria({giri,suGiro,suTavolo}){
 const ICO={Acqua:'💧',Panino:'🥪',Caffè:'☕',Gelato:'🍦',Insalata:'🥗'}
 return tieni(new Promise(ok=>{
  let giro=0,errori=0,passo=0,ascolta=false,seq=[]
  pannello('<h3>Il pranzo degli eroi</h3><p></p><div class="tavoli"></div><div class="riga"><button class="piccolo" id="gRivedi">Risenti l’ordine</button></div>')
  const p=mini.children[1],box=mini.children[2],btn=[0,1,2].map(i=>{let b=document.createElement('button');b.innerHTML='<span>🍽️</span>Tavolo '+(i+1);b.onclick=()=>tocca(i);box.append(b);return b})
  const lampo=(i,cls,ms)=>new Promise(r=>{btn[i].classList.add(cls);setTimeout(()=>{btn[i].classList.remove(cls);r()},AUTO?8:ms)})
  const aspetta=ms=>new Promise(r=>setTimeout(r,AUTO?5:ms))
  async function mostra(){ascolta=false;passo=0;seq=giri[giro];p.textContent='Gennaro chiama gli ordini… guarda bene!';if(suGiro)suGiro(giro,seq)
   await aspetta(700);const lento=assistita()?1100:760
   for(let [cosa,t] of seq){btn[t].children[0].textContent=ICO[cosa];p.textContent=cosa+' al tavolo '+(t+1)+'!';suona('tocco');await lampo(t,'acceso',lento);btn[t].children[0].textContent='🍽️';await aspetta(180)}
   p.textContent='Tocca i tavoli nello stesso ordine ('+seq.length+' consegne).';ascolta=true
   if(AUTO)for(let [,t] of seq){await aspetta(5);await tocca(t)}}
  async function tocca(i){if(!ascolta)return;let [cosa,t]=seq[passo]
   if(i===t){passo++;btn[i].children[0].textContent=ICO[cosa];suona('ok');if(suTavolo)suTavolo(i,cosa);ascolta=false;await lampo(i,'giusto',320);btn[i].children[0].textContent='🍽️';ascolta=true
    if(passo>=seq.length){ascolta=false;giro++;if(giro>=giri.length){chiudiPannello();ok({errori})}else{p.textContent='Perfetto! Arriva un’altra comanda…';await aspetta(900);mostra()}}}
   else{errori++;suona('errore');ascolta=false;p.textContent='Quello era per il tavolo '+(t+1)+'. Te lo indico io!';await lampo(i,'errore',350);btn[t].children[0].textContent=ICO[cosa];await lampo(t,'acceso',900);btn[t].children[0].textContent='🍽️';p.textContent='Riprendi da qui: '+cosa+' al tavolo '+(t+1)+'.';ascolta=true}}
  document.getElementById('gRivedi').onclick=()=>{if(ascolta)mostra()}
  St.oggetti.push({fn:chiudiPannello});mostra()}))}
// Abbinamento bici–proprietari: in caso di errore si evidenzia l'indizio.
function giocoAbbina({bici:bb,chi,indizi,suCoppia}){
 return tieni(new Promise(ok=>{
  let sel=null,fatte=0,errori=0
  pannello('<h3>Di chi è questa bici?</h3><p>Scegli una bici, poi il suo proprietario.</p><div class="abbina"><div></div><div></div></div>')
  const p=mini.children[1],[colB,colC]=mini.children[2].children
  const B=bb.map((t,i)=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(b.disabled)return;B.forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=i;suona('tocco')};colB.append(b);return b})
  const Cc=chi.map((t,i)=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>prova(i);colC.append(b);return b})
  async function prova(i){if(sel===null){p.textContent='Prima tocca una bici a sinistra.';return}
   if(i===sel){B[i].disabled=Cc[i].disabled=true;B[i].className=Cc[i].className='ok';fatte++;suona('ok');p.textContent='Giusto!';if(suCoppia)await suCoppia(i);sel=null;if(fatte>=bb.length){chiudiPannello();ok({errori})}}
   else{errori++;suona('errore');p.textContent='Mmm… '+indizi[sel]}}
  St.oggetti.push({fn:chiudiPannello})
  if(AUTO)(async()=>{for(let i=0;i<bb.length;i++){sel=i;await prova(i)}})()}))}
// ---------- curva di riferimento per l'inseguimento ----------
class Curva{
 constructor(punti){const c=new T.CatmullRomCurve3(punti.map(([a,b])=>new T.Vector3(a,0,b)),false,'centripetal');const n=Math.ceil(c.getLength()/.5);this.p=c.getSpacedPoints(n);this.L=c.getLength();this.passo=this.L/n;this.punti=punti}
 a(s,lat=0,out={}){s=Math.max(0,Math.min(this.L-.001,s));let i=Math.floor(s/this.passo),f=s/this.passo-i,p=this.p[i],q=this.p[Math.min(this.p.length-1,i+1)],j=Math.min(this.p.length-1,i+3),k=Math.max(0,i-2)
  let tx=this.p[j].x-this.p[k].x,tz=this.p[j].z-this.p[k].z,l=Math.hypot(tx,tz)||1;tx/=l;tz/=l
  out.x=p.x+(q.x-p.x)*f-tz*lat;out.z=p.z+(q.z-p.z)*f+tx*lat;out.tx=tx;out.tz=tz;out.dir=Math.atan2(-tx,-tz);return out}
 // ascissa del punto della curva più vicino a (x,z)
 vicino(x,z){let b=0,bd=1e9;for(let i=0;i<this.p.length;i++){let d=(this.p[i].x-x)**2+(this.p[i].z-z)**2;if(d<bd){bd=d;b=i}}return b*this.passo}}
// Lo sprint «A 9 e 99!» dura esattamente 9,99 secondi di gioco: conta solo il tempo effettivamente trascorso
// (in pausa il ciclo è fermo) e l'ultimo fotogramma viene tagliato, così a 30 e a 60 fps la durata è identica.
const SPRINT=9.99
function consumaSprint(st,dt){if(st.sprint<=0)return 0;let u=Math.min(dt,st.sprint);st.sprint=st.sprint-u<1e-9?0:st.sprint-u;st.sprintUsato+=u;return u}
function provaSprint(fps,pauseOgni=0){let st={sprint:SPRINT,sprintUsato:0},q=0,inPausa=0;while(st.sprint>0&&q<1e5){q++;if(pauseOgni&&q%pauseOgni==0){inPausa++;continue}consumaSprint(st,1/fps)}return {fps,fotogrammi:q-inPausa,pause:inPausa,durata:+st.sprintUsato.toFixed(6)}}
// ---------- gara in bici lungo la curva ----------
// opz: curva, s0, ladri [{fig,bici,avanti}], coni [[s,lat]], tappe [{s,nome,fn}], frenata {da,a} oppure fine a s1
function corsa(opz){
 const cv=opz.curva,bg=G.bici,st={s:opz.s0||0,lat:0,v:0,fiato:1,sprint:0,sprintUsato:0,carica:opz.carica!==false,tappa:0,riparti:opz.s0||0,sterzo:0,finito:false,t:0}
 const ladri=opz.ladri.map((l,i)=>({...l,s:st.s+l.avanti,lat:i?-.9:.9,v:0})),pos={},el=id=>document.getElementById(id),ui=el('bici'),b999=el('b999')
 const ctl={sx:0,dx:0,pedala:0,freno:0};G.gara=true;G.mode='bici';G.pose='bici';ui.hidden=false;document.body.classList.add('gioco-fermo')
 for(let b of ui.querySelectorAll('[data-b]')){b.onpointerdown=e=>{try{b.setPointerCapture(e.pointerId)}catch(_){};ctl[b.dataset.b]=1};b.onlostpointercapture=b.onpointerup=()=>ctl[b.dataset.b]=0}
 const nTac=['enea','amici','indizi'].filter(k=>SALVA.tacche[k]).length
 const accendi=()=>{if(st.carica&&st.sprint<=0&&!st.finito){st.carica=false;st.sprint=SPRINT;st.sprintUsato=0;suona('sprint');onomatopea('A 9 e 99!');bolla(hero,'A 9 e 99!',1.6)}}
 b999.onclick=accendi;tastoGioco(accendi)
 // segnali a terra e coni
 const frecce=new T.InstancedMesh(new T.PlaneGeometry(.9,1.5),new T.MeshBasicMaterial({color:0xffcf32,transparent:true,opacity:.75,depthWrite:false,alphaMap:frecciaTex()}),Math.ceil(cv.L/9));let o=new T.Object3D()
 for(let i=0;i<frecce.count;i++){cv.a(4+i*9,0,pos);o.position.set(pos.x,.075,pos.z);o.rotation.set(-Math.PI/2,0,pos.dir,'YXZ');o.updateMatrix();frecce.setMatrixAt(i,o.matrix)}
 frecce.frustumCulled=false;S.add(frecce);temp(frecce)
 const coni=(opz.coni||[]).map(([s,lat])=>{let g=new T.Group();pezzo(cone,0xff6a1a,g,0,.3,0,.34,.6,.34);pezzo(cube,0xff6a1a,g,0,.02,0,.4,.04,.4);pezzo(cyl,0xffffff,g,0,.36,0,.2,.08,.2);cv.a(s,lat,pos);g.position.set(pos.x,.06,pos.z);S.add(g);temp(g);return {s,lat,g,giu:false}})
 let zonaF=null
 if(opz.frenata){const {da,a}=opz.frenata,m=new T.Mesh(new T.PlaneGeometry(4.2,a-da),new T.MeshBasicMaterial({color:0x2bd47d,transparent:true,opacity:.5,depthWrite:false}));cv.a((da+a)/2,0,pos);m.position.set(pos.x,.085,pos.z);m.rotation.set(-Math.PI/2,0,pos.dir,'YXZ');S.add(m);temp(m);zonaF=m}
 const metti=()=>{cv.a(st.s,st.lat,pos);bg.posa(pos.x,pos.z,pos.dir-st.sterzo*.12,st.sterzo*.45,-st.sterzo*.16);x=pos.x;z=pos.z
  for(let l of ladri){cv.a(l.s,l.lat,pos);l.bici.posa(pos.x,pos.z,pos.dir,.12*Math.sin(G.t*3+l.lat),.04*Math.sin(G.t*2.3))}}
 return tieni(new Promise((ok,no)=>{
  const tick=dt=>{
   st.t+=dt
   let sx=ctl.sx||keys.a||keys.arrowleft||0,dx=ctl.dx||keys.d||keys.arrowright||0,ped=ctl.pedala||keys.w||keys.arrowup||0,fr=ctl.freno||keys.s||keys.arrowdown||0
   if(inp.jx<-.3)sx=1;if(inp.jx>.3)dx=1
   const dist0=ladri.length?Math.min(...ladri.map(l=>l.s))-st.s:20
   if(assistita()&&!fr&&!opz.frenata)ped=1
   if(AUTO){ped=1;fr=0;let c=coni.find(c=>!c.giu&&c.s>st.s&&c.s-st.s<14);sx=dx=0;if(c){let vuole=c.lat>0?-1.2:1.2;if(st.lat<vuole-.2)dx=1;else if(st.lat>vuole+.2)sx=1}
    if(st.carica&&st.t>3)accendi();if(opz.frenata){let d=opz.frenata.da+2-st.s;if(d<st.v*st.v/14){ped=0;fr=1}if(st.s>opz.frenata.da+.5&&st.v<2){ped=0;fr=1}}}
   if(assistita()&&opz.frenata&&st.s>opz.frenata.da-st.v*st.v/15){ped=0;fr=1}
   // fisica: velocità, fiato, sprint
   const attivo=consumaSprint(st,dt)>0
   let acc=0,vmax=(8.3+.35*nTac)*(.72+.28*st.fiato)
   if(attivo){vmax=12.6;if(!fr)acc=6.5}else if(ped&&!fr)acc=3.4*(.5+.5*st.fiato)
   if(fr)acc=-10
   st.v+=(acc-(.25+.016*st.v*st.v))*dt;if(st.v>vmax)st.v=Math.max(vmax,st.v-5*dt);if(st.v<0)st.v=0
   if(!attivo){if(ped&&!fr&&st.v>2)st.fiato=Math.max(0,st.fiato-dt*(.052-.006*nTac)*(assistita()?.4:1));else st.fiato=Math.min(1,st.fiato+dt*.13)}
   bg.sprint=attivo
   const gira=(dx-sx);st.sterzo+=(gira-st.sterzo)*Math.min(1,dt*7);st.lat=Math.max(-1.9,Math.min(1.9,st.lat+st.sterzo*3.4*dt*Math.min(1,st.v/2.5)))
   const d=st.v*dt;st.s=Math.min(cv.L-.5,st.s+d);bg.vel=st.v;bg.avanza(d,ped&&!fr||attivo)
   // ladri: restano davanti con un elastico, senza mai farsi toccare (niente collisioni con le persone)
   for(let l of ladri){let gap=l.s-st.s,vl=gap<11?Math.max(st.v+1.2,8.6):gap<20?8.9:gap<34?(assistita()?6.4:7.4):assistita()?5:6.6
    if(opz.frenata)vl=gap<9?st.v+2.5:8;if(l.s>=cv.L-1.2){vl=0}
    l.v+=(vl-l.v)*Math.min(1,dt*2.5);let dl=l.v*dt;l.s=Math.min(cv.L-1,l.s+dl);l.bici.vel=l.v;l.bici.avanza(dl,l.v>.5)}
   // coni: rallentano e cadono, nessun danno
   for(let c of coni)if(!c.giu&&Math.abs(c.s-st.s)<.9&&Math.abs(c.lat-st.lat)<.62){c.giu=true;c.g.rotation.z=1.45;c.g.position.y=.22;st.v*=.45;onomatopea('TOC!');avvisa('Cono! Niente di grave: riprendi a pedalare.',1.6)}
   metti()
   // tappe (checkpoint)
   const tp=opz.tappe&&opz.tappe[st.tappa]
   if(tp&&st.s>=tp.s){st.tappa++;st.riparti=tp.s;st.carica=true;suona('ok');avvisa('✔ '+tp.nome+(tp.nota?' — '+tp.nota:''),2.2);SALVA.scelte.tappa=st.tappa;if(tp.fn)tp.fn(st)}
   // persi di vista: si riparte dall'ultimo incrocio, senza penalità
   if(ladri.length&&!opz.frenata&&dist0>(assistita()?95:60)){st.s=st.riparti;st.v=4;st.fiato=1;st.lat=0;st.carica=true;ladri.forEach((l,i)=>{l.s=st.s+16+i*3;l.v=6});avvisa('Li hai persi di vista! Riparti dall’ultimo incrocio.',3);suona('errore');camSalto=true}
   // camera da inseguimento
   cv.a(st.s,st.lat*.6,pos);const vert=C.aspect<1
   G.cam={p:new T.Vector3(pos.x-pos.tx*(vert?6.6:5.6),vert?3.5:2.7,pos.z-pos.tz*(vert?6.6:5.6)),l:new T.Vector3(pos.x+pos.tx*7,1.2,pos.z+pos.tz*7),k:6}
   // cruscotto
   el('mDist').value=Math.max(0,Math.min(60,dist0));el('tDist').textContent=ladri.length?Math.round(dist0)+' m':'';el('mFiato').value=st.fiato;el('tVel').textContent=Math.round(st.v*3.6)+' km/h'
   b999.disabled=!st.carica&&st.sprint<=0;b999.classList.toggle('attivo',st.sprint>0);b999.textContent=st.sprint>0?st.sprint.toFixed(2).replace('.',',')+' s':'A 9 e 99!'
   // arrivo
   if(opz.frenata){const {da,a}=opz.frenata
    if(st.s>da&&st.s<a&&st.v<.7){fine(true)}
    else if(st.s>=a+.5){st.s=Math.max(0,da-55);st.v=5;st.lat=0;ladri.forEach((l,i)=>l.s=st.s+12+i*3);avvisa('Troppo lungo! Frena dentro la zona verde: riprova.',3);suona('errore');camSalto=true}
    zonaF.material.opacity=.4+.2*Math.sin(G.t*6)}
   else if(st.s>=(opz.s1||cv.L-6))fine(true)}
  const fine=v=>{if(st.finito)return;st.finito=true;G.ticks.delete(tick);ui.hidden=true;G.gara=false;G.tasto=null;document.body.classList.remove('gioco-fermo');ok(st)}
  G.ticks.add(tick);St.oggetti.push({tick,fn:()=>{ui.hidden=true;G.gara=false;document.body.classList.remove('gioco-fermo')}});metti();camSalto=true}))}
let _ft=null
function frecciaTex(){if(_ft)return _ft;let c=document.createElement('canvas');c.width=64;c.height=96;let g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,64,96);g.fillStyle='#fff';g.beginPath();g.moveTo(32,6);g.lineTo(60,50);g.lineTo(42,50);g.lineTo(42,90);g.lineTo(22,90);g.lineTo(22,50);g.lineTo(4,50);g.fill();return _ft=new T.CanvasTexture(c)}
