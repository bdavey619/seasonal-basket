;(() => {
  const {foods,dishes,plans}=marketData
  const key='seasonal:december:06:picks'
  const $=s=>document.querySelector(s)
  const $$=s=>Array.from(document.querySelectorAll(s))
  const money=cents=>'$'+(cents/100).toFixed(2)
  const box=$('#custom')
  let picks=[],batches={},checked={},hiding=false
  function add(id){
    const parent=dishes[id].parent
    if(parent){
      add(parent)
      picks=picks.filter(k=>dishes[k].parent!==parent)
    }
    if(!picks.includes(id)) picks.push(id)
  }
  function chooseLunch(id){
    const parent=dishes[id].parent
    const other=parent&&picks.find(k=>k!==id&&dishes[k].parent===parent)
    if(!other) return true
    return confirm('One serving left from '+dishes[parent].name+'. Replace '+dishes[other].name+' with '+dishes[id].name+'? Cancel keeps your first lunch.')
  }
  function toggle(id){
    if(picks.includes(id)) picks=picks.filter(k=>k!==id && dishes[k].parent!==id)
    else if(chooseLunch(id)) add(id)
  }
  const list=()=>marketData.list(picks,batches)
  const {total,partial,cost,amount,category,groups}=marketData
  function save(){
    for(const id of Object.keys(batches))if(!picks.includes(id))delete batches[id]
    const items=list()
    for(const k of Object.keys(checked)) if(checked[k]!==items[k]) delete checked[k]
    try{localStorage.setItem(key,JSON.stringify({picks,checked,batches}))}
    catch{if(!$('#warning')) $('header').insertAdjacentHTML('afterend','<p id="warning">Storage unavailable. Picks will be lost when leaving this page.</p>')}
  }
  function load(){
    try{
      const data=JSON.parse(localStorage.getItem(key)||'{}')
      picks=[]
      for(const id of data.picks||[]) if(Object.prototype.hasOwnProperty.call(dishes,id)) add(id)
      batches={}
      for(const id of picks){
        const n=data.batches?.[id]
        if(Number.isInteger(n)&&n>1&&n<=12)batches[id]=n
      }
      checked=data.checked||{}
    }catch{}
    render()
  }
  function pickRow(id,why=''){
    const d=dishes[id]
    const title=d.kind==='Drink'?'<a href="../pour-'+id+'/">'+d.name+'</a>':d.method?'<details><summary>'+d.name+'</summary><p>'+d.method+'</p></details>':'<a href="../'+id+'/">'+d.name+'</a>'
    const multiplier=picks.includes(id)?'<div class="multiplier"><span>'+marketData.yieldOf(id)+' per batch</span><select data-batches="'+id+'" aria-label="Batches of '+d.name+'">'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'" '+((batches[id]||1)===i+1?'selected':'')+'>'+(i+1)+'×</option>').join('')+'</select></div>':''
    return '<div class="pickrow"><div>'+title+multiplier+(why?'<i>'+why+'</i>':'')+'</div><button data-pick="'+id+'"></button></div>'
  }
  function suggest(items){
    const options=[]
    for(const [id,d] of Object.entries(dishes)){
      if(picks.includes(id) || id==='nightcap') continue
      if(d.parent){
        if(picks.includes(d.parent)&&!picks.some(k=>dishes[k].parent===d.parent))
          options.push([id,100,'Save a serving of '+dishes[d.parent].name])
        continue
      }
      if(d.needs.cooked || (d.needs.roast&&!picks.includes('pernil-pork-shoulder'))) continue
      const fresh=Object.keys(d.needs).filter(k=>foods[k][2])
      const shared=fresh.filter(k=>items[k])
      if(!shared.length) continue
      const extra=fresh.reduce((n,k)=>n+cost(k,(items[k]||0)+d.needs[k])-cost(k,items[k]||0),0)
      options.push([id,shared.length+shared.length/fresh.length-extra/1000,'Also uses '+shared.slice(0,2).map(k=>foods[k][0].toLowerCase()).join(' and ')])
    }
    const sorted=options.sort((a,b)=>b[1]-a[1])
    const best=[sorted.find(([k])=>dishes[k].parent),sorted.find(([k])=>!dishes[k].kind),sorted.find(([k])=>dishes[k].kind&&!dishes[k].parent)].filter(Boolean)
    return best.length?'<small>Use what you’re buying</small>'+best.map(([id,,why])=>pickRow(id,why)).join(''):''
  }
  function grocery(k,n){
    const [name,,size,,pack]=foods[k]
    const packs=Math.ceil(n/size-1e-6)
    const packageText=['each','per lb'].includes(pack)?'':packs+' × '+pack+' · '
    const hint=foods[k][3]===null?'<i>Price unavailable</i>':size?'<i>'+packageText+money(cost(k,n))+'</i>':''
    return '<label><input type="checkbox" data-food="'+k+'" '+(checked[k]===n?'checked':'')+'><span>'+name+hint+'</span><em>'+amount(k,n)+'</em></label>'
  }
  function progress(){
    const boxes=$$('[data-food]')
    boxes.forEach(b=>b.parentElement.hidden=hiding&&b.checked)
    $$('.aisle').forEach(g=>g.hidden=hiding&&!g.querySelector('input:not(:checked)'))
    $('#remaining').textContent=boxes.filter(b=>!b.checked).length+' of '+boxes.length+' left'
    $('#hide').textContent=hiding?'Show all':'Hide checked'
  }
  function basket(items){
    $('#suggest').innerHTML=suggest(items)
    if(!picks.length){
      box.innerHTML='<p>Choose a dish or start with this week’s menu. Your shopping list will appear here.</p>'
        +'<a class="row" href="../kitchen/">This week’s menu</a><a class="row" href="../bar/">Choose a drink</a>'
      return
    }
    const open=$('#chosen')?.open
    const notes=picks.filter(id=>dishes[id].parent).map(id=>{
      const parent=dishes[id].parent
      const needed=batches[id]||1
      const made=(batches[parent]||1)*(parent==='pasta-e-fagioli'?5:2)
      return needed>=made?'Check '+dishes[id].name+'. You need '+needed+' saved portions from '+dishes[parent].name+'. Increase the dinner batches or reduce lunches.':''
    }).filter(Boolean)
    const rows=groups.map((name,i)=>{
      const keys=Object.keys(items).filter(k=>category(k)===i)
      return keys.length?'<div class="aisle"><small>'+name+'</small>'+keys.map(k=>grocery(k,items[k])).join('')+'</div>':''
    }).join('')
    box.innerHTML='<details id="chosen" '+(open?'open':'')+'><summary>Edit picks &amp; batches · '+picks.length+'</summary><p class="meta">For four people, choose 2× for a dinner that serves two. The list scales ingredients only. Follow the original recipe one batch at a time. Count lunches too. For four people tonight and one lunch tomorrow, make 3 batches of a two-serving recipe.</p>'+picks.map(id=>pickRow(id)).join('')+'<button id="clear">Clear basket</button></details>'+
      notes.map(note=>'<p role="status" class="batchNote">'+note+'</p>').join('')+
      '<div class="order"><a href="../kitchen/#0">+ Meals</a><a href="../bar/">+ Drinks</a><b>'+(partial(items)?'Priced items only · ':'About ')+money(total(items))+'</b></div>'+
      '<p class="meta">' + (picks.some(id=>batches[id]>1)?'Custom batches.':'One batch each.')+' Target online package estimates exclude unpriced ingredients, pantry items and leftovers. Check off anything you already have. Saved in this browser.</p>'+
      '<div class="actions"><button id="hide"></button><button id="copyList">Copy remaining</button></div><small role="status" id="remaining"></small>'+rows
    progress()
  }
  function render(){
    const items=list()
    if(box) basket(items)
    $('#count').textContent=picks.length||''
    const dock=$('.dock')
    if(dock){
      dock.hidden=!picks.length
      dock.textContent='Basket · '+picks.length+' selected'+(partial(items)?'':' · ~'+money(total(items)))
    }
    $$('[data-pick]').forEach(b=>{
      const id=b.dataset.pick, active=picks.includes(id)
      b.hidden=false
      b.textContent=active?(b.closest('#chosen')?'Remove':'✓ Added'):'+ Add'
      b.setAttribute('aria-pressed',String(active))
      b.setAttribute('aria-label',(active?'Remove ':'Add ')+dishes[id].name)
    })
    $$('[data-plan]').forEach(b=>{
      b.hidden=false
      const missing=plans[b.dataset.plan].filter(k=>!picks.includes(k))
      const done=!missing.length
      const swap=missing.length&&missing.every(k=>dishes[k].parent&&picks.some(i=>dishes[i].parent===dishes[k].parent))
      b.disabled=done
      if(!b.dataset.original) b.dataset.original=b.textContent
      b.textContent=done?'✓ Added':swap?'Switch lunch':b.dataset.original
    })
  }
  document.addEventListener('change',({target:b})=>{
    if(b.dataset.batches){
      const id=b.dataset.batches
      batches[id]=Number(b.value)
      save()
      render()
      $('[data-batches="'+id+'"]').focus({preventScroll:true})
      return
    }
    const k=b.dataset.food
    if(!k) return
    if(b.checked) checked[k]=list()[k]
    else delete checked[k]
    save()
    progress()
  })
  document.addEventListener('click',async ({target:b})=>{
    if(b.dataset.pick) toggle(b.dataset.pick)
    else if(b.dataset.plan) plans[b.dataset.plan].forEach(id=>{if(chooseLunch(id)) add(id)})
    else if(b.id==='clear'&&confirm('Remove all picks and shopping checks?')) picks=[]
    else if(b.id==='hide'){hiding=!hiding;return progress()}
    else if(b.id==='copyList'){
      const items=list()
      const text=Object.keys(items).filter(k=>checked[k]!==items[k]).sort((a,b)=>category(a)-category(b)).map(k=>foods[k][0]+' · '+amount(k,items[k])).join('\n')
      if(!text) return
      try{await navigator.clipboard.writeText(text);$('#remaining').textContent='Copied remaining items'}
      catch{prompt('Copy your list',text)}
      return
    }else return
    save()
    render()
  })
  marketData.addMenu=ids=>{
    for(const id of ids)if(chooseLunch(id))add(id)
    save()
    render()
    return ids.filter(id=>picks.includes(id)).length
  }
  window.addEventListener('pageshow' ,e=>{if(e.persisted) load()})
  window.addEventListener('storage',e=>{if(e.key===key) load()})
  load()
})()
