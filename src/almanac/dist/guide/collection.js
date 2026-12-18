;(()=>{
 // Keep the original panel indices for existing Market and Garden bookmarks.
 const tabs=document.querySelector('.switch')
 tabs.prepend(tabs.querySelector('[data-panel="2"]'))
 const root=document.querySelector('#collection')
 const names={coast:'Coast',valleys:'Inland Valleys',foothills:'Foothills',mountains:'Mountains',desert:'Desert'}
 const param=new URLSearchParams(location.search).get('place')
 let home
 try{home=localStorage.getItem('seasonal:sd:home')}catch{}
 const first=[param,home,'coast'].find(id=>Object.prototype.hasOwnProperty.call(names,id))
 const regions=[first,...Object.keys(names).filter(id=>id!==first)]
 const link=(href,label)=>'<a class="row" href="'+(href.startsWith('https:')?href:'../'+href)+'">'+label+(href.startsWith('https:')?' ↗':' →')+'</a>'
 const weeks=['1–6','7–13','14–20','21–27','28–31']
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
     const path='?place='+id
     const prompts=invitations[id].map(([n,text],w)=>n===i?'<p><i>Dec '+weeks[w]+' · '+text+'</i></p>':'').join('')
     const more=id==='desert'&&i<3?link('long-shadows/#walk','Take the garden loop'):''
     return '<details name="plates"><summary><span class="spec" aria-hidden="true" style="'+markArt(id,i,'../')+'"></span><span>'+name+'</span></summary><div class="note"><strong>'+q+'</strong><p>'+clue+'</p><small>'+where+'</small>'+prompts+link(path,'Explore '+names[id])+(href?link(href,label):'')+(extras[name]||'')+more+'</div></details>'
   }).join('')
   const p=window.countyPlaces[id]
   const local='<details><summary>More from the '+names[id]+'</summary><div class="note"><p>'+p.tend+'</p>'+[p.meal,p.glass,p.source].map(pair=>link(...pair)).join('')+'</div></details>'
   return '<h3 id="'+id+'">'+names[id]+'</h3><div class="atlas">'+plates+'</div>'+local
 }).join('')
 function restore(){
   const key=location.hash.slice(1)
   if(!key||Object.prototype.hasOwnProperty.call(names,key)||key==='2'){
     show(2)
     if(Object.prototype.hasOwnProperty.call(names,key))document.getElementById(key).scrollIntoView()
   }else if(['0','1'].includes(key))show(Number(key))
 }
 restore()
 const params=new URLSearchParams(location.search)
 const week=params.get('week')
 const n=/^[1-5]$/.test(week)?invitations[first][Number(week)-1][0]:Number(params.get('mark'))-1
 if(Number.isInteger(n)&&n>=0&&n<5&&location.hash==='#2'){
   window.addEventListener('DOMContentLoaded',()=>root.querySelectorAll('.atlas summary')[n].click(),{once:true})
 }
 window.addEventListener('hashchange',restore)
})()
