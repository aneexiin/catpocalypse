import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const fur=['#f89436','#45405f','#dbb991','#fff1d2','#b9ceea']
const mats=new Map(), sphere=new T.SphereGeometry(.5,18,14),cube=new T.BoxGeometry(),round=new RoundedBoxGeometry(1,1,1,2,.18)
export function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
export function shape(p,c,x,y,z,w,h,d,geo=cube){
 if(!mats.has(c))mats.set(c,c.startsWith('!')?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.83}))
 const obj=new T.Mesh(geo,mats.get(c));obj.position.set(x,y,z);obj.scale.set(w,h,d);p.add(obj);obj.castShadow=!c.startsWith('!');obj.receiveShadow=true;return obj
}
export const ball=(...args)=>shape(...args,sphere),soft=(...args)=>shape(...args,round)
export function bake(root){
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert(),bins=new Map()
 root.traverse(o=>{if(!o.isMesh)return
 const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
 const m=o.material
 if(!bins.has(m))bins.set(m,[])
 bins.get(m).push(g)})
 root.clear()
 bins.forEach((gs,m)=>{const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.castShadow=!m.isMeshBasicMaterial;mesh.receiveShadow=true;root.add(mesh)})
}
const earGeo=new T.ConeGeometry(.5,1,4)
export function cat(root,n=0){
 const obj=group(root),body=group(obj),face=group(body,0,1.16,.27),c=fur[n],stripe=['#b94c21','#292743','#956444','#5f4650','#535878'][n],white='#fff0cc',ink='#291e38'
 ball(body,c,0,.68,-.08,n===2?1.27:.95,.99,1.16)
 ball(body,white,0,.62,.34,.72,.79,.43)
 const feet=[]
 for(const s of [-1,1])for(const f of [-1,1]){
 const foot=group(obj,.255*s,.28,.32*f);feet.push(foot)
 soft(foot,c,0,.01,0,.32,.49,.33)
 soft(foot,white,0,-.15,.06,.35,.27,.43)}
 soft(face,c,0,.05,0,1.42,1.14,1.05)
 const eyes=[]
 for(const s of [-1,1]){
 const ear=group(face,s*.495,.77,-.06);ear.rotation.z=-s*.18
 shape(ear,n===3?stripe:c,0,0,0,.81,.76,.84,earGeo).rotation.y=Math.PI/4
 shape(ear,'#ff8480',0,-.035,.13,.5,.5,.53,earGeo).rotation.y=Math.PI/4
 if(n===3)ball(face,stripe,s*.31,.04,.48,.62,.73,.19)
 const eye=group(face,s*.319,.036,.53);eyes.push(eye)
 ball(eye,ink,0,0,0,.304,.375,.145)
 ball(eye,'!#fffdeb',-.04,.075,.069,.083,.086,.04)
 ball(eye,'!#ffbb6c',.06,-.078,.06,.038,.038,.025)
 ball(face,white,s*.119,-.192,.535,.34,.26,.16)
 for(let j=0;j<2;j++){
 soft(face,stripe,s*.644,-.11+j*.146,.353,.18,.065,.31).rotation.z=s*.16
 shape(face,ink,s*.661,-.20-j*.095,.536,.42,.017,.014).rotation.z=s*(.10-j*.26)}
 soft(face,stripe,s*.4,.285,.525,.16,.053,.038).rotation.z=s*.15
 }
 for(let j=-1;j<2;j++)soft(face,stripe,j*.18,.50,.483,.088,j?.21:.32,.096).rotation.z=j*.17
 ball(face,'#692f40',0,-.119,.634,.147,.10,.08)
 ball(face,ink,0,-.292,.551,.128,.081,.067)
 soft(body,'#e73641',0,.822,.05,1.05,.223,1.04)
 const scarf=soft(body,'#ff3542',-.604,.726,.14,.56,.201,.18);scarf.rotation.z=.36
 ball(body,'#ffc038',0,.719,.59,.19,.205,.12)
 const tail=group(body,0,.52,-.47)
 for(let i=0;i<8;i++)ball(tail,i===7?white:i%3===2?stripe:c,.65*Math.sin(i*.32),i*.127,-.063*i,.26,.31,.26)
 return {obj,body,face,feet,tail,eyes}
}
export function animateCat(a,time,run=0,jump=false){
 const wave=Math.sin(time*3)
 a.body.position.y=.024*wave+run*Math.abs(Math.sin(time*12))*.07
 a.face.rotation.z=.042*wave
 a.tail.rotation.y=.62*Math.sin(time*2)
 a.eyes.forEach(e=>e.scale.y=time%3.8<.12?.09:1)
 a.feet.forEach((f,i)=>{f.rotation.x=jump?(i%2?.83:-.83):run*Math.sin(time*12)*(i===0||i===3?.66:-.66)})
}
export function zombie(p){
 const obj=group(p),body=group(obj),legs=[]
 soft(body,'#684677',0,.78,0,.72,.82,.47)
 soft(body,'#79bf80',0,1.38,.12,.87,.79,.75).rotation.z=.12
 soft(body,'#27354a',0,1.19,.51,.34,.13,.036)
 for(const s of [-1,1]){
 ball(body,'!#ff796f',s*.20,1.43,.492,.137,.144,.069)
 soft(body,'#75ae79',s*.45,.96,.32,.23,.26,.94).rotation.x=.17
 legs.push(soft(obj,'#31335b',s*.2,.26,0,.29,.53,.34))}
 return {obj,body,legs}
}
