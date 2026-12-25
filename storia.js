// Motore della storia: salvataggi, dialoghi, obiettivi, attese. I capitoli sono in capitoli.js.
// Il salvataggio usa una chiave propria: gianni.v1 resta quello della vecchia demo e non viene toccato.
const CHIAVE='gianni.storia.v2'
function nuovoSalva(){return {v:2,cap:0,fase:0,fatti:[],tacche:{enea:false,amici:false,indizi:false},bonus:{},scelte:{},finale:false,imp:{assistita:false,audio:true,sottotitoli:true,contrasto:false,qualita:QUAL}}}
function caricaSalva(){try{let s=JSON.parse(localStorage.getItem(CHIAVE));if(s&&s.v===2){let n=nuovoSalva();return Object.assign(n,s,{imp:Object.assign(n.imp,s.imp),tacche:Object.assign(n.tacche,s.tacche)})}}catch(e){}return nuovoSalva()}
const SALVA=caricaSalva()
function salva(){try{localStorage.setItem(CHIAVE,JSON.stringify(SALVA));localStorage.setItem('gianni.qualita',SALVA.imp.qualita)}catch(e){}}
const AUTO=new URLSearchParams(location.search).has('auto')   // collaudo automatico: ?auto=1
const STOP={stop:true},St={giro:0,timer:[],attese:[],oggetti:[],dopo:[]}
// ogni attesa si interrompe se nel frattempo il capitolo è stato lasciato o riavviato
function tieni(p){const g=St.giro;return p.then(v=>{if(g!==St.giro)throw STOP;return v})}
function pausa(sec){if(AUTO)sec=Math.min(sec,.05);return tieni(new Promise(ok=>St.timer.push({t:G.t+sec,ok})))}
function finche(cond){return tieni(new Promise(ok=>St.attese.push({cond,ok})))}
G.ticks.add(()=>{for(let i=St.timer.length-1;i>=0;i--)if(G.t>=St.timer[i].t)St.timer.splice(i,1)[0].ok()
 for(let i=St.attese.length-1;i>=0;i--)if(St.attese[i].cond())St.attese.splice(i,1)[0].ok()})
function buio(on,ms=450){buioEl.style.transitionDuration=ms+'ms';buioEl.classList.toggle('on',on);return tieni(new Promise(ok=>setTimeout(ok,AUTO?20:ms+40)))}
const buioEl=document.getElementById('buio')
async function cartello(piccolo,titolo,testo=''){carta.innerHTML='<small></small><h1></h1><p></p>';carta.children[0].textContent=piccolo;carta.children[1].textContent=titolo;carta.children[2].textContent=testo;carta.hidden=false
 await tieni(new Promise(ok=>{let fatto=false,f=()=>{if(fatto)return;fatto=true;removeEventListener('pointerdown',f);removeEventListener('keydown',f);ok()};setTimeout(()=>{addEventListener('pointerdown',f);addEventListener('keydown',f)},500);setTimeout(f,AUTO?60:3400)})).finally(()=>carta.hidden=true)}
// didascalia gialla da fumetto
async function didascalia(testo,sec){nastro.textContent=testo;nastro.hidden=false;try{await pausa(sec||1.7+testo.length*.055)}finally{nastro.hidden=true}}
let tAvviso=0
function avvisa(testo,sec=2.6){avviso.textContent=testo;avviso.hidden=false;clearTimeout(tAvviso);tAvviso=setTimeout(()=>avviso.hidden=true,sec*1000)}
function obiettivo(testo,mx,mz,r){objTxt.textContent=testo||'';obj.classList.toggle('vuoto',!testo);setMeta(mx,mz,r)}
function tacche(){document.getElementById('tacche').innerHTML=['enea','amici','indizi'].map(k=>'<i class="'+(SALVA.tacche[k]?'on':'')+'" title="'+k+'"></i>').join('')}
function daiTacca(k,testo){if(!SALVA.tacche[k]){SALVA.tacche[k]=true;salva()}tacche();suona('ok');avvisa('⚡ Tacca di energia: '+testo)}
// ---------- dialoghi ----------
let dlgAvanti=null
function nomeDi(id){return id=='gianni'?'Gianni':(A[id]&&A[id].nome)||id}
function dice(chi,testo,opz={}){
 const fig=A[chi];G.lock++
 if(chi=='gianni')gianni.parla=true
 if(fig){fig.parla=true;if(opz.umore)fig.mood(opz.umore);if(opz.guarda!==false&&fig.stato!='bici'&&fig.stato!='steso')fig.guarda(hero.position.x,hero.position.z)}
 dlg.className=chi=='gianni'?'gianni destra':'';dlgImg.src='personaggi/ritratti/'+(opz.ritratto||chi)+'.jpg';dlgNome.textContent=opz.nome||nomeDi(chi);dlgScelte.innerHTML='';dlg.hidden=false;dlgAvanti_.hidden=!!opz.scelte
 const html=testo.replace(/[<>&]/g,'').replace(/\*(.+?)\*/g,'<em>$1</em>'),puro=html.replace(/<\/?em>/g,'')
 let n=0,fine=false;dlgTxt.textContent=''
 return tieni(new Promise(ok=>{
  const chiudi=v=>{dlgAvanti=null;G.ticks.delete(scrivi);if(fig)fig.parla=false;G.lock--;if(!opz.resta)dlg.hidden=true;ok(v)}
  const tutto=()=>{fine=true;gianni.parla=false;dlgTxt.innerHTML=html;if(fig)fig.parla=false
   if(opz.scelte)opz.scelte.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.className=i==opz.evidenzia?'giallo':'';b.onclick=e=>{e.stopPropagation();suona('tocco');chiudi(i)};dlgScelte.append(b)})
   if(AUTO)setTimeout(()=>dlgAvanti&&chiudi(opz.scelte?(opz.auto||0):undefined),30)}
  const scrivi=dt=>{if(fine)return;n+=dt*46;if(n>=puro.length)tutto();else dlgTxt.textContent=puro.slice(0,n|0)}
  G.ticks.add(scrivi)
  dlgAvanti=()=>{if(!fine)tutto();else if(!opz.scelte){suona('tocco');chiudi()}}
 }).finally(()=>{gianni.parla=false;if(fig)fig.parla=false}))}
const dlgAvanti_=document.getElementById('dlgAvanti')
dlg.onclick=()=>dlgAvanti&&dlgAvanti()
el.addEventListener('pointerup',()=>{if(dlgAvanti&&!dlgScelte.children.length)dlgAvanti()})   // si avanza anche toccando la scena
azioni[' ']=()=>{if(dlgAvanti)dlgAvanti();else if(G.tasto)G.tasto()}
{const e=azioni.e;azioni.e=azioni.enter=()=>{if(dlgAvanti)dlgAvanti();else if(G.tasto)G.tasto();else e()}}
function scegli(chi,testo,scelte,opz={}){return dice(chi,testo,Object.assign({scelte},opz))}
// ---------- obiettivi nel mondo ----------
async function raggiungi(mx,mz,r,testo){obiettivo(testo,mx,mz,Math.min(r,2.2))
 if(AUTO){await pausa(.05);sposta(mx,mz,yaw)}
 await finche(()=>Math.hypot(hero.position.x-mx,hero.position.z-mz)<r&&G.mode=='walk');obiettivo('');suona('passo')}
function interagisci(mx,mz,r,etichetta,testo){if(testo!==undefined)obiettivo(testo,mx,mz,1)
 return tieni(new Promise(ok=>{let h={x:mx,z:mz,r,etichetta,una:true,fn:ok};hots.add(h);St.oggetti.push({hot:h});if(AUTO)setTimeout(()=>{if(hots.has(h)){hots.delete(h);sposta(mx,mz,yaw);ok()}},60)})).then(v=>{if(testo!==undefined)obiettivo('');return v})}
// primo piano a due: Gianni e un personaggio
function inquadra(fig,lato=1,dist=3.1,alt=1.5){const a=hero.position,b=fig.isVector3?fig:fig.g.position,mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1
 let d=dist+l*.55,px=mx-dz/l*d*lato,pz=mz+dx/l*d*lato
 if(blocked(px,pz)||tetto(px,3,pz)&&alt>2.3){lato=-lato;px=mx-dz/l*d*lato;pz=mz+dx/l*d*lato}
 G.cam={p:new T.Vector3(px,Math.min(alt,tetto(px,3,pz)?2.3:9),pz),l:new T.Vector3(mx,1.25,mz),k:3.2}}
function cam(px,py,pz,lx,ly,lz,k=3,cut=false){G.cam={p:new T.Vector3(px,py,pz),l:new T.Vector3(lx,ly,lz),k,cut}}
function camLibera(){G.cam=null}
function eroe(px,pz,rot=0,pose=null){G.mode='walk';G.pose=pose;G.bici=null;hero.rotation.z=0;G.nascosto=false;sposta(px,pz,rot);hero.rotation.y=rot}
function eroeGuarda(px,pz){hero.rotation.y=Math.atan2(-(px-hero.position.x),-(pz-hero.position.z))}
// Gianni cammina da solo fino a un punto (scene)
async function eroeVa(px,pz,corre=false){G.lock++;G.animForza=corre?'Running':'Walking';const v=corre?6.2:2.4
 try{await tieni(new Promise(ok=>{const f=dt=>{let dx=px-x,dz=pz-z,d=Math.hypot(dx,dz),st=v*dt*(AUTO?40:1);if(d<=st){x=px;z=pz;G.ticks.delete(f);ok()}else{x+=dx/d*st;z+=dz/d*st;let ty=Math.atan2(-dx,-dz),e=((ty-hero.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;hero.rotation.y+=e*Math.min(1,dt*12)}hero.position.set(x,.055,z)};G.ticks.add(f);St.oggetti.push({tick:f})}))}
 finally{G.animForza=null;G.lock--}}
function temp(o){St.oggetti.push({obj:o});return o}   // oggetto di scena da togliere a fine capitolo
// ---------- pulizia e avvio dei capitoli ----------
function pulisci(){
 St.giro++;St.timer.length=0;St.attese.length=0
 for(let o of St.oggetti){if(o.obj)S.remove(o.obj);if(o.hot)hots.delete(o.hot);if(o.tick)G.ticks.delete(o.tick);if(o.fn)o.fn()}
 St.oggetti.length=0;hots.clear();hotOra=null;bAzione.hidden=true
 for(let a of attori){a.via();a.fai('fermo').mood('neutro');a.parla=false;a.g.rotation.z=0}
 for(let b of bici){b.via();b.vel=0}
 for(let b of bolleVive)b.e.remove();bolleVive.length=0
 Object.assign(G,{objExtra:'',mode:'walk',lock:0,cam:null,pose:null,bici:null,zone:null,zoneNome:'',gara:false,dyn:[],animForza:null,lento:1,nascosto:false,tasto:null})
 hero.rotation.z=0;dlg.hidden=true;dlgAvanti=null;mini.hidden=true;mini.className='';nastro.hidden=true;carta.hidden=true;document.getElementById('bici').hidden=true;avviso.hidden=true
 obiettivo('');if(typeof casa!='undefined')casa.g.visible=false;if(typeof scenaBase=='function')scenaBase()}
let inCorso=-1
async function gioca(i,fase=0){
 pulisci();const g=St.giro,c=CAP[i];inCorso=i
 SALVA.cap=i;SALVA.fase=fase;salva();G.free=false;G.paused=false;hud.hidden=false;document.body.classList.remove('gioco-fermo')
 chipOra.textContent='Capitolo '+(i+1)+' di 10 · '+c.ora;chipTit.textContent=c.titolo;tacche();setOra(c.h)
 try{
  buioEl.classList.add('on');await pausa(.05)
  if(fase==0)await cartello('Capitolo '+(i+1)+' · '+c.ora,c.titolo,c.luogo)
  for(let f=fase;f<c.fasi.length;f++){SALVA.fase=f;salva();await c.fasi[f]();if(g!==St.giro)return}
  SALVA.fatti[i]=true;SALVA.cap=Math.min(i+1,CAP.length);SALVA.fase=0;salva()
  if(i+1<CAP.length){await buio(true);gioca(i+1)}else{SALVA.finale=true;salva();libero(true)}
 }catch(e){if(e!==STOP){console.error(e);avvisa('Qualcosa è andato storto: riprova dal menu.')}}}
// modalità libera: il lido resta esplorabile, i giochi si possono ripetere, il furto non riparte
function libero(dopoFinale){
 pulisci();inCorso=-1;G.free=true;G.paused=false;hud.hidden=false;document.body.classList.remove('gioco-fermo')
 chipOra.textContent=SALVA.finale?'Mondo libero · dopo la storia':'Mondo libero · Studio 3D';chipTit.textContent='Tortora Marina';tacche();setOra(SALVA.finale?17.5:10)
 eroe(0,9,0);buioEl.classList.remove('on');if(typeof allestisciLibero=='function')allestisciLibero(dopoFinale)}
