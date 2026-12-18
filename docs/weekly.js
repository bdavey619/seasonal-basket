;(()=>{
 const {plans,dishes}=marketData
 const weeks=[
 ['1–6','Rosemary & orange','Strip a sprig of rosemary for the chicken. Save a tender tip for an orange fizz.'],
 ['7–13','The winter slaw','Shred a little cabbage for the katsu. Toss the rest with orange for taco night.'],
 ['14–20','Brown the edges','Give the beef room to sear. Let the rice sit long enough to form a golden crust.'],
 ['21–27','Low and slow','Start with a Sunday roast. Crisp the edges of the leftover pork for tacos.'],
 ['28–31','A quick finish','Pile white beans on golden garlic toast. Keep an orange for the salmon bowl.']
 ]
 const el=id=>document.getElementById(id)
 const ids=['week-1','week-2','week-3','week-4','week-5']
 const time=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date())
 const part=k=>Number(time.find(v=>v.type===k).value)
 const current=part('year')===2026&&part('month')===12?[6,13,20,27,31].findIndex(end=>part('day')<=end):0
 let index=current,editing=false
 const selections=plans.map(p=>new Set(p))
 const make=(tag,cls,label)=>{
   const n=document.createElement(tag)
   if(cls)n.className=cls
   if(label)n.textContent=label
   return n
 }
 function action(id){
   const r=dishes[id]
   if(r.kind==='Drink'){
     const a=make('a','idea',r.name)
     a.href='../pour-'+id+'/'
     return a
   }
   const b=make('button','idea',r.name)
   b.onclick=()=>{
     const dialog=make('dialog','method')
     const close=make('button','', 'Close')
     close.onclick=()=>dialog.close()
     dialog.onclose=()=>dialog.remove()
     dialog.append(close,make('small','',r.kind+' · One serving'),make('h2','',r.name),make('p','',r.method))
     document.body.append(dialog)
     dialog.showModal()
   }
   return b
 }
 function build(){
   const plan=plans[index], selected=selections[index]
   const [range,title,note]=weeks[index]
   el('dates').textContent='Dec '+range
   el('menuTitle').textContent=title+'.'
   el('flavor').textContent=note
   el('trio').textContent=el('extras').textContent=''
   function check(id){
     const c=make('input','include')
     c.type='checkbox';c.checked=selected.has(id)
     c.setAttribute('aria-label','Include '+dishes[id].name)
     c.onchange=()=>{
       const parent=dishes[id].parent
       if(c.checked){
         selected.add(id)
         if(parent)selected.add(parent)
       }else{
         selected.delete(id)
         plan.filter(k=>dishes[k].parent===id).forEach(k=>selected.delete(k))
       }
       build()
       el('weekly').querySelector('[aria-label="'+c.getAttribute('aria-label')+'"]').focus({preventScroll:true})
     }
     return c
   }
   for(const id of plan.slice(0,3)){
     const original=el('library').querySelector('[data-pick="'+id+'"]').closest('.choice')
     const card=make('div','dish')
     const a=original.querySelector('a').cloneNode(true)
     const meta=original.querySelector('.buy span').cloneNode(true)
     const yieldText=marketData.yieldOf(id)
     if(id==='pernil-pork-shoulder')meta.querySelector('i').textContent='Marinate overnight'
     const copy=make('div','dishCopy')
     copy.append(a.querySelector('strong'),meta,make('i','portions',yieldText))
     a.append(copy)
     card.append(a)
     if(editing)card.append(check(id))
     el('trio').append(card)
   }
   for(const kind of ['Breakfast','Lunch','Snack','Drink']){
     const row=make('div','ideas'),cells=make('div')
     row.append(make('small','',kind),cells)
     for(const id of plan.filter(k=>dishes[k].kind===kind)){
       const item=make('span','item')
       if(editing)item.append(check(id))
       item.append(action(id))
       cells.append(item)
     }
     el('extras').append(row)
   }
   el('yieldNote').textContent='Two servings can feed two tonight or one tonight and one at lunch. Breakfast, snacks and drinks serve one. Adjust batches in Basket.'
   if(selected.has('crispy-pork-tacos')&&!selected.has('pernil-pork-shoulder'))el('yieldNote').textContent+=' The tacos need leftover roast pork.'
   el('addMenu').textContent=editing?'Add '+selected.size+' picks to basket':'Add menu to basket'
   el('addMenu').disabled=!selected.size
   el('editMenu').textContent=editing?'Reset menu':'Customize'
   el('editMenu').setAttribute('aria-expanded',String(editing))
   el('menuStatus').textContent=editing?'Uncheck anything you don’t need. Selecting a lunch includes its dinner.':''
 }
 function route(){
   const hash=location.hash.slice(1),n=ids.indexOf(hash)
   const weekly=n>=0||hash===''||hash==='menu'
   index=n>=0?n:current
   el('weekly').hidden=!weekly;el('library').hidden=weekly
   const inDecember=part('year')===2026&&part('month')===12
   const thisWeek=inDecember&&index===current
   document.querySelector('.menuShelf h1').textContent=weekly?(thisWeek?'This week’s menu':'December menu'):'December recipes'
   el('curated').hidden=weekly
   el('curated').textContent=inDecember?'This week’s menu':'Weekly menus'
   el('browse').hidden=!weekly
   document.querySelector('.period').hidden=!weekly
   if(weekly){
     editing=selections[index].size!==plans[index].length
     build()
   }else{
     show(['0','1','2'].includes(hash)?Number(hash):0)
     if(hash==='study')openNote()
   }
 }
 function go(hash){history.replaceState(null,'','#'+hash);route()}
 el('curated').onclick=()=>{go('menu');el('browse').focus({preventScroll:true})}
 el('browse').onclick=()=>{go('0');el('curated').focus({preventScroll:true})}
 el('prevMenu').onclick=()=>go(ids[(index+4)%5])
 el('nextMenu').onclick=()=>go(ids[(index+1)%5])
 el('editMenu').onclick=()=>{
   editing=!editing
   if(!editing)selections[index]=new Set(plans[index])
   build()
   if(editing)el('trio').scrollIntoView({block:'nearest'})
 }
 el('addMenu').onclick=()=>{
   const chosen=plans[index].filter(id=>selections[index].has(id))
   const count=marketData.addMenu(chosen)
   el('menuStatus').textContent=count===chosen.length?'Your picks are in the basket. ':count+' of '+chosen.length+' picks in the basket. '
   const a=make('a','','Review basket →');a.href='../basket/';el('menuStatus').append(a)
 }
 window.addEventListener('hashchange',route)
 el('mode').hidden=false
 route()
})()
