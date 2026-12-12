// Both paths use the same exposure. A held request has no transfer loss, but still incurs response time.
;(()=>{
 const rupees=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0})
 const money=n=>rupees.format(Math.round(n)||0)
 const percent=n=>Number(n.toFixed(1))+'%'
 const set=(id,text)=>$(id).textContent=text
 const board=$('#business'),form=$('#model'),sliders=[...board.querySelectorAll('input[type=range]')]
 const presets=[...board.querySelectorAll('[data-size]')]
 const display={value:0}
 if(!reduced){
  gsap.from('#business .track i',{scaleX:0,transformOrigin:'left',duration:.85,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:'#comparison',start:'top 96%',once:true}})
 }
 let report=''
 function calculate(){
  const [payment,count,prevention]=sliders.map(el=>el.valueAsNumber)
  const [staff,recovery,hours,hourly,software,reviews]=[...form.elements].map(el=>el.valueAsNumber)
  for(const s of sliders)s.style.setProperty('--progress',100*(+s.value-s.min)/(s.max-s.min)+'%')
  presets.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===payment))
  set('#amount',money(payment));set('#freq',count);set('#rate',prevention+'%')
  const valid=form.checkValidity()
  $('#call-state').hidden=payment!==2500000
  $('#download').disabled=!valid
  $('#comparison').hidden=!valid
  gsap.killTweensOf(display)
  if(!valid){
   report=''
   for(const id of ['#paid','#net','#roi','#costSummary','#working'])set(id,'—')
   set('#threshold',staff>200&&!$('#software').value?'Enter a software quote for more than 200 staff.':'Check the highlighted costs below.')
   set('#outcome','Check assumptions')
   return
  }
  const {loss,annualTransfers,response,current,cost,avoided,remaining,operating,after,net,roi:roiValue,breakEven}=NeuroCallBusinessModel.annualCase({payment,count,prevention,recovery,hours,hourly,software,reviews})
  const max=Math.max(current,after,1)
  const roi=roiValue===null?'ROI undefined':percent(roiValue)+' ROI'
  const threshold=!cost?'No extra annual cost entered.':breakEven===null?'No transfer losses to offset the extra cost.':breakEven>100?'Even preventing every transfer would not cover the extra cost.':'Prevent '+percent(breakEven)+' of baseline transfer losses to break even.'
  const breakdown='At '+prevention+'% assumed prevention, transfer loss is '+money(remaining)+'. Staff time and fees are '+money(operating)+'.'
  set('#paid',money(loss));set('#current',money(current));set('#afterTotal',money(after))
  set('#costSummary',money(cost)+' / year')
  set('#outcome',net<0?'Estimated extra annual cost':'Estimated annual net savings')
  set('#roi',roi)
  set('#threshold',breakdown+' '+threshold)
  const paint=()=>set('#net',money(display.value))
  if(reduced){display.value=Math.abs(net);paint()}
  else gsap.to(display,{value:Math.abs(net),duration:.46,ease:'power3.out',onUpdate:paint})
  for(const [id,value] of [['#before',annualTransfers],['#baseline-costs',response],['#remaining',remaining],['#fees',operating]]){
   $(id).style.width=100*value/max+'%'
  }
  const lines=[
   ['Annual transfer exposure',money(loss)+' × '+count+' = '+money(annualTransfers)],
   ['Transfer loss avoided (assumed)',money(annualTransfers)+' × '+prevention+'% = '+money(avoided)],
   ['Staff response retained',hours+' h × '+money(hourly)+' × '+count+' = '+money(response)],
   ['Annual cost with NeuroCall',money(remaining)+' + '+money(response)+' + '+money(software)+' + '+money(reviews)+' = '+money(after)],
   ['Annual net savings',money(avoided)+' − '+money(software)+' − '+money(reviews)+' = '+money(net)]
  ]
  $('#working').replaceChildren(...lines.map(([label,formula])=>{
   const row=document.createElement('div'),title=document.createElement('b')
   title.textContent=label;row.append(title,' ',formula);return row
  }))
  report=['NeuroCall | Illustrative annual business case for Indian wealth management',
   'Payment at risk (scenario) '+money(payment),'Baseline scams per year after existing checks (scenario) '+count,
   'Additional prevention assumed '+prevention+'%',...Array.from(form.elements,e=>e.parentNode.textContent+' = '+e.value),
   ...lines.map(row=>row.join('  ')),'Annual cost without NeuroCall '+money(current),'Annual cost with NeuroCall '+money(after),roi,breakdown,threshold,
   'Staff response costs are retained for all baseline incidents, including held transfers. Extra review cost is additional to that response time.',
   'Evidence checked 13 December 2026: Arcas 90M wideband benchmark — 4,524 clips, 99.60% accuracy, 0.4% false negative rate, 0.4% false positive rate. Model test results do not establish financial prevention.',
   'https://www.podonos.com/blog/audio-deepfake-detection-benchmark-telephony-leaderboards',
   'Neural Defend’s guide provides no live NeuroCall accuracy or financial-return figures. Fees and all financial inputs here are editable examples, not a vendor quote or recorded customer savings.',
   'https://neuraldefend.com/insights/topics/voice-deepfake-detection-for-contact-centers',
   'No guaranteed savings are claimed. Test one authorised line and measure additional prevention, false alarms, response time and actual costs.',
   'https://neuraldefend.com/platform/neurocall'].join('\n')
 }
 board.addEventListener('input',event=>{
  if(event.target.id==='staff'){
   const n=event.target.valueAsNumber
   $('#software').value=n<=50?180000:n<=200?540000:''
  }
  calculate()
 })
 form.onsubmit=e=>e.preventDefault()
 for(const b of presets)b.onclick=()=>{$('#transfer').value=b.dataset.size;calculate()}
 $('#restore').onclick=()=>{form.reset();sliders.forEach(s=>s.value=s.defaultValue);calculate()}
 $('#download').onclick=()=>{
  if(!report)return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
  a.download='NeuroCall-business-case.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 calculate()
})()
