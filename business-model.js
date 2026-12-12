// Scenario arithmetic only. Detection benchmark scores are not loss-prevention rates.
;((root)=>{
 function annualCase({payment,count,prevention,recovery,hours,hourly,software,reviews}){
  const loss=payment*(1-recovery/100)
  const annualTransfers=loss*count,response=hours*hourly*count
  const current=annualTransfers+response,cost=software+reviews
  const avoided=annualTransfers*prevention/100,remaining=annualTransfers-avoided
  // A prevented transfer can still require staff investigation. Keep that cost.
  const operating=response+cost,after=remaining+operating,net=avoided-cost
  return {loss,annualTransfers,response,current,cost,avoided,remaining,operating,after,net,
   roi:cost?net/cost*100:null,breakEven:annualTransfers?cost/annualTransfers*100:null}
 }
 if(typeof module==='object'&&module.exports)module.exports={annualCase}
 else root.NeuroCallBusinessModel={annualCase}
})(globalThis)
