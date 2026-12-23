// Orthographic mesh renderer. The same vertices drive picking and OBJ export.
const $=id=>document.getElementById(id)
const canvas=$('scene'), ctx=canvas.getContext('2d'), tip=$('tip')
const colors=['#ff765d','#ffd48a','#5ed9bc','#68b7ff','#b69bff','#8996ad']
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const modes=['activity','stats','languages','portrait']
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
let d,portrait,mode,models=[],hit=[],yaw,pitch,zoom,focus,drag,playing=!reduced.matches
let start=0,last=0,clock=0,dirty=true,hover=null
const faces=[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]]
const tone=(hex,k)=>'rgb('+hex.slice(1).match(/../g).map(v=>Math.min(255,Math.round(parseInt(v,16)*k))).join(',')+')'
function mesh(vertices,polys,color,name,tag){
  const sides=polys.map(f=>{
    const [a,b,c]=f.map(i=>vertices[i])
    const [i,j,k]=b.map((n,h)=>n-a[h]), [l,m,n]=c.map((n,h)=>n-a[h])
    const u=j*n-k*m,v=k*l-i*n,w=i*m-j*l
    const light=.72+.45*(-.41*u+.83*v+.4*w)/Math.hypot(u,v,w)
    return [f,tone(color,light),tone(color,light*1.28)]
  })
  const center=[0,1,2].map(i=>vertices.reduce((t,p)=>t+p[i],0)/vertices.length)
  models.push({vertices,sides,center,color,name,tag})
}
function box(x,y,z,w,h,b,color,name,tag){
  const a=x-w/2,c=x+w/2,e=z-b/2,f=z+b/2,t=y+h
  mesh([[a,y,e],[c,y,e],[c,t,e],[a,t,e],[a,y,f],[c,y,f],[c,t,f],[a,t,f]],faces,color,name,tag)
}
function ring(a,b,h,color,name,tag){
  const count=Math.max(4,Math.ceil((b-a)*32)),m=(a+b)/2
  const p=(a,r,y)=>[r*Math.cos(a)+.53*Math.cos(m),y,r*Math.sin(a)+.53*Math.sin(m)]
  for(let i=0;i<count;i++){
    const t=a+(b-a)*i/count,v=a+(b-a)*(i+1)/count
    const verts=[p(t,6,0),p(t,12,0),p(t,12,h),p(t,6,h),p(v,6,0),p(v,12,0),p(v,12,h),p(v,6,h)]
    mesh(verts,faces.filter((f,j)=> (j!==0||i===count-1)&&(j!==1||i===0)),color,name,tag)
  }
}
const niceDate=date=>new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
function info(kicker,title,rows,detail){
  $('kicker').textContent=kicker
  $('headline').textContent=title
  $('rows').replaceChildren()
  for(const [title,value,color] of rows){
    const row=document.createElement('div'),name=document.createElement('span'),val=document.createElement('span')
    row.className='row'
    if(color){const swatch=document.createElement('i');swatch.style.background=color;name.append(swatch)}
    name.append(title);val.className='value';val.textContent=value
    row.append(name,val);$('rows').append(row)
  }
  $('detail').textContent=detail
}
function setup(id){
  if(!d||!portrait)return
  mode=modes.includes(id)?id:'activity'
  for(const b of document.querySelectorAll('[data-id]'))b.setAttribute('aria-pressed',b.dataset.id===mode)
  models=[];hover=null;tip.hidden=true
  if(mode==='activity'){
    const first=new Date(d.days[0][0]).getUTCDay()
    const peak=d.days.reduce((a,b)=>a[1]>b[1]?a:b)
    const small=canvas.clientWidth<550
    d.days.forEach(([date,n],i)=>{
      const col=Math.floor((first+i)/7),row=(first+i)%7
      const x=small?col%27-13:col-26,z=small?row+(col<27?-8:1):(row-3)*1.58
      const ratio=Math.log1p(n)/Math.log1p(Math.max(peak[1],1))
      const h=n?.7+(small?6:10)*ratio:.23
      const c=n?['#c74c42','#ff7151','#ff9c64','#ffe099'][Math.min(3,Math.floor(4*ratio))]:'#37465f'
      box(x,0,z,.88,h,small?.88:1.39,c,niceDate(date)+' · '+n+' contribution'+(n===1?'':'s'),i)
    })
    info('Contribution history',d.total.toLocaleString()+' contributions',[['Active days',d.active],['Best streak',d.best+' days'],['Busiest day',niceDate(peak[0])],['Peak activity',peak[1]]],
      niceDate(d.days[0][0])+' – '+niceDate(d.days.at(-1)[0])+'. Each block is a day. Height uses a logarithmic scale so smaller contributions stay visible.')
  }else if(mode==='stats'){
    const rows=[['Public repositories',d.repos],['Stars received',d.stars],['Forks received',d.forks],['Followers',d.followers]]
    const scale=Math.log1p(Math.max(1,...rows.map(r=>r[1])))
    rows.forEach(([key,n],i)=>{
      const x=(i-1.5)*6
      box(x,-.6,0,5.2,.6,5.2,'#465471',key+' · '+n,i)
      if(n)box(x,0,0,4.2,11*Math.log1p(n)/scale,4.2,colors[i],key+' · '+n,i)
    })
    info('GitHub stats','Public profile',rows.map(([k,n],i)=>[k,n,colors[i]]),'Stars and forks are totals across my original public repositories. Column heights use a logarithmic scale.')
  }else if(mode==='languages'){
    let a=-.76
    const rows=d.languages.map(([name,bytes],i)=>{
      const f=bytes/d.bytes,b=a+f*Math.PI*2,gap=Math.min(.017,f*1.2)
      const percent=(f*100).toFixed(1)+'%'
      ring(a+gap,b-gap,3.4,colors[i],name+' · '+percent,i);a=b
      return [name,percent,colors[i]]
    })
    info('Code by language','Most used languages',rows,'GitHub counts bytes of code in my public repositories. Forks and this profile are excluded.')
  }else{
    const {palette,map}=portrait
    for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
      const k=parseInt(map[y][x],16)
      if(!Number.isFinite(k))continue
      const depth=2+Math.max(0,10-(x-44)**2*.012-(y-35)**2*.006)+k*.15
      box((x-44)/2,20-y/2,depth/2,.48,.48,depth,palette[k],'Umang Vijay',k)
    }
    info('Voxel portrait','Umang Vijay',[['Location','Jaipur, India'],['Voxels',models.length],['Palette',portrait.palette.length+' shades']],'I build Python tools for AI agents and evaluate how search systems rank sources. This relief uses the pixels in my GitHub portrait.')
  }
  reset()
}
function reset(){
  ;[yaw,pitch,focus]=({activity:[.21,.73,3.3],stats:[.34,.46,5],languages:[-.56,.72,1.7],portrait:[-.18,.04,0]})[mode]
  zoom=1;dirty=true;start=performance.now();clock=0;tip.hidden=true;hover=null
}
function render(now){
  const width=canvas.clientWidth,height=canvas.clientHeight,ratio=Math.min(2,devicePixelRatio)
  if(!width||!height)return
  if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio)
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height)
  const ang=yaw+.18*Math.sin(clock/3200)
  const c=Math.cos(ang),s=Math.sin(ang),e=Math.cos(pitch),f=Math.sin(pitch)
  const span={activity:width<550?[33,28]:[58,35],stats:[29,22],languages:[34,29],portrait:[54,50]}[mode]
  const scale=Math.min(width/span[0],(height-36)/span[1])*zoom
  const px=width/2,py=height/2-13
  const depth=([x,y,z])=>e*(z*c+x*s)+(mode==='portrait'?y*f:0)
  for(const m of models)m.order=depth(m.center)
  models.sort((a,b)=>a.order-b.order)
  hit=[]
  for(const m of models){
    const intro=reduced.matches||!playing?1:1-Math.pow(1-clamp((now-start-(mode==='activity'?m.tag*1.55:m.tag*40))/720,0,1),3)
    const verts=m.vertices.map(([x,y,z])=>{
      if(mode==='portrait')z=z*intro-8
      else y*=intro
      return [px+scale*(x*c-z*s),py+scale*((s*x+c*z)*f-(y-focus)*e)]
    })
    for(const [face,base,lit] of m.sides){
      const a=verts[face[0]],b=verts[face[1]],v=verts[face[2]]
      if((b[0]-a[0])*(v[1]-a[1])>=(v[0]-a[0])*(b[1]-a[1]))continue
      ctx.beginPath();ctx.moveTo(...a)
      for(let i=1;i<face.length;i++)ctx.lineTo(...verts[face[i]])
      ctx.closePath()
      ctx.fillStyle=m.tag===hover&&mode!=='portrait'?lit:base
      ctx.fill()
      if(mode==='languages'){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.7;ctx.stroke()}
      if(mode!=='portrait')hit.push([face.map(i=>verts[i]),m])
    }
  }
}
function frame(now){
  const elapsed=now-last
  if(d&&portrait&&(dirty||playing&&elapsed>32)){
    if(playing&&!drag&&hover===null)clock+=Math.min(66,elapsed)
    render(now);last=now;dirty=false
  }
  requestAnimationFrame(frame)
}
function pick(e){
  const x=e.offsetX,y=e.offsetY
  hover=null;tip.hidden=true;dirty=true
  for(let i=hit.length-1;i>=0;i--){
    const [p,m]=hit[i]
    if(!p.every(([a,b],j)=>{const [u,v]=p[(j+1)%p.length];return (u-a)*(y-b)-(v-b)*(x-a)<=0}))continue
    hover=m.tag;tip.textContent=m.name;tip.hidden=false
    tip.style.left=clamp(x+12,4,canvas.clientWidth-tip.offsetWidth-5)+'px'
    tip.style.top=Math.max(4,y-44)+'px'
    break
  }
}
function turn(x,y){
  yaw+=x;pitch=clamp(pitch+y,mode==='portrait'?-.75:.07,1.52)
  dirty=true;hover=null;tip.hidden=true
}
function magnify(k){zoom=clamp(zoom*k,.5,3.6);turn(0,0)}
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,moved:false}
}
canvas.onpointermove=e=>{
  if(!drag){if(e.pointerType==='mouse')pick(e);return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<3)return
  turn(-dx*.009,dy*.008);drag={x:e.clientX,y:e.clientY,moved:true}
}
canvas.onpointerup=e=>{if(drag&&!drag.moved)pick(e);drag=null}
canvas.onpointercancel=()=>{drag=null}
canvas.onpointerleave=()=>{tip.hidden=true;hover=null;dirty=true}
canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0018))},{passive:false})
canvas.onkeydown=e=>{
  const actions={ArrowLeft:()=>turn(.14,0),ArrowRight:()=>turn(-.14,0),ArrowUp:()=>turn(0,.1),ArrowDown:()=>turn(0,-.1),'+':()=>magnify(1.2),'-':()=>magnify(1/1.2),Home:reset}
  if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
}
$('plus').onclick=()=>magnify(1.2)
$('minus').onclick=()=>magnify(1/1.2)
$('reset').onclick=reset
function play(state){
  playing=state;dirty=true;start=-5000
  $('motion').textContent=playing?'Pause':'Play'
}
play(playing)
$('motion').onclick=()=>play(!playing)
reduced.onchange=()=>play(!reduced.matches)
$('export').onclick=()=>{
  if(!models.length)return
  const lines=['# Umang Vijay · GitHub in 3D','o '+mode]
  let offset=1
  for(const {vertices,sides,color} of models){
    const rgb=color.slice(1).match(/../g).map(c=>(parseInt(c,16)/255).toFixed(4)).join(' ')
    for(const p of vertices)lines.push('v '+p.map(v=>v.toFixed(5)).join(' ')+' '+rgb)
    for(const [f] of sides)lines.push('f '+f.map(i=>i+offset).join(' '))
    offset+=vertices.length
  }
  const a=document.createElement('a')
  a.download='umang-vijay-'+mode+'.obj'
  a.href=URL.createObjectURL(new Blob([lines.join('\n')+'\n'],{type:'text/plain'}))
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
for(const b of document.querySelectorAll('[data-id]'))b.onclick=()=>{location.hash=b.dataset.id}
window.onhashchange=()=>setup(location.hash.slice(1))
let narrow=canvas.clientWidth<550
new ResizeObserver(()=>{
  dirty=true
  if(narrow!==(canvas.clientWidth<550)){narrow=!narrow;if(mode==='activity')setup(mode)}
}).observe(canvas)
const json=async url=>{
  const r=await fetch(url,{cache:'no-cache'})
  if(!r.ok)throw Error('Data unavailable')
  return r.json()
}
async function load(){
  try{
    const url='https://raw.githubusercontent.com/umangvijay/umangvijay/profile-data/profile.json'
    const data=await json(url)
    portrait??=await json('./portrait.json')
    const first=!d
    if(!first&&d.updated===data.updated)return
    d=data
    $('when').textContent='Updated '+d.updated.replace('T',' ').replace('Z',' UTC')
    setup(location.hash.slice(1))
    if(first)requestAnimationFrame(frame)
  }catch{
    if(!d){
      $('when').replaceChildren('Unable to load the model. ')
      const retry=document.createElement('button')
      retry.textContent='Retry';retry.onclick=load;$('when').append(retry)
    }
  }
}
load()
setInterval(()=>{if(!document.hidden)load()},900000)
