import {collect} from './public-data.mjs'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dest=process.argv[2]
const d=process.argv[3]?JSON.parse(readFileSync(process.argv[3])):collect()
mkdirSync(dest,{recursive:true})
const write=(f,s)=>writeFileSync(join(dest,f),s)
write('profile.json',JSON.stringify(d)+'\n')
console.log('Published data:',d.updated,d.repos,'repositories,',d.total,'contributions,',d.active,'active days')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const label=(x,y,t,n=14,cl='',align='start')=>`<text x="${x}" y="${y}" class="${cl}" font-size="${n}" text-anchor="${align}">${esc(t)}</text>`
const cell=(x,y,w,h,i=3,delay=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" class="c${i} ${extra}" style="animation-delay:${delay}ms,${delay*3}ms"/>`
const title=t=>cell(3,11,10,10,4)+label(25,23,t,20,'bold')
function save(name,w,h,desc,body){
  assert(!/NaN|undefined|Infinity/.test(body))
  write(name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${esc(desc)}</title>
<style>
text{font-family:ui-monospace,Menlo,Consolas,monospace;fill:#20242b}.bold{font-weight:700}.sub{fill:#535e6c}.accent{fill:#c03524;font-weight:bold}
.c0{fill:#ebecef}.c1{fill:#ffbfac}.c2{fill:#fa806b}.c3{fill:#d84332}.c4{fill:#aa211b}.c5{fill:#741619}.c6{fill:#949baa}
@media(prefers-color-scheme:dark){text{fill:#edf1f5}.sub{fill:#a3acb8}.accent{fill:#ff6b57}.c0{fill:#292d33}.c1{fill:#682123}.c2{fill:#aa2b24}.c3{fill:#d53a2d}.c4{fill:#fa4c38}.c5{fill:#ff9783}.c6{fill:#89919d}}
rect{animation:build .42s ease-out backwards;transform-box:fill-box;transform-origin:center}.wave{animation:build .45s ease-out backwards,glow 8s ease-in-out infinite}
@keyframes build{from{opacity:.05;transform:scale(.25)}}
@keyframes glow{0%,10%,100%{filter:none}5%{filter:brightness(1.65)}}
@media(prefers-reduced-motion:reduce){rect,.wave{animation:none}}
${['compact','calendar'].includes(name)?`
.accent{fill:#06735f}.c1{fill:#99e8cf}.c2{fill:#4dc9b0}.c3{fill:#119881}.c4{fill:#087760}.c5{fill:#08564f}
@media(prefers-color-scheme:dark){.accent{fill:#71f5d0}.c1{fill:#064b46}.c2{fill:#087761}.c3{fill:#109e88}.c4{fill:#40d6bc}.c5{fill:#95ffcf}}`:''}
</style>
${body}
</svg>\n`)
}
const stats=[['contribs',d.total],['active',d.active],['repos',d.repos],['stars',d.stars],['forks',d.forks]]
let a=title('stats')
const limit=Math.log1p(Math.max(...stats.map(r=>r[1]),1))
for(let [i,[key,v]] of stats.entries()){
  const x=37+i*77,n=Math.round(11*Math.log1p(v)/limit)
  for(let j=0;j<n;j++)a+=cell(x-21,156-j*9,42,7,j%3===1?4:3,j*69+i*85,'wave')
  a+=label(x,148-n*9,v,15,'bold','middle')+label(x,186,key,13,'sub','middle')
}
save('stats',382,202,stats.map(r=>r.join(' ')).join(', '),a)
const languages=d.languages
let b=title('languages')
const shades=[4,2,5,1,3,6]
for(let i=0;i<100;i++){
  let t=(i+.5)*d.bytes/100,idx=0
  while(idx<languages.length-1&&t>languages[idx][1])t-=languages[idx++][1]
  b+=cell(3+(i%10)*14,47+Math.floor(i/10)*14,12,12,shades[idx],12*i,'wave')
}
for(const [i,[k,v]] of languages.entries()){
  const y=56+25*i
  b+=cell(158,y-10,10,10,shades[i])+label(176,y,k,13.4)+label(380,y,(100*v/d.bytes).toFixed(1)+'%',13.2,'sub','end')
}
save('languages',382,202,'Most used languages by code bytes',b)
function calendar(small){
  const day=new Date(d.days[0][0]).getUTCDay(),peak=Math.max(...d.days.map(r=>r[1]),1)
  const width=small?382:820,height=small?361:181
  let s=title('activity')+label(width-3,21,d.updated.slice(0,10),13,'sub','end')
  const weeks=small?27:53,seen=[-10,-10]
  const pad=small?36:40,p=small?12.7:12
  for(let i=0;i<(small?2:1);i++){
    for(let [k,name] of ['Mon','Wed','Fri'].entries())s+=label(2,76+2*k*p+i*121,name,12,'sub')
  }
  for(let [i,[date,n]] of d.days.entries()){
    const j=day+i,c=Math.floor(j/7),r=j%7,bank=Math.floor(c/weeks),col=c%weeks
    const x=pad+col*p,y=55+bank*121
    let level=n?Math.min(5,1+Math.floor(5*Math.log1p(n)/Math.log1p(peak))):0
    s+=cell(x,y+p*r,p-2,p-2,level,c*24+r*23,n?'wave':'')
    if(date.endsWith('-01')&&col-seen[bank]>=3&&col<weeks-1){
      s+=label(x,y-7,new Date(date).toLocaleDateString('en-US',{month:'short',timeZone:'UTC'}),12,'sub')
      seen[bank]=col
    }
  }
  const data=[['contributions',d.total],['active days',d.active]]
  for(let [i,[k,v]] of data.entries()){
    const x=small?6+i*188:705,y=small?300:71+i*48
    s+=label(x,y,v,18,i?'bold':'accent')+label(x,y+17,k,12,'sub')
  }
  s+=label(3,height-7,d.days[0][0]+' — '+d.days.at(-1)[0],12,'sub')
  for(let i=0;i<=5;i++)s+=cell(width-103+i*12,height-17,10,10,i)
  s+=label(width-110,height-7,'less',11,'sub','end')+label(width-29,height-7,'more',11,'sub')
  save(small?'compact':'calendar',width,height,d.total+' contributions on '+d.active+' active days',s)
}
calendar(false)
calendar(true)
