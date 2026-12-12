const $=q=>document.querySelector(q)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const phone='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 2.2c.8-.6 2-.3 2.5.5l2.1 4.6c.3.7.1 1.4-.4 1.9l-1.8 1.7a16 16 0 005.6 5.5l1.6-1.8c.5-.5 1.3-.7 2-.4l4.4 2.1c1 .5 1.2 1.5.7 2.5l-1.3 2c-.7 1-2 1.5-3.3 1.3C10.2 21 3 13.8 1.9 6.7c-.2-1.3.3-2.6 1.4-3.3Z"/></svg>'
let player,currentClip,sound=true,pending,stage='start'
createWave()
const text='“Pachchees lakh abhi transfer karo. Main meeting mein hoon.”'
const btn=(id,label,alt=false)=>'<button id="'+id+'" class="pill '+(alt?'secondary':'')+'">'+label+'</button>'
function stopAudio(){
 clearTimeout(pending)
 if(player){player.onended=player.onerror=player.ontimeupdate=null;player.pause();player=null}
}
function play(clip,done){
 stopAudio()
 currentClip=clip
 const track=player=new Audio('assets/'+clip+'.m4a')
 track.muted=!sound
 const end=()=>{if(player===track){stopAudio();done()}}
 track.onended=end
 track.onerror=()=>{if(track===player){$('#signal span').textContent='Captions only';clearTimeout(pending);pending=setTimeout(end,3100)}}
 track.play().catch(()=>track.onerror?.())
}
function draw(title,desc,label,buttons,mode='',note='Simulated call · No real payment'){
 $('.visual').dataset.mode=mode
 $('#signal span').textContent=label
 $('#inspection').innerHTML=''
 $('#words').innerHTML='<h1 tabindex="-1" class="'+(stage==='start'?'':'compact')+'">'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+(buttons?'<div class="actions">'+buttons+'</div>':'')+'<p class="note">'+note+'</p>'
 if(!reduced)gsap.fromTo('#words',{opacity:0,y:14},{opacity:1,y:0,duration:.42,overwrite:true})
}
function go(next){
 stopAudio();stage=next
 if(next==='start')draw('Would you bet<br>₹25 lakh on<br>this voice?','','CFO calling',btn('answer',phone+'Answer call'))
 if(next==='answer'||next==='rewind'){
  const replay=next==='rewind'
  draw('₹25,00,000',text,replay?'Analysing voice':'CFO · Connected','', '',replay?'Simulated analysis · Recorded voice':'Simulated call · Transfer ₹25 lakh now. I’m in a meeting.')
  if(replay&&!reduced)gsap.fromTo('#wave',{scaleX:.28,opacity:.25},{scaleX:1,opacity:1,duration:.62,ease:'power3.out',overwrite:true})
  play('call',()=>go(replay?'warning':'choose'))
  if(replay)player.ontimeupdate=()=>{if(player.currentTime>1.55){$('.visual').dataset.mode='warn';$('#signal span').textContent='Simulated alert'}}
 }
 if(next==='choose')draw('Release ₹25 lakh?',text,'Your decision',btn('proceed','Proceed',true)+btn('verify','Pause & verify')+btn('answer','Listen again',true))
 if(next==='proceed')draw('₹25 lakh sent<br>to an impostor.','In this scenario, the request cleared your existing checks. Hear the same call with a warning.','Transfer complete',btn('rewind','↶ Replay with NeuroCall'),'loss')
 if(next==='verify'||next==='callback'){
  draw('Calling the CFO…','“Maine toh koi payment nahi maangi.”','Company directory','','','Simulated callback · I never requested a payment.')
  play('reply',()=>go(next==='verify'?'held':'denied'))
 }
 if(next==='held')draw('You stopped<br>the transfer.','The CFO denied the request. See the extra warning your team could receive.','Payment on hold',btn('rewind','↶ Replay with NeuroCall'),'safe')
 if(next==='warning'){
  draw('Possible cloned voice.','Pause the transfer and call the CFO using the company directory.','Verify caller',btn('callback',phone+'Call saved number')+btn('inspect','Replay segment',true),'warn','Simulated alert · No live detection')
  $('#inspection').innerHTML='<label for="seek">Illustrative review marker · <output>1.55</output> s</label><input id="seek" type="range" min="0" max="2.6" step=".01" value="1.55" aria-label="Replay from this second">'
  $('#seek').oninput=e=>{$('#inspection output').value=(+e.target.value).toFixed(2);stopAudio()}
  $('#inspect').onclick=()=>{play('call',()=>$('#signal span').textContent='Verify caller');player.currentTime=+$('#seek').value;$('#signal span').textContent='Replaying sample'}
 }
 if(next==='denied')draw('Request denied.','The CFO confirmed the request was fake. The payment stays on hold.','Callback complete',btn('escalated','Escalate to security →'),'safe')
 if(next==='escalated')draw('Case escalated.','₹25 lakh remained on hold. Your team made the decision.','Security notified','<a class="pill" href="#business">Estimate your ROI ↓</a>'+btn('start','Try again',true),'safe')
}
$('#words').onclick=e=>{
 const b=e.target.closest('button')
 if(!b||b.id==='inspect')return
 go(b.id)
 if(e.detail===0)$('#words h1').focus({preventScroll:true})
}
function updateSound(){
 $('#sound').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3Z"/><path d="'+(sound?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')+'"/></svg>Sound '+(sound?'on':'off')
 $('#sound').setAttribute('aria-pressed',sound)
 if(player)player.muted=!sound
}
$('#sound').onclick=()=>{sound=!sound;updateSound()}
$('#restart').onclick=()=>{go('start');window.scrollTo(0,0)}
updateSound();go('start')
if(!reduced){
 gsap.registerPlugin(ScrollTrigger)
 gsap.to('.visual',{yPercent:16,scale:.92,scrollTrigger:{trigger:'#call',start:'top top',end:'bottom top',scrub:.5}})
 document.querySelectorAll('.chapter').forEach(el=>gsap.from(el.children,{y:40,opacity:0,stagger:.09,duration:.6,scrollTrigger:{trigger:el,start:'top 93%',once:true}}))
}
$('#quality').onchange=()=>$('#accuracy').textContent=['99.93%','99.60%','98.94%'][$('#quality').selectedIndex]
$('#quality').onchange()
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
const inputs=[['Typical payment',2500000,100000,10000000,100000],['Protected employees',50,1,500,1],['Successful incidents per year',1,0,5,.1],['Recovered (%)',0,0,100],['Response cost per incident (₹)',12000,0,1e10],['Extra prevention (%)',25,0,100],['Annual software quote (₹)',180000,0,1e10],['Annual extra reviews (₹)',30000,0,1e10]]
$('#model').innerHTML=inputs.map(([name,value,min,max,step],i)=>(i===3?'<details><summary>Pricing and assumptions</summary><p>Proposed monthly fees are ₹15,000 for up to 50 employees and ₹45,000 for up to 200. Enter an annual quote above 200. Extra prevention is an assumption independent of model accuracy.</p>':'')+'<label>'+(step?'<span class="item">'+name+'<output></output></span>':name)+'<input required type="'+(step?'range':'number')+'" min="'+min+'" max="'+max+'" step="'+(step||'any')+'" value="'+value+'"></label>').join('')+'</details>'
const fields=[...$('#model').querySelectorAll('input')]
let report
function calculate(){
 const [v,n,f,r,h,p,a,b]=fields.map(el=>+el.value)
 $('#model').querySelectorAll('output').forEach((out,i)=>out.value=[money(v),n,f][i])
 const invalid=fields.some(el=>!el.validity.valid)
 $('#download').disabled=invalid
 if(invalid){$('#result').innerHTML='<p>Check your assumptions and enter an annual quote for teams above 200.</p>';return}
 const risk=(v*(1-r/100)+h)*f,cost=a+b,net=risk*p/100-cost
 const rows=[['Annual exposure',money(risk)],['Annual cost',money(cost)],['ROI',cost?(100*net/cost).toFixed(1)+'%':'Undefined'],['Break-even prevention',risk?(100*cost/risk).toFixed(1)+'%':'No exposure']]
 $('#result').innerHTML='<strong>'+money(net)+'</strong>'+rows.map(([key,val])=>'<div class="item">'+key+'<b>'+val+'</b></div>').join('')+'<p class="note">Exposure × extra prevention − software and review costs.</p><br>'
 report=['NeuroCall | Illustrative annual business case',...fields.map((el,i)=>inputs[i][0]+' = '+el.value),...rows.map(row=>row.join(' — ')),'Net benefit = '+money(net),'Test on one authorised treasury line for 30 days. Measure missed cases, false alarms, callback times and extra review costs.','Prices and outcomes are assumptions. Request a review at https://neuraldefend.com/platform/neurocall'].join('\n')
}
$('#model').oninput=e=>{
 if(e.target===fields[1]){
  const n=+e.target.value
  fields[6].value=n<=50?180000:n<=200?540000:''
  if(n>200)$('#model details').open=true
 }
 calculate()
}
$('#model').onsubmit=e=>e.preventDefault()
$('#download').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
 a.download='NeuroCall-business-case.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
calculate()
function menu(open){
 $('#pages').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>menu(!$('#pages').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#pages').classList.contains('open')){menu(false);$('#menu').focus()}})
