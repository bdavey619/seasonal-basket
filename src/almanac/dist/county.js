;(()=>{
const places={
 coast:{name:'Coast',where:'Windansea',title:'The quiet season',alt:'Pelicans above the reef and two surfers walking toward the shack at Windansea.',
 note:'By five, the lights are on in the palms. Orange peels curl on the kitchen counter. A few blocks inland, in the pause between passing cars, you can hear the surf.',


 tend:'Check which shelf catches the low winter sun. A wall can shelter a pot from rain even when the railing is dripping.',
 meal:['rosemary-thighs/','Rosemary chicken & charred cabbage'],glass:['pour-fizz/','Orange & rosemary fizz'],source:['outside/#reef','Compare the tides']},
 valleys:{name:'Inland Valleys',where:'Escondido',title:'An orange for the road',alt:'Orange trees in rows below golden hills and a farm windmill.',
 note:'A crate of oranges sits in a patch of December sun. You lean in to read the little sign. The name of the valley is one you passed on the drive here.',


 tend:'Check a patio pot at the end of a sunny afternoon. Scratch just beneath the surface before deciding whether the whole pot needs water.',
 meal:['chicken-verde-tacos/','Salsa verde chicken & orange slaw'],glass:['pour-spritz/','Orange & mint cooler'],source:['https://visitescondido.com/to-do/shopping/','Escondido market listings'],extra:['navel-oranges/','Meet the navel orange']},
 foothills:{name:'Foothills',where:'Alpine & Flinn Springs',title:'The keeper of the oaks',alt:'A red-capped woodpecker on an oak above a tawny meadow.',
 note:'On the way to Alpine, stop beneath the oaks. The ground is cool in the shade. Somewhere above the creek a bird sounds remarkably like a good laugh.',


 tend:'Compare two pots after a cold night, one against a wall and one out in the open. Check for frost in the forecast before leaving tender herbs exposed.',
 meal:['kale-beans/','White beans on garlic toast with crisp kale'],glass:['pour-soda/','Apple & thyme soda'],source:['https://www.sdparks.org/content/sdparks/en/park-pages/FlinnSprings.html','Flinn Springs park information'],extra:['https://www.allaboutbirds.org/guide/acorn_woodpecker/lifehistory','Listen for the acorn woodpecker']},
 mountains:{name:'Mountains',where:'Lake Cuyamaca',title:'The last of the frost',alt:'Blue mountain ridges and pines mirrored in the water at Lake Cuyamaca.',
 note:'Steam curls off a thermos. The first sun has reached the lakeshore, but the grass under the pines is still white on a cold morning.',


 tend:'Watch where frost lingers after sunrise. Before planting, compare the overnight low at your own elevation with the cold tolerance on the nursery tag.',
 meal:['pasta-e-fagioli/','Pasta e fagioli'],glass:['pour-warm/','Warm spiced cider'],source:['https://www.lakecuyamaca.org/faq','Lake access and trails'],extra:['https://quickmap.dot.ca.gov/','Caltrans road conditions']},
 desert:{name:'Desert',where:'Anza-Borrego',title:'The Architecture of Long Shadows',alt:'Umber folds of desert badlands, lavender mountains and an ocotillo at dusk.',
 note:'Late in the afternoon the hills start to wrinkle. A fold you missed over lunch turns purple, then another. For a few minutes you can see every crease.',


 tend:'Compare the mix in a sheltered pot with one in the wind. Check below the dry surface. A cool December night can leave moisture where the roots are.',
 meal:['carrot-lentils/','Warm lentils, carrots & feta with dates'],glass:['pour-mule/','Pear & ginger mule'],source:['https://www.parks.ca.gov/?page_id=638','Park alerts and visitor center'],extra:['https://quickmap.dot.ca.gov/','Caltrans road conditions']}
}
const weeks=['1–6','7–13','14–20','21–27','28–31']
const order=Object.fromEntries(Object.entries(invitations).map(([k,v])=>[k,v.map(row=>row[0])]))
const $=s=>document.querySelector(s)
const key='seasonal:sd:home'
const valid=id=>Object.hasOwn(places,id)
let home='coast'
try{let h=localStorage.getItem(key);if(valid(h))home=h}catch{}
const query=new URLSearchParams(location.search)
const place=valid(query.get('place'))?query.get('place'):home
const p=places[place]
const date=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date())
const today=Object.fromEntries(date.map(t=>[t.type,+t.value]))
const current=today.year===2026&&today.month===12?weeks.findIndex((w,i)=>today.day<=6+i*7):-1
let week=/^[1-5]$/.test(query.get('week'))?Number(query.get('week'))-1:current<0?0:current
const url=id=>'./?place='+id+(week===current?'':'&week='+(week+1))
const print=id=>'<span class="vista '+id+'" role="img" aria-label="'+places[id].alt+'"></span>'
const link=([href,label])=>'<a href="'+href+'">'+label+(href.startsWith('https')?' ↗':' →')+'</a>'
function elsewhere(){
 $('#county-list').innerHTML=Object.keys(places).filter(id=>id!==place).map(id=>'<a href="'+url(id)+'">'+print(id)+'<small>'+places[id].name+(id===home?' · Home':'')+'</small><strong>'+fieldMarks[id][order[id][week]][1]+'</strong></a>').join('')
}
function homeStatus(){
 $('#home-status').innerHTML=place===home?'<small>Home · '+p.name+'</small>':'<a href="./">← Home · '+places[home].name+'</a><button id="set-home">Make '+p.name+' home</button>'
 if($('#set-home'))$('#set-home').onclick=()=>{
  try{localStorage.setItem(key,place);home=place;homeStatus();topLink();elsewhere()}catch{$('#set-home').textContent='Storage unavailable'}
 }
}
function topLink(){ $('.folio small:last-child').innerHTML=home===place?'Winter 2026 · Nº 06':'<a href="./">← Home · '+places[home].name+'</a>'}
const marks=fieldMarks[place]
const requested=Number(query.get('mark'))
let selected=requested>=1&&requested<=marks.length&&Number.isInteger(requested)?requested-1:order[place][week]
$('.to-guide').href='guide/?place='+place+'#2'
$('#region').textContent=p.name+' ↓'
$('#region').setAttribute('aria-label',p.name+' · Explore the county')
$('#mood').textContent=p.note
if(place!=='coast')$('.plate').innerHTML=print(place)
document.title='December · San Diego '+p.name+' · Seasonal'

$('#prints').innerHTML=marks.map(([name],i)=>'<button type="button" aria-controls="letter"><span style="'+markArt(place,i)+'"></span>'+name+'</button>').join('')
const buttons=Array.from(document.querySelectorAll('#prints button'))
let lastWeek=-1
function choose(n){
 selected=n
 const [name,question,clue,where,href,label]=marks[n]
 const [focus,prompt]=invitations[place][week]
 // Four pictures fit the cover. Rotate the others and always honor deep links.
 if(lastWeek!==week){
  lastWeek=week
  const omit=[3,0,2,1].map(i=>(i+week)%4).find(i=>i!==focus&&i!==n)
  buttons.forEach((button,i)=>button.hidden=i===omit)
 }
 const featured=n===focus
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 const related=place==='desert'?['long-shadows/#walk','Take the garden loop']:p.source
 const when=(week===current?'This week':'Dec '+weeks[week])
 const short=clue.split(/(?<=[.!?]) /).slice(0,2).join(' ')
 const labelText=featured?when+' · '+name:name
 const body=featured?short+' <i>'+prompt+'</i>':clue
 const back=featured?'':'<button class="return">'+when+' · '+marks[focus][0]+' ↩</button>'
 const links=[href?[href,label]:null,related].filter((item,i,a)=>item&&(!i||item[0]!==a[0]?.[0]))
 $('#letter').innerHTML='<small>'+labelText+'</small><h2>'+question+'</h2><p>'+body+'</p><em>'+where+'</em><div class="links">'+links.map(link).join('')+'</div>'+back+'<details id="tend"><summary>Back home</summary><p>'+p.tend+'</p>'+link(p.meal)+link(p.glass)+'</details>'
 if(!featured) $('.return').onclick=()=>change(week,focus)
 $('#range').textContent='Dec '+weeks[week]
 $('#prev').disabled=week===0
 $('#next').disabled=week===4
 $('#range').setAttribute('aria-label',current<0?'Return to the first December invitation':'Return to this week’s invitation')
}
function change(w,n=order[place][w]){
 week=w
 choose(n)
 elsewhere()
 history.replaceState(null,'','./?place='+place+'&week='+(week+1)+'&mark='+(n+1)+'#visit')
}
buttons.forEach((b,i)=>b.onclick=()=>change(week,i))
$('#prev').onclick=()=>change(week-1)
$('#next').onclick=()=>change(week+1)
$('#range').onclick=()=>change(Math.max(current,0))
choose(selected)
if(place==='desert'){
 const a=$('nav a')
 a.href='long-shadows/'
 a.querySelector('span').textContent='Move the desert sun'
}
homeStatus()
topLink()
elsewhere()
function reveal(){
 if(location.hash==='#tend')$('#tend').open=true
 if(['#week','#tend','#visit','#county'].includes(location.hash))requestAnimationFrame(()=>$(location.hash).scrollIntoView())
}
window.addEventListener('hashchange',reveal)
reveal()
})()
