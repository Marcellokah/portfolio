// Tusrajz-szerű (fehér hátterű) generált alak kivágása: a szélekről elérhető fehér lesz átlátszó,
// a figurán belüli fehér megmarad. Használat: node scripts/ink-cutout.mjs <forrás.png> <cél.png>
import sharp from 'sharp';
const [src,out]=process.argv.slice(2);
const raw=await sharp(src).flatten({background:'#fff'}).raw().toBuffer({resolveWithObject:true});
const info=raw.info;const ch=info.channels;
const data=Buffer.alloc(info.width*info.height);
for(let i=0;i<data.length;i++)data[i]=Math.round(0.299*raw.data[i*ch]+0.587*raw.data[i*ch+1]+0.114*raw.data[i*ch+2]);
const W=info.width,H=info.height;
// vízjel a jobb alsó sarokban: fehérre
for(let y=H-110;y<H;y++)for(let x=W-110;x<W;x++)data[y*W+x]=255;
const bg=new Uint8Array(W*H);const st=[];
const push=(x,y)=>{const i=y*W+x;if(!bg[i]&&data[i]>228){bg[i]=1;st.push(i)}};
for(let x=0;x<W;x++){push(x,0);push(x,H-1)}for(let y=0;y<H;y++){push(0,y);push(W-1,y)}
while(st.length){const i=st.pop();const x=i%W,y=(i-x)/W;if(x>0)push(x-1,y);if(x<W-1)push(x+1,y);if(y>0)push(x,y-1);if(y<H-1)push(x,y+1)}
let x0=W,x1=0,y0=H,y1=0;const a=Buffer.alloc(W*H);
for(let i=0;i<W*H;i++){a[i]=bg[i]?0:255;if(!bg[i]){const x=i%W,y=(i-x)/W;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
const al=await sharp(a,{raw:{width:W,height:H,channels:1}}).blur(0.7).raw().toBuffer({resolveWithObject:true});
const ac=al.info.channels;const alpha=Buffer.alloc(W*H);for(let i=0;i<W*H;i++)alpha[i]=al.data[i*ac];
const rgba=Buffer.alloc(W*H*4);for(let i=0;i<W*H;i++){rgba[i*4]=rgba[i*4+1]=rgba[i*4+2]=data[i];rgba[i*4+3]=alpha[i]}
const pad=8;const reg={left:Math.max(0,x0-pad),top:Math.max(0,y0-pad),width:Math.min(W,x1+pad)-Math.max(0,x0-pad),height:Math.min(H,y1+pad)-Math.max(0,y0-pad)};
await sharp(rgba,{raw:{width:W,height:H,channels:4}}).extract(reg).png({compressionLevel:9}).toFile(out);
console.log(reg);
