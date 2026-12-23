import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const {PI,sin,cos,max,min}=Math
export const vec=(...p)=>new T.Vector3(...p)
export const group=(g,x=0,y=0,z=0)=>{let o=new T.Group();g.add(o);o.position.set(x,y,z);return o}
export const mat=(color,roughness=.64,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
export const lit=color=>new T.MeshBasicMaterial({color})
export function shape(g,geo,m,x=0,y=0,z=0){
 const o=new T.Mesh(geo,typeof m==='string'?mat(m):m)
 o.position.set(x,y,z);g.add(o);return o
}
const sphere=new T.SphereGeometry(1,32,22)
export function ball(g,m,x,y,z,w,h=w,d=w){let o=shape(g,sphere,m,x,y,z);o.scale.set(w,h,d);return o}
export const box=(g,m,x,y,z,w,h,d,r=.025)=>shape(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
export const cyl=(g,m,x,y,z,r,h,b=r,n=40)=>shape(g,new T.CylinderGeometry(r,b,h,n),m,x,y,z)
export const ring=(g,m,x,y,z,r,w)=>shape(g,new T.TorusGeometry(r,w,10,80),m,x,y,z)
export function cord(g,m,p,r,seg=16){
 return shape(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>vec(...a))),seg,r,10),m)
}
export function random(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
const ink=mat('#101424'),jet=mat('#10101a',.48),shell=mat('#263047',.42,.2),mint=lit('#66ffdf'),snow=mat('#f9f6ed'),ice=mat('#adb9c9',.38,.34)
function badge(g,x,y,z,s){
 let b=group(g,x,y,z);b.scale.setScalar(s)
 for(let i of [-1,1])box(b,mint,i*.13,0,0,.105,.44,.03).rotation.z=i*-.41
 box(b,mint,.32,.14,0,.09,.15,.03).rotation.z=-.41
}
function face(head,skin){
 const hair=mat('#191522',.54),sepia=mat('#341d22'),lip=mat('#81362c'),ear=mat('#df8863')
 // Taper the lower face toward the jaw.
 const geo=new T.SphereGeometry(1,56,48),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  let y=p.getY(i),z=p.getZ(i)
  p.setXYZ(i,p.getX(i)*.647*(1+.105*y),y*.73,z*.586+max(0,-y)*.15)
 }
 geo.computeVertexNormals();shape(head,geo,skin)
 const eyes=[]
 for(let s of [-1,1]){
  ball(head,skin,s*.614,-.09,0,.13,.181,.097)
  ball(head,ear,s*.658,-.09,.062,.062,.113,.042)
  let eye=group(head,s*.249,-.033,.545);eye.rotation.y=.37*s;eyes.push(eye)
  ball(eye,sepia,0,.013,-.009,.125,.14,.04)
  ball(eye,snow,0,0,0,.127,.132,.052)
  ball(eye,'#522c22',-s*.018,0,.026,.086,.113,.047)
  ball(eye,jet,-s*.018,.008,.045,.068,.096,.038)
  ball(eye,lit('#ffffff'),-.035,.05,.081,.021)
  ball(eye,snow,.012,-.033,.079,.009)
  cord(head,hair,[[s*.116,.171,.572],[s*.23,.219,.528],[s*.333,.212,.465],[s*.41,.17,.412]],.035)
  ball(head,hair,s*.115,.172,.572,.034)
  ball(head,hair,s*.409,.17,.41,.035)
  ball(head,skin,s*.057,-.151,.594,.052,.043,.049)
  // Sideburns, headphones, inner cushion, metal slider, indicator ring
  ball(head,hair,s*.57,.17,.16,.082,.27,.113)
  let cup=group(head,s*.68,-.011,-.018);cup.rotation.z=-s*PI/2
  cyl(cup,jet,0,0,0,.268,.147)
  cyl(cup,shell,0,.107,0,.258,.105,.281)
  cyl(cup,ink,0,.172,0,.195,.05,.235)
  ring(cup,mint,0,.177,0,.214,.009).rotation.x=PI/2
  cyl(cup,shell,0,.203,0,.114,.018)
  box(head,shell,s*.749,.235,-.057,.078,.37,.13,.03).rotation.x=-.25
  box(head,ice,s*.74,.416,-.093,.048,.155,.064)
 }
 ball(head,skin,0,-.118,.605,.09,.098,.094)
 cord(head,lip,[[-.173,-.296,.556],[-.076,-.345,.573],[.04,-.352,.573],[.135,-.32,.563],[.186,-.276,.556]],.019)
 ball(head,'#d88462',.009,-.377,.558,.088,.019,.019)
 // Short goatee and swept moustache
 for(let s of [-1,1]){
  cord(head,sepia,[[0,-.241,.603],[s*.079,-.243,.593],[s*.154,-.254,.57],[s*.203,-.282,.537]],.019)
  cord(head,hair,[[0,-.574,.48],[.13*s,-.564,.429],[s*.273,-.508,.391],[s*.375,-.413,.339]],.04)
 }
 ball(head,hair,0,-.575,.445,.19,.079,.079)
 ball(head,hair,0,.392,-.119,.681,.537,.647)
 ball(head,hair,0,.043,-.279,.625,.566,.371)
 const rand=random(87)
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
  const a=(i+rand()*.56)/12*PI*2,y=.405+j*.14+.07*sin(2*a+1),r=.57-j*j*.029
  let l=ball(head,hair,sin(a)*r,y,cos(a)*r-.05,.16+rand()*.087,.147+rand()*.083,.167+rand()*.07)
  l.rotation.z=rand()-.22
 }
 for(let i=0;i<9;i++){
  let x=(i-4)*.136
  ball(head,hair,x,.538+.061*cos(i)+x*.12,.54-x*x*.78,.122,.154+.063*rand(),.138).rotation.z=-.52
 }
 cord(head,ink,Array.from({length:23},(_,i)=>[.746*cos(i*PI/22),.33+.672*sin(i*PI/22),-.135]),.065,42)
 return eyes
}
export function person(parent){
 const root=group(parent),body=group(root,0,1.23,0),head=group(body,0,1.764,0)
 const skin=mat('#f4b98f',.69),blue=mat('#305ffe'),dark=mat('#263ca0'),denim=mat('#232941'),sole=mat('#dddce9')
 const eyes=face(head,skin)
 cyl(body,skin,0,1.13,0,.241,.386)
 box(body,blue,0,.583,0,1.045,1.131,.682,.29)
 box(body,dark,0,.09,0,1.01,.2,.698,.08)
 ball(body,blue,0,1.007,-.14,.628,.267,.454)
 ring(body,dark,0,1.09,0,.376,.094).rotation.x=PI/2
 for(let s of [-1,1]){
  cord(body,snow,[[s*.135,1.093,.384],[s*.113,.982,.401],[s*.132,.71+s*.052,.368]],.013)
  cyl(body,ice,s*.132,.71+s*.052,.368,.017,.066)
 }
 badge(body,-.304,.836,.336,.294)
 const arms=[],legs=[],hands=[]
 for(let s of [-1,1]){
  let a=group(body,s*.523,.896,0),f=group(a,0,-.594,0)
  arms.push([a,f])
  ball(a,blue,0,-.253,0,.19,.451,.194)
  ball(f,blue,0,-.197,0,.169,.372,.18)
  cyl(f,dark,0,-.489,0,.142,.119,.13)
  let h=group(f,0,-.582,0);hands.push(h)
  ball(h,skin,0,-.033,0,.112,.166,.087)
  ball(h,skin,-s*.101,-.024,.037,.057,.099,.054).rotation.z=-s*.38
  for(let i=0;i<4;i++)ball(h,skin,(i-1.5)*.047,-.157,.019,.031,.099-.009*max(i-1,0),.042)
  let thigh=group(body,s*.273,0,0),leg=group(thigh,0,-.91,0)
  legs.push([thigh,leg])
  box(thigh,denim,0,-.393,0,.482,1.263,.555,.22)
  box(leg,denim,0,-.355,0,.417,1.017,.463,.169)
  cyl(leg,ink,0,-.806,0,.195,.16,.172)
  cyl(leg,snow,0,-.927,0,.133,.159)
  const shoe=group(leg,0,-1.027,.129)
  box(shoe,snow,0,0,0,.444,.324,.717,.148)
  box(shoe,sole,0,-.124,0,.472,.124,.77,.059)
  box(shoe,blue,0,.001,-.274,.434,.177,.169,.066)
  for(let i=0;i<3;i++)box(shoe,ice,0,.158-i*.008,.024+i*.063,.256,.032,.035)
  for(let i=0;i<2;i++)box(shoe,blue,s*.215,.009,.018+i*.083,.022,.135,.041).rotation.x=-.55
 }
 const chair=group(root)
 cyl(chair,ice,0,.632,-.18,.093,.853)
 cyl(chair,ink,0,.357,-.18,.142,.4)
 box(chair,ink,0,.971,0,1.415,.226,1.183,.11)
 box(chair,shell,0,1.095,0,1.445,.145,1.17,.07)
 box(chair,ink,0,1.887,-.556,1.37,1.919,.308,.152).rotation.x=-.132
 box(chair,shell,0,2.518,-.513,1.12,.485,.258,.12)
 for(let i=0;i<5;i++){
  let a=group(chair,0,.186,-.18);a.rotation.y=PI*2*i/5+.63
  box(a,shell,0,0,.433,.12,.104,.927).rotation.x=.096
  cyl(a,jet,0,-.08,.841,.108,.121).rotation.z=PI/2
 }
 const laptop=group(body,0,.312,.848)
 box(laptop,ice,0,0,0,1.613,.065,.885)
 box(laptop,ink,0,.033,-.056,1.434,.01,.523)
 for(let j=0;j<5;j++)for(let i=0;i<14;i++)box(laptop,shell,(i-6.5)*.099,.041,-.25+j*.096,.088,.014,.083,0)
 let screen=group(laptop,0,0,.411);screen.rotation.x=.251
 box(screen,ice,0,.51,0,1.612,1.034,.063,.031)
 box(screen,jet,0,.508,-.032,1.566,.984,.012)
 box(screen,lit('#6cbbff'),0,.508,-.043,1.497,.918,.01)
 badge(screen,0,.51,.035,.64)
 const light=new T.PointLight('#8edfff',.73,2.7);light.position.set(0,.886,1.05);laptop.add(light)
 function pose(mode,t,stride=0,look=0){
  const sit=mode==='sit',wave=mode==='wave',blink=t%4.7
  chair.visible=laptop.visible=sit
  body.position.y=(sit?1.23:2.12)+.009*sin(t*2)+.075*Math.abs(sin(t*9))*stride
  head.rotation.set(sit?.122+sin(t*.78)*.081:-.02,look+.071*sin(t*.91),-.05+.039*sin(.86*t))
  eyes.forEach(eye=>eye.scale.y=blink>4.5?max(.05,Math.abs(4.6-blink)*10):1)
  for(let i=0;i<2;i++){
   const s=i*2-1,[hip,knee]=legs[i],[a,f]=arms[i],walk=s*sin(9*t)*stride
   hip.rotation.set(sit?-1.556:walk*.79,s*.08,s*.045)
   knee.rotation.x=sit?1.47:max(0,-s*cos(9*t))*.98*stride
   a.rotation.set(sit?-.247:.076-walk*.87,0,s*.14)
   f.rotation.set(sit?-1.36:-.172-.809*stride,0,-s*(sit?.441:.093))
   if(wave&&i){a.rotation.set(-.22,0,1.14);f.rotation.set(-.27,0,1.784+.31*sin(t*5))}
   hands[i].rotation.x=sit?-.15:0
   if(sit)f.rotation.x+=.039*sin(t*13+s*2)
  }
 }
 pose('sit',0)
 return {root,body,head,pose}
}
