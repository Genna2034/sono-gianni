// Audio facoltativo, tutto sintetizzato (nessun file). Con i sottotitoli attivi ogni suono importante ha la sua didascalia.
let actx=null,mare=null
const DIDA={telefono:'[squilla il telefono]',sveglia:'[suona la sveglia]',campanello:'[drin drin!]',applauso:'[applausi]',scatto:'[clic della macchina fotografica]',fischio:'[fischio]',sirena:'[sirena in lontananza]',vittoria:'[musichetta allegra]'}
function audioPronto(){if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}}if(actx.state=='suspended')actx.resume();return true}
addEventListener('pointerdown',()=>{if(SALVA.imp.audio)audioPronto()},{passive:true})
function nota(f,t0,d,tipo='sine',vol=.15,f2){let o=actx.createOscillator(),g=actx.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g).connect(actx.destination);o.start(t0);o.stop(t0+d+.02)}
function soffio(t0,d,vol=.2,fq=1200){let n=actx.sampleRate*d,b=actx.createBuffer(1,n,actx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);let s=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();f.type='bandpass';f.frequency.value=fq;g.gain.value=vol;s.buffer=b;s.connect(f).connect(g).connect(actx.destination);s.start(t0)}
let tSott=0
function suona(nome){
 if(SALVA.imp.sottotitoli&&DIDA[nome]){sott.textContent=DIDA[nome];sott.hidden=false;clearTimeout(tSott);tSott=setTimeout(()=>sott.hidden=true,1800)}
 if(!SALVA.imp.audio||!audioPronto())return
 const t=actx.currentTime
 switch(nome){
  case 'ok':nota(660,t,.12,'triangle');nota(990,t+.1,.2,'triangle');break
  case 'errore':nota(180,t,.25,'sawtooth',.08,120);break
  case 'passo':nota(520,t,.05,'square',.03);break
  case 'tocco':nota(900,t,.06,'triangle',.12);break
  case 'pallina':nota(1300,t,.05,'square',.08,700);break
  case 'botto':soffio(t,.35,.35,500);nota(110,t,.3,'sine',.3,50);break
  case 'campanello':for(let i=0;i<2;i++){nota(2100,t+i*.18,.16,'sine',.1);nota(2640,t+i*.18,.16,'sine',.06)}break
  case 'telefono':for(let i=0;i<8;i++)nota(i%2?1250:1050,t+i*.07,.07,'square',.05);break
  case 'sveglia':for(let i=0;i<6;i++)nota(1900,t+i*.14,.07,'square',.05);break
  case 'fischio':nota(1800,t,.35,'sine',.1,2600);break
  case 'sirena':for(let i=0;i<3;i++){nota(660,t+i*.5,.25,'sine',.05);nota(880,t+i*.5+.25,.25,'sine',.05)}break
  case 'scatto':soffio(t,.06,.3,3000);soffio(t+.09,.05,.2,2000);break
  case 'applauso':for(let i=0;i<16;i++)soffio(t+i*.09+Math.random()*.04,.07,.12,1800);break
  case 'sprint':nota(300,t,.5,'sawtooth',.07,1200);break
  case 'vittoria':[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,t+i*.13,.22,'triangle',.13));break}}
// risacca: rumore filtrato che respira, più forte vicino alla riva
function risacca(){
 if(!SALVA.imp.audio||!actx){if(mare)mare.g.gain.value=0;return}
 if(!mare){let n=actx.sampleRate*4,b=actx.createBuffer(1,n,actx.sampleRate),a=b.getChannelData(0),v=0;for(let i=0;i<n;i++){v=v*.97+(Math.random()*2-1)*.03;a[i]=v*6}
  let s=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=900;g.gain.value=0;s.connect(f).connect(g).connect(actx.destination);s.start();mare={g}}
 let d=G.zone?400:Math.max(0,hero.position.z-shore(hero.position.x)),vol=G.paused?0:.16*Math.max(.12,1-d/140)*(.6+.4*Math.sin(G.t*.7))
 mare.g.gain.setTargetAtTime(vol,actx.currentTime,.4)}
setInterval(risacca,300)
