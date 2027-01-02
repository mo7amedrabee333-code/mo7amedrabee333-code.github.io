// البحث بالصورة: كله جوه متصفح الزبون، والصورة مش بتتبعت لأي حد
// المكتبة: MediaPipe Tasks Vision (Apache-2.0)، والموديل: MobileNetV3 small
import {ImageEmbedder} from './vision_bundle.mjs';
const at=f=>new URL(f,import.meta.url).href;
const ready=ImageEmbedder.createFromOptions({wasmLoaderPath:at('vision_wasm_internal.js'),wasmBinaryPath:at('vision_wasm_internal.wasm')},{baseOptions:{modelAssetPath:at('model.tflite'),delegate:'CPU'},l2Normalize:true,runningMode:'IMAGE'});
export const F=1024,H=108,N=F+H;
// بصمة جزء من الصورة: شكل (F) + ألوان (H)، أرقام من -127 لـ 127
export const print=async(img,z)=>{const e=await ready,W=img.naturalWidth,T=img.naturalHeight,w=W*z,h=T*z,c=document.createElement('canvas');c.width=c.height=224;
const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,224,224);x.drawImage(img,(W-w)/2,(T-h)/2,w,h,0,0,224,224);
const f=e.embed(c).embeddings[0].floatEmbedding,d=x.getImageData(22,22,180,180).data,q=new Float32Array(H),o=new Int8Array(N);
for(let p=0;p<d.length;p+=4){const r=d[p],g=d[p+1],b=d[p+2],M=Math.max(r,g,b),m=Math.min(r,g,b),s=M?(M-m)/M:0;let u=0;
if(M>m)u=M===r?((g-b)/(M-m)+6)%6:M===g?(b-r)/(M-m)+2:(r-g)/(M-m)+4;
q[(Math.floor(u*2)%12)*9+Math.min(2,s*3|0)*3+Math.min(2,M/86|0)]++}
const top=Math.max(...f.map(Math.abs));let n=0;for(let i=0;i<F;i++){o[i]=Math.round(f[i]/top*127)}
const all=180*180;for(let i=0;i<H;i++)o[F+i]=Math.round(Math.sqrt(q[i]/all)*127);return o};
const cos=(a,i,b,j,n)=>{let s=0,x=0,y=0;for(let k=0;k<n;k++){const p=a[i+k],q=b[j+k];s+=p*q;x+=p*p;y+=q*q}return s/Math.sqrt(x*y||1)};
let idx;const index=()=>idx??=(async()=>{const [n,b]=await Promise.all([fetch(at('names.json')),fetch(at('prints.bin'))]);if(!n.ok||!b.ok)throw Error('index');return [await n.json(),new Int8Array(await b.arrayBuffer())]})().catch(e=>{idx=null;throw e});
// بترجع {اسم الصورة: درجة الشبه من 0 لـ 1}
export const search=async img=>{const [names,P]=await index(),Q=[];for(const z of [1,.7,.45])Q.push(await print(img,z));
return Object.fromEntries(names.map((n,i)=>{let f=-1,h=0;for(const q of Q)for(let v=0;v<2;v++){const j=(i*2+v)*N;f=Math.max(f,cos(q,0,P,j,F));h=Math.max(h,cos(q,F,P,j+F,H))}return [n,f*.65+h*.35]}))};
