const month=document.getElementById('month'),city=document.getElementById('city')
const readings=document.getElementById('readings')
const guides=[{month:'June',city:'Juneau',storyline:'The Second Afternoon',href:'juneau/',illustrated:true}]
const library=[...guides,...essays]
const months=[...new Set(essays.map(e=>e.month))]
months.forEach(m=>month.add(new Option(m,m)))
city.add(new Option('All cities',''))
library.map(e=>e.city).sort((a,b)=>a.localeCompare(b)).forEach(c=>city.add(new Option(c,c)))
function show(){
 const selected=library.find(e=>e.city===city.value)
 if(selected) month.value=selected.month
 const query=new URLSearchParams({month:month.value})
 if(selected)query.set('city',selected.city)
 history.replaceState(null,'','?'+query+location.hash)
 readings.replaceChildren()
 for(const e of library.filter(e=>selected?e===selected:e.month===month.value)){
  const a=document.createElement('a')
  a.href=e.illustrated?e.href:'https://bdavey.co/the-local-season/'+e.href
  const title=document.createElement('span'),desc=document.createElement('em'),end=document.createElement('small')
  title.textContent=e.city
  desc.textContent=e.storyline
  end.textContent=e.illustrated?'Field guide →':'Essay ↗'
  a.append(title,desc,end)
  readings.append(a)
 }
}
const params=new URLSearchParams(location.search)
month.value=months.includes(params.get('month'))?params.get('month'):'June'
city.value=library.find(e=>e.city===params.get('city'))?.city||''
month.onchange=()=>{city.value='';show()}
city.onchange=show
show()
