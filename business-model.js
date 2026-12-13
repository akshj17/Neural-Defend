// Scenario arithmetic only. Detection benchmark scores are not loss-prevention rates.
;((root)=>{
 function transferLoss(payment,recovery){return payment*(1-recovery/100)}
 function annualCase({payment,count,prevention,recovery,hours,hourly,software,reviews}){
  const loss=transferLoss(payment,recovery)
  const annualTransfers=loss*count,response=hours*hourly*count
  const current=annualTransfers+response,cost=software+reviews
  const avoided=annualTransfers*prevention/100,remaining=annualTransfers-avoided
  // A prevented transfer can still require staff investigation. Keep that cost.
  const operating=response+cost,after=remaining+operating,net=avoided-cost
  return {loss,annualTransfers,response,current,cost,avoided,remaining,operating,after,net,
   roi:cost?net/cost*100:null,breakEven:annualTransfers?cost/annualTransfers*100:null}
 }
 function annualReturn(cost,avoided){
  if(!Number.isFinite(cost)||cost<=0||!Number.isFinite(avoided)||avoided<0)return null
  const net=avoided-cost
  return {net,roi:net/cost*100}
 }
 // Pitch slide 8 assumes one extra intercepted transfer and equal investigation costs.
 function demoCase(payment,recovery){
  const cost=180000+30000
  const loss=transferLoss(payment,recovery)
  return {cost,loss,...annualReturn(cost,loss)}
 }
 const model={annualCase,annualReturn,transferLoss,demoCase}
 if(typeof module==='object'&&module.exports)module.exports=model
 else root.NeuroCallBusinessModel=model
})(globalThis)
