function menu(open){
 document.querySelector('#pages').classList.toggle('open',open)
 document.querySelector('#menu').setAttribute('aria-expanded',open)
 document.querySelector('#menu').textContent=open?'×':'☰'
}
document.querySelector('#menu').onclick=()=>menu(!document.querySelector('#pages').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('#pages').classList.contains('open')){menu(false);document.querySelector('#menu').focus()}})
