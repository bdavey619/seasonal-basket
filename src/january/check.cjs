const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const nodes={},document={querySelector:s=>nodes[s]??={innerHTML:'',style:{},showModal(){this.open=true}}}
let localStorage={}
const run=()=>vm.runInNewContext(fs.readFileSync('dist/app.js','utf8')+';({render,openPage,change,basket,data,showWeek,weeks,groups,matches,browse,batches,addPlan})',{document,localStorage})
const app=run();app.showWeek(1)
for(const i of [0,1,2,8,10,37,38]){
 app.openPage(i)
 for(const [,id] of nodes.article.innerHTML.matchAll(/openPage\((\d+)\)/g))assert(app.data[id])
}
app.change(4,1)
app.change(6,1)
assert.match(run().basket(),/Mandarins · 5/)
assert.match(run().basket(),/Cornstarch, tsp · ½/)
app.change(4,0);app.change(6,0)
assert.match(app.basket(),/Choose a dinner/)
localStorage.jan27=JSON.stringify({chosen:{12:1,4:1},done:{}})
const migrated=run().basket()
assert.match(migrated,/Mandarin-glazed/)
assert.doesNotMatch(migrated,/Fish tacos/)
const html=fs.readFileSync('dist/index.html','utf8')
assert.doesNotMatch(html,/#garden|id=garden/)
assert(html.indexOf('id=kitchen')<html.indexOf('id=market'))
for(const [,anchor] of html.matchAll(/href="#([a-z]+)"/g))assert(html.includes('id='+anchor+'>'))
const current=run()
current.openPage(7)
assert.match(nodes.article.innerHTML,/openPage\(8\).*Grow your own rosemary/)
current.openPage(8)
assert.match(nodes.article.innerHTML,/openPage\(7\)/)
nodes['#back'].onclick()
assert.match(nodes.article.innerHTML,/Rosemary lowball/)
console.log('Navigation, rosemary lesson and return passed')
localStorage={}
const month=run(), ids=month.matches('All','')
assert.equal(ids.length,32)
assert.equal(new Set(ids).size,32)
assert.equal(new Set(month.weeks.flat()).size,15)
for(const i of ids){
 month.openPage(i)
 assert(nodes.article.innerHTML.includes('Add to basket'))
 if(month.groups.Dinner.includes(i)) assert.match(nodes.article.innerHTML,/Recipe notes/)
 month.change(i,1)
 assert(!month.basket().includes('undefined'))
 assert(month.basket().includes(month.data[i][0]))
 month.change(i,0)
}
for(let i=0;i<5;i++){
 month.showWeek(i)
 nodes['#week'].onclick()
 assert.equal(Object.keys(JSON.parse(localStorage.jan27).chosen).length,i?4:3)
 for(const j of month.weeks[i]){ assert(month.basket().includes(month.data[j][0]));month.change(j,0) }
}
assert(month.matches('Dinner','Cabbage').includes(23))
assert.equal(month.matches('Drinks','').length,4)
month.browse()
assert.equal(nodes['#recipes .grid'].innerHTML.split('class=card').length,33)
console.log('32 unique cards, 15 dinners, 5 menus, all individual adds and removals passed')
for(let w=0;w<5;w++)for(const n of [1,2,4,8]){
 localStorage={}
 const a=run()
 a.showWeek(w)
 nodes['#people'].onchange({target:{value:n}})
 a.change(a.weeks[w][0],n)
 assert.equal((nodes['#plan'].innerHTML.match(/<li class=/g)||[]).length,w?7:3)
 assert.equal((nodes['#plan'].innerHTML.match(/class="again"/g)||[]).length,w?3:0)
 assert.doesNotMatch(nodes['#plan'].innerHTML,/undefined|NaN/)
 a.addPlan(false)
 a.addPlan(true)
 const actual=JSON.parse(localStorage.jan27).chosen
 const count=g=>a.groups[g].reduce((sum,id)=>sum+(actual[id]||0),0)
 assert.equal(count('Dinner'),(w?4:3)*n)
 assert.equal(count('Lunch'),(w?2:0)*n)
 assert.equal(count('Breakfast')+count('Snacks & sides'),(w?6:3)*n)
 assert.equal(count('Drinks'),(w?2:1)*n)
 a.addPlan(true)
 assert.deepEqual(JSON.parse(localStorage.jan27).chosen,actual)
 assert.doesNotMatch(a.basket(),/undefined|NaN/)
 assert.equal(run().basket(),a.basket())
}
console.log('20 plan and serving combinations passed')
localStorage={}
const resize=run()
resize.showWeek(1)
nodes['#people'].onchange({target:{value:4}})
resize.addPlan(true)
nodes['#people'].onchange({target:{value:1}})
resize.addPlan(true)
assert.deepEqual(JSON.parse(localStorage.jan27).chosen,{...resize.batches(true)})
for(let size=1;size<=8;size++){
 localStorage={}
 const h=run()
 h.showWeek(1)
 nodes['#people'].onchange({target:{value:size}})
 for(const i of h.matches('All','')){
  h.openPage(i)
  const doc=nodes.article.innerHTML
  assert.doesNotMatch(doc,/undefined|NaN|\bnull\b/)
  assert(doc.includes(h.groups.Drinks.includes(i)?size+' drink':size*2+' servings'))
  if(size>1)assert(doc.includes('One batch'))
 }
 h.openPage(46)
 assert(nodes.article.innerHTML.includes('Roll into '+size*12+' small balls'))
 assert.match(nodes.article.innerHTML,/15–20 minutes.*165°F/)
 h.addPlan(true)
 const prev=JSON.parse(localStorage.jan27)
 const again=run()
 assert.equal(prev.people,size)
 again.openPage(4)
 assert(nodes.article.innerHTML.includes('Mandarins · '+size*3+'<'))
 again.render(4,true)
 assert.match(nodes.article.innerHTML,/Mandarins · 3</)
 assert.match(nodes.article.innerHTML,/¼ cup juice/)
 assert.match(nodes.article.innerHTML,/10-inch.*145°F/)
 if(size===2){
  again.render(4)
  assert.match(nodes.article.innerHTML,/2 tsp orange zest.*½ cup juice/)
  again.render(44)
  assert.match(nodes.article.innerHTML,/Chicken stock, tbsp · 12</)
  assert.match(nodes.article.innerHTML,/Add the stock/)
 }
 nodes['#people'].onchange({target:{value:2}})
 assert.deepEqual(JSON.parse(localStorage.jan27).chosen,{...again.batches(true)})
}
console.log('All 32 recipes × 8 household sizes, method quantities, single batch view and reload passed')
localStorage={}
const home=run()
for(const size of [1,2,8]){
 nodes['#people'].onchange({target:{value:size}})
 for(let week=0;week<5;week++){
  home.showWeek(week)
  for(const section of ['#kitchen','#bar']){
   const cards=nodes[section+' .grid'].innerHTML
   assert.doesNotMatch(cards,/serves |\d+ (servings?|drinks?)\b/i)
   assert.match(cards,/min/)
  }
 }
 home.openPage(6)
 assert(nodes.article.innerHTML.includes(size+' drink'))
 home.openPage(4)
 assert(nodes.article.innerHTML.includes(size*2+' servings'))
}

// Dinner sourcing, shopping and handoff to tomorrow's meal.
localStorage={}
const audit=run()
const originals=new Set()
let curatedCount=0
for(const id of audit.groups.Dinner){
 audit.openPage(id)
 const html=nodes.article.innerHTML
 const [recipe,notes]=html.split('<summary>Recipe notes & sources</summary>')
 const src=notes.match(/(Curated|Adapted) from <a href="(https:\/\/[^"]+)"/)
 assert(src,'Missing attribution for '+id)
 originals.add(src[2])
 assert.match(recipe,/Awaiting a Seasonal kitchen test/)
 assert.match(recipe,/id="panel1"[^>]*><ol><li>/)
 assert.doesNotMatch(recipe,/href="https?:|linked (recipe|method|sauce)|follow .*original|cook with the original/i)
 assert.equal(html.split(src[2]).length,2)
 if(src[1]==='Curated')curatedCount++
 if(id===18)assert.match(recipe,/soy sauce.*ginger.*cabbage.*neutral oil.*garlic.*160°F.*sesame seeds/i)
}
assert.equal(originals.size,15)
assert.equal(curatedCount,8)
for(const people of [1,2,3,4,5,6,7,8]){
 localStorage={}
 const a=run()
 nodes['#people'].onchange({target:{value:people}})
 a.showWeek(1)
 a.addPlan(false)
 const list=a.basket()
 for(const [label,amount] of [['Tostada shells',6],['Fire-roasted crushed tomatoes, tbsp',6],['Chicken stock, tbsp',8],['Heavy cream, tbsp',6],['Cooked rice, cups',4],['Green cabbage, trimmed oz',12]]){
  assert(list.includes(label+' · '+amount*people+'<'),label)
 }
 assert.match(nodes['#plan'].innerHTML,/Chipotle chicken crunch salad/)
 assert.doesNotMatch(list,/Chicken tinga tostadas|Minced chipotle/)
 a.openPage(43)
 assert.match(nodes.article.innerHTML,/pinchofyum.com/)
 a.render(43,true)
 assert.match(nodes.article.innerHTML,/Chipotles in adobo · ½</)
 a.showWeek(4)
 a.openPage(45)
 assert(nodes.article.innerHTML.includes('weekly plan, fry '+people+' egg'))
}
localStorage={jan27:JSON.stringify({chosen:{43:1},done:{}})}
const refreshed=run().basket()
assert.match(refreshed,/January dinners changed/)
assert.match(refreshed,/Smoky chipotle chicken/)
console.log('15 original sources, dinner status, first full week grocery totals, egg reserves and existing baskets passed')

// Exercise controls independently of shopping and simulate browser wake events.
async function checkCooking(){
 const store={}, els={},events={},attrs={},locks=[]
 const find=id=>els[id]??={
  style:{},offsetHeight:46,scrollTop:0,
  getBoundingClientRect:()=>({top:46}),focus(){},
  setAttribute:(k,v)=>attrs[id+k]=v,getAttribute:k=>attrs[id+k],
  addEventListener:(k,fn)=>events[k]=fn,
  showModal(){this.open=true},querySelectorAll:()=>[]
 }
 const doc={querySelector:find,hidden:false,addEventListener:(k,fn)=>events[k]=fn}
 const navigator={wakeLock:{request:async type=>{
  assert.equal(type,'screen')
  const lock={addEventListener(k,fn){this.cb=fn},async release(){this.released=true;this.cb?.()}}
  locks.push(lock)
  return lock
 }}}
 const launch=()=>vm.runInNewContext(fs.readFileSync('dist/app.js','utf8')+
  ';({openPage,render,groups,matches,cookCheck,switchCook,cookKeys,resetCook,zoomDish,resizeHousehold})',
  {document:doc,navigator,localStorage:{},sessionStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v}})
 const app=launch(), article=find('article'),wake=find('#wake'),modal=find('dialog')
 for(const i of app.matches('All','')){
  app.openPage(i)
  assert.equal((article.innerHTML.match(/role="tab"/g)||[]).length,3)
  assert.match(article.innerHTML,/Enlarge illustration/)
  assert.match(article.innerHTML,/item0/)
  assert.match(article.innerHTML,/step0/)
  assert.equal(wake.hidden,false)
 }
 app.openPage(18)
 app.cookCheck(18,'item0',true)
 app.switchCook(18,1)
 app.cookCheck(18,'step0',true)
 app.resizeHousehold(2)
 assert.equal((article.innerHTML.match(/checkbox" checked/g)||[]).length,2)
 assert.match(article.innerHTML,/id="tab1" aria-controls="panel1" aria-selected="true"/)
 app.openPage(4)
 assert.doesNotMatch(article.innerHTML,/checkbox" checked/)
 app.openPage(18)
 app.cookKeys({key:'ArrowRight',preventDefault(){}},18)
 assert.equal(find('#panel2').hidden,false)
 app.zoomDish(find('zoom'))
 assert.equal(attrs['zoomaria-expanded'],'true')
 wake.onclick()
 await new Promise(setImmediate)
 assert.equal(attrs['#wakearia-pressed'],'true')
 app.switchCook(18,0)
 assert(!locks[0].released)
 doc.hidden=true;events.visibilitychange()
 assert(locks[0].released)
 doc.hidden=false;events.visibilitychange()
 await new Promise(setImmediate)
 app.openPage(9)
 assert(locks[1].released&&wake.hidden)
 app.openPage(18)
 wake.onclick()
 modal.open=false;events.close()
 await new Promise(setImmediate)
 assert(locks[2].released)
 navigator.wakeLock.request=async()=>{throw Error('denied')}
 app.openPage(18);wake.onclick()
 await new Promise(setImmediate)
 assert.match(wake.textContent,/Retry/)
 delete navigator.wakeLock
 const again=launch()
 again.openPage(18)
 assert(wake.hidden)
 assert.equal((article.innerHTML.match(/checkbox" checked/g)||[]).length,2)
 again.resetCook(18);again.render(18)
 assert.doesNotMatch(article.innerHTML,/checkbox" checked/)
 console.log('Cooking tabs, progress, zoom and simulated wake lifecycle passed')
}
checkCooking().catch(e=>{console.error(e);process.exitCode=1})
