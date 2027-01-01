// بيعمل صفحة لكل قسم وخريطة الموقع من أصناف index.html. بعد أي تعديل: node tools/pages.mjs
import fs from 'fs';
const SITE='https://mo7amedrabee333-code.github.io/';
const P=[
['mugs','مجات جملة','مجات جملة للمحلات: قطط وورد وكرز وفيونكات وآيس كوفي بغطا وشاليمو.'],
['glass-cups','كوبايات إزاز جملة','كوبايات إزاز جملة للمحلات بأشكال وألوان مختلفة.'],
['tea-coffee','أطقم شاي وقهوة جملة','أطقم قهوة وفناجين وأطقم شاي جملة للمحلات.'],
['thermos','ترامس جملة','ترامس جملة للمحلات بأحجام وألوان مختلفة.'],
['spices','أطقم توابل جملة','أطقم وبرطمانات توابل جملة للمحلات.'],
['serving','أطقم سفرة وتقديم جملة','أطقم سفرة وأطباق واستاندات تقديم جملة للمحلات.'],
['vases-kitchen','فاظات وأدوات مطبخ جملة','فاظات ولانش بوكس وأدوات مطبخ جملة للمحلات.']];
let s=fs.readFileSync('index.html','utf8');
const pick=(a,z)=>{const i=s.indexOf(a)+a.length;return JSON.parse(s.slice(i,s.indexOf(z,i)+z.length-1))};
const secs=pick('const secs=','];'),items=pick('const items=',']];'),pack=pick('const pack=','};');
if(secs.length!==P.length)throw Error('عدد الأقسام اتغير، عدّل P');
const css=[...s.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
const set=n=>/طقم|توابل|خشاف|فاظتين|وطبق/.test(n);
const e=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const wa=t=>'https://wa.me/201202223427?text='+encodeURIComponent(t);
const links=c=>P.map(([f,t],i)=>i===c?'':`<a href="${f}.html">${t}</a>`).join('');
const foot=s.match(/<footer[\s\S]*?<\/footer>/)[0];
const first=[];
P.forEach(([f,t,d],c)=>{
const L=items.filter(x=>x[1]===c),img=SITE+'img/'+L[0][4][0]+'.webp',url=SITE+f+'.html';first.push(L.length);
const desc=d+' جملة بس، أقل كمية كرتونة، والشحن لكل المحافظات من شركة الوعد في دمياط.';
const ld={'@context':'https://schema.org','@graph':[
{'@type':'CollectionPage',name:t,description:desc,url,inLanguage:'ar',mainEntity:{'@type':'ItemList',numberOfItems:L.length,itemListElement:L.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[2]}))}},
{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'شركة الوعد',item:SITE},{'@type':'ListItem',position:2,name:t,item:url}]}]};
fs.writeFileSync(f+'.html',`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t} في دمياط | شركة الوعد</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${t} | شركة الوعد"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:url" content="${url}"><meta property="og:image" content="${img}">
<meta name="theme-color" content="#ff9dbd"><link rel="manifest" href="app.webmanifest"><link rel="icon" href="img/icon-192.png"><link rel="apple-touch-icon" href="img/icon-180.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<style>${css}
body{padding-bottom:0}.crumb{font-weight:700}#list img{height:auto}@media(max-width:640px){#list .nm{padding-inline:14px}#list .btn{margin:0 14px 14px}}#list .btn{min-height:46px;padding:6px 14px;font-size:16px}.more{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.more a{border:2px solid var(--ink);border-radius:14px;padding:8px 16px;min-height:46px;display:flex;align-items:center;font-weight:700;text-decoration:none}</style>
</head>
<body>
<header><a href="./" aria-label="شركة الوعد"><img src="img/logo.webp" alt="AlWaad import &amp; export"></a>
<nav><a href="./#products">المنتجات</a><a href="#contact">كلمنا</a></nav></header>
<main><section class="band"><div class="in">
<div class="head"><p class="crumb"><a href="./">الرئيسية</a> › ${t}</p><h1>${t}</h1><p>${d}</p><p>جملة بس، أقل كمية كرتونة، والشحن لكل المحافظات.</p></div>
<div id="list">${L.map(([id,,n,x,g,k],i)=>`<article><img src="img/${g[0]}.webp" alt="${e(n)}" width="540" height="540" ${i>1?'loading="lazy"':''} decoding="async"><h2 class="nm">${n}</h2><p>${x}${k?` <span class="code">كود <bdi>${k}</bdi></span>`:''}</p>${pack[id]?`<p class="pk">📦 ${pack[id]===1?'الطقم في كرتونة لوحده':`الكرتونة فيها <b>${pack[id]}</b> ${set(n)?'طقم':'قطعة'}`}</p>`:''}<a class="btn" href="${wa(`السلام عليكم، أنا تاجر وعايز أستفسر عن ${n}${k?` (كود ${k})`:''} بالجملة.`)}">اسأل على الواتساب</a></article>`).join('\n')}</div>
</div></section>
<section class="band how"><div class="in"><h2>أقسام تانية</h2><div class="more">${links(c)}</div></div></section></main>
${foot}
</body>
</html>
`.replace('.more a{','.nm{font:800 19px/1.35 Cairo,Tahoma,sans-serif;margin-top:6px}.more a{'));
});
// الصفحة الرئيسية: الرابط الأساسي وروابط الأقسام
s=s.replace(/<!--g1-->[\s\S]*?<!--\/g1-->\n?/,'').replace(/<!--g2-->[\s\S]*?<!--\/g2-->\n?/,'');
s=s.replace('</title>\n',`</title>\n<!--g1--><link rel="canonical" href="${SITE}"><meta property="og:url" content="${SITE}"><!--/g1-->\n`);
s=s.replace('<footer',`<!--g2--><section class="band how" id="sections"><div class="in"><h2>تصفح بالقسم</h2><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">${P.map(([f,t])=>`<a href="${f}.html" style="border:2px solid var(--ink);border-radius:14px;padding:8px 16px;min-height:46px;display:flex;align-items:center;font-weight:700;text-decoration:none">${t}</a>`).join('')}</div></div></section><!--/g2-->\n<footer`);
fs.writeFileSync('index.html',s);
const day=new Date().toISOString().slice(0,10);
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['',...P.map(p=>p[0]+'.html')].map(u=>`<url><loc>${SITE}${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(items.length,first.join(' '));
