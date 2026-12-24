import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist');
const mime={'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf','.mp4':'video/mp4','.pdf':'application/pdf'};
const map={};
function visit(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())visit(p);else if(mime[path.extname(p)])map[path.relative(path.join(root,'assets'),p).split(path.sep).join('/')]=`data:${mime[path.extname(p)]};base64,${fs.readFileSync(p).toString('base64')}`;}}
visit(path.join(root,'assets'));
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
html=html.replace(/<link rel="icon"[^>]*>/, '<link rel="icon" href="'+map['icon.svg']+'">');
html=html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,(_,href)=>'<style>'+fs.readFileSync(path.join(root,href),'utf8').replace(/url\(\.\.\/assets\/([^)]*)\)/g,(_,name)=>'url('+map[name]+')')+'</style>');
html=html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,(_,src)=>'<script>window.__PORTFOLIO_ASSETS__='+JSON.stringify(map)+'</script><script type="module">'+fs.readFileSync(path.join(root,src),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync(process.argv[2]||'Baraa-Portfolio-Preview.html',html);
