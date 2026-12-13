;(()=>{
 const root=$('#business')
 const get=selector=>root.querySelector(selector)
 const put=(id,text)=>get('#'+id).textContent=text
 const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:2})
 const cash=n=>'₹'+fmt(n)
 const number=id=>get('#'+id).valueAsNumber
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
  const payment=number('payment')*100000,recovery=number('recovery')
  const loss=NeuroCallBusinessModel.transferLoss(payment,recovery)
  put('amount',cash(payment))
  put('recovered',recovery+'%')
  const amount=payment===10000000?'₹1 crore':'₹'+number('payment')+' lakh'
  put('scenario','A caller posing as the CFO asked treasury to pay a vendor '+amount+'. NeuroCall flagged the voice. The team paused and called the CFO on the saved number. The CFO denied the request.')
  root.querySelectorAll('.sum').forEach(el=>el.textContent=cash(loss))
  put('working','If paid, '+cash(payment)+' sent − '+cash(payment-loss)+' recovered = '+cash(loss)+' lost. With the callback, ₹0 left the account.')
  const cost=number('budget'),avoided=number('avoided')
  const result=get('#model').checkValidity()&&NeuroCallBusinessModel.annualReturn(cost,avoided)
  const threshold=get('#budget').validity.valid?'Break-even requires '+cash(cost)+' in additional avoided losses per year. ':''
  const annual=result?('Your annual estimate · '+cash(avoided)+' avoided − '+cash(cost)+' cost = '+cash(result.net)+' net. ROI = net ÷ cost × 100 = '+fmt(result.roi)+'%. '+threshold):
   threshold+'Enter a positive annual cost and a non-negative avoided loss to estimate ROI.'
  const max=result?Math.max(cost,avoided):1
  get('#cost-bar').style.width=(result?100*cost/max:0)+'%'
  get('#benefit-bar').style.width=(result?100*avoided/max:0)+'%'
  const net=result?result.net:0
  get('#annual').style.setProperty('--roi-color',net>0?'#007659':net<0?'#be1739':'#554d63')
  put('roi-value',result?(net>0?'+':'')+fmt(result.roi)+'%':'—')
  put('roi-caption',result?(net===0?'Break-even':cash(Math.abs(net))+(net>0?' net savings':' net shortfall')):
   !get('#budget').validity.valid&&get('#budget').value?'Enter a cost above ₹0.':
   get('#budget').validity.valid?'Break-even at '+cash(cost)+' avoided.':'Enter both annual amounts.')
  report=['NeuroCall | Indian wealth management · simulated payment',get('#scenario').textContent,
   get('#working').textContent,'Transfer losses only. Investigation costs excluded.',
   result?annual:'Annual ROI unavailable without cost and avoided-loss data.',
   ...Array.from(root.querySelectorAll('.evidence a'),a=>a.href)].join('\n')
 }
 function reset(){
  get('#model').reset()
  root.querySelectorAll('input[type=range]').forEach(el=>el.value=el.defaultValue)
  calculate()
 }
 $('#words').addEventListener('click',event=>{
  if(!event.target.closest('#call-impact'))return
  get('#payment').value=25
  calculate()
 })
 get('#model').noValidate=true
 root.addEventListener('input',calculate)
 get('#model').onsubmit=e=>e.preventDefault()
 get('#restore').onclick=reset
 get('#replay-transfer').hidden=reduced
 get('#replay-transfer').onclick=replay
 if(!reduced)ScrollTrigger.create({trigger:get('.board'),start:'top 78%',onEnter:replay})
 get('#download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}))
  a.download='NeuroCall-business-case.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 reset()
})()
