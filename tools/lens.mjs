// بيعمل بصمات صور المنتجات للبحث بالصورة. شغّله بعد إضافة أي صنف: node tools/lens.mjs
import fs from 'fs';import http from 'http';import path from 'path';import {createRequire} from 'module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(import.meta.dirname,'..');
const names=[...new Set(eval(fs.readFileSync(root+'/index.html','utf8').match(/const items=(\[[\s\S]*?\]);\nconst \$/)[1]).flatMap(i=>i[4]))];
const T={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm','.webp':'image/webp'};
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/_')return r.writeHead(200,{'content-type':'text/html'}).end('');const f=root+u;if(!fs.existsSync(f))return r.writeHead(404).end();r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0);
const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${s.address().port}/_`);
const out=await p.evaluate(async names=>{const {print}=await import('/lens1/lens.mjs'),o=[];for(const n of names){const i=new Image;i.src='/img/'+n+'.webp';await i.decode();for(const z of [1,.7])o.push(...await print(i,z))}return o},names);
fs.writeFileSync(root+'/lens1/names.json',JSON.stringify(names));fs.writeFileSync(root+'/lens1/prints.bin',Buffer.from(Int8Array.from(out).buffer));
console.log(names.length+' صورة');await b.close();s.close();
