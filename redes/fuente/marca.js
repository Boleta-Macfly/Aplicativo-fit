const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const rig=require(process.env.RIG||'../../mascota/fuente/rig.js');const {svg,poses}=rig;
const out=process.env.OUT||'out';fs.mkdirSync(out,{recursive:true});
const font=(p,n,w)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(require.resolve(p)).toString('base64')})}`;
const css=font('@fontsource/anton/files/anton-latin-400-normal.woff2','Anton',400)+font('@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2','Barlow',700)+`
*{margin:0;box-sizing:border-box}body{position:relative;overflow:hidden;background:#0c0e12;font-family:Barlow}
.bg{position:absolute;inset:0}.g{position:absolute}.g svg{display:block;width:100%;height:auto;overflow:visible}`;
// logotipo: GORILÓN en plata + FIT en placa
const logo=(w)=>`<svg viewBox="0 0 1000 330" width="${w}" style="display:block;overflow:visible"><defs><linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#d5dae1"/><stop offset=".52" stop-color="#aab2bd"/><stop offset="1" stop-color="#e9edf1"/></linearGradient></defs>
<g transform="skewX(-7) translate(40,0)"><text x="0" y="292" font-family="Anton" font-size="262" textLength="730" lengthAdjust="spacingAndGlyphs" fill="url(#pl)" stroke="#0b0d10" stroke-width="26" paint-order="stroke" stroke-linejoin="round">GORILÓN</text>
<rect x="762" y="66" width="196" height="228" rx="20" fill="#dfe4ea" stroke="#0b0d10" stroke-width="12"/><text x="860" y="258" text-anchor="middle" font-family="Anton" font-size="186" textLength="150" lengthAdjust="spacingAndGlyphs" fill="#0b0d10">FIT</text></g></svg>`;
const rays=(cx,cy,R,n=28)=>{let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=a+Math.PI/n;d+=`M${cx},${cy}L${cx+R*Math.cos(a)},${cy+R*Math.sin(a)}L${cx+R*Math.cos(b)},${cy+R*Math.sin(b)}Z`}return d};
const bg=(w,h,cx,cy,r)=>`<svg class="bg" viewBox="0 0 ${w} ${h}"><defs><radialGradient id="gl" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="#8d96a3"/><stop offset=".45" stop-color="#3d444f"/><stop offset="1" stop-color="#0c0e12"/></radialGradient><radialGradient id="fd" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r*1.25}"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#gl)"/><path d="${rays(cx,cy,Math.max(w,h)*1.2)}" fill="url(#fd)"/></svg>`;
const g=(p,x,y,w)=>`<div class="g" style="left:${x}px;top:${y}px;width:${w}px">${svg(p)}</div>`;
const at=(x,y,h,z=5)=>`<div class="g" style="left:${x}px;top:${y}px;z-index:${z}">${h}</div>`;
const tag=(s,t='ENTRENA. COME MEJOR. SUBE DE NIVEL.')=>`<div style="font-size:${s}px;letter-spacing:.05em;color:#e6eaef;white-space:nowrap">${t}</div>`;
const J={
 'perfil-con-nombre':[1080,1080,bg(1080,1080,540,400,640)+g(poses.descansar,-110,20,1300)+`<svg class="bg" viewBox="0 0 1080 1080"><defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset=".55" stop-color="#0c0e12" stop-opacity="0"/><stop offset=".78" stop-color="#0c0e12"/></linearGradient></defs><rect width="1080" height="1080" fill="url(#s)"/></svg>`+at(150,668,logo(770))],
 'perfil-sin-nombre':[1080,1080,bg(1080,1080,540,470,660)+g({...poses.descansar,face:'feliz',tilt:-4},-330,90,1740)],
 'banner-facebook':[1640,624,bg(1640,624,1130,300,720)+g(poses.celebrar,880,28,500)+at(275,150,logo(620))+at(300,385,tag(41))],
 'banner-youtube':[2560,1440,bg(2560,1440,1760,700,1250)+g(poses.celebrar,1390,395,670)+at(525,550,logo(850))+at(560,858,tag(56))],
};
(async()=>{const b=await chromium.launch();
await Promise.all(Object.entries(J).map(async([n,[w,h,html]])=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>${css}</style><body style="width:${w}px;height:${h}px">${html}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${n}.png`})}));
// revisión: círculo a tamaños reales y zonas seguras
const I=n=>'data:image/png;base64,'+fs.readFileSync(`${out}/${n}.png`).toString('base64');
const p=await b.newPage({viewport:{width:1400,height:1150}});
await p.setContent(`<body style="margin:0;background:#fff">${['perfil-con-nombre','perfil-sin-nombre'].map(n=>[400,110,48].map(s=>`<img src="${I(n)}" style="width:${s}px;border-radius:50%;margin:8px">`).join('')).join('')}<br><div style="position:relative;display:inline-block"><img src="${I('banner-facebook')}" width="690"><div style="position:absolute;left:112px;top:0;width:466px;height:262px;outline:2px solid red"></div></div><div style="position:relative;display:inline-block"><img src="${I('banner-youtube')}" width="690"><div style="position:absolute;left:137px;top:137px;width:417px;height:114px;outline:2px solid red"></div></div>`);
await p.screenshot({path:'revision.png'});await b.close()})().catch(e=>{console.error(e);process.exit(1)});
