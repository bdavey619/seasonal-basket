;(()=>{
 const reef=document.querySelector('.reef')
 if(reef){
   const states=reef.querySelectorAll('button')
   const caption=reef.querySelector('figcaption'),high=caption.textContent
   states.forEach((button,i)=>button.onclick=()=>{
     reef.classList.toggle('low',i===1)
     states.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
     caption.textContent=i?'At −1.9 ft, the reef emerges. Look for pools left in the hollows. Compare from a paved overlook.':high
   })
 }
 document.querySelectorAll('.zoom').forEach(button=>{
   button.onclick=()=>{
     const modal=document.createElement('dialog')
     const title=button.closest('details')?.querySelector('summary')?.innerText||document.querySelector('h1').textContent
     modal.setAttribute('aria-label',title)
     modal.innerHTML='<form method="dialog"><span></span><button>Close</button></form>'
     modal.querySelector('span').textContent=title
     modal.append(button.querySelector('.print').cloneNode(true))
     modal.onclose=()=>modal.remove()
     modal.onclick=e=>{if(e.target===modal)modal.close()}
     document.body.append(modal)
     modal.showModal()
   }
 })
 function jump(){
   const hash=location.hash.slice(1)
   if(location.pathname.endsWith('/bar/') && ['fizz','soda','spritz','mule','warm','nightcap'].includes(hash))location.replace('../pour-'+hash+'/')
 }
 jump()
 window.addEventListener('hashchange',jump)
 document.querySelectorAll('.plants a').forEach(a=>a.addEventListener('click',()=>{
    const d=document.querySelector(a.hash)
    d.open=true
    requestAnimationFrame(()=>d.scrollIntoView())
 }))
})()
