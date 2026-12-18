const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path')
require('./menus.cjs')
const dir=path.join(__dirname,'dist')
const read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const data=require('./dist/catalog.js')
assert.deepEqual(data.plans.map(p=>data.total(data.list(p))),[5898,5829,6078,7794,5868])
assert.equal(data.list(data.plans[4]).egg,2)
assert.equal(data.list(data.plans[0]).orange,4)
assert(data.plans[2].includes('soft-eggs'))
const window={}
const ctx=vm.createContext({window,fieldMarks:null})
vm.runInContext(read('marks.js')+';fieldMarks=window.fieldMarks;'+read('invitations.js'),ctx)
assert.equal(Object.keys(window.fieldMarks).length,5)
for(const [key,marks] of Object.entries(window.fieldMarks)){
 assert.equal(marks.length,5)
 assert.equal(window.invitations[key].length,5)
 for(const [index] of window.invitations[key])assert(marks[index])
 marks.forEach((m,i)=>{
   const file=window.markArt(key,i).match(/url\((.*?)\)/)[1]
   assert(fs.existsSync(path.join(dir,file)),file)
 })
}
const code=read('shop.js')
const state={dishes:data.dishes,confirm:()=>false}
vm.runInNewContext(code.slice(code.indexOf('  let picks'),code.indexOf('  const list='))+
 'this.apply=ids=>{for(const id of ids)if(chooseLunch(id))add(id);return [...picks]}',state)
state.apply(data.plans[0])
let picks=state.apply(data.plans[2])
assert(picks.includes('lunch-0')&&!picks.includes('lunch-1'))
state.confirm=()=>true
picks=state.apply(data.plans[2])
assert(!picks.includes('lunch-0')&&picks.includes('lunch-1'))
assert.equal(picks.length,new Set(picks).size)
console.log('Verified 25 marks, menu totals and both lunch choices')

const cover=read('index.html')
const sequence=['aria-label="Chapters"','<h1>December</h1>','class="plate"','id="prev"','id="next"','id="mood"','<strong>Field Guide →</strong>'].map(s=>cover.indexOf(s))
assert(sequence.every((pos,i)=>pos>=0&&(!i||pos>sequence[i-1])))
assert(!cover.includes('class="tools"')&&cover.includes('href="guide/#2"'))
assert.equal(cover.match(/<img /g)?.length,1)
assert(!/id="(specimen|visit|county-list)"/.test(cover))
vm.runInContext(read('places.js'),ctx)
assert.deepEqual(Object.keys(window.countyPlaces),Object.keys(window.fieldMarks))
assert(cover.includes('A monthly guide to what to notice, cook, sip and grow in San Diego County.'))
const chapters=cover.match(/<nav .*?<\/nav>/s)[0]
assert.deepEqual(Array.from(chapters.matchAll(/href="([^"]+)"/g),m=>m[1]),['kitchen/','bar/','garden/','outside/','elsewhere/'])
const nodes={}
const get=sel=>nodes[sel]??={getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v},addEventListener(){}}
const hero=get('.plate img')
hero.src=cover.match(/<img src="([^"]+)"/)[1]
const coastSrc=hero.src
const landscapes=new Set()
const guideLinks=[{},{}]
const doc={querySelector:get,querySelectorAll:s=>{assert.equal(s,'.to-guide');return guideLinks}}
vm.runInNewContext(read('county.js'),{window,document:doc,location:{search:''},URLSearchParams,history:{replaceState(){}}})
for(const [id,place] of Object.entries(window.countyPlaces)){
 assert.equal(get('#mood').textContent,place.note)
 assert.equal(hero.className,id)
 assert.equal(get('.plate a').href,hero.src)
 assert(fs.existsSync(path.join(dir,hero.src)))
 landscapes.add(hero.src)
 assert(guideLinks.every(a=>a.href==='guide/?place='+id+'#2'))
 get('#next').onclick()
}
assert.equal(get('#mood').textContent,window.countyPlaces.coast.note)
assert.equal(landscapes.size,5)
assert.equal(hero.src,coastSrc)
assert(!nodes['.invitation span']&&!nodes['nav a'])
console.log('Verified fixed chapter links, five landscapes and regional guide links')
assert(read('guide/index.html').includes('../invitations.js'))
const elsewhere=read('elsewhere/index.html')
assert(!/the-local-season|calendar\.js|essays\.js/.test(elsewhere))
assert(elsewhere.includes('href="juneau/"'))
for(const page of ['garden','kitchen','bar']){
 const html=read(page+'/index.html')
 assert.equal(html.match(/class="lesson"/g).length,1)
 const lesson=html.indexOf('class="lesson"')
 assert(lesson>html.indexOf('class="panel"'))
 if(page==='garden')assert(lesson<html.indexOf('<h2>Tend') && html.includes('Grow a little. Notice a lot.</div></section>'))
 if(page==='bar'){
   assert(lesson>html.indexOf('<h2>Technique'))
   assert.equal(html.match(/class="choice"/g).length,6)
   assert(!/ponche|Five things to notice|See your basket|step by step/i.test(html))
 }
}
console.log('Verified home navigation, landscapes, lessons and Elsewhere')
for(const plan of data.plans){
  assert.equal(plan.slice(0,3).filter(id=>!data.dishes[id].kind).length,3)
  for(const id of plan){
    const dish=data.dishes[id]
    if(dish.parent)assert(plan.includes(dish.parent))
    if(dish.kind==='Drink')assert(read('pour-'+id+'/index.html'))
    for(const [k,v] of Object.entries(dish.needs)){
      if(!['salt','pepper','chile','jal'].includes(k))assert.equal(data.list([id],{[id]:3})[k],v*3)
    }
  }
}
assert.equal(data.list(data.plans[3],{'crispy-pork-tacos':4}).roast,2)
assert.equal(data.list(data.plans[3],{'crispy-pork-tacos':4,'pernil-pork-shoulder':2}).roast,undefined)
console.log('Verified menu dependencies, ingredient scaling and roast leftovers')
for(const name of ['kitchen','bar','garden','outside','elsewhere']){
 const opening=read(name+'/index.html').split('</nav>')[1].split('</h1>')[0]
 assert(opening.includes('<h1 class="chapterTitle">')&&!/<small|<svg/.test(opening))
}
const outside=read('outside/index.html')
assert.deepEqual([...outside.matchAll(/<button data-panel="\d">([^<]+)/g)].map(m=>m[1]),['Tides','Sky','On foot'])
const views=outside.split('<div class="panel">').slice(1)
assert.equal(views.length,3)
for(const [i,ids] of [['reef','ocean'],['moon','light'],['life','senses']].entries())
 for(const id of ids)assert(views[i].includes('id="'+id+'"'))
