;(()=>{
 // Keep the original panel indices for existing Market and Garden bookmarks.
 const tabs=document.querySelector('.switch')
 tabs.prepend(tabs.querySelector('[data-panel="2"]'))
 const root=document.querySelector('#collection')
 const names={coast:'Coast',valleys:'Inland Valleys',foothills:'Foothills',mountains:'Mountains',desert:'Desert'}
 const param=new URLSearchParams(location.search).get('place')
 let home
 try{home=localStorage.getItem('seasonal:sd:home')}catch{}
 const first=[param,home,'coast'].find(id=>Object.hasOwn(names,id))
 const regions=[first,...Object.keys(names).filter(id=>id!==first)]
 const link=(href,label)=>'<a class="row" href="'+(href.startsWith('https:')?href:'../'+href)+'">'+label+(href.startsWith('https:')?' ↗':' →')+'</a>'
 const extras={}
 root.nextElementSibling.nextElementSibling.querySelectorAll('details').forEach(d=>{
   const name=d.querySelector('summary').textContent.trim()
   if(['Brown pelican','Giant kelp'].includes(name)){
     extras[name]=d.querySelector('.note a').outerHTML
     d.remove()
   }
 })
 root.innerHTML='<div class="regions">'+regions.map(id=>'<a href="#'+id+'">'+names[id]+'</a>').join('')+'</div>'+regions.map(id=>{
   const plates=fieldMarks[id].map(([name,q,clue,where,href,label],i)=>{
     const path='?place='+id+'&mark='+(i+1)+'#visit'
     const more=id==='desert'&&i<3?link('long-shadows/#walk','Take the garden loop'):''
     return '<details name="plates"><summary><span class="spec" aria-hidden="true" style="'+markArt(id,i,'../')+'"></span><span>'+name+'</span></summary><div class="note"><strong>'+q+'</strong><p>'+clue+'</p><small>'+where+'</small>'+link(path,'Explore '+names[id])+(href?link(href,label):'')+(extras[name]||'')+more+'</div></details>'
   }).join('')
   return '<h3 id="'+id+'">'+names[id]+'</h3><div class="atlas">'+plates+'</div>'
 }).join('')
 function restore(){
   const key=location.hash.slice(1)
   if(!key||Object.hasOwn(names,key)||key==='2'){
     show(2)
     if(Object.hasOwn(names,key))document.getElementById(key).scrollIntoView()
   }else if(['0','1'].includes(key))show(Number(key))
 }
 restore()
 window.addEventListener('hashchange',restore)
})()
