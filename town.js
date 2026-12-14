import * as T from 'three'
import {group,shape,soft,ball,bake} from './models.js'
export function skyline(){
 const c=document.createElement('canvas');c.width=2048;c.height=1200
 const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,1200)
 ;['#292765','#8066ad','#ec819f','#ffb46f','#362756','#181831'].forEach((col,i)=>g.addColorStop(i/5,col))
 ctx.fillStyle=g;ctx.fillRect(0,0,2048,1200)
 let seed=501;const r=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<200;i++){
 ctx.fillStyle='rgba(255,230,202,'+r()+')';ctx.fillRect(r()*2048,r()*480,3,3)}
 const glow=ctx.createRadialGradient(1310,390,110,1310,390,415)
 glow.addColorStop(0,'#ffb888');glow.addColorStop(1,'#ff769500')
 ctx.fillStyle=glow;ctx.fillRect(880,0,860,810)
 ctx.fillStyle='#ffe2a5';ctx.beginPath();ctx.arc(1310,390,158,0,7);ctx.fill()
 for(let j=0;j<35;j++){
 ctx.fillStyle='#ffbcc34d';ctx.beginPath();ctx.ellipse(r()*2048,150+r()*430,35+r()*170,r()*13,0,0,7);ctx.fill()}
 for(let j=0;j<4;j++)for(let x=0;x<2050;){
 const w=62+j*24+r()*80,y=580+125*j-r()*265
 const col=['#9c6590','#6c5287','#443c70','#242245'][j]
 ctx.fillStyle=col;ctx.fillRect(x,y,w,1200-y);ctx.fillRect(x+12,y-19,32,25)
 if(r()<.4){ctx.fillRect(x+w*.6,y-80,4,80);ctx.fillStyle='#ff7188';ctx.fillRect(x+w*.6-1,y-80,6,6)}
 for(let i=12;i<w-15;i+=23)for(let k=y+18;k<1080;k+=39)if(r()<.53){
 ctx.fillStyle=r()<.5?'#ffcd8399':'#ff967477';ctx.fillRect(x+i,k,10,19)}
 x+=w+4}
 ctx.strokeStyle='#251f42';ctx.lineWidth=7
 for(let j=0;j<2;j++){ctx.beginPath();ctx.moveTo(950,-50);ctx.quadraticCurveTo(1550,400+j*90,2100,38);ctx.stroke()}
 for(let i=1;i<20;i++){const t=i/20,x=950+1200*t-50*t*t,y=-50*(1-t)**2+800*t*(1-t)+38*t*t
 ctx.fillStyle='#2e2546';ctx.fillRect(x-6,y,12,16)
 ctx.shadowBlur=35;ctx.shadowColor='#ffaf35';ctx.fillStyle='#ffe1a0';ctx.beginPath();ctx.arc(x,y+21,10,0,7);ctx.fill();ctx.shadowBlur=0}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex
}
export function town(scene){
 const base=group(scene),obstacles=[],solids=[]
 const box=(...args)=>shape(base,...args)
 const block=(x,z,w,d,h,hide)=>obstacles.push({x,z,w,d,h,hide})
 box('#31334b',0,-.8,0,90,.5,90)
 box('#454862',0,-.17,0,45,.3,45)
 for(let i=-21;i<=21;i+=3){
 box('#dfc389',i,.007,0,1.42,.012,.11)
 if(Math.abs(i)>2)box('#dfc389',0,.007,i,.11,.012,1.42)}
 for(const x of [-21.8,21.8])for(const s of [-1,1])box('#86859c',s===1?x:0,.14,s===1?0:x,s===1?.4:44,.4,s===1?44:.4)
 for(const x of [-16,-6,6,16])for(const z of [-16,-6,6,16]){
 const b=group(scene,x,0,z),h=3.1+(Math.abs(x+z)%3)*.65
 block(x,z,6,5,h,b);solids.push(b)
  const side=x>0?-1:1
 for(let k=1;k<=2;k++){
 const dx=side*(4.48-k*.39),dz=(z===6?1:-1)*(1.85-(k-1)*1.62),ht=h*k/3
 shape(b,'#9b6150',dx,ht/2,dz,1.31,ht,1.55)
 shape(b,'#efbb7f',dx,ht-.05,dz,1.37,.1,1.6)
 block(x+dx,z+dz,1.31,1.55,ht)
 }
 const wall=['#b26169','#827bb4','#45918f','#cc855c'][(solids.length+Math.floor((solids.length-1)/4))%4]
 shape(b,wall,0,h/2,0,6,h,5)
 shape(b,'#ffe0ab',0,h-.19,0,6.18,.19,5.19)
 shape(b,'#373654',0,h-.022,0,5.8,.09,4.8)
 shape(b,'#373453',0,1,2.51,1.23,2,.1)
 for(const s of [-1,1]){
 shape(b,'#293051',s*1.83,1.38,2.52,1.65,1.56,.14)
 for(let k=0;k<2;k++)shape(b,k?'!#ffb766':'!#ffe4a0',s*1.83+(k-.5)*.73,1.39,2.61,.64,1.26,.05)
 shape(b,'#675974',s*3,h-.67,-.5,.18,.16,3.8)
 for(let j=0;j<3;j++)shape(b,'#94849a',s*3,h-1.42+j*.34,-.6,.24,.14,3.4)}
 for(let j=-5;j<=5;j++)shape(b,j%2?'#ffdcac':'#df495c',j*.514,2.44,2.86,.52,.16,.9).rotation.x=.29
 if(h>3.6||z>0){shape(b,'#a8a3ab',1.69,h+.31,-1,1.5,.62,1);shape(b,'#534861',1.69,h+.33,-.486,1.28,.37,.03)}
 
 for(let j=0;j<2;j++){
 shape(b,'#525572',-1.6+j*.92,h+.09,-.91,.84,.18,.84)
 for(let k=0;k<4;k++)shape(b,'#242940',-1.6+j*.92,h+.188,-1.19+k*.17,.64,.018,.065)}
 shape(b,'#73718c',-1.65,h+.04,.86,.12,.08,1.98)
 shape(b,'#73718c',-.79,h+.04,1.85,1.84,.08,.12)
 const t=document.createElement('canvas');t.width=384;t.height=80;const ctx=t.getContext('2d')
 ctx.fillStyle='#382e52';ctx.fillRect(0,0,384,80);ctx.font='bold 62px Arial';ctx.textAlign='center';ctx.fillStyle=['#7bfff8','#ff9186','#ffdb62','#92ffaf'][(solids.length+Math.floor((solids.length-1)/4))%4]
 ctx.fillText(['ARCADE','MOTEL','PIZZA','MART'][(solids.length+Math.floor((solids.length-1)/4))%4],192,64)
 const map=new T.CanvasTexture(t);map.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(3,.63),new T.MeshBasicMaterial({map}));sign.position.set(0,h+.25,2.2);b.add(sign)
 bake(b)
 for(let i=-2;i<=2;i++){box('#78778c',x+1.23*i,.035,z+3.45,1.2,.09,1.15)}
 for(let i=0;i<5;i++){
 const xx=x-2.67+.12*i,zz=z+2.99+.12*Math.sin(i)
 box('#5a9a77',xx,.22,zz,.11,.43+i*.043,.1).rotation.z=(2-i)*.3}
 }
 for(const [x,z] of [[-5,0],[10,-9.6],[-13,11],[15,.7],[.3,-13],[-.4,11]]){
 block(x,z,3.35,1.76,1.37)
 soft(base,'#ef7854',x,.57,z,3.35,.76,1.76)
 soft(base,'#273859',x-.15,1.05,z,1.88,.68,1.53)
 box('#ff9066',x-.15,1.37,z,1.77,.08,1.45)
 for(const s of [-1,1]){
 for(const k of [-1,1])box('#29283b',x+k*1.03,.32,z+s*.82,.64,.64,.24)
 box('!#ffec93',x+1.66,.68,z+s*.52,.06,.24,.33)}
 }
 for(const [x,z] of [[-9.85,-6],[2,-3],[10,-16],[-16,10],[9.85,6],[20,16],[-2,18],[-20,-16]]){
 block(x,z,1.53,1.25,1.07)
 box('#3a917c',x,.5,z,1.5,1,1.2);box('#245c65',x,1,z,1.58,.14,1.28)
 }
 for(const x of [-20,20,-10,10])for(const z of [-10,2,19]){
 box('#473959',x,1.56,z,.12,3.12,.12)
 box('#473959',x,3.13,z+.25,.13,.12,.63)
 box('!#fff4af',x,2.99,z+.53,.39,.2,.39)
 }
 // Sanctuary rugs and garlands
 box('#cc624d',0,.045,2.55,4.9,.075,2.6);box('#ffb160',0,.09,2.55,4.6,.03,2.34)
 for(const s of [-1,1])box('#7b4851',2.45*s,1.28,1.34,.14,2.56,.14)
 for(let i=-8;i<=8;i++){
 const y=2.15+.006*i*i
 box('#493753',i*.3,y,1.34,.33,.06,.06)
 if(i%2===0)ball(base,i%4?'!#ff7a66':'!#fff297',i*.3,y-.11,1.34,.17,.22,.17)}
 bake(base)
 const lamp=new T.PointLight(0xffa645,8,7);lamp.position.set(0,2.6,2.8);scene.add(lamp)
 return obstacles
}


