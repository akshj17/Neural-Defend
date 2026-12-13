const {test}=require('node:test')
const assert=require('node:assert/strict')
const {annualCase}=require('../business-model.js')

const example={payment:2500000,count:1,prevention:25,recovery:0,hours:8,hourly:1500,software:180000,reviews:30000}

test('net savings use avoided transfers, retaining response time',()=>{
 const result=annualCase(example)
 assert.equal(result.current,2512000)
 assert.equal(result.avoided,625000)
 assert.equal(result.remaining,1875000)
 assert.equal(result.response,12000)
 assert.equal(result.operating,222000)
 assert.equal(result.after,2097000)
 assert.equal(result.net,415000)
 assert.equal(result.breakEven,8.4)
 assert.equal(result.current-result.after,result.net)
})

test('100% assumed prevention removes transfer loss while retaining response and fees',()=>{
 const result=annualCase({...example,prevention:100})
 assert.equal(result.remaining,0)
 assert.equal(result.response,12000)
 assert.equal(result.after,222000)
 assert.equal(result.net,2290000)
})

test('zero prevention provides no savings and adds only incremental costs',()=>{
 const result=annualCase({...example,prevention:0})
 assert.equal(result.avoided,0)
 assert.equal(result.after,2722000)
 assert.equal(result.net,-210000)
 assert.equal(result.roi,-100)
})

test('no incidents or fully recovered transfers cannot fund the extra fees',()=>{
 const none=annualCase({...example,count:0})
 assert.equal(none.current,0)
 assert.equal(none.after,210000)
 assert.equal(none.net,-210000)
 assert.equal(none.breakEven,null)
 const recovered=annualCase({...example,recovery:100})
 assert.equal(recovered.annualTransfers,0)
 assert.equal(recovered.response,12000)
 assert.equal(recovered.after,222000)
 assert.equal(recovered.net,-210000)
 assert.equal(recovered.breakEven,null)
})

test('zero extra fees have no ROI denominator and no break-even cost',()=>{
 const result=annualCase({...example,software:0,reviews:0})
 assert.equal(result.roi,null)
 assert.equal(result.breakEven,0)
 assert.equal(result.net,625000)
})

test('fractional annual incident rates apply recovery before prevention',()=>{
 const result=annualCase({...example,payment:500000,count:0.1,recovery:20,prevention:40,hours:2})
 assert.equal(result.annualTransfers,40000)
 assert.equal(result.response,300)
 assert.equal(result.avoided,16000)
 assert.equal(result.after,234300)
 assert.equal(result.net,-194000)
})

test('one intercepted ₹50 lakh transfer covers the example annual cost 25 times',()=>{
 const result=annualCase({...example,payment:5000000,prevention:100,software:50*4000,reviews:0})
 assert.equal(result.cost,200000)
 assert.equal(result.net,4800000)
 assert.equal(result.roi,2400)
 assert.equal(result.avoided/result.cost,25)
})

test('the call shows unrecovered principal only',()=>{
 const {transferLoss}=require('../business-model.js')
 assert.equal(transferLoss(2500000,0),2500000)
 assert.equal(transferLoss(2500000,20),2000000)
 assert.equal(transferLoss(2500000,100),0)
})

test('annual returns need independent inputs, including an explicit zero for no benefit',()=>{
 const {annualReturn}=require('../business-model.js')
 for(const pair of [[0,100],[NaN,100],[100,NaN],[100,-1],[100,undefined]])assert.equal(annualReturn(...pair),null)
 assert.deepEqual(annualReturn(100,0),{net:-100,roi:-100})
 assert.deepEqual(annualReturn(100,100),{net:0,roi:0})
 assert.deepEqual(annualReturn(100,120),{net:20,roi:20})
})

test('demo ROI tracks payment and recovery against the pitch cost',()=>{
 const {demoCase}=require('../business-model.js')
 const example=demoCase(2500000,0)
 assert.equal(example.cost,210000)
 assert.equal(example.net,2290000)
 assert.equal(example.roi.toFixed(2),'1090.48')
 assert.equal(demoCase(300000,30).roi,0)
 assert.equal(demoCase(2500000,100).roi,-100)
})
