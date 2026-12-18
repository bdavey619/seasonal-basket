const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const pages=all('section'),tabs=all('nav[aria-label="Field note pages"] a')
function show(){
 let i=Math.max(0,pages.findIndex(p=>'#'+p.id===location.hash))
 pages.forEach((p,n)=>{p.hidden=n!==i;tabs[n].setAttribute('aria-current',i===n?'page':'false')})
 $('#back').href=i?tabs[i-1].hash:'../'
 $('#back').textContent='← '+(i?tabs[i-1].textContent:'December')
 $('#next').href=i===3?'../':tabs[i+1].hash
 $('#next').textContent=(i===3?'December':['Field marks','Take the walk','Bring it home'][i])+' →'
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',show)
show()
let seed=67
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
function mark(parent,tag,attrs){
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(let k in attrs)el.setAttribute(k,attrs[k])
 $(parent).append(el);return el
}
for(let i=0;i<19;i++){
 let x=(rand()-.5)*140,h=100+rand()*102
 mark('#canes','path',{d:'M0 0 Q'+x*.16+' -80 '+x+' '+(-h)+'l'+(x*.12)+' -14m'+(-x*.18)+' 24l-9 -16',fill:'none',stroke:'currentColor','stroke-width':2+rand()*2})
}
let sides=[]
for(let i=0;i<14;i++){
 let x=i*64-40,y=150+rand()*48
 let d='M'+(x-116)+' 255L'+(x-39)+' '+(y+13)+'L'+x+' '+y+'l55 24 113 80Z'
 mark('#ridge','path',{d,fill:i%2?'#cd7953':'#df925d'})
 let face=mark('#ridge','path',{fill:'#5c4464'})
 sides.push(v=>{face.setAttribute('d','M'+x+' '+y+'l'+(-v*55)+' 24 '+(-v*98)+' 80  '+(v*126)+' -26Z');face.setAttribute('opacity',.2+Math.abs(v)*.64)})
 mark('#ridge','path',{d,fill:'url(#ink)'})
}
for(let i=0;i<620;i++)mark('#sand','path',{d:'M'+rand()*800+' '+(262+rand()*138)+'h'+rand()*14,stroke:i%2?'#974227':'#fff4bd',opacity:.46,'stroke-width':rand()*2})
const shadows=[]
for(let [x,y,size] of [[95,266,.24],[650,272,.36],[416,280,.18],[511,303,.22],[735,330,.33],[45,346,.33],[252,342,1]]){
 const t='translate('+x+' '+y+') scale('+size+') '
 let shadow=mark('#plants','use',{href:'#canes',color:'#45344f',opacity:.76})
 shadows.push(v=>shadow.setAttribute('transform',t+'matrix(1 0 '+v+' -.18 0 0)'))
 mark('#plants','use',{href:'#canes',color:'#283e37',transform:t})
}
const slider=$('#hour')
function render(){
 let v=+slider.value/100,f=Math.abs(v)
 let rad=Math.asin(Math.cos(.58)*Math.cos(.409)*Math.cos(v*1.13)-Math.sin(.58)*Math.sin(.409))
 $('#sun').setAttribute('cx',400+328*v);$('#sun').setAttribute('cy',46+81*v*v)
 $('#zenith').setAttribute('stop-color','rgb('+[135+120*f,197-60*f,207-115*f]+')')
 $('#floor').setAttribute('fill','rgb('+[242,203-57*f,137-51*f]+')')
 sides.forEach(fn=>fn(v));shadows.forEach(fn=>fn(v*(.88+f)))
 $('output').textContent='1 m post · '+(1/Math.tan(rad)).toFixed(1)+' m of shadow'
 slider.setAttribute('aria-valuetext',(v<-.15?'Morning':v>.15?'Afternoon':'Near noon')+', '+$('output').textContent)
}
slider.oninput=render;render()
function select(i){
 all('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 const [name,title,body,where,url]=fieldMarks.desert[i]
 $('#clue').innerHTML='<i>'+title+'</i> '+body+'<br><small>'+where+'</small>'+(url?'<br><a href="'+(url.startsWith('long-shadows/')?'#light':url)+'">Learn more →</a>':'')
}
all('button').forEach((b,i)=>b.onclick=()=>select(i))
select(0)
