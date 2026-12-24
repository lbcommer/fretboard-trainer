// Prueba el detector de notas de index.html con cada nota del mástil (Mi2 a Re6).
// Uso: node tests/detector.js <instrumento> <frecuencia de muestreo>
const fs=require('fs'),{execFileSync}=require('child_process');
const src=fs.readFileSync(__dirname+'/../index.html','utf8');
const a=src.indexOf('const PMIN='),b=src.indexOf('// M.on: escuchando');
const {pitch,detector}=new Function(src.slice(a,b)+';return {pitch,detector}')();
// ruido siempre igual, para que el resultado se pueda repetir
let seed=1;Math.random=()=>(seed=seed*16807%2147483647)/2147483647;
let fails=0;
const N={C:0,Db:1,D:2,Eb:3,E:4,F:5,Gb:6,G:7,Ab:8,A:9,Bb:10,B:11};
function load(g,sr){const t=fs.readFileSync(__dirname+'/sonidos/'+g+'.js','utf8'),o={};
  for(const m of t.matchAll(/"([A-G]b?)(\d)": "data:audio\/mp3;base64,([^"]+)"/g)){const n=N[m[1]]+12*(+m[2]+1);if(n<40||n>86)continue;
    const pcm=execFileSync('ffmpeg',['-v','error','-i','-','-f','f32le','-ac','1','-ar',sr,'-'],{input:Buffer.from(m[3],'base64'),maxBuffer:1e9});
    o[n]=new Float32Array(pcm.buffer.slice(pcm.byteOffset,pcm.byteOffset+(pcm.length&~3)))}
  return o}
const norm=(x,l)=>{let p=0;for(const v of x)p=Math.max(p,Math.abs(v));return x.map(v=>v*l/p)};
function hp(x,sr,fc){const k=Math.exp(-2*Math.PI*fc/sr);let y=0,px=0;return x.map(v=>{y=k*(y+v-px);px=v;return y})}
function run(x,sr){const got=[],F=sr>50000?16384:sr>24000?8192:4096;const d=detector(sr,(n,o,t)=>got.push([n,+o.toFixed(2),Math.round(t),Math.round(now)]));let now=0;
  const s=x;for(let i=F;i<s.length;i+=Math.round(sr*.025)){now=i/sr*1000;d(s.subarray(i-F,i),now)}return got}
function mix(parts,len,sr,noise){const y=new Float32Array(len*sr|0);for(const [x,t] of parts){const o=t*sr|0;for(let i=0;i<x.length&&o+i<y.length;i++)y[o+i]+=x[i]}
  for(let i=0;i<y.length;i++)y[i]+=(Math.random()*2-1)*noise;return y}
{const g=process.argv[2],sr=+process.argv[3];
  const S=load(g,sr),k=Object.keys(S).map(Number);
  // nombre, volumen, ruido, corte de graves (Hz), qué suena antes, mínimo de aciertos de 47
  for(const [nm,lv,noise,cut,ring,min] of [
    ['nota sola',.3,.0005,0,0,47],
    ['floja y con ruido',.03,.002,0,0,47],
    ['muy floja, en silencio',.004,.0002,0,0,45],
    ['micro de móvil, sin graves',.1,.001,300,0,47],
    ['con otra nota sonando',.3,.0005,0,1,43],
    ['cambio al mismo volumen',.3,.0005,0,2,36],
    ['misma nota otra vez',.3,.0005,0,4,38],
    ['soltar el dedo o rozar: no debe responder',.3,.0005,0,3,-3]]){ // negativo: máximo de respuestas
    let ok=0,bad=[],lat=[],miss=[],extra=0;
    for(const n of k){let x=norm(S[n],lv);if(cut)x=hp(hp(x,sr,cut),sr,cut);
      const pn=k[(n*7+3)%k.length];let parts=[[x,1]];if(ring===1)parts.unshift([norm(S[pn],.15),.3]);
      const rel=(y,at)=>y.map((v,i)=>i/sr<at?v:v*Math.exp(-(i/sr-at)/.02));
      if(ring===2)parts.unshift([rel(norm(S[pn],.3),.5),.5]);
      if(ring===4)parts.unshift([rel(norm(S[n],.3),.8),.2]);
      if(ring===3){const o=k.filter(q=>q<=n-2).pop()||n;parts=[[rel(norm(S[n],.3),.7),.3],[norm(S[o],.03),1],[Float32Array.from({length:sr*.03},()=>(Math.random()-.5)*.04),1.4]]}
      const got=run(mix(parts,2.2,sr,noise),sr).filter(z=>z[2]>950);
      if(!got.length)miss.push(n);else{if(got[0][0]===n){ok++;lat.push(got[0][3]-1000)}else bad.push(n+'>'+got[0].slice(0,2)+(ring?' prev '+pn:''));extra+=got.length-1}}
    lat.sort((a,b)=>a-b);
    const pass=min>=0?ok>=min:ok+bad.length<=-min;if(!pass)fails++;
    console.log(pass?'  ok   ':'  FALLO ',g,sr,nm,min>=0?`${ok}/${k.length}, ${lat[lat.length>>1]} ms`:`${ok+bad.length} respuestas`,
      bad.length?'mal: '+bad.slice(0,8).join(' '):'',miss.length&&min>=0?'sin detectar: '+miss:'');
  }}
process.exit(fails?1:0);
