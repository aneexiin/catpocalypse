import * as T from 'three'
import {group,ball,soft,shape,bake} from './models.js'

// Only cut a small window through geometry between the camera and the cat.
// Keep the full building in the depth pass for shadows and in the collision map.
export function cutaway(blocks){
 const focus=new T.Vector3(),cache=new Map()
 for(const o of blocks) o.hide?.traverse(mesh=>{
  if(!mesh.isMesh)return
  const original=mesh.material
  if(!cache.has(original)){
   const mat=original.clone()
   mat.onBeforeCompile=shader=>{
    shader.uniforms.catView={value:focus}
    shader.vertexShader='varying vec3 viewPoint;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nviewPoint=mvPosition.xyz;')
    shader.fragmentShader='varying vec3 viewPoint; uniform vec3 catView;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
     #include <clipping_planes_fragment>
     vec3 offset=viewPoint-catView;
     float r=length(offset.xy);
     float mask=(1.-smoothstep(1.05,1.66,r))*smoothstep(.15,.55,offset.z);
     if(mask>fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))) discard;
    `)
   }
   cache.set(original,mat)
  }
  mesh.material=cache.get(original)
 })
 return (cam,pos)=>{
  cam.updateMatrixWorld()
  focus.copy(pos);focus.y+=.86;focus.applyMatrix4(cam.matrixWorldInverse)
 }
}

// A shared flow field routes the whole horde around buildings.
export function streets(blocks){
 const N=87,size=N*N,queue=new Int16Array(size),cost=new Int16Array(size)
 const x=i=>(i%N-43)*.5,z=i=>(Math.floor(i/N)-43)*.5
 const tile=p=>Math.round(p.x*2)+43+(Math.round(p.z*2)+43)*N
 const open=Array.from({length:size},(_,i)=>Math.abs(x(i))<21.5&&Math.abs(z(i))<21.5&&
  !blocks.some(b=>Math.abs(x(i)-b.x)<b.w/2+.28&&Math.abs(z(i)-b.z)<b.d/2+.28))
 const links=open.map((_,i)=>[1,-1,N,-N].map(d=>i+d).filter(k=>open[k]))
 let last=-1
 function update(p){
  let start=tile(p)
  if(!open[start]){
   let best=Infinity
   for(let i=0;i<size;i++)if(open[i]){
    const d=(x(i)-p.x)**2+(z(i)-p.z)**2
    if(d<best){best=d;start=i}
   }
  }
  if(last===start)return
  last=start;cost.fill(32767);cost[start]=0;queue[0]=start
  let tail=1
  for(let head=0;head<tail;head++){
   const k=queue[head]
   for(const j of links[k])if(cost[j]>cost[k]+1){cost[j]=cost[k]+1;queue[tail++]=j}
  }
 }
 function angle(p,target){
  let i=tile(p)
  if(cost[i]>3&&cost[i]<32767){
   for(let j=0;j<2;j++)i=links[i].reduce((a,b)=>cost[a]<cost[b]?a:b,i)
   return Math.atan2(x(i)-p.x,z(i)-p.z)
  }
  return Math.atan2(target.x-p.x,target.z-p.z)
 }
 // Route from a pickup back to the player using the existing distance field.
 function route(target){
  let i=tile(target)
  const points=[]
  while(cost[i]>0 && cost[i]<32767){
   points.push({x:x(i),z:z(i)})
   i=links[i].reduce((a,b)=>cost[a]<cost[b]?a:b,i)
  }
  return points.reverse()
 }
 return {update,angle,route}
}

export function helicopter(scene){
 const pad=group(scene,0,0,-19)
 const ring=new T.Mesh(new T.RingGeometry(1.83,2,64),new T.MeshBasicMaterial({color:0x65ffe1}))
 ring.rotation.x=-Math.PI/2;ring.position.y=.06;pad.add(ring)
 for(const s of [-1,1])shape(pad,'!#8cfff3',s*.55,.06,0,.2,.04,2)
 shape(pad,'!#8cfff3',0,.06,0,1.1,.04,.22)
 const heli=group(pad,0,1,-1.45),shell=group(heli)
 soft(shell,'#ffb239',0,.22,0,2.4,1.55,1.72)
 soft(shell,'#213455',0,.45,.54,2.2,.96,.93)
 shape(shell,'#ffb239',0,.42,1.01,.12,.95,.08)
 soft(shell,'#f77c38',1.78,.53,-.42,2.32,.37,.45).rotation.z=.22
 soft(shell,'#ffba43',2.92,1,-.42,.4,1.13,.37)
 ball(shell,'!#ff505d',2.92,1.6,-.42,.21,.21,.21)
 for(const s of [-1,1]){
  shape(shell,'#292a45',s*.69,-.61,0,.11,.45,.11)
  soft(shell,'#292a45',s*.69,-.8,0,.16,.15,2.17)
  ball(shell,'!#ffffcb',s*.68,-.19,.86,.27,.25,.16)
 }
 shape(shell,'#26324a',0,1.13,0,.2,.58,.2)
 bake(shell)
 const rotor=group(heli,0,1.41,0)
 for(const a of [0,Math.PI/2])shape(rotor,'#27335b',0,0,0,5.4,.07,.17).rotation.y=a
 const glow=new T.PointLight(0x49ffda,14,6);glow.position.set(0,2,1);pad.add(glow)
 return {pad,heli,rotor}
}
