;(()=>{
 document.querySelectorAll('.studybox').forEach(box=>{
   const controls=box.querySelector('.steps'), captions=box.querySelectorAll('figcaption p'), pics=box.querySelectorAll('.frames span')
   const buttons=[...controls.children]
   function choose(i){
     buttons.forEach((b,j)=>{
       b.setAttribute('aria-pressed',String(j===i))
       pics[j].classList.toggle('lit',i===j)
       captions[j].hidden=i!==j
     })
   }
   buttons.forEach((b,i)=>b.onclick=()=>choose(i))
   choose(0)
   controls.hidden=false
 })
 if(typeof HTMLDialogElement==='undefined')return
 document.querySelectorAll('.atlas details').forEach(d=>{
   const summary=d.querySelector('summary')
   summary.setAttribute('aria-haspopup','dialog')
   summary.onclick=e=>{
     e.preventDefault()
     const modal=document.createElement('dialog')
     modal.className='fieldnote'
     modal.innerHTML='<form method="dialog"><h2 id="spec-title"></h2><button>Close</button></form>'
     modal.setAttribute('aria-labelledby','spec-title')
     modal.querySelector('h2').textContent=summary.innerText
     modal.append(summary.querySelector('.spec').cloneNode(),d.querySelector('.note').cloneNode(true))
     modal.onclose=()=>modal.remove()
     modal.onclick=ev=>{if(ev.target===modal)modal.close()}
     document.body.append(modal)
     modal.showModal()
   }
 })
})()
