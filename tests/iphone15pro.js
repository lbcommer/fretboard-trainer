// Recorre la app a tamaño de iPhone 15 Pro y guarda capturas en tests/salida/.
// saf: Safari · app: abierta desde el icono, con isla y barra inferior · lsaf y lapp: lo mismo en apaisado
// Uso: node tests/iphone15pro.js saf|app|lsaf|lapp
const {chromium,devices}=require('playwright');const w=process.argv[2];let fails=0;(async()=>{const b=await chromium.launch();
const C={saf:[393,659,0,0,0,0],app:[393,852,59,0,34,0],lsaf:[734,343,0,0,0,0],lapp:[852,393,0,59,21,59]}[w];
const {defaultBrowserType,...d}=devices['iPhone 15 Pro'];const c=await b.newContext({...d,viewport:{width:C[0],height:C[1]},deviceScaleFactor:2}),p=await c.newPage();p.on('pageerror',e=>{fails++;console.log('  FALLO  error JS',e.stack)});
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:C[2],right:C[3],bottom:C[4],left:C[5]}}).catch(e=>console.log('insets',e.message));
await p.addInitScript(()=>{if(localStorage.getItem('diapason-prog-v1'))return;const P={};for(let s=1;s<=6;s++)for(let f=0;f<=12;f++)if((s*f)%4!==1)P[s+'-'+f]={n:5,m:((s*7+f*5)%10+1)/10,last:Date.now()-(f%4?.2:2)*864e5,iv:1};localStorage.setItem('diapason-prog-v1',JSON.stringify(P));localStorage.setItem('diapason-v1',JSON.stringify({v:4,mode:'name'}));
const days={},k=i=>{const t=new Date(Date.now()-i*864e5);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};for(let i=1;i<5;i++)days[k(i)]={ms:3e5,met:1};days[k(0)]={ms:3e5-1500};localStorage.setItem('diapason-days-v1',JSON.stringify({days,best:5}))});
await p.goto('file://'+require('path').join(__dirname,'../index.html'));
const frame=async n=>{if(C[2]||C[5])await p.evaluate(([t,l,bo,W,H])=>{document.querySelector('#__i')?.remove();const e=document.createElement('div');e.id='__i';e.style.cssText='position:fixed;z-index:99;pointer-events:none;inset:0';e.innerHTML=t?`<i style="position:absolute;left:50%;top:11px;width:126px;height:37px;margin-left:-63px;border-radius:20px;background:#000;outline:1px solid #444"></i><i style="position:absolute;left:50%;bottom:8px;width:140px;height:5px;margin-left:-70px;border-radius:9px;background:#fff"></i>`:`<i style="position:absolute;top:50%;left:11px;height:126px;width:37px;margin-top:-63px;border-radius:20px;background:#000;outline:1px solid #444"></i>`;document.body.append(e)},[C[2],C[5]]);await p.screenshot({path:`${__dirname}/salida/iphone15pro_${w}_${n}.png`});await p.evaluate(()=>document.querySelector('#__i')?.remove())};
// en vertical no debe hacer falta desplazarse; a lo ancho, nunca
const sz=async n=>{const r=await p.evaluate(()=>({vh:innerHeight,pag:document.documentElement.scrollHeight,sobra:document.documentElement.scrollWidth-innerWidth}));
  const ok=r.sobra<=0&&(w[0]==='l'||r.pag<=r.vh);if(!ok)fails++;console.log(ok?'  ok   ':'  FALLO ',w,n,`alto ${r.pag} de ${r.vh}`)};
await frame('1inicio');await sz('inicio');
await p.click('#start');await p.waitForTimeout(150);await sz('nombrar');await frame('2nombrar');
const pcs=['C','D','E','F','G','A','B'];let shot=0;
for(let i=0;i<16;i++){
  // responde al azar y corrige; así hay aciertos y fallos
  await p.waitForFunction(()=>document.querySelector('#board .q'));if(i%3===0)await p.waitForTimeout(900);
  await p.click(`#pad button:nth-child(${1+(i*3)%7})`);await p.waitForTimeout(40);
  if(i<1){await p.waitForTimeout(400);await frame('3objetivo')}
  for(let k=1;await p.isVisible('.fixme');k++)await p.click(`#pad button:nth-child(${k})`);}
await p.waitForTimeout(100);await p.click('#back');await p.waitForTimeout(200);await sz('resultado');await frame('4resultado');
await p.click('[data-res=fails]');await p.waitForTimeout(150);await frame('5fallos');await p.click('#back');await p.waitForTimeout(200);
if(await p.isVisible('#tabs')){await p.click('[data-tab=progress]');await frame('6progreso');await p.click('[data-tab=practice]')}
await p.click('[data-mode=find]');await p.click('#start');await p.waitForTimeout(150);await sz('encontrar');await frame('7encontrar');
await p.click('#back');await p.waitForTimeout(150);
await p.click('[data-mode=all]');await p.click('#start');await p.waitForTimeout(150);await sz('todas');await p.click('#board .hit');await p.waitForTimeout(60);await frame('7btodas');
await p.click('#skip');await p.waitForTimeout(60);await frame('7ctodas_mostrar');
await p.click('#back');await p.waitForTimeout(200);await p.click('#resClose');await p.waitForTimeout(150);
await p.click('[data-mode=oct]');await p.click('#start');await p.waitForTimeout(150);await sz('octavas');await frame('7doctavas');
await p.click('#skip');await p.waitForTimeout(60);for(let k=0;k<6&&await p.$('#board .m.q');k++){const g=await p.$('#board .m.q');await p.click(`#board .hit[data-s="${await g.getAttribute('data-s')}"][data-f="${await g.getAttribute('data-f')}"]`)}
await p.waitForTimeout(80);await frame('7eoctavas_fin');
await p.click('#back');await p.waitForTimeout(200);await p.click('#resClose');await p.waitForTimeout(150);
await p.click('[data-mode=fret]');await p.click('#start');await p.waitForTimeout(150);await sz('traste');
await p.click('#pad button:nth-child(1)');await p.click('#pad button:nth-child(2)');await p.waitForTimeout(60);await frame('7ftraste');
await p.click('#back');await p.waitForTimeout(200);await p.click('#resClose');await p.waitForTimeout(150);await p.click('[data-mode=name]');
await p.click('#sel');await p.waitForTimeout(100);await frame('8que');await b.close();process.exit(fails?1:0)})()
