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
 const grid=document.querySelector('.plants')
 if(grid){
   const cards=Array.from(grid.querySelectorAll('a'))
   const notes=cards.map(a=>document.querySelector(a.hash))
   cards.forEach((a,i)=>{
     const d=notes[i]
     a.setAttribute('aria-controls',d.id)
     const sync=()=>a.setAttribute('aria-expanded',String(d.open))
     d.addEventListener('toggle',sync)
     sync()
     a.addEventListener('click',event=>{
       if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
       event.preventDefault()
       const opening=!d.open
       notes.forEach(n=>n.open=false)
       d.open=opening
       history.replaceState(null,'',opening?a.hash:'#0')
       if(opening)d.querySelector('summary').focus({preventScroll:true})
     })
   })
   grid.classList.add('interactive')
 }
})()
