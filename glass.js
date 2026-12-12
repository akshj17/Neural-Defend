// RMS envelope at 50 Hz from each approved recording.
const envelope={
call:[0.093, 0.148, 0.235, 0.161, 0.521, 0.568, 0.48, 0.218, 0.145, 0.109, 0.129, 0.256, 0.281, 0.509, 0.717, 0.775, 0.766, 0.589, 0.264, 0.197, 0.149, 0.134, 0.21, 0.312, 0.569, 0.762, 0.865, 0.777, 0.906, 1.0, 0.717, 0.934, 0.839, 0.469, 0.447, 0.475, 0.725, 0.509, 0.447, 0.174, 0.123, 0.111, 0.562, 0.651, 0.728, 0.497, 0.357, 0.638, 0.776, 0.771, 0.82, 0.753, 0.614, 0.283, 0.173, 0.464, 0.694, 0.779, 0.703, 0.777, 0.706, 0.629, 0.334, 0.211, 0.226, 0.198, 0.197, 0.642, 0.81, 0.634, 0.461, 0.253, 0.305, 0.403, 0.511, 0.703, 0.536, 0.424, 0.451, 0.356, 0.209, 0.174, 0.131, 0.155, 0.152, 0.118, 0.152, 0.166, 0.145, 0.172, 0.184, 0.175, 0.183, 0.159, 0.191, 0.176, 0.225, 0.427, 0.517, 0.703, 0.746, 0.767, 0.584, 0.669, 0.7, 0.8, 0.715, 0.703, 0.646, 0.275, 0.208, 0.692, 0.838, 0.774, 0.478, 0.589, 0.631, 0.576, 0.654, 0.789, 0.782, 0.618, 0.372, 0.328, 0.338, 0.306, 0.294, 0.291, 0.237, 0.186, 0.185, 0.198, 0.26],
reply:[0.285, 0.29, 0.305, 0.311, 0.288, 0.318, 0.239, 0.403, 0.411, 0.455, 0.382, 0.65, 0.643, 0.638, 0.801, 0.823, 0.783, 0.547, 0.395, 0.339, 0.289, 0.268, 0.229, 0.282, 0.35, 0.318, 0.209, 0.229, 0.281, 0.195, 0.211, 0.23, 0.242, 0.197, 0.3, 0.288, 0.25, 0.215, 0.213, 0.197, 0.194, 0.203, 0.192, 0.178, 0.231, 0.286, 0.306, 0.328, 0.316, 0.323, 0.369, 0.342, 0.413, 0.413, 0.407, 0.353, 0.454, 0.474, 0.478, 0.507, 0.563, 0.396, 0.391, 0.439, 0.553, 0.591, 0.429, 0.237, 0.217, 0.276, 0.57, 0.329, 0.216, 0.226, 0.214, 0.625, 0.824, 0.724, 0.682, 0.58, 0.27, 0.215, 0.259, 0.751, 0.957, 1.0, 0.906, 0.587, 0.588, 0.775, 0.812, 0.727, 0.55, 0.543, 0.535, 0.524, 0.679, 0.76, 0.664, 0.616, 0.615, 0.594, 0.507, 0.522, 0.666, 0.877, 0.859, 0.707, 0.545, 0.454, 0.471, 0.324, 0.341, 0.411, 0.405, 0.403, 0.292, 0.252, 0.339, 0.311, 0.364, 0.147, 0.283, 0.309, 0.306, 0.272, 0.179, 0.289, 0.327, 0.275, 0.224, 0.195, 0.235, 0.041],
};
// Orthographic glass capsules. Each quad shades a cylindrical body with hemispherical ends.
function glassRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false})
 if(!gl)return
 const program=gl.createProgram()
 function compile(type,src){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 compile(gl.VERTEX_SHADER,`attribute vec2 corner;
 uniform vec3 shape;
 uniform float radius;
 varying vec2 uv;
 void main(){
   uv=corner*vec2(1.04,shape.z+0.04);
   gl_Position=vec4(shape.x+uv.x*radius,uv.y*radius*2.48,0.,1.);
 }`)
 compile(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;
 uniform vec3 shape;
 uniform vec3 tone;
 uniform float lightShift;
 float spot(float x,float w){return exp(-x*x/w);}
 void main(){
   float cap=shape.z-1.;
   vec2 p=vec2(uv.x,uv.y-clamp(uv.y,-cap,cap));
   float r=length(p);
   if(r>1.0)discard;
   float z=sqrt(max(0.,1.-r*r));
   float h=uv.y/shape.z;
   vec3 n=vec3(p,z);
   vec3 refl=reflect(vec3(0.,0.,-1.),n);
   float x=p.x-lightShift*z*.15;
   float f=pow(1.-z,2.);
   float tint=shape.y;
   vec3 clear=mix(vec3(.965,.955,1.),vec3(.72,.66,.86),.49+.16*x+.18*cos(4.*x+1.)+.14*h);
   vec3 color=mix(clear,tone*(.9+.33*z-.24*x+.12*sin(5.*h)),tint);
   color+=mix(vec3(.075),vec3(.18,.17,.18),tint)*spot(x+.35,.18)*(.5+.45*h);
   color+=mix(vec3(.045),vec3(.12,.085,.08),tint)*spot(h+.68,.055);
   color*=1.-.34*spot(r-.90,.006)-.32*f;
   color+=vec3(.64,.66,.76)*spot(r-.975,.0006);
   color+=vec3(.52,.49,.53)*(spot(x+.755,.012)+spot(x-.804,.006))*(1.-abs(p.y));
   color+=vec3(.3,.27,.34)*spot(refl.y-.94,.018)*smoothstep(.1,.85,p.y);
   color+=vec3(1.3)*spot(p.y-.69,.015)*spot(x+.11,.17);
   color+=vec3(.93)*spot(p.y+.65,.037)*spot(x-.21,.25);
   color+=vec3(.32)*spot(x+.48,.09)*spot(p.y-.42,.11);
   gl_FragColor=vec4(color,1.-smoothstep(.961,1.,r));
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const loc=gl.getAttribLocation(program,'corner')
 gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
 const uni=name=>gl.getUniformLocation(program,name)
 const s=uni('shape'),rad=uni('radius'),tone=uni('tone'),light=uni('lightShift')
 return (bars,shift,mode)=>{
  const w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
  if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w/2.48);gl.viewport(0,0,w,canvas.height)}
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.uniform1f(light,shift)
  for(const b of bars){
   const c=({warn:[1,.51,.025],safe:[.01,.68,.46],loss:[.97,.03,.15]})[mode]
   gl.uniform3fv(tone,b.idx===0&&c?c:[.49,.005,.93])
   gl.uniform1f(rad,b.w)
   gl.uniform3f(s,b.x,b.tint,b.h/b.w/2.48)
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
 }
}
function createWave(){
 const wave=document.querySelector('#wave'),canvas=wave.querySelector('canvas')
 const heights=[.78,.66,.43,.58,.47,.27,.38,.27,.185,.12,.075]
 const bars=Array.from({length:21},(_,i)=>{
  const idx=i-10,d=Math.abs(idx),node=document.createElement('i')
  const w=.052-.00031*d*d,tint=d===0||d===2?1:0
  node.style.width=w*100+'%';node.style.setProperty('--skew',idx*-2+'deg')
  if(tint)node.className='tinted'
  wave.firstElementChild.append(node)
  return {node,idx,w,tint,h:heights[d],base:heights[d]}
 })
 const space=(1-bars.reduce((v,b)=>v+b.w,0))/20
 let pos=-1
 bars.forEach(b=>{b.x=pos+b.w;pos+=2*(b.w+space)})
 let render,visible=true,pointer=0,last=-100
 try{render=glassRenderer(canvas)}catch(e){console.warn(e)}
 wave.classList.toggle('glass',!!render)
 canvas.onwebglcontextlost=()=>{render=null;wave.classList.remove('glass')}
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(wave)
 wave.onpointermove=e=>pointer=(e.clientX-wave.getBoundingClientRect().left)/wave.clientWidth*2-1
 wave.onpointerleave=()=>pointer=0
 function frame(time){
  requestAnimationFrame(frame)
  if(!visible||time-last<(reduced?250:30))return
  last=time
  const mode=wave.parentElement.dataset.mode
  const playing=player&&!player.paused,clip=envelope[currentClip]
  for(const b of bars){
   const envelopeIndex=playing?Math.floor(player.currentTime*50)-Math.abs(b.idx):0
   const strength=playing?.58+.66*(clip[envelopeIndex]||0):1+.06*Math.sin(time*.003+b.idx*1.1)
   const hover=pointer?Math.exp(-((pointer-b.x)**2)*70)*.16:0
   const target=reduced?b.base:Math.min(.97,Math.max(b.w*2.55,b.base*(strength+hover)))
   b.h+=(target-b.h)*.53
   b.node.style.height=b.h*100+'%'
   
  }
  if(render)render(bars,pointer,mode)
 }
 requestAnimationFrame(frame)
}
