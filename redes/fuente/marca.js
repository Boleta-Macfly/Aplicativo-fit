const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const rig=require(process.env.RIG||'../../mascota/fuente/rig.js');const {svg,poses}=rig;
const gym=require('./gimnasio.js');const out=process.env.OUT||'out';fs.mkdirSync(out,{recursive:true});
const font=(p,n,w)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(require.resolve(p)).toString('base64')})}`;
const css=font('@fontsource/russo-one/files/russo-one-latin-400-normal.woff2','Russo',400)+font('@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2','Barlow',700)+`
*{margin:0;box-sizing:border-box}body{position:relative;overflow:hidden;background:#0c0e12;font-family:Barlow}
.bg{position:absolute;inset:0}.g{position:absolute}.g svg{display:block;width:100%;height:auto;overflow:visible}`;
// logotipo: GORILÓN en plata con FIT debajo
const logo=(w)=>`<svg viewBox="50 45 700 255" width="${w}" style="display:block;overflow:visible"><defs><linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#d5dae1"/><stop offset=".52" stop-color="#aab2bd"/><stop offset="1" stop-color="#e9edf1"/></linearGradient></defs>
<text x="55" y="190" font-family="Russo" font-size="152" textLength="690" lengthAdjust="spacingAndGlyphs" fill="url(#pl)" stroke="#0b0d10" stroke-width="20" paint-order="stroke" stroke-linejoin="round">GORILÓN</text>
<path d="M65,258H262M538,258H735" stroke="#0b0d10" stroke-width="22" stroke-linecap="round"/><path d="M65,258H262M538,258H735" stroke="#dfe4ea" stroke-width="10" stroke-linecap="round"/><text x="412" y="292" text-anchor="middle" font-family="Russo" font-size="96" letter-spacing="24" fill="#fff" stroke="#0b0d10" stroke-width="14" paint-order="stroke" stroke-linejoin="round">FIT</text></svg>`;
const g=(p,x,y,w)=>`<div class="g" style="left:${x}px;top:${y}px;width:${w}px">${svg(p)}</div>`;
const sombra=(x,y,w)=>`<div class="g" style="left:${x-w/2}px;top:${y-w*.05}px;width:${w}px;height:${w*.1}px;border-radius:50%;background:#000;opacity:.6;filter:blur(${w*.02}px)"></div>`;
const at=(x,y,h,z=5)=>`<div class="g" style="left:${x}px;top:${y}px;z-index:${z}">${h}</div>`;
const tag=(s,t='ENTRENA. COME MEJOR. SUBE DE NIVEL.')=>`<div style="font-size:${s}px;letter-spacing:.05em;color:#e6eaef;white-space:nowrap">${t}</div>`;
const J={
 'perfil-con-nombre':[1080,1080,gym(1080,1080,{s:.95,ox:632,piso:760,foco:[540,380,560]})+g(poses.dominante,-110,20,1300)+`<svg class="bg" viewBox="0 0 1080 1080"><defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset=".55" stop-color="#0c0e12" stop-opacity="0"/><stop offset=".78" stop-color="#0c0e12"/></linearGradient></defs><rect width="1080" height="1080" fill="url(#s)"/></svg>`+at(135,640,logo(810))],
 'perfil-sin-nombre':[1080,1080,gym(1080,1080,{s:.95,ox:632,piso:800,foco:[540,430,620]})+g(poses.dominante,-330,80,1740)],
 'banner-facebook':[1640,624,gym(1640,624,{s:.68,ox:0,piso:520,foco:[1130,270,430],izq:1})+sombra(1138,580,330)+g(poses.celebrar,888,28,500)+at(280,138,logo(590))+at(284,400,tag(37))],
 'banner-youtube':[2560,1440,gym(2560,1440,{s:1.05,ox:10,piso:1090,foco:[1725,720,640],izq:1,blur:3})+sombra(1725,1135,440)+g(poses.celebrar,1395,395,660)+at(530,528,logo(800))+at(534,858,tag(50))],
};
(async()=>{const b=await chromium.launch();
await Promise.all(Object.entries(J).map(async([n,[w,h,html]])=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>${css}</style><body style="width:${w}px;height:${h}px">${html}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.png`})}));
// revisión: círculo a tamaños reales y zonas seguras
const I=n=>'data:image/png;base64,'+fs.readFileSync(`${out}/${n}.png`).toString('base64');
const p=await b.newPage({viewport:{width:1400,height:1150}});
await p.setContent(`<body style="margin:0;background:#fff">${['perfil-con-nombre','perfil-sin-nombre'].map(n=>[400,110,48].map(s=>`<img src="${I(n)}" style="width:${s}px;border-radius:50%;margin:8px">`).join('')).join('')}<br><div style="position:relative;display:inline-block"><img src="${I('banner-facebook')}" width="690"><div style="position:absolute;left:112px;top:0;width:466px;height:262px;outline:2px solid red"></div></div><div style="position:relative;display:inline-block"><img src="${I('banner-youtube')}" width="690"><div style="position:absolute;left:137px;top:137px;width:417px;height:114px;outline:2px solid red"></div></div>`);
await p.screenshot({path:'revision.png'});await b.close()})().catch(e=>{console.error(e);process.exit(1)});
