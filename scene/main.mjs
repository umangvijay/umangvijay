import * as T from 'three'
import {group,ball,box,cyl,mat,lit,ring,vec,person,random,shape,PI,min,max,sin,cos} from './model.mjs'
import {projects,gallery,island} from './work.mjs'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const cvs=$('#space'),modal=$('dialog'),links=all('nav a'),views=all('main section')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let paused=reduced.matches,view='',w,h,mobile,angle=0,turn=0,speed=0,pitch=0,mouse=0,drag
let t=0,then=0,index=1,hover=-1,active=0,stop=0,progress=0,arrive=false,manual=false
let renderer
try{
 renderer=new T.WebGLRenderer({canvas:cvs,antialias:true,alpha:true,powerPreference:'low-power'})
}catch{
 location.replace('./console.html'+(location.hash==='#projects'?'#work':location.hash))
 throw Error('WebGL unavailable')
}
const camera=new T.PerspectiveCamera(38,1,.08,110),world=new T.Scene()
const key=new T.DirectionalLight('#fff3e6',2.21),rim=new T.DirectionalLight('#6aeaff',3.45)
key.position.set(-3,6,5);rim.position.set(3,3,-4)
world.add(key,rim,new T.HemisphereLight('#fff6ff','#8da3f9',1.55))
const studio=group(world),hero=person(studio),exhibit=gallery(world),visitor=person(exhibit.root),map=island(world)
visitor.root.scale.setScalar(.46)
const mint=lit('#67ffed'),violet=lit('#879cff')
const disc=group(studio)
cyl(disc,mat('#152447',.3,.34),0,-.144,0,1.93,.189,1.865,96)
for(let [r,y,col,size] of [[1.898,-.154,mint,.013],[1.72,-.044,violet,.009],[2.12,-.17,lit('#30548b'),.006],[1.354,-.045,lit('#2b497d'),.008]])ring(disc,col,0,y,0,r,size).rotation.x=PI/2
const orbit=group(studio,0,1,-3.9)
for(let j=0;j<2;j++){
 const o=ring(orbit,new T.MeshBasicMaterial({color:0x89daff,transparent:true,opacity:.22}),0,0,0,3.04+j*.14,.004)
 o.rotation.x=1.29+j*.14
 o.renderOrder=-1
 const pivot=group(orbit);pivot.rotation.z=j?.38:-.38;pivot.add(o)
}
const colors=['#ffda55','#38efc8','#80c9ff','#71eeff','#ff6d48','#7b92ff']
const marks=colors.map((c,i)=>{
 const g=group(studio),icon=group(g,0,0,.103)
 box(g,mat('#243457',.34,.21),0,0,0,.725,.725,.187,.092)
 box(g,mat('#142341',.41,.17),0,0,.052,.687,.687,.09,.045)
 const m=lit(c)
 if(i===0)for(let s of [-1,1]){
  let a=group(icon);a.rotation.z=s===1?PI:0
  const color=s===-1?lit('#56adff'):m
  box(a,color,-.052,.148,0,.292,.163,.051,.026)
  box(a,color,-.18,.018,0,.113,.205,.054)
  box(a,color,-.01,.06,0,.21,.08,.05)
  ball(a,lit('#162b4c'),-.116,.166,.023,.023)
 }
 if(i===1){ring(icon,m,0,0,0,.215,.021);box(icon,m,0,0,0,.072,.329,.039).rotation.z=-.56}
 if(i===2)for(let j=-1;j<=1;j++)cyl(icon,m,0,j*.154,0,.185,.115).rotation.x=.29
 if(i===3){
  for(let j=0;j<3;j++){let p=group(icon);p.rotation.z=j*PI/3;ring(p,m,0,0,0,.254,.012).scale.y=.4}
  ball(icon,m,0,0,0,.052)
 }
 if(i===4){
  let d=box(icon,m,0,0,0,.359,.359,.039);d.rotation.z=PI/4
  let k=lit('#162344')
  for(let [x,y] of [[0,.087],[0,-.122],[.112,-.018]])ball(icon,k,x,y,.026,.034)
  box(icon,k,0,-.01,.028,.036,.228,.01)
  box(icon,k,.028,.049,.028,.037,.236,.01).rotation.z=.797
 }
 if(i===5)for(let j=-1;j<2;j++)ball(icon,m,j*.112,j?0:.064,0,.121)
 return g
})
const rand=random(108),pts=new T.BufferGeometry(),dust=[]
for(let j=0;j<950;j++)dust.push(rand()*46-23,rand()*26-9,-rand()*19-2)
pts.setAttribute('position',new T.Float32BufferAttribute(dust,3))
const stars=new T.Points(pts,new T.PointsMaterial({size:.024,color:'#93cce9',opacity:.55,transparent:true,depthWrite:false}))
world.add(stars)
const info=['I use Python to plan agent runs, score search results and build offline experiments.','I expose agent tools through APIs and stream events as each step runs.','I use SQLite to compare ranked documents against known relevant sources.','I build interfaces for inspecting tool calls and approving the next action.','I version experiments and share reproducible examples on GitHub.','I package Python services for serverless deployment on Google Cloud.']
function skill(i){
 active=i;$('#skill').textContent=info[i]
 all('.skills button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
}
all('.skills button').forEach((b,i)=>{b.style.setProperty('--dot',colors[i]);b.onclick=()=>skill(i)})
skill(0)
const stories=[
 ['Building agents','From Jaipur, I built SANDTABLE for a Google hackathon to explore how agents share work and wait for dependencies.','Explore the gallery','#projects'],
 ['Following the evidence','I built Retrieval Check to spot repeated results and missing sources. Try changing one result in a three-document ranking.','Try the experiment ↗','console.html#lab'],
 ['Cloud and data','I hold two Google Cloud certifications and three Microsoft certifications covering cloud engineering, AI and data.','View my credentials ↗','console.html#skills']
]
function story(i){
 stop=i;const [title,text,label,url]=stories[i]
 $('article').innerHTML='<h3>'+title+'</h3><p>'+text+'</p><a href="'+url+'">'+label+'</a>'
 all('#stops button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})
}
all('#stops button').forEach((b,i)=>b.onclick=()=>story(i));story(0)
function details(){
 const p=projects[index]
 $('#kind').textContent=p.kind.toUpperCase()
 $('#workName').textContent=p.name
 $('#desc').textContent=p.desc;$('#tech').textContent=p.tech
 $('#demo').href=p.link.startsWith('https')?p.link:index===2?'console.html#lab':'https://umangvijay.github.io/ml-Projects/showcase/'+p.link
 $('#demo').textContent=p.try+' ↗'
 $('#code').href='https://github.com/umangvijay/'+p.repo
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}}
function choose(i,open=false){
 index=(i+6)%6;arrive=open;manual=false
 $('#open').textContent=projects[index].name+' ↗'
 if(open&&paused){arrive=false;details()}
}
choose(1)
$('#open').onclick=details
$('#back').onclick=()=>choose(index-1)
$('#forward').onclick=()=>choose(index+1)
const cameraPos=vec(),target=vec(),aim=vec()
let focusX=.5,focusY=.5,dx=.5,dy=.5
function frame(){
 const project=view==='projects',journey=view==='journey',skills=view==='skills',contact=view==='contact'
 let dist=contact?8.35:9.96,center=contact?2.49:1.81
 let area=mobile?max(140,$('#'+view).getBoundingClientRect().top-64):h*.8
 dx=mobile||project?.5:skills?.285:.716;dy=mobile&&!project?(62+area/2)/h:.5
 if(project){
  const x=mobile?exhibit.panels[index].card.position.x*.94:0
  cameraPos.set(x,2.05,mobile?max(6.8,8.9*h/w-8):max(8.3,23.3*h/w-7))
  target.set(x,3.48,-8);dy=mobile?.403:.446
 }else if(journey){
  const z=max(16.3,17.7*h/(mobile?w:w*.47),mobile?12.5*h/area:0)
  cameraPos.set(0,.424*z,z);target.set(0,1.03,0)
 }else{
  dist=max(dist,mobile?7.66*h/w:15.1*h/w,mobile?8.01*h/area:0)
  cameraPos.set(0,center+.24*dist,dist);target.set(0,center,0)
 }
}
function resize(){
 w=innerWidth;h=innerHeight;mobile=w<=760
 renderer.setPixelRatio(min(devicePixelRatio,mobile?1.65:1.6));renderer.setSize(w,h,false)
 frame()
}
function route(){
 if(['#work','#lab','#about'].includes(location.hash)){location.replace('console.html'+location.hash);return}
 view=views.find(a=>'#'+a.id===location.hash)?.id||'home'
 document.body.dataset.view=view
 views.forEach(a=>a.hidden=a.id!==view)
 links.forEach(a=>{if(a.hash==='#'+view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 studio.visible=!['projects','journey'].includes(view);map.root.visible=view==='journey';exhibit.root.visible=view==='projects'
 $('#next').textContent=view==='contact'?'Back to top ↑':view==='projects'?'My journey ↓':'Scroll to explore ↓'
 angle=turn=0;pitch=0;progress=paused?1:0;drag=null;hover=-1;arrive=false
 if(modal.open)modal.close()
 resize()
 if(!studio.visible||!then){focusX=dx;focusY=dy;camera.position.copy(cameraPos);aim.copy(target)}
}
function go(d){location.hash=views[(views.findIndex(a=>a.id===view)+d+5)%5].id}
$('#next').onclick=()=>go(1)
function motion(){
 $('#motion').setAttribute('aria-label',paused?'Play animation':'Pause animation')
 $('#motion').textContent=paused?'▷':'Ⅱ'
 $('#motion').setAttribute('aria-pressed',String(paused))
}
motion();$('#motion').onclick=()=>{paused=!paused;motion()}
addEventListener('hashchange',route);addEventListener('resize',resize);route()
document.fonts.ready.then(frame)
let lastWheel=0
addEventListener('wheel',e=>{
 if(modal.open||e.ctrlKey||Math.abs(e.deltaY)<12||e.target.closest('section')?.scrollHeight>h*.7)return
 let now=performance.now()
 if(now-lastWheel>750&&!(view==='home'&&e.deltaY<0||view==='contact'&&e.deltaY>0)){go(Math.sign(e.deltaY));lastWheel=now}
},{passive:true})
const keys=new Set()
addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(view==='projects'){
  if(['a','s','d','w'].includes(e.key.toLowerCase())){keys.add(e.key.toLowerCase());manual=true;arrive=false;return}
  if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();choose(index+({ArrowLeft:-1,ArrowRight:1,ArrowDown:3,ArrowUp:-3}[e.key]));return}
  if(e.key==='Enter'&&e.target===document.body){details();return}
 }
 if(e.key==='ArrowDown'||e.key==='PageDown')go(1)
 if(e.key==='ArrowUp'||e.key==='PageUp')go(-1)
 if(e.key==='Escape')location.hash='home'
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>keys.clear())
const ray=new T.Raycaster()
function pick(e){
 ray.setFromCamera({x:2*e.clientX/w-1,y:1-2*e.clientY/h},camera)
 if(view==='projects')return ray.intersectObjects(exhibit.panels.map(p=>p.poster))[0]?.object.userData.index??-1
 if(studio.visible){let hit=ray.intersectObjects([...marks.filter(m=>m.visible),hero.head])[0]?.object;while(hit&&!marks.includes(hit))hit=hit.parent;return marks.indexOf(hit)}
 return -1
}
cvs.onpointerdown=e=>{drag=[e.clientX,e.clientY,turn,pitch];cvs.setPointerCapture(e.pointerId)}
cvs.onpointermove=e=>{
 mouse=e.clientX/w-.5
 if(drag){turn=drag[2]+(e.clientX-drag[0])*.009;pitch=min(.31,max(-.31,drag[3]+(e.clientY-drag[1])*.003))}
 else {hover=pick(e);cvs.style.cursor=hover>=0?'pointer':'grab'}
}
cvs.onpointerleave=()=>{hover=-1;mouse=0}
cvs.onpointercancel=()=>drag=null
cvs.onpointerup=e=>{
 if(!drag)return
 let x=e.clientX-drag[0],y=e.clientY-drag[1];drag=null
 if(Math.abs(y)>58&&Math.abs(y)>Math.abs(x)){go(y<0?1:-1);pitch=0;return}
 if(view==='projects'&&Math.abs(x)>38){choose(index+(x<0?1:-1));return}
 if(Math.hypot(x,y)>10)return
 const hit=pick(e)
 if(hit>=0){
  if(view==='projects')choose(hit,true)
  else {skill(hit);location.hash='skills'}
 }else if(view==='journey')story((stop+1)%3)
}
function shadow(parent,width,height){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),r=ctx.createRadialGradient(64,64,1,64,64,64)
 r.addColorStop(0,'#020411dc');r.addColorStop(1,'#02041100')
 ctx.fillStyle=r;ctx.fillRect(0,0,128,128)
 const mesh=shape(parent,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}),0,0,0)
 mesh.rotation.x=-PI/2;return mesh
}
const floorShadow=shadow(exhibit.root,2.2,1.05)
shadow(disc,3.42,3.22).position.y=-.038
const goal=vec(),pos=visitor.root.position
function walk(dt){
 if(manual){
  let x=Number(keys.has('d'))-Number(keys.has('a')),z=Number(keys.has('s'))-Number(keys.has('w'))
  goal.set(x,0,z).normalize().multiplyScalar(4*dt).add(pos)
  goal.x=min(4.55,max(-4.55,goal.x));goal.z=min(1.1,max(-5.8,goal.z))
  let j=(goal.x<-1.7?0:goal.x>1.7?2:1)+(index>2?3:0)
  if(j!==index){index=j;$('#open').textContent=projects[index].name+' ↗'}
 }else{
  const p=exhibit.panels[index]
  goal.set((mobile?8.4:5.7)*sin(p.a),0,arrive?-5.6:-3.72)
 }
 let d=goal.distanceTo(pos),run=d>.005
 if(run){
  visitor.root.rotation.y=Math.atan2(goal.x-pos.x,goal.z-pos.z)
  pos.lerp(goal,paused?1:min(1,6.7*dt/d))
 }else{
  visitor.root.rotation.y=PI-exhibit.panels[index].a*.57
  if(arrive){arrive=false;details()}
 }
 floorShadow.position.set(pos.x,.009,pos.z)
 visitor.pose('walk',t,run&&!paused?1:0)
 exhibit.panels.forEach(({edge,card},i)=>{
  edge.material.color.set(i===hover?'#ffe789':index===i?'#67ffdd':'#4260b3')
  card.scale.setScalar(i===hover&&!paused?1.034:1)
 })
 frame()
}
function loop(ms){
 requestAnimationFrame(loop)
 if(document.hidden||modal.open||ms-then<(paused?65:mobile?30:19))return
 let dt=min(.06,(ms-then)*.001);then=ms
 if(!paused)t+=dt
 progress=paused?1:min(progress+dt*1.6,1)
 const smooth=paused?1:1-Math.exp(-dt*7.5)
 focusX+=(dx-focusX)*smooth;focusY+=(dy-focusY)*smooth
 angle+=(turn-angle)*smooth
 camera.position.lerp(cameraPos,smooth);aim.lerp(target,smooth)
 camera.lookAt(aim)
 camera.setViewOffset(w,h,w*(.5-focusX),h*(.5-focusY),w,h)
 camera.zoom=1-.103*(1-progress)**3;camera.updateProjectionMatrix()
 if(studio.visible){
  const contact=view==='contact',skills=view==='skills'
  const yaw=skills?.6:contact?-.24:-.626
  hero.root.rotation.y+=(yaw+angle+.091*sin(.84*t)-hero.root.rotation.y)*smooth
  hero.root.rotation.x=pitch*.41
  hero.pose(contact?'wave':'sit',t,0,mouse*.27-yaw*.47)
  disc.visible=orbit.visible=!contact
  orbit.rotation.y=.08*sin(t*.4)
  studio.position.y=.055*sin(1.41*t)
  marks.forEach((m,i)=>{
   const a=i*PI/3+t*.155
   m.visible=!contact&&(skills||[0,3,4].includes(i))
   let coords=i===0?[-1.655,3.28,.25]:i===3?[1.72,2.68,.5]:[1.39,.943,1.19]
   let [x,y,z]=skills?[sin(a)*2,2+cos(a)*1.84,-1.3+.42*sin(a*2)]:coords
   m.position.set(x,y+.116*sin(1.34*t+i*2),z)
   m.rotation.set(-.08+.176*sin(t+i),-.26*x,.14*sin(i+t*.76)+.12*x)
   m.scale.setScalar((i===hover||skills&&i===active?1.19:1)*(skills?.92:1))
  })
 }else if(map.root.visible){
  map.path.rotation.y=t*.264
  map.root.rotation.y+=(angle-stop*2.08+.25*sin(t*.26)-map.root.rotation.y)*smooth
  map.root.rotation.x=.061+pitch;map.root.position.y=.08*sin(1.4*t)
 }else walk(dt)
 stars.rotation.y=.041*sin(t*.13)
 renderer.render(world,camera)
 $('#loading').hidden=true
}
requestAnimationFrame(loop)
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
const tick=()=>$('time').textContent=clock.format(new Date())+' IST'
tick();setInterval(tick,15000)
