// Pruebas de la app en Chromium con un micrófono simulado al que se le inyectan notas de guitarra.
// Uso: node tests/e2e.js <prueba>; sin argumento, lista las pruebas.
const {chromium,devices}=require('playwright'),fs=require('fs'),http=require('http');
const path=require('path'),DIR=__dirname,OUT=path.join(DIR,'salida');
const html=fs.readFileSync(path.join(DIR,'../index.html'),'utf8');
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(html)}).listen(0);
const only=process.argv[2];
const NN=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const lib=fs.readFileSync(path.join(DIR,'sonidos/electric_guitar_clean.js'),'utf8');
const smp=n=>lib.match(new RegExp(`"${NN[n%12]}${Math.floor(n/12)-1}": "data:audio/mp3;base64,([^"]+)"`))[1];
const init=()=>{ // micrófono simulado: el test inyecta notas
  const T=window.__t={calls:0,mode:'ok',tracks:[],log:[]};
  window.__ctxs=[];const N=window.AudioContext;const C=class extends N{constructor(...a){super(...a);window.__ctxs.push(this)}};window.AudioContext=C;
  const md=navigator.mediaDevices;if(!md)return;
  md.getUserMedia=async c=>{T.calls++;T.c=c;if(T.mode==='deny')throw new DOMException('x','NotAllowedError');
    if(T.wait)await T.wait;
    if(!T.ctx){T.ctx=new N();T.ctx.resume()}
    T.dst=T.ctx.createMediaStreamDestination();
    if(T.mode!=='zero'){const o=T.ctx.createOscillator(),g=T.ctx.createGain();g.gain.value=1e-5;o.connect(g);g.connect(T.dst);o.start()}
    T.tracks.push(...T.dst.stream.getTracks());return T.dst.stream};
  window.__pluck=async(b64,v=.4)=>{const d=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer,b=await T.ctx.decodeAudioData(d);
    if(T.last)T.last.gain.setTargetAtTime(0,T.ctx.currentTime,.02);
    const s=T.ctx.createBufferSource(),g=T.ctx.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(T.dst);s.start();T.last=g};
};
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FALLO ')+m);if(!c)fails++};
const tests={
async basic(b){
  let {p,set}=await mk(b,{});await p.tap('#start');await p.waitForTimeout(300);
  ok(await p.evaluate(()=>__t.calls)===0&&!(await p.isVisible('#mic')),'por defecto: ni pide micro ni muestra la línea');await p.tap('#back');await p.waitForTimeout(150);await p.tap('[data-tab=options]');
  await p.tap('[data-opt=mic] [data-val="1"]');ok(await p.isVisible('#micHint'),'aviso visible al activar');
  await p.screenshot({path:path.join(OUT,'set.png'),fullPage:true});
  await p.reload();await p.tap('[data-tab=options]');ok(await p.locator('[data-opt=mic] .on').innerText()==='Sí','la opción se guarda');
},
async name(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'name'});await p.tap('#start');await p.waitForTimeout(400);
  ok(await p.evaluate(()=>__t.calls)===0&&!(await p.isVisible('#mic')),'Nombrar: ni pide micro ni muestra la línea');
  ok(!(await p.innerText('#prompt')).includes('guitarra'),'Nombrar: el texto no habla de la guitarra');
  await p.tap('#pad button[data-pc="2"]');ok((await p.innerText('#prompt')).includes('· pulsa C para seguir'),'fallo en pantalla');
  await p.tap('#pad button[data-pc="0"]');await p.waitForTimeout(700);await p.tap('#pad button[data-pc="0"]');await p.waitForTimeout(100);
  ok((await st(p)).startsWith('✓ 1/2'),'corregir y acertar en pantalla');
},
async mix(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'mix'});await p.tap('#start');await p.waitForTimeout(700);
  ok(await p.evaluate(()=>__t.calls)===1,'Mixto abre el micro');let nN=0,nF=0,bad=0;
  for(let i=1;i<=9;i++){const nm=(await p.innerText('#prompt')).includes('Qué nota'),t=await p.innerText('#micT');
    if(nm){nN++;if(!t.includes('en la pantalla'))bad++;
      if(nN===1){await p.screenshot({path:path.join(OUT,'mixn.png')});await pl(p,50);await p.waitForTimeout(500);if(!(await st(p)).includes('/'+(i-1)+' '))bad++;}
      await p.tap('#pad button[data-pc="0"]')}
    else{nF++;if(!t.startsWith('Escuchando'))bad++;await pl(p,48)}
    await p.waitForFunction(i=>document.querySelector('#stats').textContent.startsWith(`✓ ${i}/${i}`),i,{timeout:3000});
    await p.waitForFunction(()=>/Qué nota|Encuentra/.test(document.querySelector('#prompt').innerText),{},{timeout:3000});await p.waitForTimeout(i%2?600:2100);}
  ok(nN>0&&nF>0&&!bad,`9/9 seguidas (${nN} Nombrar, ${nF} Encontrar), textos bien y la guitarra no responde a Nombrar`);
  const h=await hist(p);ok(h.every(r=>(r.k==='f')===(r.mic===1)),'historial: mic solo en Encontrar');
  ok(await p.evaluate(()=>__t.calls)===1,'un solo permiso en toda la sesión');
},
async find(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'find'});await p.tap('#start');await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,'find.png')});
  await pl(p,72);await p.waitForTimeout(450);ok((await st(p)).startsWith('✓ 0/0')&&(await p.innerText('#micT')).includes('otra octava'),'otra octava: '+await p.innerText('#micT'));
  await pl(p,86);await p.waitForTimeout(450);ok((await st(p)).startsWith('✓ 0/1'),'nota mala fuera de la cuerda');
  ok(!(await p.innerHTML('#board')).includes('NaN'),'mástil sin NaN');
  await pl(p,48);await p.waitForTimeout(1100);ok((await p.innerText('#prompt')).includes('Encuentra'),'corrección avanza');
  await pl(p,48);await p.waitForTimeout(400);ok((await st(p)).startsWith('✓ 1/2'),'acierto '+await st(p));
  await p.waitForTimeout(2000);ok((await st(p)).startsWith('✓ 1/2'),'la nota que sigue sonando no responde');
  ok((await hist(p)).every(r=>r.mic===1&&r.k==='f'),'historial con mic');
},
async denied(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'find'});await p.evaluate(()=>{__t.mode='deny'});await p.tap('#start');await p.waitForTimeout(300);
  ok((await p.innerText('#micT')).startsWith('Sin permiso'),await p.innerText('#micT'));await p.screenshot({path:path.join(OUT,'deny.png')});
  await p.evaluate(()=>{__t.mode='ok'});await p.tap('#mic');await p.waitForTimeout(500);await pl(p,48);await p.waitForTimeout(400);ok((await st(p)).startsWith('✓ 1/1'),'reintento funciona');
},
async background(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'find'});await p.tap('#start');await p.waitForTimeout(400);
  const vis=h=>p.evaluate(h=>{Object.defineProperty(document,'hidden',{value:h,configurable:true});document.dispatchEvent(new Event('visibilitychange'))},h);
  await vis(true);ok(await p.evaluate(()=>__t.tracks.every(t=>t.readyState==='ended')),'en segundo plano suelta el micro');
  await vis(false);await p.waitForTimeout(400);await pl(p,48);await p.waitForTimeout(400);ok((await st(p)).startsWith('✓ 1/1'),'al volver escucha');
  await p.evaluate(()=>__ctxs.at(-1).suspend());await p.waitForTimeout(1300);ok(await p.evaluate(()=>__ctxs.at(-1).state)==='running','audio interrumpido: se reanuda solo');
  await pl(p,48);await p.waitForTimeout(400);ok((await st(p)).startsWith('✓ 2/2'),'y sigue reconociendo');
  await p.tap('#back');await p.waitForTimeout(150);ok(await p.evaluate(()=>__t.tracks.every(t=>t.readyState==='ended')),'al volver a Ajustes suelta el micro');
},
async zero(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'find'});await p.evaluate(()=>{__t.mode='zero'});await p.tap('#start');await p.waitForTimeout(3200);
  ok(await p.evaluate(()=>__ctxs.length)===2,'silencio absoluto: rehace el contexto');await pl(p,48);await p.waitForTimeout(400);ok((await st(p)).startsWith('✓ 1/1'),'y reconoce');
},
async race(b){
  const {p}=await mk(b,{mic:true,strings:[5],fr:[3],mode:'find'});await p.evaluate(()=>{__t.wait=new Promise(r=>__t.go=r)});await p.tap('#start');await p.waitForTimeout(200);await p.tap('#back');
  await p.evaluate(()=>__t.go());await p.waitForTimeout(300);ok(await p.evaluate(()=>__t.tracks.length&&__t.tracks.every(t=>t.readyState==='ended')),'salir con el permiso pendiente no deja el micro abierto');
  await p.tap('[data-mode=study]');const n=await p.evaluate(()=>__t.calls);await p.tap('#start');await p.waitForTimeout(200);ok(await p.evaluate(()=>__t.calls)===n&&!(await p.isVisible('#mic')),'Estudiar no usa el micro');
},
async nav(b){
  const {p}=await mk(b,{strings:[5],fr:[3],mode:'name'});const vis=s=>p.isVisible(s),w=()=>p.waitForTimeout(200);
  const h0=await p.evaluate(()=>history.length);
  await p.tap('#start');await w();await p.goBack();await w();ok(await vis('#tabs')&&await vis('#start'),'gesto de volver: sale del ejercicio, sin respuestas va a Practicar');
  await p.tap('#start');await w();await p.tap('#pad button[data-pc="0"]');await p.waitForTimeout(700);await p.tap('#back');await w();
  ok(await vis('#result')&&(await p.innerText('#resTiles')).includes('1/1'),'Terminar lleva al resultado');
  await p.tap('[data-res=progress]');await w();ok(await vis('#heat svg')&&(await p.innerText('#prog')).includes('1/1'),'Ver progreso');
  await p.tap('[data-tab=practice]');await p.tap('#sel');await w();ok(await vis('#sheet'),'abre Qué practicar');
  await p.tap('[data-fa=none]');await p.tap('#done');await w();ok(!(await vis('#sheet'))&&await p.isDisabled('#start')&&(await p.innerText('#selT')).includes('al menos'),'sin trastes: Empezar desactivado y avisa');
  await p.tap('#sel');await w();await p.tap('[data-r="5-9"]');await p.locator('#preview .ft[data-f="12"]').tap();await p.goBack();await w();
  ok(!(await vis('#sheet'))&&await p.innerText('#selT')==='5ª cuerda · trastes 5–9, 12 · naturales','volver cierra el panel: '+await p.innerText('#selT'));
  await p.tap('#start');await w();await p.reload();ok(await vis('#start'),'recargar a mitad vuelve a Practicar');
  await p.tap('#start');await w();ok(await vis('#board svg'),'y se puede empezar');await p.tap('#back');await w();ok(await vis('#start'),'y salir');
  await p.tap('[data-tab=progress]');await p.tap('#resetProg');await p.tap('#resetProg');ok(!(await vis('#resetProg')),'borrar progreso sigue pidiendo dos toques');
},
async fit(b){
  for(const [n,s,dev] of [['12 trastes',{},'iPhone 13'],['12 trastes con ♯',{acc:'sharp'},'iPhone 13'],['22 trastes',{fr:[...Array(23).keys()]},'iPhone 13'],['solo 20-22',{fr:[20,21,22]},'iPhone SE'],['vista horizontal en vertical',{view:'h',fr:[11,12]},'iPhone 13'],['apaisado 22',{fr:[20,21,22]},'iPhone 13 landscape'],['vertical en apaisado',{view:'v'},'iPhone 13 landscape']]){
    const {p}=await mk(b,{mode:'name',...s},null,dev);await p.tap('#start');let bad=0,scr=0;
    for(let i=0;i<8;i++){await p.waitForTimeout(80);
      const see=()=>p.evaluate(()=>{const m=[...document.querySelectorAll('#board .m circle')].pop().getBoundingClientRect(),t=document.querySelector('.hud').getBoundingClientRect().bottom,d=document.querySelector('#pad').getBoundingClientRect().top;return [m.top>=t-1&&m.bottom<=d+1&&m.left>=0&&m.right<=innerWidth,scrollY]});
      let [v,y]=await see();if(!v)bad++;scr+=y>0;
      await p.tap('#pad button:nth-child('+(1+i%7)+')');await p.waitForTimeout(60);[v]=await see();if(!v)bad++;
      for(let k=1;await p.isVisible('.fixme');k++)await p.tap(`#pad button:nth-child(${k})`);
      await p.waitForFunction(()=>document.querySelector('#board .q'));}
    ok(!bad,`${n} (${dev}): el punto siempre a la vista${bad?' FALLA '+bad:''}, ${scr}/8 con desplazamiento`);await p.context().close();}
  const {p}=await mk(b,{mode:'find',fr:[...Array(23).keys()]});await p.tap('#start');await p.waitForTimeout(150);ok(await p.evaluate(()=>scrollY)===0,'Encontrar con 22 trastes no se desplaza solo (daría pistas)');
},
async result(b){
  const {p}=await mk(b,{strings:[5],fr:[0,2,3,5,7],mode:'name',goal:3},null,'iPhone 15 Pro');const w=t=>p.waitForTimeout(t||200),vis=s=>p.isVisible(s);
  const PC={0:9,2:11,3:0,5:2,7:4},
    // traste del punto en el mástil vertical: 0 si está en la cabeza (la cejuela está en y=70)
    cur=()=>p.evaluate(()=>{const y=+document.querySelector('#board .m.q circle').getAttribute('cy');
      return y<70?0:1+[...document.querySelectorAll('#board svg>line[stroke="#cfd2d6"]')].filter(l=>+l.getAttribute('y1')<y).length}),
    fret=async()=>{await p.waitForFunction(()=>document.querySelector('#board .m.q'));return cur()};
  const good=async()=>{const f=await fret();if(!(f in PC))throw Error('traste '+f);await p.tap(`#pad button[data-pc="${PC[f]}"]`);await p.waitForFunction(()=>!document.querySelector('#board .m.q'));return f};
  const wrong=async()=>{const f=await fret();await p.tap(`#pad button[data-pc="5"]`);await w(60);await p.tap(`#pad button[data-pc="${PC[f]}"]`);await p.waitForFunction(()=>!document.querySelector('#board .m.q')||!document.querySelector('.fixme'));return f};
  await p.tap('#start');ok(await p.innerText('#back')==='‹ Salir','sin respuestas: Salir');const bad=[await wrong()];await w(700);ok(await p.innerText('#back')==='Terminar','con respuestas: Terminar');
  await good();await w(500);await p.tap('#back');await w();
  ok((await p.innerText('#resTiles')).startsWith('1/2')&&await p.locator('#resBoard .m.bad').count()===1&&await vis('[data-res=fails]'),'resultado: 1/2, un fallo en rojo');
  await p.tap('[data-res=fails]');await w();ok((await p.innerText('#stats')).includes('0/1'),'sesión de fallos: '+await p.innerText('#stats'));
  let n=0,seen=new Set();while(n<40&&!(await vis('#result'))){seen.add(await good());n++;await w(520)}
  ok(await vis('#result')&&(await p.innerText('#resT'))==='¡Fallos superados!',`termina sola tras ${n} preguntas, con ${seen.size} posiciones intercaladas`);ok(seen.has(bad[0])&&seen.size>1,'incluye el fallo y otras');
  ok(!(await vis('[data-res=fails]')),'sin fallos no ofrece practicarlos');
  await p.tap('[data-res=again]');await w();ok((await p.innerText('#stats')).startsWith('✓ 0/0'),'Otra vez: sesión normal');await good();await w(500);
  await p.goBack();await w();ok(await vis('#result'),'gesto de volver en el ejercicio: al resultado');
  await p.goBack();await w();ok(await vis('#start')&&!(await vis('#result')),'gesto de volver en el resultado: a Practicar');
  // objetivo del día
  await p.evaluate(()=>{const t=new Date(),k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');localStorage.setItem('diapason-days-v1',JSON.stringify({best:0,days:{[k]:{ms:179950}}}))});await p.reload();
  await p.tap('#start');await w(100);await good();await w(350);ok(await vis('#toast button'),'objetivo: aviso «'+(await p.innerText('#toast')).replace(/\n/g,' ')+'»');await p.screenshot({path:path.join(OUT,'goal.png')});
  await p.tap('#toast button');await w(400);ok(await vis('#result')&&!(await vis('#toast')),'Terminar desde el aviso');
  await p.tap('#resClose');await w();ok(await vis('#start'),'Listo vuelve a Practicar');
},
async focusfind(b){
  const {p}=await mk(b,{strings:[5,6],fr:[0,1,2,3,4,5,6,7,8,9,10,11,12],mode:'find'},null,'iPhone 15 Pro');const w=t=>p.waitForTimeout(t||200);
  await p.tap('#start');const O={5:9,6:4},N={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const ask=async()=>{await p.waitForFunction(()=>/Encuentra/.test(document.querySelector('#prompt').innerText));const t=await p.innerText('#prompt'),m=t.match(/Encuentra (\w) en la (\d)/);return {s:+m[2],f:(N[m[1]]-O[m[2]]+12)%12,k:m[1]+m[2]}};
  const hit=(q,f)=>p.locator(`#board .hit[data-s="${q.s}"][data-f="${f}"]`).tap();
  const q=await ask();await hit(q,q.f+1);await w(100);await hit(q,q.f);await w(700);await p.tap('#back');await w();
  await p.tap('[data-res=fails]');await w();let n=0,c=0;while(n<40&&!(await p.isVisible('#result'))){const a=await ask();if(a.k===q.k)c++;await hit(a,a.f);n++;await w(520)}
  ok(await p.isVisible('#result')&&c===2,`Encontrar: fallos superados en ${n} preguntas, el fallo salió ${c} veces`);
},
async todas(b){
  const {p}=await mk(b,{strings:[5,6],fr:[0,1,2,3,4,5,6,7,8,9,10,11,12],mode:'all'},null,'iPhone 15 Pro');const w=t=>p.waitForTimeout(t||150);
  const O={5:9,6:4},N={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const ask=async()=>{await p.waitForFunction(()=>/Todos los/.test(document.querySelector('#prompt').innerText));const pc=N[(await p.innerText('.big')).trim()];
    const t=[];for(const s of [6,5])for(let f=0;f<=12;f++)if((O[s]+f)%12===pc)t.push([s,f]);return {pc,t}};
  const hit=(s,f)=>p.locator(`#board .hit[data-s="${s}"][data-f="${f}"]`).tap();
  await p.tap('#start');let q=await ask();
  const wf=q.t.find(([s])=>s===6)[1]===1?2:1;await hit(6,wf);await w();
  ok((await p.innerText('#prompt')).includes('eso es')&&await p.locator('#board .m.bad').count()===1,'toque equivocado: se marca y la ronda sigue');
  for(const [s,f] of q.t)await hit(s,f);await w();
  const n6=q.t.filter(([s])=>s===6).length,n=q.t.length;
  ok((await st(p)).startsWith(`✓ ${n-n6}/${n}`),`el fallo cuenta para lo que faltaba en la 6ª: ${await st(p)}`);
  ok((await p.innerText('#prompt')).includes('con fallo')&&await p.locator('#board .m.bad').count()===n6,'al acabar: las de la 6ª en rojo y espera a Siguiente');
  await p.tap('#skip');q=await ask();await p.tap('#skip');await w();const n2=q.t.length;
  ok(await p.locator('#board .m.q').count()===n2&&(await p.innerText('#prompt')).includes('Tócalos'),'Mostrar: enseña todas y pide tocarlas');
  for(const [s,f] of q.t)await hit(s,f);await w();ok((await st(p)).startsWith(`✓ ${n-n6}/${n+n2}`),'lo mostrado cuenta como fallo');
  await p.tap('#back');await w(250);ok((await p.innerText('#resTiles')).startsWith(`${n-n6}/${n+n2}`)&&!(await p.innerText('#resTiles')).includes('NaN'),'resultado: '+(await p.innerText('#resTiles')).replace(/\n/g,' '));
  await p.tap('[data-res=fails]');await w();let r=0;
  while(r<12&&!(await p.isVisible('#result'))){q=await ask();for(const [s,f] of q.t)await hit(s,f);r++;await w(1450)}
  ok(await p.isVisible('#result')&&(await p.innerText('#resT'))==='¡Fallos superados!',`fallos superados tras ${r} rondas`);
  const h=await hist(p);ok(h.length&&h.every(x=>x.k==='a'&&x.f>=0&&x.f<=12)&&h.some(x=>x.rev===1)&&h.some(x=>x.e>0),'historial de Todas (k, rev, e)');
  // orden de 6ª a 1ª: solo se puede tocar una cuerda
  await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('diapason-v1'));s.ord='str';localStorage.setItem('diapason-v1',JSON.stringify(s))});await p.reload();
  await p.tap('#start');q=await ask();
  ok(await p.locator('#board .hit[data-s="5"]').count()===0&&(await p.innerText('#prompt')).includes('Ahora en la 6ª'),'de 6ª a 1ª: empieza por la 6ª y la 5ª no se puede tocar');
  for(const [s,f] of q.t.filter(([s])=>s===6))await hit(s,f);await w();
  ok(await p.locator('#board .hit[data-s="6"]').count()===0&&(await p.innerText('#prompt')).includes('Ahora en la 5ª'),'acabada la 6ª, pasa a la 5ª');
  for(const [s,f] of q.t.filter(([s])=>s===5))await hit(s,f);await w();ok((await p.innerText('#prompt')).includes('¡Todos!'),'ronda sin fallos');
  await w(1400);ok((await p.innerText('#prompt')).includes('Todos los'),'y sigue sola');
},
async octavas(b){
  const {p}=await mk(b,{strings:[4,5,6],fr:[0,1,2,3,4,5,6,7,8,9,10,11,12],mode:'oct'},null,'iPhone 15 Pro');const w=t=>p.waitForTimeout(t||150);
  const M={4:50,5:45,6:40},sel=[];for(const s of [6,5,4])for(let f=0;f<=12;f++)sel.push([s,f]);
  const ask=async()=>{await p.waitForFunction(()=>/Octavas de/.test(document.querySelector('#prompt').innerText));
    const g=p.locator('#board .m.ref'),s=+await g.getAttribute('data-s'),f=+await g.getAttribute('data-f'),m=M[s]+f;
    return {s,f,m,t:sel.filter(([a,b])=>Math.abs(M[a]+b-m)===12),u:sel.filter(([a,b])=>M[a]+b===m&&!(a===s&&b===f))}};
  const hit=(s,f)=>p.locator(`#board .hit[data-s="${s}"][data-f="${f}"]`).tap();
  await p.tap('#start');let q=await ask(),r=0;
  while(!q.u.length&&r++<30){for(const [s,f] of q.t)await hit(s,f);await w(1450);q=await ask()}
  ok(q.u.length>0,'hay una ronda con la misma nota a la misma altura en otra cuerda');
  await hit(q.s,q.f);await w();ok(!(await p.innerText('#prompt')).includes('eso es'),'tocar la nota marcada no cuenta');
  const [us,uf]=q.u[0];await hit(us,uf);await w();
  ok((await p.innerText('#prompt')).includes('a la misma altura'),'misma altura: lo explica · '+(await p.innerText('.ps')));
  const before=await st(p);for(const [s,f] of q.t)await hit(s,f);await w();
  const pr=await p.innerText('#prompt');ok(pr.includes('con fallo')&&/hacia/.test(pr),'cuenta como fallo, con la forma de la octava: '+pr.replace(/\n/g,' | '));
  await p.tap('#skip');q=await ask();await p.tap('#skip');await w();ok(await p.locator('#board .m.q').count()===q.t.length,'Mostrar enseña las octavas');
  for(const [s,f] of q.t)await hit(s,f);await w();await p.tap('#back');await w(250);
  ok(await p.isVisible('[data-res=fails]'),'resultado con fallos');await p.tap('[data-res=fails]');await w();r=0;
  while(r<15&&!(await p.isVisible('#result'))){q=await ask();for(const [s,f] of q.t)await hit(s,f);r++;await w(1450)}
  ok(await p.isVisible('#result')&&(await p.innerText('#resT'))==='¡Fallos superados!',`fallos superados tras ${r} rondas`);
  const h=await hist(p);ok(h.length&&h.every(x=>x.k==='o'&&x.rs>0&&x.rf>=0),'historial de Octavas (k, rs, rf)');
  // sin octavas posibles
  await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('diapason-v1'));s.strings=[6];s.fr=[1,2,3];localStorage.setItem('diapason-v1',JSON.stringify(s))});await p.reload();
  await p.tap('#start');await w();ok((await p.innerText('#prompt')).includes('No hay octavas')&&await p.locator('#board .hit').count()===0,'sin octavas posibles: lo dice');
},
async traste(b){
  const {p}=await mk(b,{strings:[5,6],fr:[0,1,2,3,4,5,6,7,8,9,10,11,12],mode:'fret'},null,'iPhone 15 Pro');const w=t=>p.waitForTimeout(t||120);
  const O={5:9,6:4};
  const cur=async()=>{await p.waitForFunction(()=>/en la \dª/.test(document.querySelector('#prompt').innerText));const t=await p.innerText('#prompt');
    const f=/al aire/.test(t)?0:+t.match(/Traste\s+(\d+)/)[1],s=+t.match(/en la (\d)ª/)[1];return {s,f,pc:(O[s]+f)%12,n:+t.match(/de (\d)/)[1]}};
  const say=pc=>p.locator(`#pad button[data-pc="${pc}"]`).tap();
  await p.tap('#start');let c=await cur();
  ok(c.s===6||c.n===1,'empieza por la cuerda más grave');
  const wrong=[0,2,4,5,7,9,11].find(x=>x!==c.pc);await say(wrong);await w();
  ok((await p.innerText('#prompt')).includes('para seguir')&&await p.locator('#pad button.ok').count()===1,'fallo: hay que corregirlo');
  await say((wrong+1)%12===c.pc?wrong:wrong);await w();ok((await p.innerText('#prompt')).includes('para seguir'),'otra nota mala no avanza');
  await say(c.pc);await w();
  for(let i=1;i<c.n;i++){const d=await cur();await say(d.pc);await w()}
  ok((await p.innerText('#prompt')).includes('con fallo')&&await p.locator('#board .m.bad').count()===1,'fin de ronda con el fallo en rojo');
  ok((await st(p)).startsWith(`✓ ${c.n-1}/${c.n}`),'cada cuerda cuenta como una respuesta: '+await st(p));
  await p.tap('#skip');c=await cur();for(let i=0;i<c.n;i++){const d=await cur();await say(d.pc);await w()}
  ok((await p.innerText('#prompt')).includes('¡Bien!'),'ronda sin fallos');await w(1450);ok(/en la \dª/.test(await p.innerText('#prompt')),'y sigue sola');
  await p.tap('#back');await w(250);ok(await p.isVisible('[data-res=fails]'),'resultado con el fallo');
  await p.tap('[data-res=fails]');await w();let r=0;
  while(r<15&&!(await p.isVisible('#result'))){c=await cur();for(let i=0;i<c.n;i++){const d=await cur();await say(d.pc);await w(60)}r++;await w(1450)}
  ok(await p.isVisible('#result')&&(await p.innerText('#resT'))==='¡Fallos superados!',`fallos superados tras ${r} rondas`);
  const h=await hist(p);ok(h.length&&h.every(x=>x.k==='t'&&x.f>=0&&x.f<=12),'historial de Traste fijo');
},
async insecure(b){
  const {p}=await mk(b,{mic:true,mode:'find'},'http://app.test/');await p.tap('#start');await p.waitForTimeout(200);ok((await p.innerText('#micT')).includes('https'),await p.innerText('#micT'));
},
async layout(b){
  const {p}=await mk(b,{mic:true,mode:'mix',acc:'sharp'},null,'iPhone 13 landscape');await p.tap('#start');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,'land.png')});
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sin desbordar a lo ancho');
}};
const st=p=>p.innerText('#stats'),pl=(p,n,v)=>p.evaluate(([b,v])=>__pluck(b,v),[smp(n),v]);
const hist=p=>p.evaluate(()=>new Promise(r=>{const o=indexedDB.open('diapason');o.onsuccess=()=>{const g=o.result.transaction('hist').objectStore('hist').getAll();g.onsuccess=()=>r(g.result)}}));
async function mk(b,s,url,dev='iPhone 13'){const {defaultBrowserType,...d}=devices[dev];const c=await b.newContext(d),p=await c.newPage();p.on('pageerror',e=>ok(false,'error JS '+e));
  if(url)await p.route(url+'**',r=>r.fulfill({contentType:'text/html',body:html}));
  await p.addInitScript(init);await p.addInitScript(s=>{if(!localStorage.getItem('diapason-v1')&&Object.keys(s).length)localStorage.setItem('diapason-v1',JSON.stringify({v:4,...s}))},s);
  await p.goto(url||`http://localhost:${srv.address().port}/`);return {p}}
if(!tests[only]){console.log(Object.keys(tests).join('\n'));process.exit(only?1:0)}
(async()=>{const b=await chromium.launch();try{await tests[only](b)}catch(e){fails++;console.log('  EXC '+e.message.slice(0,400))}await b.close();srv.close();process.exit(fails?1:0)})();
