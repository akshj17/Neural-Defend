;(()=>{
 const root=$('#business')
 const get=selector=>root.querySelector(selector)
 const put=(id,text)=>get('#'+id).textContent=text
 const fmt=n=>n.toLocaleString('en-IN',{maximumFractionDigits:2})
 const cash=n=>'₹'+fmt(n)
 const number=id=>get('#'+id).valueAsNumber
 let report,animation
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
  const {loss,cost,net,roi}=NeuroCallBusinessModel.demoCase(payment,recovery)
  put('amount',cash(payment))
  put('recovered',recovery+'%')
  const amount=payment===10000000?'₹1 crore':'₹'+number('payment')+' lakh'
  put('scenario','A caller posing as the CFO asked treasury to pay a vendor '+amount+'. NeuroCall flagged the voice. The team paused and called the CFO on the saved number. The CFO denied the request.')
  root.querySelectorAll('.sum').forEach(el=>el.textContent=cash(loss))
  put('working','If paid, '+cash(payment)+' sent − '+cash(payment-loss)+' recovered = '+cash(loss)+' lost. With the callback, ₹0 left the account.')
  const max=Math.max(cost,loss)
  put('cost',cash(cost))
  put('avoided',cash(loss))
  get('#cost-bar').style.width=100*cost/max+'%'
  get('#benefit-bar').style.width=100*loss/max+'%'
  get('#annual').style.setProperty('--roi-color',net>0?'#007659':net<0?'#be1739':'#554d63')
  put('roi-value',(net>0?'+':'')+fmt(roi)+'%')
  put('roi-caption',net===0?'Break-even':cash(Math.abs(net))+(net>0?' net savings':' net shortfall'))
  report={payment,recovery,loss,cost,net,roi,
   sources:Array.from(root.querySelectorAll('.evidence a'),a=>({label:a.textContent.replace(' ↗',''),url:a.href}))}
 }
 function reset(){
  root.querySelectorAll('input[type=range]').forEach(el=>el.value=el.defaultValue)
  calculate()
 }
 $('#words').addEventListener('click',event=>{
  if(!event.target.closest('#call-impact'))return
  get('#payment').value=25
  calculate()
 })
 root.addEventListener('input',calculate)
 get('#restore').onclick=reset
 get('#replay-transfer').hidden=reduced
 get('#replay-transfer').onclick=replay
 if(!reduced)ScrollTrigger.create({trigger:get('.board'),start:'top 78%',onEnter:replay})
 get('#download').onclick=()=>businessPDF(report).save('NeuroCall-business-case.pdf')
 reset()
})()
