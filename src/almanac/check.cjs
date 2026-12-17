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
const sequence=['class="plate"','id="prev"','id="next"','id="mood"','aria-label="December chapters"','Open the Field Guide'].map(s=>cover.indexOf(s))
assert(sequence.every((pos,i)=>pos>=0&&(!i||pos>sequence[i-1])))
assert(cover.includes('class="tools"')&&cover.includes('href="guide/"'))
assert.equal(cover.match(/<img /g)?.length,1)
assert(!/id="(specimen|visit|county-list)"/.test(cover))
vm.runInContext(read('places.js'),ctx)
assert.deepEqual(Object.keys(window.countyPlaces),Object.keys(window.fieldMarks))
const keys=Array.from(cover.matchAll(/data-chapter="(\w+)"/g),m=>m[1])
assert.deepEqual(keys,['outside','kitchen','garden','bar','elsewhere'])
const links=keys.map(chapter=>({dataset:{chapter},querySelector(){return this}}))
const nodes={}
const get=sel=>nodes[sel]??={replaceChildren(){},setAttribute(){},addEventListener(){}}
const guideLinks=[{},{}]
const doc={querySelector:get,createElement:()=>get('vista'),querySelectorAll:s=>s==='.to-guide'?guideLinks:links}
vm.runInNewContext(read('county.js'),{window,document:doc,location:{search:''},URLSearchParams,history:{replaceState(){}}})
for(const [id,place] of Object.entries(window.countyPlaces)){
 assert.equal(get('.invitation span').textContent,place.invitation)
 assert(guideLinks.every(a=>a.href==='guide/?place='+id+'#2'))
 for(const a of links){
  assert(a.textContent&&a.textContent===place.chapters[a.dataset.chapter])
  const [page,hash]=a.href.split('#')
  const html=read(page.split('?')[0]+'index.html')
  if(hash)assert(html.includes('id="'+hash+'"')||html.includes('data-panel="'+hash+'"'))
  if(['kitchen','bar'].includes(a.dataset.chapter)){
   const tab=html.split('class="panel"')[1+Number(hash||0)]
   assert(tab.includes('../'+place[a.dataset.chapter==='bar'?'glass':'meal'][0]))
  }
 }
 get('#next').onclick()
}
assert.equal(get('.invitation span').textContent,window.countyPlaces.coast.invitation)
console.log('Verified all 25 chapter captions, destinations and regional guide invitations')
assert(read('guide/index.html').includes('../invitations.js'))
const essays=vm.runInNewContext(read('elsewhere/essays.js')+';essays')
assert.equal(new Set(essays.map(e=>e.href)).size,24)
assert.equal(new Set(essays.map(e=>e.month)).size,12)
assert(essays.every(e=>e.href.endsWith('.html')&&e.city!=='Juneau'))
console.log('Verified cover sequence, one landscape and 24 essays across 12 months')
