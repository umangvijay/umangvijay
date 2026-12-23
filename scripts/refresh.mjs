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
const colors=['#ff765d','#ffd48a','#5ed9bc','#68b7ff','#b69bff','#8996ad']
const num=x=>Math.round(100*x)/100
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const label=(x,y,s,n=14,c='#e9edf6',b=500,align='start',mono=false)=>
  `<text x="${num(x)}" y="${num(y)}" fill="${c}" font-size="${n}" font-weight="${b}" text-anchor="${align}"${mono?' font-family="Menlo,Consolas,monospace"':''}>${esc(s)}</text>`
const muted='#b0bbce', ink='#fff6ec'
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const poly=(points,fill,more='')=>`<polygon fill="${fill}" points="${points.map(p=>p.map(num).join(',')).join(' ')}" ${more}/>`
const shade=(c,s)=>'#'+c.slice(1).match(/../g).map(k=>Math.min(255,Math.round(parseInt(k,16)*s)).toString(16).padStart(2,'0')).join('')
function save(file,w,h,title,desc,body){
  const out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<defs>
<linearGradient id="sky" x2=".86" y2="1"><stop stop-color="#1c202e"/><stop offset=".6" stop-color="#111722"/><stop offset="1" stop-color="#10141e"/></linearGradient>
<radialGradient id="haze"><stop stop-color="#f06545" stop-opacity=".19"/><stop offset="1" stop-color="#fe7655" stop-opacity="0"/></radialGradient>
</defs>
<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
text[font-family]{font-family:Menlo,Consolas,monospace}
.rise{transform-box:fill-box;transform-origin:center bottom;animation:rise .85s cubic-bezier(.22,.88,.3,1.2) backwards}
.spark{animation:shine 8s ease-in-out infinite}
.wedge{animation:lift 6s ease-in-out infinite}
@keyframes rise{from{transform:scaleY(.16)}}
@keyframes shine{0%,13%,100%{opacity:0}6%{opacity:.7}}
@keyframes lift{0%,15%,100%{transform:translateY(0)}7%{transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.spark{opacity:0}}
</style>
<rect x=".6" y=".6" width="${w-1.2}" height="${h-1.2}" fill="url(#sky)" stroke="#343c4a" rx="13"/>
${body}
</svg>\n`
  assert(!/NaN|undefined|Infinity/.test(out))
  write(file+'.svg',out)
}
function block(x,y,u,v,h,color,delay,lit=true){
  const base=[[x,y],[x+u[0],y+u[1]],[x+u[0]+v[0],y+u[1]+v[1]],[x+v[0],y+v[1]]]
  const top=base.map(([a,b])=>[a,b-h])
  let str=poly([base[2],base[3],top[3],top[2]],shade(color,.68))+
      poly([base[1],base[2],top[2],top[1]],shade(color,.43))+poly(top,color)
  if(!lit)str+=poly(top,"#708ba9",`opacity="0" class="spark" style="animation-delay:${delay*3}ms"`)
  if(lit)str+=poly(top,'#fff4db',`opacity="0" class="spark" style="animation-delay:${delay*3}ms"`)
  return `<g class="rise" style="animation-delay:${delay}ms">${str}</g>\n`
}
function stats(){
  const fields=[['Repos',d.repos],['Stars',d.stars],['Forks',d.forks],['Followers',d.followers]]
  let s=label(19,30,'GitHub stats',20,ink,700)+label(362,29,'PUBLIC',11,muted,600,'end',true)
  const max=Math.log2(1+Math.max(1,...fields.map(f=>f[1])))
  for(const [i,[name,value]] of fields.entries()){
    const x=54+91*i, h=85*Math.log2(1+value)/max
    s+=`<ellipse cx="${x}" cy="152" rx="47" ry="29" fill="url(#haze)"/>`
    s+=block(x-7,138,[30,9],[-16,12],h+4,colors[i],i*175)
    s+=label(x,188,value,24,ink,700,'middle')+label(x,209,name,14,muted,500,'middle')
  }
  save('stats',382,226,'GitHub stats',fields.map(f=>f.join(' ')).join(', '),s)
}
function languages(){
  let s=label(19,30,'Most used languages',20,ink,700)+label(362,29,'BYTES',11,muted,600,'end',true)
  const x=90,y=125,r=72
  const pt=(a,r,z=0)=>[x+Math.cos(a)*r,y+Math.sin(a)*r*.67+z]
  function arc(a,b,r,z=0){
    const n=Math.ceil(Math.abs(a-b)*32)
    return Array.from({length:n+1},(_,i)=>pt(a+(b-a)*i/n,r,z))
  }
  const labels=[]
  let angle=-.76, wedges=[]
  for(const [i,[name,value]] of d.languages.entries()){
    const share=value/d.bytes, end=angle+2*Math.PI*share, c=colors[i]
    const gap=Math.min(.014,share*1.2)
    const a=angle+gap,b=end-gap, mid=(a+b)/2
    let body=''
    for(const [radius,front] of [[39,false],[r,true]]){
      for(let k=-1;k<2;k++){
        const start=Math.max(a,Math.PI*(k*2+(front?0:1)))
        const stop=Math.min(b,Math.PI*(k*2+(front?1:2)))
        if(start<stop)body+=poly([...arc(start,stop,radius),...arc(stop,start,radius,18)],shade(c,front?.61:.4))
      }
    }
    for(const e of [a,b])body+=poly([pt(e,r),pt(e,r,18),pt(e,39,18),pt(e,39)],shade(c,.49))
    body+=poly([...arc(a,b,r),...arc(b,a,39)],c)
    const dx=num(5*Math.cos(mid)),dy=num(3*Math.sin(mid))
    wedges.push([dy,`<g transform="translate(${dx} ${dy})"><g class="wedge" style="animation-delay:${i*550}ms">${body}</g></g>`])
    angle=end
    const pct=(100*share).toFixed(1)+'%',ly=64+i*27
    labels.push(name+' '+pct)
    s+=rect(177,ly-9,9,9,c,2)+label(194,ly,name,13.2,ink,500)+label(366,ly,pct,13.4,muted,550,'end',true)
  }
  s+=wedges.sort((a,b)=>a[0]-b[0]).map(f=>f[1]).join('')
  save('languages',382,226,'Most used languages',labels.join(', ')+' by GitHub language bytes across original public code repositories.',s)
}
function calendar(compact){
  const w=compact?390:820, h=compact?480:340
  const first=new Date(d.days[0][0]).getUTCDay()
  const slots=d.days.map(([date,n],i)=>({date,n,row:(i+first)%7,col:Math.floor((i+first)/7)}))
  const peak=Math.max(...d.days.map(a=>a[1]),1)
  const from=d.days[0][0],to=d.days.at(-1)[0]
  let s=label(20,31,'Contribution graph',compact?18:21,ink,700)
  const stamp=d.updated.replace('T',' ').replace('Z',' UTC')
  s+=label(w-18,30,compact?stamp.slice(0,10):stamp,compact?11:13,muted,500,'end',true)
  const info=[[d.total,'contributions'],[d.active,'active days'],[d.best,'best streak (days)']]
  for(let i=0;i<3;i++){
    const x=20+i*(compact?117:200)
    s+=label(x,compact?66:67,info[i][0],compact?23:26,colors[0],700)
    s+=label(x,compact?84:87,info[i][1],compact?12:14,muted)
  }
  const steps=compact?2:1,months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  for(let k=0;k<steps;k++){
    const slice=slots.filter(v=>!compact||Math.floor(v.col/27)===k)
    const pitch=compact?11.63:13.47,skew=compact?6.2:8.8
    const dy=compact?7.6:9.6,tilt=compact?.75:.73
    const top=compact?174+k*176:186
    const at=(col,row)=>[compact?59+col*pitch-row*skew:83+col*pitch-row*skew,top+col*tilt+row*dy]
    for(const v of slice){
      const j=v.col-27*k,[x,y]=at(j,v.row)
      const t=Math.log1p(v.n)/Math.log1p(peak), z=v.n?8+(compact?48:73)*t:2.4
      const color=v.n?['#b64e4b','#ec6249','#ff915c','#ffd39a'][Math.min(3,Math.floor(t*4))]:'#354056'
      if(v.n===peak)s+=`<ellipse cx="${num(x)}" cy="${num(y-z*.72)}" rx="43" ry="41" fill="url(#haze)"/>`
      s+=block(x,y,[pitch*.88,tilt*.88],[-skew*.84,dy*.84],z,color,22*j+16*v.row,v.n>0)
    }
    let last=-9
    for(const v of slice){
      const j=v.col-k*27
      if(v.date.endsWith('-01') && j-last>=3 && j<(compact?26:53)){
        const [x,y]=at(j,7)
        s+=label(x,y+18,months[Number(v.date.slice(5,7))-1],compact?11:13,muted,500,'start',true)
        last=j
      }
    }
  }
  s+=label(20,h-16,from+'  —  '+to,compact?11:13,muted,500,'start',true)
  s+=label(w-135,h-16,'Less',12,muted,'500','end')
  ;['#354056','#b64e4b','#ec6249','#ff915c','#ffd39a'].forEach((c,i)=>{s+=rect(w-128+15*i,h-26,11,11,c,2)})
  s+=label(w-49,h-16,'More',12,muted)
  save(compact?'compact':'calendar',w,h,'Daily contributions',info.map(f=>f.join(' ')).join(', ')+'. Logarithmic column heights, '+from+' to '+to,s)
}
stats()
languages()
calendar(false)
calendar(true)
