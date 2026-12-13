;(()=>{
 const root=$('#business')
 const get=selector=>root.querySelector(selector)
 const put=(id,text)=>get('#'+id).textContent=text
 const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:2})
 const cash=n=>'₹'+fmt(n)
 const number=id=>get('#'+id).valueAsNumber
 const scenarios=[
  'A caller uses a client’s cloned voice to request an urgent withdrawal.',
  'A caller impersonates a private banking client to move funds to a new account.',
  'A caller uses the CFO’s cloned voice to request an urgent vendor payment.'
 ]
 let report='',animation
 function replay(){
  if(reduced)return
  animation?.kill()
  animation=gsap.timeline()
   .fromTo(get('.row .coin'),{left:'6%'},{left:'94%',duration:1.55,ease:'power1.inOut'},0)
   .fromTo(get('.row+.row .coin'),{left:'6%'},{left:'50%',duration:.95,ease:'power1.inOut'},0)
   .fromTo(get('.guard'),{scale:1},{scale:1.2,duration:.2,yoyo:true,repeat:1},.85)
   .fromTo(root.querySelectorAll('.result'),{opacity:.35},{opacity:1,duration:.35,stagger:-.5},1)
   .to(root.querySelectorAll('.coin'),{left:i=>i?'28%':'68%',duration:.45},2)
 }
 function calculate(){
  const payment=number('payment')*100000,staff=number('staff')
  const safe=!get('.stage').classList.contains('sent')
  put('amount',cash(payment));put('people',staff);put('requested',cash(payment))
  put('status',safe?'Payment stopped':'Payment completed')
  put('caption',safe?'Loss prevented':'Lost to the impostor')
  put('value',cash(payment));put('sent',cash(safe?0:payment));put('held',cash(safe?payment:0))
  put('detail',safe?'A callback confirmed the request was fake.':'The money went to the impostor’s account.')
  root.querySelectorAll('.sum').forEach(el=>el.textContent=cash(payment))

  // The receipt shows one transfer. Annual estimates compare both paths regardless of the selected receipt.
  const valid=get('#model').checkValidity()
  get('#download').disabled=!valid
  if(!valid){
   report=''
   for(const id of ['cost','net','roi','multiple'])put(id,'—')
   put('tip','Check the highlighted annual assumptions.')
   put('assumption','');put('working','')
   return
  }
  const rate=number('rate'),count=number('incidents'),prevention=number('prevent'),recovery=number('recovery')
  const reviews=number('reviews'),software=staff*rate
  const {cost,net,roi,avoided,annualTransfers,response,current,after}=NeuroCallBusinessModel.annualCase({
   payment,count,prevention,recovery,hours:number('hours'),hourly:number('hourly'),software,reviews
  })
  put('cost',cash(cost));put('net',cash(net));put('roi',fmt(roi)+'%');put('multiple',fmt(avoided/cost)+'×')
  put('tip','Break-even · Preventing '+cash(cost)+' in losses per year covers protection for '+staff+' employees.')
  const scenario=count===1&&prevention===100&&recovery===0?'one fully prevented loss this year and no recovery if paid':
   count+' fraudulent transfers per year, '+prevention+'% prevented and '+recovery+'% recovered on payments sent'
  put('assumption','Illustrative annual comparison assuming '+scenario+'. Sample annual fee of '+cash(rate)+' per employee'+(reviews?' plus '+cash(reviews)+' in review costs':'')+'. Actual results may vary.')
  const lines=[
   'Annual exposure after recovery = '+cash(annualTransfers),
   'Annual protection cost = '+staff+' × '+cash(rate)+' + '+cash(reviews)+' in reviews = '+cash(cost),
   'Loss avoided = '+cash(annualTransfers)+' × '+prevention+'% = '+cash(avoided),
   'Net savings = '+cash(avoided)+' − '+cash(cost)+' = '+cash(net),
   'ROI = net savings ÷ annual protection cost = '+fmt(roi)+'%',
   'Staff response costs of '+cash(response)+' apply to both outcomes.',
   'Total annual cost without NeuroCall = '+cash(current)+'. With NeuroCall = '+cash(after)+'.'
  ]
  get('#working').replaceChildren(...lines.map(line=>{const el=document.createElement('div');el.textContent=line;return el}))
  report=['NeuroCall | '+get('.tabs [aria-pressed=true]').textContent,get('#scenario').textContent,
   'One transfer at risk = '+cash(payment),'If intercepted before payment, money sent = ₹0.',
   get('#assumption').textContent,...lines,get('#tip').textContent,
   'Protected per ₹1 spent = '+fmt(avoided/cost)+'×',get('#calculator-evidence').textContent,
   ...Array.from(get('#calculator-evidence').querySelectorAll('a'),a=>a.href)].join('\n')
 }
 function select(group,index,animate=true){
  root.querySelectorAll(group+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  if(group==='.tabs')put('scenario',scenarios[index])
  else get('.stage').classList.toggle('sent',index===0)
  if(animate&&!reduced){
   gsap.fromTo(get('.paper'),{y:-12,opacity:.5},{y:0,opacity:1,duration:.35,overwrite:true})
   gsap.fromTo(get('.seal'),{scale:.55,rotation:-15},{scale:1,rotation:0,ease:'back.out(2)',duration:.5,overwrite:true})
  }
 }
 for(const group of ['.tabs','.modes']){
  root.querySelectorAll(group+' button').forEach((button,i)=>button.onclick=()=>{
   select(group,i);calculate()
  })
 }
 function reset(){
  get('#model').reset()
  root.querySelectorAll('input[type=range]').forEach(el=>el.value=el.defaultValue)
  select('.tabs',0,false);select('.modes',1,false);calculate()
 }
 root.addEventListener('input',calculate)
 get('#model').onsubmit=e=>e.preventDefault()
 get('#restore').onclick=reset
 get('#replay-transfer').hidden=reduced
 get('#replay-transfer').onclick=replay
 if(!reduced)ScrollTrigger.create({trigger:get('.board'),start:'top 78%',once:true,onEnter:replay})
 get('#download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
  a.download='NeuroCall-business-case.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 reset()
})()
