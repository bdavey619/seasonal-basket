const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const root=path.join(__dirname,'dist')
const {foods,dishes,plans,list,amount,category,total,cost}=require('./dist/catalog.js')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const price=c=>'$'+(c/100).toFixed(2)
const menus=['1','2','3','4','4-quick']
assert.equal(plans.length,menus.length)
plans.forEach((plan,i)=>{
  const file=path.join(root,'basket-'+menus[i],'index.html')
  const old=fs.readFileSync(file,'utf8')
  const items=list(plan)
  const groups=[[],[],[]], lines=[]
  assert.equal(new Set(plan).size,plan.length)
  const parents=new Set()
  for(const id of plan){
    const parent=dishes[id].parent
    if(parent){assert(plan.includes(parent)&&!parents.has(parent));parents.add(parent)}
  }
  for(const [k,n] of Object.entries(items)){
    const [name,,size,,pack]=foods[k]
    const label=esc(name)
    const group=category(k)
    groups[group===5?2:group===4?1:0].push('<label><input type="checkbox" data-key="shop-'+label+'"><span>'+label+'</span><em>'+amount(k,n).trim()+'</em></label>')
    const packs=Math.ceil(n/size-1e-6)
    const packLabel=pack==='per lb'?packs+' lb':pack==='each'?packs+' individual':packs+' × '+esc(pack)
    if(size)lines.push('<p><a href="https://www.target.com/s?searchTerm='+encodeURIComponent(name)+'">'+label+' ↗</a> · '+packLabel+' · '+price(cost(k,n))+'</p>')
  }
  const panels=['Fresh','Staples','Pantry'].map((name,j)=>'<div class="panel"><h2>'+name+'</h2><div class="group"><small>'+['Produce, bakery &amp; cold case','Shelf &amp; drinks','Check first'][j]+'</small>'+groups[j].join('')+'</div></div>').join('')
  const next=old.replace(/About \$[\d.]+ · Fresh/,()=> 'About '+price(total(items))+' · Fresh')
    .replace(/(Prices &amp; pack sizes<\/summary>)[\s\S]*?<\/details>/,(_,head)=>head+lines.join('')+'</details>')
    .replace(/<div class="panel">[\s\S]*?(?=<\/div><details><summary>At the market)/,()=>panels)
  assert(next.includes(panels)&&next.includes(price(total(items)))&&next.includes(lines.join('')))
  if(process.argv.includes('--write'))fs.writeFileSync(file,next)
  else assert(old===next,'Refresh '+file+' with node menus.cjs --write')
  console.log(menus[i],price(total(items)),Object.keys(items).length,'items')
})
