const $=q=>document.querySelector(q)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const handset=createHandset($('#device'),reduced)
const teams=['Treasury','Finance','Executive']
const staff=[
 ['Aarav Sharma','Priya Kapoor','Rohan Verma'],
 ['Meera Iyer','Kabir Jain','Nisha Roy'],
 ['Aditya Rao','Tara Shah','Kunal Sen']
]
const devices=['Galaxy S24','Pixel 9','Personal phone']
const policies=['Employee alert, then manual escalation','Notify security immediately']
const steps=['Select employees','Remote installation','Connect work calls','Security dashboard']
const primary=(id,label,disabled=false)=>'<button class="pill" data-action="'+id+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
const more=(id,label)=>'<button class="ghost" data-action="'+id+'">'+label+'</button>'
const actions=html=>'<div class="flow">'+html+'</div>'
const pair=(label,value,detail='')=>'<div class="pair"><span>'+label+(detail?'<small>'+detail+'</small>':'')+'</span><b>'+value+'</b></div>'
const metric=(label,value)=>'<div><small>'+label+'</small><b>'+value+'</b></div>'
const track='<div class="track"><i></i></div>'
let state,task,screenData
const selected=()=>state.people.map(i=>staff[state.team][i])
const who=()=>selected()[0]||teams[state.team]
function reset(){
 stopAudio()
 task?.kill()
 state={team:0,people:[0,1],phase:'select',policy:0,installed:false,connected:false,score:0}
 $('[data-playback]').textContent='Simulation only · No device or call access'
 render(false)
}
function show(phase){
 state.phase=phase
 render()
}
function updatePhone(title,sub,mode='idle',busy=false,risk=false){
 const app=state.installed?'Installed':state.phase==='installing'?'Installing':'Pending'
 const line=state.connected?'Connected':state.phase==='connecting'?'Connecting':'Disconnected'
 screenData={name:who(),title,sub,mode,app,line,busy,risk}
 $('.scene').dataset.mode=mode
 $('#mdm b').textContent=state.installed?'App installed':state.phase==='installing'?'Installing…':state.people.length+' selected'
 $('#line b').textContent=line
 $('#mdm').classList.toggle('live',state.installed)
 $('#line').classList.toggle('live',state.connected)
 handset(screenData,0,state.score)
}
function render(animate=true){
 const {phase,people,connected,team,policy}=state
 const count=people.length
 const step=phase==='select'?0:['install','installing'].includes(phase)?1:!connected?2:3
 document.querySelectorAll('.progress li').forEach((li,i)=>{
  li.classList.toggle('done',i<step)
  li.querySelector('b').textContent=i<step?'✓':i+1
  if(i===step)li.setAttribute('aria-current','step')
  else li.removeAttribute('aria-current')
 })
 $('#step').textContent='0'+(step+1)+' / '+steps[step]
 let title,description,controls='',mode=''
 const phones=count+' '+(count===1?'phone':'phones')
 if(!step){
  title='Deploy with <em>MDM.</em>'
  description='<strong>Mobile device management (MDM)</strong> lets IT install NeuroCall remotely. Choose the employees who need it on their company phones.'
  controls='<div class="switch" role="group" aria-label="Department">'+teams.map((name,i)=>'<button data-team="'+i+'" aria-pressed="'+(team===i)+'">'+name+'</button>').join('')+'</div>'
  controls+='<div class="list">'+staff[team].map((name,i)=>'<label class="device"><input type="checkbox" data-device="'+i+'" '+(people.includes(i)?'checked ':'')+(i===2?'disabled':'')+'><span class="initial">'+name.split(' ').map(w=>w[0]).join('')+'</span><span>'+name+'<small>'+devices[i]+'</small></span><span class="chip '+(i===2?'':'ok')+'">'+(i===2?'Excluded':'Enrolled')+'</span></label>').join('')+'</div>'
  controls+=actions(primary('install',count?'Review '+phones+' →':'Select an employee',!count))
  updatePhone(count?'Work profile':'Select a phone',teams[team]+'  ·  MDM')
 }else if(step===1){
  const busy=phase==='installing'
  title=busy?'Installing…':'Install remotely.'
  description='IT sends NeuroCall to the selected phones through <strong>MDM</strong>. Installing the app alone gives it no access to calls.'
  controls=selected().map((name,i)=>pair(name,busy?'Installing…':'Enrolled',devices[people[i]])).join('')
  controls+=busy?track:actions(primary('deploy','Install via MDM →')+more('select','Edit selection'))
  updatePhone(busy?'Installing…':'Ready to install',phones+'  ·  '+teams[team],'idle',busy)
 }else if(!connected){
  const busy=phase==='connecting'
  title=busy?'Connecting…':'App installed.'
  description='<strong>Work calls are still disconnected.</strong> IT must separately connect an authorised work line. Personal calls stay private.'
  controls=pair('MDM installation','<span class="green">✓ '+count+' of '+count+' installed</span>')+pair(teams[team]+' work line',busy?'Connecting…':'Disconnected','Company calling app')
  controls+=busy?track:'<label class="policy" for="policy">When a call is flagged</label><select id="policy">'+policies.map((p,i)=>'<option '+(i===policy?'selected':'')+'>'+p+'</option>').join('')+'</select>'+actions(primary('connect','Connect authorised work calls →'))
  updatePhone(busy?'Connecting…':'App installed','Audio access pending','wait',busy)
 }else{
  const flagged=['alert','held','reply','denied','reported'].includes(phase)
  const paused=flagged&&phase!=='alert'
  const checked=['denied','reported'].includes(phase)
  const notified=flagged&&(policy||phase==='reported')
  const status=notified?'Review open':flagged?'Employee alerted':'No alerts'
  const views={
   ready:['Security dashboard','The '+teams[team]+' work line is connected. Run the CFO call to see what security can review.','Line connected','Ready for a test','safe'],
   call:['Checking the call.',who()+' is taking a simulated work call. The caller claims to be the CFO.','CFO calling','Work call','idle'],
   alert:['Possible cloned voice.','The caller wants ₹25 lakh released. Pause the payment and verify the request independently.','High risk','₹25 lakh requested','danger'],
   held:['Payment paused.','Call the CFO on the number saved in the company directory.','On hold','₹25 lakh','wait'],
   reply:['Calling the CFO…','The employee is checking the request on the saved office number.','Calling back','Company directory','idle'],
   denied:['Request denied.','The CFO confirmed the request was fake. The payment stays on hold.','CFO verified','Request denied','safe'],
   reported:['Security notified.','Security can review the alert, payment hold and callback result in one incident record.','Case recorded','₹25 lakh on hold','safe']
  }
  const [heading,copy,head,sub,tone]=views[phase]
  title=heading;description=copy;mode=tone
  updatePhone(head,sub,tone,false,['call','alert'].includes(phase))
  controls='<div class="counts">'+metric('Apps installed',count)+metric('Work lines',1)+metric('Flagged calls',+flagged)+'</div>'
  if(['call','alert','reply'].includes(phase)){
   controls+='<div id="caption"></div>'
   if(phase!=='reply')controls+='<div id="meter">Simulated voice risk <b id="risk-score"></b></div>'+track
  }else{
   controls+=pair(who(),status,teams[team]+' · '+(policy?'Immediate review':'Manual escalation'))
   if(paused)controls+=pair('Payment','₹25 lakh on hold')
   if(checked)controls+=pair('Directory callback','Request denied')
  }
  const buttons={
   ready:primary('answer','Run test call →')+more('brief','Pilot brief ↓'),
   call:more('cancel','End test'),
   alert:primary('held','Pause payment')+(policy?'<small>Security notified</small>':''),
   held:primary('verify','Call CFO →'),
   reply:more('held','End callback'),
   denied:primary('reported',policy?'Send callback result →':'Escalate to security →'),
   reported:'<a href="./index.html#business" class="pill">See financial impact →</a>'+more('brief','Pilot brief ↓')+more('cancel','Run again')
  }
  controls+=actions(buttons[phase])
 }
 $('#title').className=mode
 $('#title').innerHTML=title
 $('#explain').innerHTML=description
 $('#controls').innerHTML=controls
 if(animate&&!reduced){
  gsap.fromTo('#copy, #controls',{opacity:.15,y:12},{opacity:1,y:0,duration:.32,stagger:.045,overwrite:true})
  gsap.fromTo('.badge',{scale:.94},{scale:1,duration:.46,ease:'back.out(2)',overwrite:true})
 }
}
function provision(install){
 show(install?'installing':'connecting')
 const value={percent:0}
 task=gsap.to(value,{percent:100,duration:reduced ? .12 : 1.55,ease:'power2.inOut',onUpdate(){
  $('.track i').style.transform='scaleX('+value.percent/100+')'
  handset(screenData,value.percent)
 },onComplete(){
  if(install)state.installed=true
  else state.connected=true
  show(install?'installed':'ready')
 }})
}
function startCall(clip){
 const callback=clip==='reply'
 state.score=0
 show(callback?'reply':'call')
 function sync(seconds){
  if(!callback&&seconds>=alertTime&&state.phase==='call')show('alert')
  const words=caption(clip,seconds)
  if($('#caption').textContent!==words)$('#caption').textContent=words
  if(callback)return
  state.score=riskAt(seconds)
  $('#risk-score').textContent=state.score?state.score+'%':'Listening…'
  $('.track i').classList.toggle('red',state.phase==='alert')
  $('.track i').style.transform='scaleX('+state.score/100+')'
  handset(screenData,0,state.score)
 }
 sync(0)
 play(clip,()=>callback?show('denied'):sync(duration.call),sync)
}
function downloadBrief(){
 const plan=['NeuroCall · Proposed 30-day pilot · Simulation',teams[state.team]+' · '+selected().length+' managed phones · 1 authorised work line',policies[state.policy],
 'Week 1 — Agree scope, notice, consent and access with IT and security.',
 'Week 2 — Assign the app via MDM. Connect the approved work stream separately. Exclude personal calls.',
 'Week 3 — Test consented calls. Record false alerts, missed cases and callback completion.',
 'Week 4 — Compare incremental protection and costs with existing controls. Disconnect access when the pilot ends.',
 'https://neuraldefend.com/platform/neurocall']
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([plan.join('\n')],{type:'text/plain;charset=utf-8'}))
 link.download='NeuroCall-pilot.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
$('#controls').onchange=e=>{
 const el=e.target
 if(el.id==='policy'){state.policy=el.selectedIndex;return}
 if(el.dataset.device===undefined||el.disabled)return
 state.people=[...document.querySelectorAll('[data-device]:checked')].map(input=>+input.dataset.device)
 render(false)
 $('[data-device="'+el.dataset.device+'"]').focus({preventScroll:true})
}
$('#controls').onclick=e=>{
 const button=e.target.closest('button')
 if(!button||button.disabled)return
 const {team,action}=button.dataset
 if(team!==undefined){
  if(+team===state.team)return
  state.team=+team;state.people=[0,1];render(false)
  $('[data-team="'+team+'"]').focus({preventScroll:true})
  return
 }
 if(action==='brief'){downloadBrief();return}
 if(action==='deploy'||action==='connect')provision(action==='deploy')
 else if(action==='answer'||action==='verify')startCall(action==='answer'?'call':'reply')
 else {stopAudio();show(action==='cancel'?'ready':action)}
 if(e.detail===0)$('#title').focus({preventScroll:true})
 if(innerWidth<=780)$('.progress').scrollIntoView({behavior:reduced?'instant':'smooth'})
}
$('#reset').onclick=()=>{reset();window.scrollTo(0,0)}
if(location.hash==='#business')location.replace('./index.html#business')
reset()
