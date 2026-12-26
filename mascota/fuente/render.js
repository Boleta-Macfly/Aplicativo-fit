const {chromium}=require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');const {svg,poses,curl}=require('./rig.js');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2000,height:1360}});
const names={saludar:'Bienvenida',celebrar:'Celebrar',regañar:'Regañar',dominante:'Dominante',pecho:'Golpe de pecho',espalda:'Espalda plateada'};
const all={...poses,curl_inicio:curl(0),curl_final:curl(1)};names.curl_inicio='Curl: inicio';names.curl_final='Curl: final';
fs.rmSync('out',{recursive:true,force:true});fs.mkdirSync('out/f',{recursive:true});
const sm=(q,w)=>svg(q).replace('width="1000" height="1150"',`width="${w}" height="${w*1.15}"`);
await p.setContent(`<body style="margin:0;background:#101216;color:#dfe4ea;font:700 26px sans-serif;text-align:center;display:grid;grid-template-columns:repeat(4,500px);padding-top:20px">${Object.entries(all).map(([n,q])=>`<div style="height:660px">${sm(q,480)}<div style="margin-top:24px">${names[n]}</div></div>`).join('')}`);
await p.screenshot({path:'out/gorila-hoja.png'});
await p.setContent(`<body style="margin:0;background:#101216;display:flex">${[.25,.42,.5,.6,.8].map(t=>sm(curl(t),300)).join('')}`);await p.screenshot({path:'out/f/mid.png',clip:{x:0,y:0,width:1500,height:350}});
await p.setViewportSize({width:1000,height:1150});
for(const [n,q] of Object.entries(all)){const k='gorila-'+n.replace('ñ','n').replace('_','-');fs.writeFileSync(`out/${k}.svg`,svg(q));await p.setContent(`<body style="margin:0">${svg(q)}`);await p.screenshot({path:`out/${k}.png`,omitBackground:true})}
await p.setViewportSize({width:600,height:690});
const ease=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;const N=60;
for(let i=0;i<N;i++){const u=i/N;const t=u<.08?0:u<.3?ease((u-.08)/.22):u<.45?1:u<.95?1-ease((u-.45)/.5):0;await p.setContent(`<body style="margin:0;background:#101216">${sm(curl(t),600)}`);await p.screenshot({path:`out/f/${String(i).padStart(3,'0')}.png`})}
await b.close();
execFileSync('ffmpeg',['-v','error','-y','-framerate','20','-i','out/f/%03d.png','-vf','split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse','out/gorila-curl.gif']);
})().catch(e=>{console.error(e);process.exit(1)})
