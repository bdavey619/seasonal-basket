const month=document.getElementById('month'),city=document.getElementById('city')
const readings=document.getElementById('readings')
// Keep the feature separate from the essay archive.
document.querySelector('.filters').hidden=false
const months=[...new Set(essays.map(e=>e.month))]
months.forEach(m=>month.add(new Option(m,m)))
city.add(new Option('All cities',''))
essays.map(e=>e.city).sort((a,b)=>a.localeCompare(b)).forEach(c=>city.add(new Option(c,c)))
function show(){
 const selected=essays.find(e=>e.city===city.value)
 if(selected) month.value=selected.month
 const query=new URLSearchParams({month:month.value})
 if(selected)query.set('city',selected.city)
 history.replaceState(null,'','?'+query+location.hash)
 readings.replaceChildren()
 for(const e of essays.filter(e=>selected?e===selected:e.month===month.value)){
  const a=document.createElement('a')
  a.href='https://bdavey.co/the-local-season/'+e.href
  const title=document.createElement('span'),desc=document.createElement('em'),end=document.createElement('small')
  title.textContent=e.city
  desc.textContent=e.storyline
  end.textContent='Read essay ↗'
  a.append(title,desc,end)
  readings.append(a)
 }
}
const params=new URLSearchParams(location.search)
if(params.get('city')==='Juneau'){
 location.replace('juneau/')
}else{
  month.value=months.includes(params.get('month'))?params.get('month'):'June'
  city.value=essays.find(e=>e.city===params.get('city'))?.city||''
  month.onchange=()=>{city.value='';show()}
  city.onchange=show
  show()
}
