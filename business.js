// Both paths use the same exposure. A held request incurs no transfer loss.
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
  const rate=prevention/100
  for(const s of sliders)s.style.setProperty('--progress',100*(+s.value-s.min)/(s.max-s.min)+'%')
  presets.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===payment))
  set('#amount',money(payment));set('#freq',count);set('#rate',prevention+'%')
  const valid=form.checkValidity()
  $('#call-state').hidden=payment!==2500000
  $('#download').disabled=!valid
  $('#comparison').hidden=!valid
  gsap.killTweensOf(display)
  if(!valid){
   for(const id of ['#paid','#net','#roi','#costSummary','#working'])set(id,'—')
   set('#threshold',staff>200&&!$('#software').value?'Enter a software quote for more than 200 staff.':'Check the highlighted costs below.')
   set('#outcome','Check assumptions')
   return
  }
  const loss=payment*(1-recovery/100),response=hours*hourly,incident=loss+response
  const current=incident*count,cost=software+reviews,avoided=current*rate
  const remaining=current-avoided,after=remaining+cost,net=avoided-cost
  const max=Math.max(current,after,1)
  const roi=cost?percent(net/cost*100)+' ROI':'ROI undefined'
  const threshold=!cost?'No annual cost entered.':!current?'No losses to offset the annual cost.':cost>current?'Even preventing every loss would leave a shortfall.':'Prevent '+percent(cost/current*100)+' of current losses to break even.'
  set('#paid',money(loss));set('#current',money(current));set('#afterTotal',money(after))
  set('#costSummary',money(cost)+' / year')
  set('#outcome',net<0?'Estimated extra annual cost':'Estimated annual savings')
  set('#roi',roi)
  set('#threshold',threshold)
  const paint=()=>set('#net',money(display.value))
  if(reduced){display.value=Math.abs(net);paint()}
  else gsap.to(display,{value:Math.abs(net),duration:.46,ease:'power3.out',onUpdate:paint})
  for(const [id,value] of [['#before',current],['#remaining',remaining],['#fees',cost]]){
   $(id).style.width=100*value/max+'%'
  }
  const lines=[
   ['Cost of one scam',money(loss)+' + '+hours+' h × '+money(hourly)+' = '+money(incident)],
   ['Annual losses avoided',money(incident)+' × '+count+' × '+prevention+'% = '+money(avoided)],
   ['Annual net benefit',money(avoided)+' − '+money(software)+' − '+money(reviews)+' = '+money(net)]
  ]
  $('#working').replaceChildren(...lines.map(([label,formula])=>{
   const row=document.createElement('div'),title=document.createElement('b')
   title.textContent=label;row.append(title,' ',formula);return row
  }))
  report=['NeuroCall | Illustrative annual business case for Indian wealth management',
   'Payment at risk '+money(payment),'Successful scams per year after existing checks '+count,
   'Additional prevention assumed '+prevention+'%',...Array.from(form.elements,e=>e.parentNode.textContent+' = '+e.value),
   ...lines.map(row=>row.join('  ')),'Current annual loss '+money(current),'Remaining losses plus annual costs '+money(after),roi,threshold,
   'Assumptions are editable. No live detection or savings are claimed. Test one authorised line for 30 days and measure additional catches, false alarms and review time.',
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
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
  a.download='NeuroCall-business-case.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 calculate()
})()
