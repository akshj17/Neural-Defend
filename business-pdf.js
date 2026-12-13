// All assets are local so the download also works from the offline demo.
function businessPDF({payment,recovery,loss,cost,net,roi,sources}) {
 const doc=new jspdf.jsPDF({format:'a4',unit:'pt',compress:true,putOnlyUsedFonts:true})
 doc.setProperties({title:'NeuroCall | Treasury business case',author:'NeuroCall'})
 for(const [name,data] of Object.entries(pdfFonts)){
  const file='Geist-'+name+'.ttf'
  doc.addFileToVFS(file,data)
  doc.addFont(file,'Geist',name==='Bold'?'bold':'normal')
 }
 const ink='#16131E',gray='#605B70',purple='#6900D9',green='#007659',red='#BD1534'
 const money=n=>'₹'+Math.round(n).toLocaleString('en-IN')
 const text=(str,x,y,size,color=ink,bold=false,align='left')=>{
  doc.setFont('Geist',bold?'bold':'normal').setFontSize(size).setTextColor(color)
  doc.text(str,x,y,{align})
 }
 const box=(x,y,w,h,r,color)=>doc.setFillColor(color).roundedRect(x,y,w,h,r,r,'F')
 const rule=y=>doc.setDrawColor('#E6E1EF').line(38,y,557,y)
 const outcome=net>0?green:net<0?red:ink
 const percent=roi.toLocaleString('en-IN',{maximumFractionDigits:2})+'%'
 ;[8,15,23,15,8].forEach((h,i)=>box(38+i*5,43-h/2,3,h,1.5,purple))
 text('NeuroCall',68,50,19,ink,true)
 text('INDIAN WEALTH MANAGEMENT   /   SIMULATION',557,47,9,purple,true,'right')
 rule(71)
 text('What did the callback prevent?',38,119,29,ink,true)
 text('A caller posing as the CFO requested a vendor payment. After a simulated alert, treasury',38,147,11,gray)
 text('paused the transfer and called the CFO on the saved number. The CFO denied the request.',38,164,11,gray)
 text('01   /   ONE PAYMENT',38,202,10,purple,true)
 text('Transfer requested',38,228,11,gray)
 text(money(payment),557,228,12,ink,true,'right')
 text('Recovery if paid ('+recovery+'%)',38,250,11,gray)
 text(money(payment-loss),557,250,12,ink,true,'right')
 function card(x,bg,color,label,value,note){
  box(x,269,252,99,14,bg)
  text(label,x+16,294,11,color,true)
  text(value,x+16,328,23,color,true)
  text(note,x+16,350,10,gray)
 }
 card(38,'#FFF0F3',red,'Without NeuroCall',money(loss),'Potential loss after recovery')
 card(305,'#E9FAF4',green,'With NeuroCall',money(loss),'Loss avoided in this demo · ₹0 sent')
 text('02   /   ONE YEAR',38,405,10,purple,true)
 text('If the callback stops one extra payment',38,437,21,ink,true)
 const max=Math.max(cost,loss)
 function bar(label,value,y,color){
  text(label,38,y,11,gray)
  text(money(value),557,y,12,color,true,'right')
  box(38,y+10,519,10,5,'#F0EDF6')
  const w=519*value/max
  if(w>0)box(38,y+10,w,10,Math.min(5,w/2),color)
 }
 bar('Assumed annual protection cost',cost,467,red)
 bar('Loss avoided',loss,517,green)
 box(38,560,519,83,14,'#F6F2FF')
 text(net<0?'Annual net shortfall':'Annual net savings',55,586,11,gray)
 text(money(Math.abs(net)),55,620,22,outcome,true)
 text('Demo ROI',539,586,11,gray,false,'right')
 text(percent,539,620,22,outcome,true,'right')
 text('Assumptions and calculation',38,676,13,ink,true)
 text('Pitch slide 8 assumes ₹1,80,000 for software plus ₹30,000 for reviews per year.',38,697,10,gray)
 text('Net savings = loss avoided − annual cost. ROI = net savings ÷ annual cost × 100.',38,714,10,gray)
 text('This fictional scenario excludes investigation costs common to both outcomes.',38,731,10,gray)
 text('Pricing and financial returns are unverified. The reported cases are context only.',38,748,10,gray)
 rule(767)
 text('Sources',38,794,10,ink,true)
 sources.forEach(({label,url},i)=>{
  doc.setFont('Geist','normal').setFontSize(10).setTextColor(purple)
  doc.textWithLink(label,100+i*165,794,{url})
 })
 text('1 / 1',557,794,10,gray,false,'right')
 return doc
}
