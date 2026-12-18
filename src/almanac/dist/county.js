;(()=>{
const places=window.countyPlaces
const ids=Object.keys(places)
const $=s=>document.querySelector(s)
const key='seasonal:sd:home'
const valid=id=>Object.hasOwn(places,id)
let home='coast'
try{let h=localStorage.getItem(key);if(valid(h))home=h}catch{}
const query=new URLSearchParams(location.search)
let place=valid(query.get('place'))?query.get('place'):home
const mark=query.get('mark')
const week=query.get('week')
if(/^[1-5]$/.test(mark)||/^[1-5]$/.test(week)||['#week','#visit','#tend'].includes(location.hash)){
 const target=new URLSearchParams({place})
 if(/^[1-5]$/.test(mark))target.set('mark',mark)
 else if(/^[1-5]$/.test(week))target.set('week',week)
 location.replace('guide/?'+target+'#2')
 return
}
const plate=$('.plate')
const full=$('.plate a')
const image=$('.plate img')
const coast={src:image.getAttribute('src'),alt:image.alt}
const save=$('#set-home')
function status(){
 $('#home-status').hidden=place===home
 $('#home-status a').textContent='← Home · '+places[home].name
 save.textContent='Make '+places[place].name+' home'
}
save.onclick=()=>{
 try{localStorage.setItem(key,place);home=place;status();$('#next').focus({preventScroll:true})}
 catch{save.textContent='Storage unavailable'}
}
function render(){
 const p=places[place]
 const i=ids.indexOf(place)
 const src=place==='coast'?coast.src:'./december-'+place+'.webp'
 image.className=place
 image.alt=place==='coast'?coast.alt:p.alt
 if(image.getAttribute('src')!==src)image.src=src
 full.href=src
 full.setAttribute('aria-label','Open the full '+p.where+' illustration')
 $('#region').textContent=p.name+' · '+(i+1)+' / '+ids.length
 $('#mood').textContent=p.note
 document.title='December · San Diego '+p.name+' · Seasonal'
 document.querySelectorAll('.to-guide').forEach(a=>a.href='guide/?place='+place+'#2')
 status()
}
function turn(step){
 place=ids[(ids.indexOf(place)+step+ids.length)%ids.length]
 query.set('place',place)
 history.replaceState(history.state,'','?'+query)
 render()
}
$('#prev').onclick=()=>turn(-1)
$('#next').onclick=()=>turn(1)
$('#county').onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 turn(e.key==='ArrowLeft'?-1:1)
}
let start
plate.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
plate.ontouchcancel=()=>{start=null}
plate.addEventListener('touchend',e=>{
 if(!start)return
 const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
 start=null
 if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy)){
  if(e.cancelable)e.preventDefault()
  turn(dx<0?1:-1)
 }
},{passive:false})
render()
})()
