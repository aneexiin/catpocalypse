import * as T from 'three'
import {cat,zombie,group,ball,shape,soft,bake,animateCat,fur} from './models.js'
import {town,skyline} from './town.js'
import './style.css'

const $=id=>document.getElementById(id)
const svg=d=>'<svg viewBox="0 0 24 24">'+d+'</svg>'
const icon=d=>svg('<path d="'+d+'"/>')
const paw=icon('M4 13Q0 14 0 9T5 9Q6 12 4 13M7 9Q4 6 6 3T11 5Q12 10 7 9M15 9Q11 7 14 3T19 5Q19 9 15 9M20 14Q16 12 20 8T24 11Q23 15 20 14M5 17Q12 4 19 17Q23 25 12 21Q1 25 5 17')
$('paw').innerHTML=paw
$('full').innerHTML=icon('M2 2H10V5H5V10H2ZM14 2H22V10H19V5H14ZM2 14H5V19H10V22H2ZM14 19H19V14H22V22H14Z')
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}}
if(!document.fullscreenEnabled)$('full').hidden=true
let audio,sound=true
function tone(f,d=.13,end=f*1.12,type='sine',amp=.065){
 if(!sound||!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 const a=audio.createOscillator(),v=audio.createGain(),now=audio.currentTime
 a.type=type;a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(end,now+d)
 v.gain.value=amp;v.gain.exponentialRampToValueAtTime(.0001,now+d)
 a.connect(v).connect(audio.destination);a.start();a.stop(now+d)
}
function soundIcon(){$('sound').innerHTML=icon('M2 9H6L12 4V20L6 15H2Z '+(sound?'M14 8Q20 12 14 16V13Q16 12 14 11ZM17 4Q28 12 17 20V17Q24 12 17 7Z':'M15 9L17 7L19 10L22 7L24 9L21 12L24 15L22 17L19 14L17 17L15 15L18 12Z'))}
$('sound').onclick=()=>{sound=!sound;soundIcon();tone(540)}
soundIcon()
const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,alpha:false})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const menu=new T.Scene(),game=new T.Scene(),portrait=new T.PerspectiveCamera(38,.8,.1,80),cam=new T.OrthographicCamera(-10,10,7,-7,.1,100)
menu.background=skyline()
function lights(scene){
 const sky=new T.HemisphereLight(0xfff1ff,0xd7b6ff,1.8),sun=new T.DirectionalLight(0xffdeb4,2.4)
 sun.position.set(-7,12,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:48})
 sun.shadow.normalBias=.028;scene.add(sky,sun,sun.target)
 return {sky,sun}
}
const {sun,sky}=lights(game),studio=lights(menu)
const rim=new T.DirectionalLight(0xff9061,4.7);rim.position.set(-3,4,-4);menu.add(rim)
const roof=group(menu)
shape(roof,'#422f4c',0,-.45,0,45,.8,4)
for(let i=-16;i<=16;i++)soft(roof,'#795066',i*1.31,-.1,0,1.3,.21,4.14)
bake(roof)
const heroes=fur.map((_,n)=>cat(menu,n))
let chosen=0,mode='menu',timer=0,elapsed=0,unlocked=1
try{unlocked=Math.min(5,Math.max(1,Number(localStorage.catpocalypseCats)||1))}catch{}
const names=['Рыжик','Ночка','Пончик','Сима','Мэй']
const traits=['Быстрый бег','Зомби замечают позже','Два дополнительных сердца','Двойной прыжок','Быстрый бег и двойной прыжок']
function pick(n){
 $('roster').replaceChildren()
 chosen=n
 heroes.forEach((hero,i)=>{
 hero.obj.visible=i===n
 const btn=document.createElement('button')
 btn.title=names[i];btn.setAttribute('aria-label',names[i]);btn.setAttribute('aria-pressed',String(n===i))
 btn.innerHTML=svg('<path fill="'+fur[i]+'" d="M2 13L3 2L8 6Q12 5 16 6L21 2L22 13Q23 22 12 22Q1 22 2 13"/><path fill="#f69787" d="M4 9L4 5L7 8M20 9L20 5L17 8"/><ellipse cx="12" cy="17" rx="5" ry="3" fill="#ffefdb"/><path stroke="#221c34" stroke-linecap="round" stroke-width="2.4" d="M7 12V14M17 12V14M12 16h.1"/>')+(i>=unlocked?'<small>'+icon('M4 10H6V7A6 6 0 0 1 18 7V10H20V22H4ZM9 10H15V7A3 3 0 0 0 9 7Z')+'</small>':'')
 btn.onclick=()=>{tone(350+i*80);if(i<unlocked)pick(i);else $('trait').textContent=names[i]+' • '+(i===4?'Пройди игру':('Спаси котов за забег: '+i))}
 $('roster').append(btn)
 })
 $('trait').innerHTML='<b>'+names[n]+'</b> · '+traits[n]
}
pick(0)
function resize(){
 const w=innerWidth,h=innerHeight,r=w/h
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.setSize(w,h,false)
 portrait.aspect=r;portrait.updateProjectionMatrix();portrait.position.set(0,2.45,7);portrait.lookAt(0,1.14,0)
 const scale=r<=1?.82:Math.min(1.29,r*.92)
 for(const a of heroes){
 a.obj.scale.setScalar(scale);a.obj.position.set(r<=1?.12:1.11*r,r<=1?1.18:0,0);a.obj.rotation.y=-.41
 }
 roof.position.y=r<=1?1.18:0
 const height=Math.max(13,9/r)
 Object.assign(cam,{left:-height*r/2,right:height*r/2,top:height/2,bottom:-height/2})
 cam.updateProjectionMatrix()
}
resize();window.addEventListener('resize',resize)
game.background=new T.Color(0x282640)
const obs=town(game),player=group(game)
const cats=[[-11,-10],[11,-11],[-11,10],[11,11]].map(([x,z],i)=>{
 const a=cat(game,i+1);a.obj.scale.setScalar(.68);a.obj.position.set(x,0,z)
 const marker=group(game,x,2.2,z)
 ball(marker,'!#ff7192',-.1,0,0,.29,.29,.23);ball(marker,'!#ff7192',.1,0,0,.29,.29,.23)
 shape(marker,'!#ff7192',0,-.09,0,.29,.29,.21).rotation.z=Math.PI/4
 return {a,marker,x,z,saved:false}
})
const shelter=cats.map((_,i)=>{
 const house=group(game,-1.72+i*1.15,.1,3.8)
 shape(house,'#dc8758',0,.32,0,1,.62,.9)
 shape(house,'#422e4f',0,.31,.46,.56,.63,.03)
 for(const s of [-1,1])shape(house,['#ef6460','#79c8bb','#a68bd6','#f59356'][i],s*.29,.83,0,.8,.11,1.12).rotation.z=-s*.55
 bake(house);return house
})
const food=[[-2,-1],[4,1],[-1,-6],[2,8],[-10,1],[9,-1],[0,17],[1,-19],[-13,-11],[13,10],[12,-12],[-12,12],[-20,0],[20,0]].map(([x,z])=>{
 const can=group(game,x,.6,z)
 const cylinder=new T.CylinderGeometry(.5,.5,1,16)
 shape(can,'#f35245',0,0,0,.65,.64,.65,cylinder)
 for(const s of [-1,1])shape(can,'#ffecb3',0,s*.294,0,.71,.09,.71,cylinder)
 ball(can,'!#ffe56b',0,0,.32,.32,.17,.08);shape(can,'!#ffe56b',.18,0,.32,.12,.12,.08).rotation.z=.76
 bake(can);return can
})
const monsters=Array.from({length:14},()=>zombie(game))
const drops=new Float32Array(280*6)
for(let i=0;i<drops.length;i+=6){drops[i]=Math.random()*32-16;drops[i+1]=Math.random()*15;drops[i+2]=Math.random()*32-16}
const rain=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(drops,3)),new T.LineBasicMaterial({color:0xbad8ff,transparent:true,opacity:.4}))
game.add(rain)
const keys=new Set()
let axisX=0,axisZ=0,hero,health,day,night,stash,saved,vy,jumps,invul,nextMessage,goal
const pos=player.position,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
function tell(msg){$('toast').textContent=msg;nextMessage=elapsed+2.35}
function unlock(n){unlocked=Math.max(n,unlocked);try{localStorage.catpocalypseCats=unlocked}catch{}}
function modal(title,msg,button,action,back=true){
 $('modal').hidden=false;$('modal').querySelector('h2').textContent=title
 $('info').innerHTML=msg;$('ok').textContent=button;$('home').hidden=!back
 $('ok').onclick=()=>{$('modal').hidden=true;action()}
}
function showMenu(){
 mode='menu';$('menu').hidden=$('shade').hidden=false
 $('hud').hidden=$('pause').hidden=$('modal').hidden=true
 pick(chosen);clearInput()
}
$('home').onclick=showMenu
$('help').onclick=()=>modal('Как играть','<b>WASD / стрелки</b> для движения, <b>пробел</b> для прыжка, <b>Esc</b> для паузы. На телефоне используй стик и кнопку ↑.<br><br>Банка корма позволяет спасти одного кота. Просто подойди, и он поселится в лагере. Следи за стрелкой.<br><br>Ночью вернись на ковёр под гирляндой. На каждую ночь нужна одна банка для защиты. Можно и убегать до рассвета. С ящиков прыгай на крыши.','Понятно',()=>{},false)
function start(){
 $('menu').hidden=$('shade').hidden=true;$('hud').hidden=$('pause').hidden=false
 protectedCamp=false;mode='run';timer=elapsed=invul=vy=jumps=stash=saved=0;night=false;day=1;health=chosen===2?5:3
 player.clear();hero=cat(player,chosen);hero.obj.scale.setScalar(.94);pos.set(0,0,-1.2);player.rotation.y=0
 cats.forEach((c,i)=>{c.saved=false;c.a.obj.position.set(c.x,0,c.z);c.marker.visible=true;shelter[i].visible=false})
 monsters.forEach(m=>m.obj.visible=false);food.forEach(f=>f.visible=true)
 clearInput();tell('Подойди к красной банке');tone(350,.35,890)
}
$('start').onclick=start
function pause(){
 if(mode!=='run')return
 mode='paused';clearInput();modal('Пауза','День '+day+' · Спасено котов: '+saved+'/4<br>Движение — WASD или стрелки. Прыжок — пробел.','Продолжить',()=>mode='run')
}
$('pause').onclick=pause
function end(win){
 mode='end';clearInput()
 if(win)unlock(5)
 tone(win?523:196,.8,win?1046:58)
 modal(win?'Все дома!':'Забег окончен',win?'Четыре котика в безопасности. Снежный барс Мэй теперь доступен в меню.':'Спасено котов: '+saved+'/4. Ночей пережито: '+(day-1)+'.<br>Оставляй банку корма на ночную защиту.',win?'В меню':'Ещё раз',win?showMenu:start,!win)
}
function jump(){if(mode==='run'&&jumps<([3,4].includes(chosen)?2:1)){vy=9.6;jumps++;tone(255,.22,689)}}
function clearInput(){keys.clear();axisX=axisZ=0;$('stick').firstChild.style.transform=''}
addEventListener('keydown',e=>{
 if(e.code==='Escape'){if(mode==='paused')$('ok').click();else pause();return}
 if(mode!=='run')return
 keys.add(e.code)
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)jump()}
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
const stick=$('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{
 if(!stick.hasPointerCapture(e.pointerId))return
 const b=stick.getBoundingClientRect(),x=e.clientX-b.left-56,y=e.clientY-b.top-56,d=Math.max(39,Math.hypot(x,y))
 axisX=x/d;axisZ=y/d;stick.firstChild.style.transform='translate('+axisX*39+'px,'+axisZ*39+'px)'
}
stick.onlostpointercapture=clearInput
$('jump').onpointerdown=jump

const inCamp=p=>Math.abs(p.x)<2.5&&Math.abs(p.z-2.55)<1.45
const camp={x:0,z:2.55}

const light=new T.PointLight(0xffc899,0,4)
game.add(light)
const shield=new T.Mesh(new T.RingGeometry(2.14,2.2,64),new T.MeshBasicMaterial({color:0x79ffea,side:T.DoubleSide}))
shield.rotation.x=-Math.PI/2;shield.scale.set(1.37,.91,1);shield.position.set(0,.14,2.55);game.add(shield)
let protectedCamp=false
function inside(o,p){return Math.abs(o.x-p.x)<o.w/2+.24&&Math.abs(o.z-p.z)<o.d/2+.24}
function move(p,x,z){
 for(const axis of ['x','z']){
 const old=p[axis]
 p[axis]=clamp(old+(axis==='x'?x:z),-21.38,21.38)
 if(obs.some(o=>inside(o,p)&&p.y<o.h-.015))p[axis]=old
 }
}
function cycle(){
 timer=0;night=!night;protectedCamp=false
 if(night){
 tone(205,.9,67,'triangle',.17)
 tell(stash?'Ночь! Возвращайся к гирлянде':'Ночь! Для защиты нужна банка')
 monsters.forEach((m,i)=>{
 m.obj.visible=i<Math.min(14,4+day*2)
 const angle=i*2.4
 m.obj.position.set(Math.sin(angle)*20,0,Math.cos(angle)*20)
 if(obs.some(o=>inside(o,m.obj.position))||dist(m.obj.position,pos)<6)m.obj.position.set(i%2?-20:20,0,i%3?-5:5)
 })
 }else{
 day++;monsters.forEach(m=>m.obj.visible=false)
 if(day>=4&&saved===4){end(true);return}
 food.forEach(f=>f.visible=true)
 health=Math.min(health+1,chosen===2?5:3)
 tell('Рассвет! Корм снова на улицах');tone(463,.42,832)
 }
}
function step(dt){
 timer+=dt;elapsed+=dt
 if(timer>=(night?18:38)){cycle();if(mode!=='run')return}
 const right=axisX+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
 const down=axisZ+Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'))
 const x=right*.96+down*.28,z=down*.96-right*.28
 const len=Math.hypot(x,z),speed=(chosen===0||chosen===4?6.6:5.5)*dt/Math.max(1,len)
 if(len>.05)player.rotation.y=Math.atan2(x,z)
 move(pos,x*speed,z*speed)
 let floor=0
 for(const o of obs){
 if(inside(o,pos))floor=Math.max(floor,o.h)
 if(o.hide)o.hide.visible=!(Math.abs(o.x-pos.x-.292*(o.z-pos.z))<4&&o.z>pos.z&&o.z-pos.z<8&&pos.y<o.h-.05)
 }
 vy-=19*dt;pos.y+=vy*dt
 if(pos.y<=floor){pos.y=floor;vy=jumps=0}
 else if(!jumps)jumps=1
 animateCat(hero,elapsed,Math.min(1,len),jumps>0)
 invul-=dt;hero.obj.visible=invul<0||elapsed%0.18<.12
 for(const [i,f] of food.entries()){
 if(!f.visible)continue
 f.position.y=.54+.089*Math.sin(i+elapsed*3)
 if(pos.y<1.6&&dist(pos,f.position)<1.17){stash++;f.visible=false;tone(700,.21,1310);tell('+1 банка корма')}
 }
 cats.forEach((c,i)=>{
 animateCat(c.a,elapsed+i)
 c.marker.position.y=2+.09*Math.sin(elapsed*3+i)
 if(c.saved||dist(c,pos)>1.35||pos.y>1.3)return
 if(stash<1){if(elapsed>nextMessage)tell('Котику нужна банка корма');return}
 stash--;c.saved=true;c.marker.visible=false
 const x=-1.72+saved*1.15
 c.a.obj.position.set(x,.12,2.38);shelter[saved].visible=true;saved++
 unlock(Math.min(4,1+saved));tone(870,.45,420,'triangle',.18)
 tell(names[i+1]+' теперь в лагере!')
 })
 if(saved===4&&day>=4){end(true);return}
 if(night&&!protectedCamp&&inCamp(pos)&&stash>0){
 stash--;protectedCamp=true;shieldMessage();tone(428,.45,920)
 }
 if(night)for(const [i,m] of monsters.entries()){
 if(!m.obj.visible)continue
 const p=m.obj.position,d=dist(p,pos),flee=protectedCamp&&dist(p,camp)<4
 let a=flee?Math.atan2(p.x,p.z-2.55):Math.atan2(pos.x-p.x,pos.z-p.z)
 if(chosen===1&&d>6&&!flee)a=elapsed*.45+i
 const s=Math.min(4.4,1.66+.34*day+i%3*.15)*dt
 const xx=p.x,zz=p.z
 move(p,Math.sin(a)*s,Math.cos(a)*s)
 if(xx===p.x&&zz===p.z)move(p,Math.cos(a)*s,-Math.sin(a)*s)
 m.obj.rotation.y=a;m.body.rotation.z=Math.sin(i+elapsed*6)*.12
 m.legs[0].rotation.x=Math.sin(elapsed*7)*.5;m.legs[1].rotation.x=-m.legs[0].rotation.x
 if(d<1.02&&pos.y<1.32&&!(protectedCamp&&inCamp(pos))&&invul<0){
 health--;invul=2;tone(140,.33,49,'sawtooth');tell('Скорее на крышу!')
 if(!health){end(false);return}
 }
 }
 const dark=night?Math.min(1,(timer+2)/2,(18-timer)/2):clamp((timer-34)/4,0,1)
 sky.intensity=1.75-dark*1.13;sun.intensity=2.1-dark*1.8
 sky.color.setRGB(1-.65*dark,.9-.4*dark,1);sun.color.setRGB(1-.55*dark,.77-.24*dark,.5+dark*.5)
 light.position.copy(pos);light.position.y+=2.35;light.intensity=dark*4;shield.visible=protectedCamp;rain.visible=night
 if(night){
 rain.position.set(pos.x,0,pos.z)
 for(let i=1;i<drops.length;i+=6){drops[i]=(drops[i]+15-dt*10)%15;drops[i+2]=drops[i-1]+.065;drops[i+3]=drops[i]+.37;drops[i+4]=drops[i+1]}
 rain.geometry.attributes.position.needsUpdate=true
 }
 const tx=clamp(pos.x,-18,18),tz=clamp(pos.z,-18,18)
 cam.position.set(tx+5.6,19+pos.y*.5,tz+19.2);cam.lookAt(tx,pos.y*.5,tz)
 sun.target.position.copy(pos);sun.position.set(pos.x-7,12,pos.z+6)
 if(elapsed>nextMessage&&$('toast').textContent)$('toast').textContent=''
 $('hp').textContent='♥'.repeat(health)
 $('stats').textContent='🥫 '+stash+'　🐱 '+saved+'/4'
 $('clock').textContent=(night?'☾ Ночь ':'☀ День ')+day+' · '+Math.ceil((night?18:38)-timer)+'с'
 const need=stash===0&&(night?!protectedCamp:saved<4||food.some(f=>f.visible)),targets=need?food.filter(f=>f.visible).map(f=>f.position):night||saved===4?[camp]:cats.filter(c=>!c.saved)
 goal=targets.sort((a,b)=>dist(pos,a)-dist(pos,b))[0]
 const msg=night&&protectedCamp&&inCamp(pos)?'Лагерь защищён до утра':need?'Найди корм':night?'Вернись на ковёр':saved===4?'Переживи три ночи':'Накорми котика'
 $('mission').textContent=msg
 const pin=$('pin')
 pin.hidden=!goal||dist(pos,goal)<3.05||(saved===4&&!night)
 if(!pin.hidden){
 const dx=goal.x-pos.x,dz=goal.z-pos.z
 const a=Math.atan2((dz*.96+dx*.28)*.69,dx*.96-dz*.28)
 const center=new T.Vector3(pos.x,pos.y+1,pos.z).project(cam)
 const r=Math.min(innerHeight,innerWidth)*.135
 pin.style.left=((center.x+1)*innerWidth/2+Math.cos(a)*r)+'px'
 pin.style.top=((1-center.y)*innerHeight/2+Math.sin(a)*r)+'px'
 pin.style.rotate='none'
 if(!pin.firstChild)pin.innerHTML='<b>➤</b>';pin.firstChild.style.transform="rotate("+a+"rad)"
 }
}
function shieldMessage(){tell('−1 банка · Лагерь защищён')}
let last=performance.now()
function frame(now){
 const dt=Math.min(.09,(now-last)/1000);last=now
 if(mode==='menu'){
 const a=heroes[chosen];animateCat(a,now*.001)
 a.face.rotation.y=.18+Math.sin(now*.001)*.16
 renderer.render(menu,portrait)
 }else if(mode==='run'){
 const steps=Math.ceil(dt/.025)||1
 for(let i=0;i<steps&&mode==='run';i++)step(dt/steps)
 renderer.render(game,cam)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
