const $=s=>document.querySelector(s),app=$('#app'),tabs=['Deployment','Work call','Security','Business case'],teams=['Treasury','Finance','Executive'],people=['Aarav Sharma','Priya Kapoor','Rohan Verma','Meera Iyer','Kabir Jain','Nisha Roy','Ravi Rao','Tara Shah','Kunal Sen'],models=['Galaxy S24','Pixel 9','Personal dialler'],policies=['Employee alert + callback','Alert + immediate security review']
const logo=[10,19,28,39,25,18,9].map((h,j)=>'<i style="height:'+h+'px;animation-delay:-'+j*.19+'s"></i>').join('')
$('.wave').innerHTML=logo
const art='<svg class="art" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:46},(_,i)=>'<path d="M-10 '+(170+i*3)+' Q76 '+(-15+4*i)+' 157 '+(174+i*1.3)+' T355 180 T530 '+(187+i*1.5)+' Q610 '+(350-i*3)+' 720 '+(125+i*3)+'" stroke="hsl('+(249+i*.5)+' 100% '+(55+27*Math.sin(i/14))+'%)" stroke-width="'+(i%9?1:2)+'" fill="none"/>').join('')+'</svg>'
let state,tab,timer,player
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
const defaults=[50,2500000,1,0,12000,25,180000,30000]
let values
function reset(){stop();state={team:0,policy:0,selected:[0,1],installed:[],connected:[],phase:0};values=[...defaults];go(0)}
function stop(){clearTimeout(timer);player?.pause()}
function play(file){player?.pause();player=new Audio('assets/'+file+'.m4a');player.play().catch(()=>{})}
function go(n){tab=n;render();if(innerWidth<781&&n!==0)$('nav').scrollIntoView();else window.scrollTo(0,0)}
function button(label,id,primary=true,disabled=false){return '<button data-action="'+id+'" class="'+(primary?'primary':'')+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
function metrics(list){return '<div class="metrics">'+list.map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>'}
function render(){
const s=state,team=teams[s.team],en=s.installed.length,ready=s.connected.length,who=people[s.connected[0]??s.installed[0]??s.selected[0]??s.team*3],ph=s.phase
$('nav').innerHTML=tabs.map((t,n)=>'<button data-tab="'+n+'" class="'+(n===tab?'on':'')+'" aria-current="'+(n===tab?'step':'false')+'"><b>'+(n+1)+'</b>'+t+'</button>').join('')
app.className=tab===1?'call':''
let l='',r='',cta='',head=en?ready?'Protection active':'App installed':'Awaiting deployment',desc=en?who:'Work profile',cmd='',detail=''
if(tab===0){
l='<h2>Managed devices</h2><p>Choose who gets the work app through mobile device management (MDM).</p><h3>Department</h3><div class="segment">'+teams.map((v,k)=>'<button data-team="'+k+'" aria-pressed="'+(s.team===k)+'" class="'+(s.team===k?'on':'')+'">'+v+'</button>').join('')+'</div><h3>Devices ('+s.selected.length+' selected)</h3>'
for(let j=0;j<3;j++){
let n=s.team*3+j,name=people[n]
l+='<label class="device"><input type="checkbox" data-id="'+n+'" '+(s.selected.includes(n)?'checked ':'')+(en||j===2?'disabled':'')+'><b class="initial">'+name.split(' ').map(x=>x[0]).join('')+'</b><span><b>'+name+'</b><small>'+models[j]+'</small></span><span class="chip '+(j===2?'off':'')+'">'+(j===2?'Unsupported':s.connected.includes(n)?'Connected':s.installed.includes(n)?'Installed':'Enrolled')+'</span></label>'
}
l+='<h3><label for="policy">Alert policy</label></h3><select id="policy" '+(en?'disabled':'')+'>'+policies.map((v,k)=>'<option '+(s.policy===k?'selected':'')+'>'+v+'</option>').join('')+'</select><small class="min">'+(en?ready?'Only authorised work calls are covered. Reset to change the pilot.':'The app needs a separate, authorised audio connection.':'Personal calls stay outside the pilot. One department per run.')+'</small>'
cta=button(!en?'Deploy to '+team:!ready?'Connect authorised work calls':'Open work call →',!en?'deploy':!ready?'connect':'call',true,!s.selected.length)
}else if(tab===1){
let titles=['Incoming work call','Listening…','Suspicious voice','Payment on hold','Calling back…','CFO denied request','Case escalated']
head=ready?titles[ph]:head
desc=ready?(ph===4?'Company directory':ph===5?'Verified office line':'CFO  ·  ₹25,00,000'):desc
l='<h2>'+who+' · '+team+'</h2><p>Simulated CFO impersonation</p>'
if(!ready){l+='<p>Deploy the app and connect a supported work line first.</p>';cta=button('Open deployment','home')}
else{
l+='<blockquote>“Pachchees lakh abhi transfer karo. Main meeting mein hoon.”</blockquote><p>Transfer ₹25 lakh now. I’m in a meeting.</p><ul class="steps">'+['Work call connected','Possible synthetic voice detected','Payment paused','CFO denied the request on a trusted line','Escalated to security'].map((x,k)=>'<li>'+([1,2,3,5,6][k]<=ph?'✓ ':'')+x+'</li>').join('')+'</ul><p>A voice signal is a warning. Always use independent verification and dual approval.</p>'
let options=[['Answer call','answer'],null,['Pause payment','hold'],['Call directory number','verify'],null,['Record & escalate','record'],['View security report','report']]
if(options[ph])cmd=button(...options[ph])
detail=['Tap to hear the recorded request.','Checking authorised call audio…',s.policy?'Security notified. Verify independently.':'Verify before paying.','Use the saved office number.','Contacting the CFO…','“Maine toh koi payment nahi maangi.”','₹25 lakh remains on hold.'][ph]
cta=button('View security dashboard','report',false)
}}
if(tab<2){
const status=(title,value,ok,path)=>'<div class="status"><svg viewBox="0 0 24 24" stroke="white" stroke-width="1.6" fill="none">'+path+'</svg><span><b>'+title+'</b><small>'+value+'</small></span><i>'+(ok?'✓':'○')+'</i></div>'
r='<section class="stage">'+art+'<div class="phone"><div class="spread">9:41 <span class="camera"></span>▮▮▮ ▰</div><div class="middle" aria-live="polite"><div class="wave '+(tab===1&&[1,4].includes(ph)?'active ':'')+(tab===1&&ph===2?'warn':'')+'">'+logo+'</div><h2>'+head+'</h2><p>'+desc+'</p>'+(detail?'<p>'+detail+'</p>':'')+cmd+'</div>'+status('Device setup',en?'App installed':'Not started',en,'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>')+status('NeuroCall protection',ready?'Work calls only':en?'Awaiting connection':'Not started',ready,'<path d="M12 2L3 6v6q1 6 9 10 8-4 9-10V6Z M8 12l3 3 5-6"/>')+'</div></section>'
}else if(tab===2){
let flagged=ph>=2,review=flagged&&(s.policy||ph===6)
l='<h2>Security dashboard</h2><p>'+team+' · current simulation</p>'+metrics([['Protected devices',ready+' / 3'],['Installed apps',en],['Work calls analysed',+flagged],['Suspicious calls',+flagged],['Pending investigations',+!!review],['Verified denials',+(ph>=5)]])+'<p>One device is unsupported. Only the demo work line can supply a signal.</p>'
cta=button('Calculate business impact →','roi')+button('Return to work call','call',false)
r='<section class="card night"><h2>Incident record</h2><p>'+policies[s.policy]+'</p>'+metrics([['Flagged exposure',money(flagged?2500000:0)],['Payment',ph>=3?'On hold':ph?'Pending':'No request']])+'<h3>'+who+'</h3><p>'+(ph>=5?'Directory callback complete. The CFO denied the request.':flagged?'Possible synthetic speech. Independent verification required.':'No alert recorded yet.')+'</p><p>'+(review?'Security review open.':ph>=2?'Awaiting employee escalation.':'Start the work call to test the policy.')+'</p><p>Exposure is the requested transfer amount. Avoided loss depends on what existing controls would have caught.</p></section>'
}else{
l='<h2>What could one call cost?</h2><p>Illustrative annual model. Edit any assumption.</p><div class="fields">'+['Protected employees','Transfer value (₹)','Successful incidents / year','Recovered (%)','Response cost / incident (₹)','Extra prevention (%)','Annual software fee (₹)','Extra reviews / year (₹)'].map((x,j)=>'<label>'+x+'<input type="number" data-field="'+j+'" value="'+values[j]+'" min="'+(j===0?1:0)+'" max="'+([3,5].includes(j)?100:1e10)+'" step="'+(j===0?1:'any')+'"></label>').join('')+'</div><small class="min">Count only incidents that would pass existing controls. Extra prevention is a scenario assumption, independent of benchmark accuracy.</small><details><summary>Working and pricing assumptions</summary><p>Loss = unrecovered transfer + response cost. Annual exposure = loss × incidents. Net benefit = exposure × extra prevention − software − reviews. ROI divides net benefit by total cost.</p><p>Example response cost = 8 hours × ₹1,500. Proposed pricing only. Up to 50 employees ₹15,000/month, up to 200 ₹45,000/month. Above 200 enter a custom fee.</p></details>'
cta=button('Restore example','restore',false)
r='<section class="card night"><h2>Annual business case</h2><div id="results" aria-live="polite"></div><div class="actions">'+button('Download 30-day pilot brief','brief')+'<a class="button" target="_blank" rel="noopener" href="https://neuraldefend.com/platform/neurocall">Request a pilot with Neural Defend ↗</a><small class="min">Select Request NeuroCall demo on the official page. Ask for a 15-minute treasury review.</small></div></section>'
}
app.innerHTML='<section class="card">'+l+'<div class="actions">'+cta+'</div></section>'+r
if(tab===3)calc()
}
function calc(){
const fields=[...document.querySelectorAll('[data-field]')],invalid=fields.some(el=>!el.value||!el.validity.valid)
$('[data-action=brief]').disabled=invalid
if(invalid){$('#results').innerHTML='<p>Enter valid non-negative values, percentages up to 100 and at least one employee. Enter a custom quote above 200 employees.</p>';return}
values=fields.map(e=>+e.value)
let [n,v,f,r,h,p,a,b]=values,loss=v*(1-r/100)+h,risk=f*loss,saved=risk*p/100,cost=a+b,net=saved-cost
const rows=[['One incident',money(loss)],['Annual exposure',money(risk)],['Potential savings',money(saved)],['Annual cost',money(cost)],['Net benefit',money(net)],['ROI',cost?(net/cost*100).toFixed(1)+'%':'Undefined']]
let msg=cost===0?'No cost entered.':risk===0?'No exposure to offset costs.':'Break-even requires '+(cost/risk*100).toFixed(1)+'% extra prevention.'+(cost>risk?' This exceeds current exposure.':'')
$('#results').innerHTML=metrics(rows)+'<p>'+msg+'</p><small>Compare callback completion, review time and incremental detections during the pilot. No guaranteed savings.</small>'
return ['NeuroCall | 30-day discovery pilot',teams[state.team]+' • '+n+' employees in financial model',policies[state.policy],'Proposed pilot for one authorised work line. CFO sponsor, IT and security reviewers.','Simulation only. No live device or banking connection.',...fields.map(x=>x.parentElement.textContent+' = '+x.value),...rows.map(x=>x.join('  ')),msg,'Week 1 — approve scope and enrol test devices. Week 2 — validate authorised stream. Week 3 — test consented examples. Week 4 — review alert timing, false positives, review costs and incremental catches.','Request a 15-minute fit check at https://neuraldefend.com/platform/neurocall'].join('\n')
}
document.addEventListener('input',e=>{
let x=e.target,k=x.dataset
if(k.field!=null){
if(+k.field===0){let n=+x.value;$('[data-field="6"]').value=n<=50?180000:n<=200?540000:''}
calc()
}
})
document.onchange=e=>{
let x=e.target,n=x.dataset.id
if(n!=null){state.selected=x.checked?[...state.selected,+n]:state.selected.filter(v=>v!==+n);render()}
if(x.id==='policy')state.policy=x.selectedIndex
}
document.onclick=e=>{
let x=e.target.closest('button');if(!x)return
let {team,tab:n,action:a}=x.dataset,s=state
if(n!=null)return go(+n)
if(x.id==='reset')return reset()
if(team!=null){if(+team===s.team)return;if(s.installed.length&&!confirm('Start a new simulation and clear this case?'))return;stop();Object.assign(s,{team:+team,selected:[team*3,team*3+1],installed:[],connected:[],phase:0});return render()}
if(a==='home')return go(0)
if(a==='deploy')s.installed=s.selected.filter(v=>v%3!==2)
if(a==='connect')s.connected=[...s.installed]
if(a==='call')return go(1)
if(a==='answer'||a==='verify'){let first=a==='answer';s.phase=first?1:4;play(first?'call':'reply');timer=setTimeout(()=>{s.phase=first?2:5;if(tab!==3)render()},2850)}
if(a==='hold')s.phase=3
if(a==='record')s.phase=6
if(a==='report')return go(2)
if(a==='roi')return go(3)
if(a==='restore')values=[...defaults]
if(a==='brief'){const url=URL.createObjectURL(new Blob([calc()],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');link.download='NeuroCall-pilot.txt';link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);return}
render()
}
reset()
if(location.hash==="#business")go(3)
