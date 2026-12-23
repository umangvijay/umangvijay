// Orthographic portrait export. Run with Node and sharp from the repository root.
import * as T from 'three'
import {person,vec} from './model.mjs'
import sharp from 'sharp'
const sc=new T.Scene(),avatar=person(sc)
avatar.pose('stand',1,0,-.11)
avatar.root.rotation.y=.38
sc.updateMatrixWorld(true)
const W=1250,b=Buffer.alloc(W*W*4),depth=new Float32Array(W*W).fill(-Infinity)
const key=vec(-.66,.8,.72).normalize(),rim=vec(.85,.74,-.36).normalize()
sc.traverseVisible(o=>{
 if(!o.isMesh)return
 const g=o.geometry,idx=g.index,p=g.attributes.position,n=g.attributes.normal,m=o.material,normals=new T.Matrix3().getNormalMatrix(o.matrixWorld)
 const vertices=[]
 for(let i=0;i<p.count;i++){
  let v=vec().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
  let N=vec().fromBufferAttribute(n,i).applyNormalMatrix(normals)
  let x=W*(.5+v.x/2.52),y=W*(.5-(v.y-3.76)/2.52)
  let k=Math.max(0,N.dot(key)),r=Math.max(0,N.dot(rim)),spec=Math.pow(Math.max(0,N.dot(vec(-.32,.41,.856))),26)*.16
  let c=m.color.clone()
  if(!m.isMeshBasicMaterial){
   c.multiplyScalar(.48+.86*k)
   c.r+=spec+.03*r*r;c.g+=spec+.39*r*r;c.b+=spec+.7*r*r
   let v=Math.max(0,-N.y)*.18;c.g+=v*.22;c.b+=v*.44
  }
  c.convertLinearToSRGB()
  vertices.push([x,y,v.z,c.r*255,c.g*255,c.b*255])
 }
 for(let i=0;i<(idx?idx.count:p.count);i+=3){
  let A=vertices[idx?idx.getX(i):i],B=vertices[idx?idx.getX(i+1):i+1],C=vertices[idx?idx.getX(i+2):i+2]
  const ax=A[0],ay=A[1],dx=B[0]-ax,dy=B[1]-ay,ex=C[0]-ax,ey=C[1]-ay,D=dx*ey-ex*dy
  if(D>=0)continue
  let x0=Math.max(0,Math.ceil(Math.min(ax,B[0],C[0]))),x1=Math.min(W-1,Math.max(ax,B[0],C[0])),y1=Math.min(W-1,Math.max(ay,B[1],C[1]))
  for(let y=Math.max(0,Math.ceil(Math.min(ay,B[1],C[1])));y<=y1;y++)for(let x=x0;x<=x1;x++){
   let u=((x-ax)*ey-(y-ay)*ex)/D,v=((y-ay)*dx-(x-ax)*dy)/D,w=1-u-v
   if(Math.min(u,v,w)<-1e-6)continue
   let z=A[2]*w+B[2]*u+C[2]*v,j=y*W+x
   if(depth[j]>=z)continue
   depth[j]=z
   for(let q=0;q<3;q++)b[j*4+q]=Math.min(255,A[q+3]*w+B[q+3]*u+C[q+3]*v)
   b[j*4+3]=255
  }
 }
})
await sharp(b,{raw:{width:W,height:W,channels:4}}).resize(570).png({palette:true,colours:256}).toFile('docs/portfolio/avatar.png')
