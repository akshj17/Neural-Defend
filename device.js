// One simulated work phone. The screen doubles as the fallback on devices without WebGL2.
function createHandset(host, reducedMotion) {
 const screen=document.createElement('canvas')
 screen.width=600
 screen.height=1230
 const ctx=screen.getContext('2d')
 let renderer,camera,scene,phone,texture,ui
 let pointer=0,progress=0,level=0,dirty=true,visible=true,last=-100
 const theme={idle:'#7000de',safe:'#00785c',danger:'#c41236',wait:'#a45100'}
 const targets={idle:-.335,wait:.24,danger:-.06,safe:-.2}
 function roundBox(x,y,w,h,r,color){
  ctx.beginPath()
  ctx.roundRect(x,y,w,h,r)
  ctx.fillStyle=color
  ctx.fill()
 }
 function text(str,y,size,color='#171322',weight=600,x=300){
  ctx.fillStyle=color
  ctx.font=weight+' '+size+'px Geist, Arial'
  ctx.textAlign='center'
  ctx.fillText(str,x,y)
 }
 function paint(t){
  const tone=theme[ui.mode],danger=ui.mode==='danger'
  const bg=ctx.createLinearGradient(0,0,170,1230)
  bg.addColorStop(0,'#ffffff')
  bg.addColorStop(.57,({idle:'#efe7ff',safe:'#def9f2',danger:'#ffe2e6',wait:'#fff1dc'})[ui.mode])
  bg.addColorStop(1,'#faf9ff')
  ctx.clearRect(0,0,600,1230)
  ctx.save()
  ctx.beginPath();ctx.roundRect(0,0,600,1230,80);ctx.clip()
  ctx.fillStyle=bg;ctx.fillRect(0,0,600,1230)
  text('9:41',56,30,'#171322',600,95)
  roundBox(212,20,176,48,28,'#0a0810')
  roundBox(345,34,20,20,12,'#201b32')
  for(let j=0;j<4;j++)roundBox(437+j*10,54-6*(j+1),7,6*(j+1),3,'#171322')
  roundBox(490,32,51,24,6,'#221b32')
  roundBox(543,39,4,11,2,'#221b32')
  text('NeuroCall',171,50,'#171322',700)
  text(ui.name,228,31,'#696178',400)
  // Reflective capsules track the same 50 Hz audio envelopes as the main call.
  const sample=player&&!player.paused?Math.floor(player.currentTime*50):-1
  const clip=envelope[currentClip]
  const peaks=[306,222,149,192,127,74,92,56,34]
  for(let i=-8;i<=8;i++){
   const d=Math.abs(i),x=300+30*i,w=25-d
   const energy=reducedMotion?1:sample>=0 ? .52+.8*(clip?.[sample-d]||0):1+.08*Math.sin(t*.003+i*.87)
   const h=peaks[d]*energy
   const g=ctx.createLinearGradient(x-w/2,0,x+w/2,0)
   const colored=danger||d===0||d===2||ui.mode==='safe'&&d===4
   const colors=colored?[tone,'#fffdff',tone,tone,'#ffffff']:['#aa9dc6','#fff','#d1c6e8','#a598bf','#fff']
   ;[0,.13,.34,.81,1].forEach((stop,k)=>g.addColorStop(stop,colors[k]))
   ctx.shadowColor=colored?tone+'50':'#48257d29'
   ctx.shadowBlur=12;ctx.shadowOffsetY=14
   roundBox(x-w/2,480-h/2,w,h,w/2,g)
   ctx.shadowColor='transparent'
   roundBox(x-w*.32,482-h/2,w*.64,5,4,'#ffffffca')
  }
  text(ui.title,755,48,tone,700)
  text(ui.sub,815,30,'#584f68',400)
  if(ui.busy||ui.risk){
   roundBox(82,855,436,15,9,'#ded6ec')
   roundBox(82,855,436*(ui.busy?progress:level)/100,15,9,tone)
  }
  if(ui.risk)text('Voice risk  '+level+'%',928,32,tone)
  const lines=[['App',ui.app],['Work line',ui.line]]
  lines.forEach(([label,value],i)=>{
   const y=967+93*i
   roundBox(41,y,518,80,25,'#ffffff')
   ctx.textAlign='left';ctx.font='600 28px Geist, Arial';ctx.fillStyle='#362f48';ctx.fillText(label,67,y+50)
   ctx.textAlign='right';ctx.fillStyle=['Connected','Installed'].includes(value)?theme.safe:'#726880';ctx.fillText(value,531,y+50)
  })
  roundBox(199,1197,202,10,6,'#251e32')
  ctx.restore()
  if(texture)texture.needsUpdate=true
 }
 function fallback(){
  renderer=null
  host.replaceChildren(screen)
  screen.className='flat'
 }
 function build(){
  const T=THREE
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.domElement.addEventListener('webglcontextlost',fallback)
  host.append(renderer.domElement)
  scene=new T.Scene()
  camera=new T.PerspectiveCamera(33,1,.1,30)
  camera.position.z=9.1
  phone=new T.Group()
  scene.add(phone)
  // A small studio reflection map gives the bevels alternating light and dark edges.
  const studio=document.createElement('canvas')
  studio.width=512;studio.height=256
  const c=studio.getContext('2d')
  const light=c.createLinearGradient(0,0,48,256)
  ;['#ffffff','#6c5885','#ffffff','#312849','#cdc4e9','#ffffff','#211639','#b7a0ec','#fff'].forEach((v,i)=>light.addColorStop(i/8,v))
  c.fillStyle=light;c.fillRect(0,0,512,256)
  const reflection=new T.CanvasTexture(studio)
  reflection.mapping=T.EquirectangularReflectionMapping
  reflection.colorSpace=T.SRGBColorSpace
  scene.environment=reflection
  scene.add(new T.AmbientLight(0xffffff,.9))
  const key=new T.DirectionalLight(0xffffff,2.2)
  key.position.set(3,5,5);scene.add(key)
  const metal=new T.MeshStandardMaterial({color:0xc7bade,metalness:.86,roughness:.19})
  const edge=new T.MeshStandardMaterial({color:0x282138,metalness:.55,roughness:.2})
  function outline(width,height,r){
   const path=new T.Shape(),w=width/2,h=height/2
   path.moveTo(-w+r,-h);path.lineTo(w-r,-h);path.quadraticCurveTo(w,-h,w,-h+r)
   path.lineTo(w,h-r);path.quadraticCurveTo(w,h,w-r,h);path.lineTo(-w+r,h)
   path.quadraticCurveTo(-w,h,-w,h-r);path.lineTo(-w,-h+r);path.quadraticCurveTo(-w,-h,-w+r,-h)
   return path
  }
  function add(geometry,material,z,x=0,y=0){
   const mesh=new T.Mesh(geometry,material)
   mesh.position.set(x,y,z)
   phone.add(mesh)
  }
  function shell(w,h,z,bevel,mat){
   add(new T.ExtrudeGeometry(outline(w,h,.33),{depth:.15,bevelSize:bevel,bevelThickness:bevel,bevelSegments:5}),mat,z)
  }
  shell(2.13,4.28,-.105,.075,metal)
  shell(2.13,4.28,-.02,.031,edge)
  for(const [x,y,h] of [[1.145,.53,.53],[-1.145,.89,.34],[-1.145,.43,.34]])add(new T.BoxGeometry(.04,h,.095),metal,0,x,y)
  texture=new T.CanvasTexture(screen)
  texture.colorSpace=T.SRGBColorSpace
  texture.generateMipmaps=false;texture.minFilter=T.LinearFilter
  const face=new T.ShapeGeometry(outline(2.03,4.16,.29))
  const {position,uv}=face.attributes
  for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/2.03+.5,position.getY(i)/4.16+.5)
  add(face,new T.MeshBasicMaterial({map:texture,transparent:true}),.164)
  phone.rotation.set(-.08,-.33,-.10)
  new ResizeObserver(()=>{
   if(!renderer||!host.clientHeight)return
   renderer.setSize(host.clientWidth,host.clientHeight,false)
   camera.aspect=host.clientWidth/host.clientHeight
   camera.updateProjectionMatrix()
   dirty=true
  }).observe(host)
 }
 try{build()}catch{fallback()}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting}).observe(host)
 document.fonts.ready.then(()=>dirty=true)
 host.onpointermove=e=>pointer=(e.clientX-host.getBoundingClientRect().left)/host.clientWidth-.5
 host.onpointerleave=()=>pointer=0
 function frame(t){
  requestAnimationFrame(frame)
  if(!visible||document.hidden||!ui||t-last<32||(!dirty&&reducedMotion))return
  last=t
  paint(reducedMotion?0:t)
  if(renderer){
   if(!reducedMotion){
    phone.rotation.y+=(targets[ui.mode]+pointer*.38-phone.rotation.y)*.085
    phone.position.y=.052*Math.sin(t*.0016)
   }
   renderer.render(scene,camera)
  }
  dirty=false
 }
 requestAnimationFrame(frame)
 return (data,percent=0,score=0)=>{
  ui=data;progress=percent;level=score;dirty=true
 }
}
