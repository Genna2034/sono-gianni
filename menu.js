// Titolo, pausa, impostazioni, capitoli, foto, crediti. Avvio del gioco e webapp installabile.
const menu=document.getElementById('menu')
function apriMenu(html,pausa){menu.innerHTML=html;menu.className='on'+(pausa?' pausa':'');G.paused=true;keys={};inp.jx=inp.jy=0}
function chiudiMenu(){menu.className='';menu.innerHTML='';G.paused=false;last=performance.now()}
function B(testo,fn,cls=''){let b=document.createElement('button');b.innerHTML=testo;b.className=cls;b.onclick=()=>{suona('tocco');fn()};return b}
function titolo(){
 pulisci();inCorso=-1;hud.hidden=true;G.free=false;setOra(22.5);G.nascosto=true;buioEl.classList.remove('on')
 let t=0;G.cam={p:new T.Vector3(0,3,18),l:new T.Vector3(0,2.9,0),k:50,cut:true}
 A.enea.metti(1.4,3,Math.PI).fai('saluta').mood('felice');parcheggia(bRosa,0);parcheggia(bNico,1);parcheggia(bMia,2);A.bimbo.metti(-3.4,5.2,Math.PI).fai('esulta').mood('felice');A.bimba.metti(-2.2,5.6,Math.PI).fai('saluta').mood('felice')
 apriMenu('<div class="pannello titolo"><h1>Sono<br>Gianni!</h1><h3>Il tuo eroe di quartiere</h3><p>I ladri di biciclette · Tortora Marina</p><div class="lista" id="voci"></div><p class="nota" style="text-align:center;color:#fff">Avventura per tutta la famiglia · da telefono e computer</p></div>')
 const v=document.getElementById('voci'),iniziata=SALVA.cap>0||SALVA.fase>0||SALVA.fatti.length
 if(iniziata&&SALVA.cap<CAP.length)v.append(B('▶ Continua <small>Capitolo '+(SALVA.cap+1)+' · '+CAP[SALVA.cap].titolo+'</small>',()=>{chiudiMenu();gioca(SALVA.cap,SALVA.fase)},'giallo'))
 let sicuro=!iniziata;const bN=B(iniziata?'↺ Nuova storia':'▶ Inizia la storia',()=>{if(!sicuro){sicuro=true;bN.innerHTML='↺ Ricomincio dal capitolo 1? <small>Tocca ancora per confermare. I capitoli completati restano rigiocabili.</small>';bN.className='rosso';return}SALVA.cap=0;SALVA.fase=0;SALVA.scelte={};salva();chiudiMenu();gioca(0)},iniziata?'':'giallo');v.append(bN)
 if(SALVA.fatti.some(Boolean))v.append(B('📖 Capitoli',()=>capitoli(titolo)))
 v.append(B(SALVA.finale?'🏖️ Mondo libero <small>sfide da ripetere, niente furto</small>':'🏖️ Esplora Tortora <small>studio 3D, senza storia</small>',()=>{chiudiMenu();libero()}))
 v.append(B('🌙 Tortora di notte <small>passeggiata al chiaro di luna</small>',()=>{chiudiMenu();libero();setOra(22.5);sposta(25,9.6,.92);tilt=.09;hud.hidden=true;const v=C.aspect<1?1.5:1;cam(34*v,9,23*v,4,3.2,0,60,true);setTimeout(()=>{if(G.free)cam(29.2,1.9,13.4,17,2.4,2,.85)},300);setTimeout(()=>{if(G.free){camLibera();hud.hidden=false}},5200)}))
 v.append(B('⚙️ Impostazioni',()=>impostazioni(titolo)));v.append(B('ℹ️ Crediti e note',()=>mostraCrediti().then(titolo)))
 G.paused=false;const gira=dt=>{t+=dt;if(!G.cam)return;const v=C.aspect<1?1.7:1;G.cam.p.set(Math.sin(t*.06)*11*v,3+.6*Math.sin(t*.09),(15+3*Math.cos(t*.06))*v);G.cam.l.set(0,2.9,0)};G.ticks.add(gira);St.oggetti.push({tick:gira})}
function pausaMenu(){
 if(menu.classList.contains('on')||hud.hidden)return
 apriMenu('<div class="pannello"><h2>Pausa</h2><p id="pInfo"></p><div class="lista" id="voci"></div></div>',true)
 document.getElementById('pInfo').textContent=inCorso>=0?'Capitolo '+(inCorso+1)+' · '+CAP[inCorso].titolo:'Mondo libero'
 const v=document.getElementById('voci');v.append(B('▶ Riprendi',chiudiMenu,'giallo'))
 if(inCorso>=0)v.append(B('↺ Riprova questa parte <small>nessuna penalità</small>',()=>{chiudiMenu();gioca(inCorso,SALVA.fase)}))
 v.append(B('⚙️ Impostazioni',()=>impostazioni(()=>{menu.className='';pausaMenu()})))
 if(SALVA.fatti.some(Boolean))v.append(B('📖 Capitoli',()=>capitoli(()=>{menu.className='';pausaMenu()})))
 if(G.free)v.append(B('🛠️ Studio 3D <small>vista dall’alto, prima persona, ora del giorno</small>',studio))
 v.append(B('🏠 Torna al titolo',titolo))}
function studio(){apriMenu('<div class="pannello"><h2>Studio 3D</h2><div class="lista" id="voci"></div></div>',true);const v=document.getElementById('voci')
 v.append(B(air?'🚶 Torna a piedi':'🛰️ Vista dall’alto',()=>{air=!air;luce();chiudiMenu()}));v.append(B(first?'🎥 Terza persona':'👁️ Prima persona',()=>{first=!first;chiudiMenu()}))
 for(let [n,h] of [['Mattina',9],['Pomeriggio dorato',16.5],['Tramonto',20],['Notte di luna',22.5]])v.append(B('🌤️ '+n,()=>{setOra(h);chiudiMenu()}))
 v.append(B('🗺️ Street View qui ↗ <small>pagina esterna di confronto</small>',street));v.append(B('← Indietro',()=>{menu.className='';pausaMenu()}))}
function capitoli(indietro){apriMenu('<div class="pannello"><h2>Capitoli</h2><p class="nota">Puoi rigiocare i capitoli completati. Riprova e modalità assistita non tolgono nulla.</p><div class="lista" id="voci"></div></div>',true)
 const v=document.getElementById('voci');CAP.forEach((c,i)=>{const ok=SALVA.fatti[i]||i<=SALVA.cap,b=B((SALVA.fatti[i]?'✔ ':'')+(i+1)+'. '+c.titolo+' <small>'+c.ora+' · '+c.luogo+'</small>',()=>{chiudiMenu();SALVA.scelte.cilea=0;gioca(i)});b.disabled=!ok;v.append(b)})
 v.append(B('← Indietro',indietro))}
function impostazioni(indietro){
 const I=SALVA.imp,voci=[['assistita','Modalità assistita','Fasce più larghe, niente cronometro, pedalata automatica. Stesse ricompense.'],['audio','Audio','Effetti sonori e risacca. Il gioco funziona anche in silenzio.'],['sottotitoli','Sottotitoli dei suoni','Scrive a schermo squilli, campanelli e applausi.'],['contrasto','Contrasto alto','Testi più marcati su fondo pieno.']]
 apriMenu('<div class="pannello"><h2>Impostazioni</h2><div id="voci"></div><div class="lista" id="giu"></div></div>',true);const v=document.getElementById('voci')
 for(let [k,n,d] of voci){let r=document.createElement('div');r.className='opz';r.innerHTML='<span>'+n+'<small>'+d+'</small></span>';let b=B(I[k]?'Sì':'No',()=>{I[k]=!I[k];b.textContent=I[k]?'Sì':'No';b.setAttribute('aria-pressed',I[k]);applica()});b.setAttribute('aria-pressed',I[k]);r.append(b);v.append(r)}
 {let r=document.createElement('div');r.className='opz';r.innerHTML='<span>Qualità grafica<small>Abbassala se il telefono scalda o scatta.</small></span>';let b=B(LIV[I.qualita],()=>{I.qualita=(I.qualita+1)%4;b.textContent=LIV[I.qualita];applica()});r.append(b);v.append(r)}
 document.getElementById('giu').append(B('← Fatto',()=>{salva();indietro()},'giallo'))}
function applica(){document.body.classList.toggle('contrasto',SALVA.imp.contrasto);QUAL=SALVA.imp.qualita;AD.scala=1;AD.blocco=3;sun.shadow.mapSize.setScalar([1024,2048,2048,4096][QUAL]);if(DT.polv)rilievo(QUAL);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}resize();salva()}
function mostraFoto(src){return new Promise(ok=>{apriMenu('<div class="pannello"><div class="medaglia">🏅</div><h2>Eroe del quartiere</h2><figure class="foto"><img alt="Foto di gruppo davanti al Lido Armonia"><figcaption>Lido Armonia · tutti insieme</figcaption></figure><div class="lista" id="voci"></div></div>',true)
 menu.querySelector('img').src=src;const v=document.getElementById('voci');v.append(B('Continua ▶',()=>{chiudiMenu();ok('ok')},'giallo'));v.append(B('😜 Scatto comico <small>bonus, vale anche in assistita</small>',()=>{chiudiMenu();ok('comico')}))
 let a=document.createElement('p');a.className='nota';a.style.textAlign='center';a.textContent='Per conservarla: tieni premuto sulla foto (o tasto destro) e scegli «Salva immagine».';v.append(a)
 if(AUTO)setTimeout(()=>{if(menu.classList.contains('on')){chiudiMenu();ok('ok')}},50)})}
function mostraCrediti(){return new Promise(ok=>{apriMenu('<div class="pannello"><h2>Sono Gianni!</h2><p>Il tuo eroe di quartiere · I ladri di biciclette</p><div class="crediti"><p><b>Storia e fumetto</b>: dell’autore, nipote di Gianni. Il gioco amplia le nove tavole con gag e missioni.</p><p><b>Provvisorio, da confermare con l’autore</b>: la casa di fantasia; i modelli 3D di amici, ragazzi, ladri, agente e signora Rosa (corpi 3D ricavati dalle tavole di riferimento dell’autore); battute e specialità dei cinque amici; la frase in dialetto; nomi di Nico, Mia e Rosa.</p><p><b>Tortora Marina</b>: strade, costa ed edifici da © OpenStreetMap contributors (ODbL). Rilievo Mapzen Terrain Tiles / SRTM (NASA, USGS). Via Guarasci, Parco Stella Maris e altezze sono indicativi. Facciate, tetti, giardini e spiaggia sono ricostruiti a occhio sul paese vero. Nessun dato o immagine di Google incorporati.</p><p><b>Materiali</b>: trame ricavate dalle 81 scene dell’autore (immagini create con IA). Three.js (MIT). Gianni: modello Meshy fornito dall’autore, animazioni Mixamo estratte in un file leggero.</p><p><b>Uso privato</b>: verificare diritti e consensi prima di pubblicare.</p></div><div class="lista" id="voci"></div></div>',true)
 document.getElementById('voci').append(B('Chiudi',()=>{chiudiMenu();ok()},'giallo'));if(AUTO)setTimeout(()=>{if(menu.classList.contains('on')){chiudiMenu();ok()}},50)})}
bMenu.onclick=pausaMenu;bMappa.onclick=atlas
azioni.escape=()=>{if(panel.open)return;if(menu.classList.contains('pausa')){chiudiMenu()}else pausaMenu()};azioni.p=azioni.escape;azioni.m=()=>{if(!G.paused)panel.open?panel.close():atlas()}
// la partita si ferma da sola quando la scheda non è visibile (anche il cronometro e lo sprint)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!hud.hidden&&!AUTO)pausaMenu()})
applica()
pronto.then(()=>{requestAnimationFrame(frame);const q=new URLSearchParams(location.search);if(q.has('cap')){gioca(+q.get('cap')-1,+(q.get('fase')||0))}else if(q.has('libero'))libero();else titolo();document.body.dataset.gioco='ready'})
if('serviceWorker' in navigator&&location.protocol!='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))
// collaudo: fa avanzare il gioco di tot secondi a passo fisso (usato dai test automatici)
window.collauda=async(sec,fps=30)=>{G.senzaDisegno=true;const ch=new MessageChannel(),giro=()=>new Promise(r=>{ch.port1.onmessage=r;ch.port2.postMessage(0)})
 for(let i=0;i<sec*fps;i++){if(!G.paused)passo(1/fps);await giro()}
 G.senzaDisegno=false;return {t:+G.t.toFixed(2),cap:inCorso,fase:SALVA.fase,x:+x.toFixed(1),z:+z.toFixed(1),obj:objTxt.textContent,dlg:dlg.hidden?null:dlgNome.textContent+': '+dlgTxt.textContent,menu:menu.className}}
