const $=q=>document.querySelector(q)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const phone='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 2.2c.8-.6 2-.3 2.5.5l2.1 4.6c.3.7.1 1.4-.4 1.9l-1.8 1.7a16 16 0 005.6 5.5l1.6-1.8c.5-.5 1.3-.7 2-.4l4.4 2.1c1 .5 1.2 1.5.7 2.5l-1.3 2c-.7 1-2 1.5-3.3 1.3C10.2 21 3 13.8 1.9 6.7c-.2-1.3.3-2.6 1.4-3.3Z"/></svg>'
let player,currentClip,sound=true,tick,stage='start'
createWave()
// Caption times follow speaker changes in the two ElevenLabs recordings.
const dialogue={
 call:[
  [0,'You','Hello? Haan sir, boliye.'],
  [2.27,'Caller','Haan, suno… woh vendor wali payment abhi pending hai na?'],
  [6.65,'You','Ji sir, pachchees lakh wali? Aapka approval baaki hai.'],
  [10.49,'Caller','Haan, wahi. Abhi release kar do, main meeting mein hoon.'],
  [13.98,'Caller','Mail thodi der mein karta hoon.']
 ],
 reply:[
  [0,'You','Sir, abhi aapne pachchees lakh release karne ko kaha tha na?'],
  [3.41,'CFO','Maine toh koi payment nahi maangi.']
 ]
}
const duration={call:15.48,reply:6.07}
function caption(clip,seconds){
 const [,speaker,line]=dialogue[clip].findLast(([time])=>seconds>=time)
 return speaker+' · “'+line+'”'
}
function syncCaption(clip,seconds){
 const p=$('#words p')
 const line=caption(clip,seconds)
 if(p.textContent!==line)p.textContent=line
}
const btn=(id,label,alt=false)=>'<button id="'+id+'" class="pill '+(alt?'secondary':'')+'">'+label+'</button>'
function stopAudio(){
 if(tick){gsap.ticker.remove(tick);tick=null}
 if(player){player.onended=player.onerror=null;player.pause();player=null}
}
function play(clip,done,onTime,offset=0){
 stopAudio()
 currentClip=clip
 const track=player=new Audio('assets/'+clip+'.m4a')
 track.muted=!sound
 track.currentTime=offset
 const end=()=>{
  if(player!==track)return
  stopAudio()
  done()
 }
 track.onended=end
 // Drive cues from playback, including seeks and buffering. Use a clock only if audio fails.
 let fallbackStart
 track.onerror=()=>{
  if(track!==player||fallbackStart!==undefined)return
  fallbackStart=performance.now()-1000*(track.currentTime||offset)
  track.pause()
  $('#signal span').textContent='Captions only'
 }
 tick=()=>{
  if(track!==player)return
  const fallback=fallbackStart!==undefined
  const seconds=fallback?(performance.now()-fallbackStart)/1000:track.currentTime
  onTime?.(seconds)
  if(fallback&&seconds>=duration[clip])end()
 }
 gsap.ticker.add(tick)
 track.play().catch(()=>track.onerror?.())
}
function draw(title,desc,label,buttons,mode='',note='Simulated call · No real payment'){
 $('.visual').dataset.mode=mode
 $('#signal span').textContent=label
 $('#without').setAttribute('aria-pressed',!protectedCall)
 $('#with').setAttribute('aria-pressed',protectedCall)
 $('#words').innerHTML='<h1 tabindex="-1" class="'+(stage==='start'?'':'compact')+'">'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+(buttons?'<div class="actions">'+buttons+'</div>':'')+'<p class="note">'+note+'</p>'
 if(!reduced)gsap.fromTo('#words',{opacity:0,y:14},{opacity:1,y:0,duration:.42,overwrite:true})
}
let protectedCall=false,firstPaid=false,autoReplay
$('#seek').max=duration.call-.05
$('#without').onclick=()=>go('start')
$('#with').onclick=()=>go('rewind')
// Scripted cues for the recorded request. Audio volume drives only the glass waveform.
const alertTime=12.65
// Hold the estimate while the employee speaks. Only the caller adds evidence.
const cues=[[0,0],[2.27,0],[2.95,17],[3.34,13],[4.3,32],[4.9,26],[5.8,48],[6.65,41],
 [10.49,41],[11.1,58],[11.65,52],[12.15,69],[alertTime,83],[13.4,87],[13.98,81],[14.8,89],[duration.call,92]]
function showRisk(seconds){
 const next=cues.findIndex(([time])=>time>seconds)
 let score=cues.at(-1)[1]
 if(next>0){
  const [start,low]=cues[next-1],[end,high]=cues[next]
  score=Math.round(low+(high-low)*(seconds-start)/(end-start))
 }
 const label=score===0?'Listening…':score+'%'
 if($('#risk-value').textContent===label)return
 $('#risk-value').textContent=label
 $('#risk i').style.transform='scaleX('+score/100+')'
}
function warning(seconds){
 stage='warning'
 draw('Possible cloned voice.',caption('call',seconds),'High risk · Verify caller',btn('pause-payment','Pause payment')+btn('inspect','Replay audio',true),'danger','Simulated alert · Pause ₹25 lakh and call the CFO')
}
function protectedReplay(offset=0){
 $('#risk').hidden=false
 showRisk(offset)
 const update=seconds=>{
  showRisk(seconds)
  if(stage==='rewind'&&seconds>=alertTime)warning(seconds)
  else syncCaption('call',seconds)
 }
 play('call',()=>{
  update(duration.call)
  $('#review').hidden=false
 },update,offset)
}
$('#seek').oninput=e=>{
 $('#review output').value=(+e.target.value).toFixed(2)
}
function go(next,offset=0){
 stopAudio()
 clearTimeout(autoReplay)
 stage=next
 if(next==='start'){protectedCall=false;firstPaid=false}
 if(next==='rewind'){
  protectedCall=true
  $('#seek').value=alertTime
  $('#review output').value=alertTime
 }
 $('#risk').hidden=$('#review').hidden=true
 const callStatus={start:'Example',answer:'Call in progress',proceed:'Paid in demo',choose:'Call ended',rewind:'Payment pending','pause-payment':'On hold in demo'}
 if(callStatus[next])$('#call-state').textContent=callStatus[next]
 if(next==='start')draw('Would you bet<br>₹25 lakh on<br>this voice?','','CFO calling',btn('answer',phone+'Answer call'),'','First, take the call without NeuroCall.')
 if(next==='answer'||next==='rewind'){
  draw('₹25,00,000',caption('call',offset),protectedCall?'Analysing voice':'CFO · Connected','','',protectedCall?'Same recording · Simulated detection':'Simulated call · No real payment')
  if(protectedCall)protectedReplay(offset)
  else play('call',()=>go('choose'),seconds=>syncCaption('call',seconds))
 }
 if(next==='choose')draw('Release ₹25 lakh?','The caller said approval would follow by email.','Call ended',btn('proceed','Proceed with payment'))
 if(next==='proceed'){
  firstPaid=true
  draw('₹25 lakh sent<br>to an impostor.','The same call will replay with NeuroCall in a moment.','Transfer complete',btn('rewind','Watch with NeuroCall'),'danger')
  autoReplay=setTimeout(()=>go('rewind'),3500)
 }
 if(next==='pause-payment')draw('Payment paused.','Verify the request on the CFO’s saved company number.','₹25 lakh on hold',btn('callback',phone+'Call CFO'),'warn','Company directory · Simulated callback')
 if(next==='callback'){
  draw('CFO connected',caption('reply',0),'Company directory','','','Payment on hold · Simulated callback')
  play('reply',()=>go('denied'),seconds=>syncCaption('reply',seconds))
 }
 if(next==='denied')draw('Request denied.','The CFO confirmed the request was fake. The payment stays on hold.','Callback complete',btn('escalated','Escalate to security →'),'safe')
 if(next==='escalated')draw('₹25 lakh on hold.',!firstPaid?'You paused the payment and verified the request with the CFO.':'Without NeuroCall, you sent the payment. This time the warning prompted a callback before release.','Security notified','<a class="pill" href="#business">Estimate your ROI ↓</a>'+btn('start','Try again',true),'safe','Simulated escalation · No real payment')
}
$('#words').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.id==='inspect'){
  const offset=+$('#seek').value
  go('rewind',offset)
  return
 }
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
function menu(open){
 $('#pages').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>menu(!$('#pages').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#pages').classList.contains('open')){menu(false);$('#menu').focus()}})
