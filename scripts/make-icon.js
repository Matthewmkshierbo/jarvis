const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const pngToIco=require('png-to-ico');
(async()=>{
 const root=path.join(__dirname,'..');
 const png=path.join(root,'assets','icon.png');
 const svg=fs.readFileSync(path.join(root,'assets','icon.svg'));
 await sharp(svg).resize(256,256).png().toFile(png);
 const ico=await pngToIco(png);
 fs.writeFileSync(path.join(root,'assets','icon.ico'),ico);
 console.log('Generated assets/icon.ico');
})().catch(error=>{console.error(error);process.exit(1);});
