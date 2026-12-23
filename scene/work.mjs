export const projects=[
 {name:'SANDTABLE',kind:'Agent orchestration',tech:'Python · FastAPI · MCP',repo:'SANDTABLE-Formally-AgentOS-Google-Devpost',link:'agentos/',try:'Try the scheduler',desc:'A workflow planner that turns one goal into tasks. Independent tasks can run together. Each dependent task waits for the inputs it needs.',note:'I built this for a Google hackathon under the name AgentOS. The scheduling demo shows what happens to a recurring task when clocks change.',steps:['Plan the run','Fetch orders','Check inventory','Summarize'],go:'Run example'},
 {name:'ASTRAEA',kind:'Human review',tech:'Python · FastAPI · Event streams',repo:'ASTRAEA-formally-PUNARVASU',link:'astraea/',try:'Try SQL scoring',desc:'A console for following a live agent run, reviewing a proposed action and resuming work from recorded events.',note:'The SQL calculator is a separate teaching demo. It shows how changing one training reward affects the rest of the group.',steps:['Plan','Review','Approve','Resume'],go:'Start review'},
 {name:'Retrieval Check',kind:'Search evaluation',tech:'Python · SQLite',repo:'ml-Projects/tree/main/tools/retrieval-check',link:'#lab',try:'Open live lab',desc:'An offline evaluator for saved search rankings. I built it to compare which sources appear near the top, and how much of the relevant material a search misses.',note:'The evaluator counts repeated documents once. Try the live lab to see what a duplicate costs when only three results fit.',go:'Replace duplicate'},
 {name:'Code Sarthi',kind:'AI for Bharat Hackathon',tech:'Python · Streamlit · FAISS',repo:'Code-Sarthi-Ai-For-Bharat-Hackathon',link:'code-sarthi/',try:'Try the tutor',desc:'A coding tutor for learners who switch between English and Hinglish. Step through a Python loop, predict the total and explain it in your own words.',note:'The local app also supports spoken practice and retrieval from PDFs. The browser exercise runs without a model.',go:'Step through loop'},
 {name:'ANIMA',kind:'Document retrieval',tech:'React · Python · FastAPI',repo:'ANIMA-Formally-Ai-Doctor',link:'ai-doctor/',try:'Explore the sample',desc:'An educational prototype for exploring a synthetic report. See how example values compare with their reference ranges, then follow a question back to its source.',note:'The browser demo uses invented markers and accepts no uploads. It does not provide medical advice.',go:'Highlight exceptions'},
 {name:'VeyRune',kind:'Workflow recovery',tech:'Next.js · FastAPI · MCP',repo:'VeyRune',link:'https://github.com/umangvijay/VeyRune#quick-start',try:'Run it locally',desc:'A timeline for observing tool calls as an agent works. Follow the decision to pause after a service failure, then watch a retry when the service recovers.',note:'The repository includes an offline circuit breaker example that simulates time so you can test recovery without a live service.',steps:['Request','Failure','Wait','Retry'],go:'Simulate retry'}
]
import * as T from 'three'
import {box,group,cyl,ring,lit,mat,ball,shape,random,sin,cos,PI} from './model.mjs'

function print(i){
 const c=document.createElement('canvas')
 c.width=1100;c.height=620
 const a=c.getContext('2d'),p=projects[i]
 const colors=[['#ff6538','#260f11'],['#151233','#c5b2ff'],['#ddf664','#122922'],['#2856ec','#ffefb8'],['#f9e4cd','#db3151'],['#091516','#64ffe6']]
 let [bg,fg]=colors[i]
 a.fillStyle=bg;a.fillRect(0,0,1100,620);a.fillStyle=a.strokeStyle=fg
 const text=(s,x,y,size,f='bold ' )=>{a.font=f+size+'px Arial';a.fillText(s,x,y)}
 text('0'+(i+1)+'   /   '+p.kind.toUpperCase(),60,87,25)
 text(p.name,52,223,i===2?87:91)
 text(p.tech,59,559,29,'')
 a.save();a.translate(838,335)
 for(let j=0;j<24;j++){
  a.save();a.lineWidth=4;a.beginPath()
  if(i===0){a.rotate(-.46);a.translate(0,j*9-82);a.ellipse(0,0,163,80,0,0,PI*2)}
  if(i===1){a.rotate(j*.134);a.ellipse(22,0,98,211,0,0,PI*2)}
  if(i===2){a.rotate(-.51);a.fillRect(-198+j*16,-19-97*sin(j*.29),10,110+j*2)}
  if(i===3){a.rotate(j*.262);a.fillRect(-16,48,32,153)}
  if(i===4){for(let x=-213;x<=225;x++)a.lineTo(x,124*sin(x*.024+j*.131)*Math.exp(-x*x/20600)+j*9-110)}
  if(i===5){a.rotate(j*.064);a.rect(-170+j*6,-170+j*6,340-j*12,340-j*12)}
  a.stroke();a.restore()
 }
 a.restore()
 const r=random(25)
 for(let j=0;j<24000;j++){a.fillStyle=r()>.5?'#ffffff16':'#11111112';a.fillRect(r()*1100,r()*620,2,2)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return new T.MeshBasicMaterial({map:tex})
}

export function gallery(world){
 const root=group(world),panels=[],floor=shape(root,new T.CircleGeometry(21,80),mat('#101e63',.86,.06),0,-.02,0)
 floor.rotation.x=-PI/2
 for(let r of [2,5,7.55,7.7,10,12,16])ring(root,lit('#3453c6'),0,0,0,r,.013).rotation.x=PI/2
 for(let i=0;i<6;i++){
  let a=i%3*.574-.574,y=i<3?5.24:2.26
  let card=group(root,9*sin(a),y,-9*cos(a));card.rotation.y=-a
  const edge=box(card,lit('#5471ed'),0,0,-.123,4.967,2.843,.219,.11)
  const poster=shape(card,new T.PlaneGeometry(4.84,2.73),print(i))
  poster.userData.index=i
  panels.push({card,poster,edge,a})
 }
 return {root,panels,floor}
}
export function island(world){
 const root=group(world),rand=random(72),mint=lit('#91ffe9'),pine=mat('#273c93'),leaf=mat('#3e75bf'),snow=mat('#fff6e0'),red=mat('#ff5736'),sea=mat('#2867b9'),glass=mat('#183764')
 cyl(root,sea,0,-.36,0,5.45,.24,5.24,80)
 cyl(root,'#4a5ed2',0,-.207,0,4.86,.35,4.66,48)
 cyl(root,'#74acb8',0,-.046,0,4.78,.15,4.86,48)
 ring(root,mint,0,-.23,0,5.28,.022).rotation.x=PI/2
 ring(root,glass,0,.05,0,3.27,.256).scale.z=.19
 root.children.at(-1).rotation.x=PI/2
 for(let i=0;i<45;i++) {
  let a=i*.1396263
  box(root,snow,3.27*sin(a),.103,3.27*cos(a),.212,.008,.029,0).rotation.y=a
 }
 for(let [x,z,h] of [[-1,-1,2.72],[.6,-1.27,2.02],[-1.64,.04,1.41]]){
  cyl(root,'#6263bf',x,h*.49,z,0,h,h*.51,7)
  cyl(root,snow,x,h*.86,z,0,h*.3,h*.154,7)
 }
 for(let i=0;i<47;i++){
  let a=i*2.4,d=i%2?3.98+rand()*.37:1+rand()*1.69,x=d*sin(a),z=d*cos(a)
  if(x>1&&z>0&&z<2.55||x<-.76&&z>.78)continue
  let s=.48+rand()*.88
  cyl(root,glass,x,.16,z,.05,.28,.071,6)
  for(let k=0;k<2;k++)cyl(root,k?leaf:pine,x,(.434+.27*k)*s+.102,z,.01,s*.72,s*(.35-k*.076),7)
 }
 const tower=group(root,1.94,.026,1)
 cyl(tower,snow,0,.96,0,.296,1.92,.48,12)
 cyl(tower,red,0,.94,0,.356,.38,.413,12)
 cyl(tower,glass,0,1.917,0,.48,.121)
 cyl(tower,lit('#fff598'),0,2.214,0,.264,.492)
 cyl(tower,red,0,2.566,0,0,.34,.456,10)
 for(let j=0;j<6;j++)cyl(tower,glass,.272*sin(j*PI/3),2.17,.272*cos(j*PI/3),.026,.59)
 const hut=group(root,-1.14,.04,1.52)
 box(hut,'#ffac48',0,.353,0,1.08,.703,.84)
 for(let s of [-1,1]){
  box(hut,red,s*.315,.87,0,.813,.112,1.077).rotation.z=-s*.63
  box(hut,lit('#fff4ab'),s*.335,.419,.421,.204,.222,.027)
 }
 box(hut,glass,0,.256,.423,.246,.51,.027)
 const path=group(root),van=group(path,0,.1,3.27)
 box(van,red,0,.196,0,.974,.3,.473,.081)
 box(van,snow,0,.415,0,.927,.303,.469,.086)
 for(let s of [-1,1]){
  box(van,glass,s*.213,.417,0,.357,.181,.481)
  for(let t of [-1,1])cyl(van,glass,s*.302,.108,t*.216,.122,.083).rotation.x=PI/2
  box(van,lit('#fffdb5'),.49,.225,s*.14,.021,.079,.083)
 }
 for(let i=0;i<6;i++){
  const a=i*1.046
  const cloud=group(root,4.89*sin(a),1.18+rand()*2.26,4.89*cos(a))
  cloud.rotation.y=a
  for(let j=-1;j<=1;j++)ball(cloud,snow,j*.36,0,0,.418,j?.184:.33,.314)
 }
 return {root,path}
}
