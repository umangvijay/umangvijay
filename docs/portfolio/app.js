'use strict'
const $=id=>document.getElementById(id)
const all=s=>Array.from(document.querySelectorAll(s))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const root='https://github.com/umangvijay', demo='https://umangvijay.github.io/ml-Projects/showcase/'
const channels=['work','lab','about','skills','contact'], names=['Projects','Live lab','About me','Skills','Contact']
const page=$('page'), content=$('content'), knob=$('knob')
let selected=0,projectIndex=0,rot=0,sound=false,context,fromHome=false
const letters={
 U:['110000011','110000011','110000011','110000011','110000011','110000011','110000011','110000011','110000011','011111110','001111100'],
 M:['110000011','111000111','111101111','111111111','110111011','110010011','110000011','110000011','110000011','110000011','110000011'],
 A:['001111100','011111110','110000011','110000011','110000011','111111111','111111111','110000011','110000011','110000011','110000011'],
 N:['110000011','111000011','111100011','111100011','110110011','110111011','110011011','110001111','110001111','110000111','110000011'],
 G:['001111110','011111111','110000011','110000000','110000000','110011111','110011111','110000011','110000011','011111111','001111110'],
 V:['110000011','110000011','110000011','110000011','110000011','110000011','011000110','011000110','001101100','001111100','000111000'],
 I:['1111111','1111111','0011100','0011100','0011100','0011100','0011100','0011100','0011100','1111111','1111111'],
 J:['001111111','001111111','000001100','000001100','000001100','000001100','000001100','000001100','110001100','111111100','011111000'],
 Y:['110000011','110000011','110000011','011000110','011101110','001111100','000111000','000111000','000111000','000111000','000111000'],
 '.':['00','00','00','00','00','00','00','00','00','11','11']
}
function pixelWord(word,id){
 let paths='',offset=0
 for(const ch of word){
  letters[ch].forEach((row,y)=>{
   let d=''
   for(let x=0;x<row.length;x++)if(row[x]==='1')d+='M'+(x+offset)+' '+y+'h.969v.969h-.969Z'
   paths+='<path d="'+d+'" style="animation-delay:'+(offset*8+y*18+(id==='last'?160:0))+'ms"/>'
  })
  offset+=letters[ch][0].length+1
 }
 $(id).innerHTML='<svg viewBox="0 0 49 11" width="490" height="110" fill="currentColor" aria-hidden="true">'+paths+'</svg>'
}
pixelWord('UMANG','first');pixelWord('VIJAY.','last')
const zone=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
const tick=()=>$('time').textContent=zone.format(new Date())+' IST'
tick();setInterval(tick,1000)
function beep(frequency=420){
 if(!sound)return
 try{
   context??=new AudioContext()
   if(context.state==='suspended')context.resume()
   let tone=context.createOscillator(),volume=context.createGain(),t=context.currentTime
   tone.type='sine';tone.frequency.setValueAtTime(frequency,t);tone.frequency.exponentialRampToValueAtTime(frequency*.7,t+.095)
   volume.gain.setValueAtTime(.0001,t);volume.gain.exponentialRampToValueAtTime(.085,t+.005);volume.gain.exponentialRampToValueAtTime(.0001,t+.105)
   tone.connect(volume).connect(context.destination);tone.start(t);tone.stop(t+.11)
 }catch{sound=false}
}
$('sound').onclick=()=>{sound=!sound;beep(670);$('sound').setAttribute('aria-pressed',sound);$('sound').querySelector('b').textContent=sound?'on':'off'}
const trace=$('trace'),ctx=trace.getContext('2d'),{PI,sin,cos,exp}=Math
let last=0,pos=0,mx=0,my=0,refresh=true
function plot(time){
 requestAnimationFrame(plot)
 if(document.hidden||page.open||(!refresh&&(reduce.matches||time-last<38)))return
 if(!reduce.matches)pos+=Math.min(65,time-last)/1000
 last=time;refresh=false
 let t=pos
 ctx.clearRect(0,0,720,450)
 ctx.lineWidth=1.1;ctx.strokeStyle='#f8a66722'
 ctx.beginPath()
 for(let x=0;x<=720;x+=45){ctx.moveTo(x,0);ctx.lineTo(x,450)}
 for(let y=0;y<=450;y+=45){ctx.moveTo(0,y);ctx.lineTo(720,y)}
 ctx.stroke()
 ctx.strokeStyle='#ffbc7b6b';ctx.beginPath()
 for(let i=1;i<8;i++){ctx.moveTo(i*90-5,225);ctx.lineTo(i*90+5,225);ctx.moveTo(i*90,220);ctx.lineTo(i*90,230)}
 ctx.stroke()
 ctx.save();ctx.translate(360,224)
 ctx.lineJoin='round';ctx.lineWidth=1.8
 ctx.shadowColor='#ff641c';ctx.shadowBlur=5
 const line=(points,alpha=1,filled=false)=>{
   ctx.beginPath()
   for(let [x,y] of points)ctx.lineTo(x,y)
   ctx.strokeStyle='rgba(255,146,64,'+alpha+')';ctx.stroke()
   if(filled){ctx.lineTo(380,240);ctx.lineTo(-380,240);ctx.closePath();ctx.fillStyle='#211910';ctx.fill()}
 }
 if(selected===0){
  for(let j=0;j<32;j++){
   const z=j/31,arr=[]
   for(let i=0;i<=134;i++){
    let x=i/67-1
    const peak=(a,b,r,s)=>exp(-(((x-a)*r)**2+((z-b)*s)**2))
    let h=151*peak(.1+.1*sin(t*.72)+mx*.23,.41+my*.2,5.7,3.85)+88*peak(-.29,.37+.12*sin(t*.72),7,4.65)+68*peak(.53,.51,6,4)+37*peak(-.62,.48,8,5)
    h*=1+.078*sin(23*x+8*z+t)+.048*sin(x*55-z*9+t*.71)
    let y=-36+161*z-h+5*sin(x*11+z*4+t*.92)
    arr.push([x*(270+78*z),y])
   }
   line(arr,.55+.43*sin(z*PI))
  }
 }else{
  const pitch=.34+.18*cos(t*.58)+my*.55,yaw=t*.25+.24+mx*1.6
  const p=(x,y,z)=>{let X=x*cos(yaw)-z*sin(yaw),Z=x*sin(yaw)+z*cos(yaw);return [X*1.3,y*cos(pitch)+Z*sin(pitch)]}
  const sphere=(u,v)=>p(136*sin(u)*cos(v),136*cos(u),136*sin(u)*sin(v))
  const torus=(u,v)=>p((108+45*cos(v))*cos(u),45*sin(v)+24*cos(3*u+t),(108+45*cos(v))*sin(u))
  const cube=(u,v)=>p(117*Math.tanh(2*sin(u)*cos(v)),112*Math.tanh(2*cos(u)),117*Math.tanh(2*sin(u)*sin(v)))
  const curve=(u,v)=>p((105+13*sin(5*u+v))*cos(u),70*sin(u*2)+40*sin(v),120*sin(u)+38*cos(v))
  const surface=[null,torus,sphere,cube,curve][selected]
  for(let i=0;i<=20;i++)line(Array.from({length:71},(_,j)=>surface((selected===1||selected===4?2:1)*PI*j/70,i*PI/10)),.77)
  for(let i=0;i<=14;i++)line(Array.from({length:71},(_,j)=>surface((selected===1||selected===4?2:1)*PI*i/14,j*PI/35)),.5)
 }
 ctx.restore()
}
requestAnimationFrame(plot)
function select(i,notify=true){
 selected=(i+5)%5;refresh=true
 $('selection').textContent=names[selected]
 $('chan').textContent='CH.0'+(selected+1)
 knob.style.setProperty('--a',(-132+66*selected)+'deg')
 knob.setAttribute('aria-valuenow',selected+1);knob.setAttribute('aria-valuetext',names[selected])
 all('.keyset button').forEach((b,j)=>b.classList.toggle('on',selected===j))
 if(notify)beep(360+selected*72)
}
function flash(id){$(id).classList.add('down');setTimeout(()=>$(id).classList.remove('down'),150)}
function step(dir){select(selected+dir);flash(dir>0?'next':'prev')}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
let hold
knob.onpointerdown=e=>{e.preventDefault();knob.focus({preventScroll:true});knob.setPointerCapture(e.pointerId);hold={x:e.clientX,y:e.clientY,i:selected,moved:false}}
knob.onpointermove=e=>{
 if(!hold)return
 const dx=e.clientX-hold.x,dy=e.clientY-hold.y
 if(Math.hypot(dx,dy)<5&&!hold.moved)return
 hold.moved=true
 const r=knob.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.5
 const i=Math.hypot(x,y)<r.width*.16?hold.i+Math.round((dx-dy)/24):Math.round(Math.atan2(x,-y)*180/PI/66)+2
 const s=Math.min(4,Math.max(0,i))
 if(s!==selected)select(s)
}
knob.onpointerup=()=>{if(hold&&!hold.moved)step(1);hold=null}
knob.onpointercancel=()=>hold=null
knob.addEventListener('wheel',e=>{e.preventDefault();if(Date.now()-rot>230){step(e.deltaY>0?1:-1);rot=Date.now()}},{passive:false})
const rig=document.querySelector('.rig')
rig.onpointermove=e=>{
 if(reduce.matches||hold||e.pointerType!=='mouse')return
 const r=rig.getBoundingClientRect()
 mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5
 $('synth').style.setProperty('--ty',mx*9+'deg');$('synth').style.setProperty('--tx',-my*8+'deg')
}
rig.onpointerleave=()=>{mx=my=0;$('synth').removeAttribute('style')}
select(0,false)
const projects=[
 {name:'SANDTABLE',kind:'Agent orchestration',tech:'Python · FastAPI · MCP',repo:'SANDTABLE-Formally-AgentOS-Google-Devpost',link:'agentos/',try:'Try the scheduler',desc:'A workflow planner that turns one goal into tasks. Independent tasks can run together. Each dependent task waits for the inputs it needs.',note:'I built this for a Google hackathon under the name AgentOS. The scheduling demo shows what happens to a recurring task when clocks change.',steps:['Plan the run','Fetch orders','Check inventory','Summarize'],go:'Run example'},
 {name:'ASTRAEA',kind:'Human review',tech:'Python · FastAPI · Event streams',repo:'ASTRAEA-formally-PUNARVASU',link:'astraea/',try:'Try SQL scoring',desc:'A console for following a live agent run, reviewing a proposed action and resuming work from recorded events.',note:'The SQL calculator is a separate teaching demo. It shows how changing one training reward affects the rest of the group.',steps:['Plan','Review','Approve','Resume'],go:'Start review'},
 {name:'Retrieval Check',kind:'Search evaluation',tech:'Python · SQLite',repo:'ml-Projects/tree/main/tools/retrieval-check',link:'#lab',try:'Open live lab',desc:'An offline evaluator for saved search rankings. I built it to compare which sources appear near the top, and how much of the relevant material a search misses.',note:'The evaluator counts repeated documents once. Try the live lab to see what a duplicate costs when only three results fit.',go:'Replace duplicate'},
 {name:'Code Sarthi',kind:'AI for Bharat Hackathon',tech:'Python · Streamlit · FAISS',repo:'Code-Sarthi-Ai-For-Bharat-Hackathon',link:'code-sarthi/',try:'Try the tutor',desc:'A coding tutor for learners who switch between English and Hinglish. Step through a Python loop, predict the total and explain it in your own words.',note:'The local app also supports spoken practice and retrieval from PDFs. The browser exercise runs without a model.',go:'Step through loop'},
 {name:'ANIMA',kind:'Document retrieval',tech:'React · Python · FastAPI',repo:'ANIMA-Formally-Ai-Doctor',link:'ai-doctor/',try:'Explore the sample',desc:'An educational prototype for exploring a synthetic report. See how example values compare with their reference ranges, then follow a question back to its source.',note:'The browser demo uses invented markers and accepts no uploads. It does not provide medical advice.',go:'Highlight exceptions'},
 {name:'VeyRune',kind:'Workflow recovery',tech:'Next.js · FastAPI · MCP',repo:'VeyRune',link:'https://github.com/umangvijay/VeyRune#quick-start',try:'Run it locally',desc:'A timeline for observing tool calls as an agent works. Follow the decision to pause after a service failure, then watch a retry when the service recovers.',note:'The repository includes an offline circuit breaker example that simulates time so you can test recovery without a live service.',steps:['Request','Failure','Wait','Retry'],go:'Simulate retry'}
]
const ext=(href,label,cl='')=>'<a class="'+cl+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>'
const title=(t)=>'<h2 id="pageTitle">'+t+'<em>.</em></h2>'
const pad=n=>String(n).padStart(2,'0')
const iconLink=(url,name)=>ext(url,name,'out')
let sequence=0,seqTimer=0
function showWork(){
 const pr=projects[projectIndex]
 sequence=0;clearTimeout(seqTimer)
 content.innerHTML=title('Selected work')+
 '<div class="duo"><div class="example"><div class="exampleTop"><span>Interactive example</span><span>'+pad(projectIndex+1)+' / '+pad(projects.length)+'</span></div><div id="sample" aria-live="polite"></div><button id="simulate"></button></div>'+
 '<div class="copy"><div class="tag">'+pr.kind+'</div><h3>'+pr.name+'</h3><p>'+pr.desc+'</p><p class="muted">'+pr.note+'</p><div class="tag tech">'+pr.tech+'</div><div class="links">'+(pr.link==='#lab'?'<button class="out" data-link="lab">Open live lab ↗</button>':ext(pr.link.startsWith('https')?pr.link:demo+pr.link,pr.try,'out'))+iconLink(root+'/'+pr.repo,'Source')+'</div></div></div>'+
 '<div class="projectnav" role="group" aria-label="Browse projects"><button id="prevPr" aria-label="Previous project">←</button>'+projects.map((item,i)=>'<button class="dot" aria-label="Show '+item.name+'" data-index="'+i+'" aria-pressed="'+(i===projectIndex)+'">'+pad(i+1)+'</button>').join('')+'<button id="nextPr" aria-label="Next project">→</button></div>'
 $('nextPr').onclick=()=>switchPr(1);$('prevPr').onclick=()=>switchPr(-1)
 all('.dot').forEach(b=>b.onclick=()=>switchPr(+b.dataset.index-projectIndex))
 $('simulate').onclick=()=>{if($("simulate").getAttribute("aria-disabled")==="true")return;beep(530);advance()}
 drawExample()
}
function switchPr(k){
 const focus=document.activeElement.id
 projectIndex=(projectIndex+k+projects.length)%projects.length
 beep(500);showWork()
 if(focus==='prevPr'||focus==='nextPr')$(focus).focus({preventScroll:true})
 else document.querySelector('.dot[aria-pressed=true]').focus({preventScroll:true})
}
function drawExample(){
 const pr=projects[projectIndex],s=sequence
 let html='',button=pr.go
 if(pr.steps){
  let active=projectIndex===0?[0,1,1,2]:[0,1,2,3]
  let limit=active[3]+1
  const message=projectIndex===0?['Ready to plan','Plan created','Running two tasks in parallel','Summary ready']:projectIndex===1?['Ready to plan','Action proposed','Awaiting your approval','Approved','Workflow resumed']:['Ready to send','Request sent','Service unavailable','Cooling down','Retry succeeded']
  html='<div class="flow '+(projectIndex===0?'fork':'')+'">'+pr.steps.map((v,i)=>'<span class="'+(s>active[i]?'pass':'')+'">'+v+'</span>').join('')+'</div><strong>'+message[s]+'</strong>'
  if(s===limit)button='Reset example'
  else if(projectIndex===1&&s===2)button='Approve &amp; resume'
  else if(s>0)button='Running…'
 }else if(projectIndex===2){
  html='<div class="rank">'+['C','A',s?'B':'A'].map((v,i)=>'<span class="'+(i===1||i===2&&s?'pass':'')+'">'+v+'</span>').join('')+'</div><strong>Recall @ 3 &nbsp; '+(s?'100%':'50%')+'</strong>'
  if(s)button='Restore duplicate'
 }else if(projectIndex===3){
  html='<div class="rank">'+[2,5,8].map((v,i)=>'<span class="'+(i<s?'pass':'')+'">'+v+'</span>').join('')+'</div><strong>total = '+[0,2,7,15][s]+'</strong>'
  if(s===3)button='Reset loop'
 }else{
  html='<div class="ranges">'+[42,84,16,60].map((n,i)=>'<div>'+('ABCD'[i])+' <i style="--value:'+n+'%" class="'+((i===1||i===2)&&s?'warn':'')+'"></i></div>').join('')+'</div><strong>'+(s?'B above · C below':'Synthetic markers')+'</strong>'
  if(s)button='Reset markers'
 }
 $('sample').innerHTML=html;$('simulate').innerHTML=button
 $('simulate').setAttribute('aria-disabled',button==='Running…')
}
function advance(){
 const limit=[3,4,1,3,1,4][projectIndex]
 if(seqTimer){clearTimeout(seqTimer);seqTimer=0}
 sequence=(sequence+1)%(limit+1)
 drawExample()
 if(projects[projectIndex].steps&&sequence&&sequence<limit&&!(projectIndex===1&&sequence===2))seqTimer=setTimeout(advance,740)
}
let ranks=['C','A','A']
function lab(){
 content.innerHTML=title('Retrieval lab')+'<div class="duo"><div class="example labdemo"><div class="exampleTop"><span>Search results</span><span>Top 3</span></div><div class="selects">'+ranks.map((v,i)=>'<label>Rank '+(i+1)+'<select aria-label="Result at rank '+(i+1)+'">'+['A','B','C','D'].map(k=>'<option '+(k===v?'selected':'')+'>'+k+'</option>').join('')+'</select></label>').join('')+'</div><div id="metrics" role="status"></div><button id="resetLab">Reset results</button></div>'+
 '<div class="copy"><div class="tag">Experiment 01 / Ranking</div><h3>Does a repeat help?</h3><p>Imagine the answer needs two documents, <b>A</b> and <b>B</b>. Search returns three results. Change any result to see what the ranking captures.</p><p class="muted">Recall measures how many of the two documents appear. Reciprocal rank is one divided by the position of the first relevant result.</p><p id="insight"></p>'+iconLink(root+'/ml-Projects/tree/main/tools/retrieval-check','Read the Python implementation')+'</div></div>'
 all('.selects select').forEach((s,i)=>s.onchange=()=>{ranks[i]=s.value;score();beep(490)})
 $('resetLab').onclick=()=>{ranks=['C','A','A'];all('.selects select').forEach((e,i)=>e.value=ranks[i]);score();beep()}
 score()
}
function score(){
 const hit=k=>k==='A'||k==='B',n=new Set(ranks.filter(hit)).size,first=ranks.findIndex(hit)
 $('metrics').innerHTML='<div>Recall<b>'+n*50+'%</b></div><div>Reciprocal rank<b>'+(first===-1?0:1/(first+1)).toFixed(2)+'</b></div>'
 $('insight').textContent=n===0?'No useful result yet. Put A in the first slot.':n===1?'Only '+ranks[first]+' appears. Try adding '+(ranks[first]==='A'?'B':'A')+' in another slot.':first===0?'Both sources are present, and the first result is relevant. Both scores are at their maximum.':'All sources are present. Move a relevant result to the first slot to improve reciprocal rank.'
}
function about(){
 content.innerHTML=title('About me')+'<div class="duo"><a class="portrait" href="../#portrait"><canvas id="face" width="440" height="420"></canvas><span>Rotate the 3D portrait ↗</span></a><div class="copy"><div class="tag">Jaipur / India</div><h3>Umang Vijay</h3><p>I’m an independent AI and machine learning engineer. I work on what happens between giving an agent a goal and trusting the result.</p><p class="muted">I use Python and FastAPI to connect tools, make decisions visible and let people step in when a run needs approval. I also build small experiments that make retrieval errors easier to spot.</p><div class="links">'+ext('../','My GitHub in 3D','out')+ext(demo+'#journal','Engineering notes','out')+'</div></div></div>'
 const canvas=$('face'),c=canvas.getContext('2d')
 fetch('../portrait.json').then(r=>r.json()).then(({palette,map})=>{
  for(let [i,row] of map.entries())for(let j=0;j<row.length;j++)if(row[j]!=='.'){c.fillStyle=palette[parseInt(row[j],16)];c.fillRect(5*j,5*i,4.65,4.65)}
 }).catch(()=>{canvas.replaceWith('View portrait')})
}
const creds=[
 ['Google Cloud','Generative AI Leader','https://www.credly.com/badges/43ba59d2-6ca8-444d-9648-1cf0db3f3140'],
 ['Google Cloud','Associate Cloud Engineer','https://www.credly.com/badges/ff7f4987-b52e-46d0-a56c-436039389c31'],
 ['Microsoft','Fabric Data Engineer Associate','fabric-data-engineer-associate'],
 ['Microsoft','SQL AI Developer Associate','developing-ai-enabled-database-solutions'],
 ['Microsoft','Fabric Analytics Engineer Associate','fabric-analytics-engineer-associate']
]
function skills(){
 content.innerHTML=title('Skills &amp; credentials')+'<div class="duo skills"><div class="skill-list">'+[
  ['Agents & tools','Python, FastAPI, Model Context Protocol, event streams and workflow recovery.'],
  ['Search & evaluation','FAISS, document retrieval, ranking metrics and offline testing.'],
  ['Data & interfaces','SQL, SQLite, React, Streamlit, Cloud Run and GitHub Actions.']
 ].map(([k,v],i)=>'<div><span>'+pad(i+1)+'</span><div><h3>'+k+'</h3><p>'+v+'</p></div></div>').join('')+'</div><div class="records">'+creds.map(([issuer,k,url])=>'<a href="'+(url.startsWith('http')?url:'https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/'+url+'?tab=credentials-tab')+'" target="_blank" rel="noopener noreferrer"><span><small>'+issuer+'</small>'+k+'</span>↗</a>').join('')+'<p>Microsoft may ask you to sign in to view individual records.</p></div></div>'
}
const linked='https://www.linkedin.com/in/umangvijay/'
function contact(){
 content.innerHTML=title('Contact')+'<div class="duo contact"><div class="business"><div><img src="mark.svg" width="52" alt=""><span>UV–01</span></div><div><h3>Umang Vijay</h3><p>AI / ML Engineer</p></div><div><span>Jaipur, India</span><span>@umangvijay</span></div></div><div class="copy"><div class="tag">Get in touch</div><h3>Let’s talk.</h3><p>Have a project in mind or a question about my work? Reach me on LinkedIn.</p><div class="links">'+ext(linked,'LinkedIn','out')+ext(root,'GitHub','out')+ext('https://devpost.com/umangvijay35','Devpost','out')+'</div><div class="heroactions"><a class="pill dark" href="umang-vijay.vcf" download>Save contact ↓</a><button class="personal" id="copy">Copy profile link</button></div><div id="copied" role="status"></div></div></div>'
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(linked);$('copied').textContent='LinkedIn link copied.'}catch{$('copied').textContent=linked}}
}
function route(){
 const i=channels.indexOf(location.hash.slice(1))
 clearTimeout(seqTimer)
 if(i<0){if(page.open)page.close();return}
 select(i,false)
 $('issue').textContent='UV–01 / '+pad(i+1)
 ;[showWork,lab,about,skills,contact][i]()
 $('prior').textContent='← '+names[(i+4)%5];$('after').textContent=names[(i+1)%5]+' →'
 if(!page.open)page.showModal()
 page.scrollTop=0
 $('back').focus({preventScroll:true})
}
function openChannel(id){
 beep(610)
 if(!page.open){fromHome=true;history.pushState({uv:true},'','#'+id)}
 else history.replaceState({uv:true},'','#'+id)
 route()
}
function closeChannel(){
 beep(300)
 if(fromHome){fromHome=false;history.back()}
 else{history.replaceState(null,'',location.pathname);route()}
}
window.addEventListener('popstate',route)
$('back').onclick=closeChannel
page.oncancel=e=>{e.preventDefault();closeChannel()}
$('prior').onclick=()=>openChannel(channels[(selected+4)%5])
$('after').onclick=()=>openChannel(channels[(selected+1)%5])
$('go').onclick=$('display').onclick=()=>{flash('go');openChannel(channels[selected])}
all('[data-open]').forEach(b=>b.onclick=()=>openChannel(b.dataset.open))
content.onclick=e=>{const t=e.target.closest('[data-link]');if(t)openChannel(t.dataset.link)}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,select,textarea'))return
 if(page.open){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   if(selected===0)switchPr(e.key==='ArrowLeft'?-1:1)
   else (e.key==='ArrowLeft'?$('prior'):$('after')).click()
  }
  return
 }
 if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key)){
   e.preventDefault();step(e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1)
 }else if(e.key==='Enter'&&!e.target.closest('button,a')){e.preventDefault();$('go').click()}
 else if(e.key>='1'&&e.key<='5')openChannel(channels[Number(e.key)-1])
})
route()
