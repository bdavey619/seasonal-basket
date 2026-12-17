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

// Carry the cover's comparison into the existing Juneau postcard.
const contrasts={
 coast:'Off Point Loma, look for a puff of mist. In Juneau in June, watch for a humpback’s tail just before it dives.',
 valleys:'An orange peel gives away little about the fruit inside. On a Juneau spruce, one shade of green gives away a whole year of growth.',
 foothills:'At Flinn Springs, look up for a woodpecker. At the Juneau docks, watch a bird fly underwater.',
 mountains:'Remember how early the sun slipped behind the ridge? In Juneau in June, you can finish dinner and still have a whole evening of daylight.',
 desert:'In Borrego, the shadows steal the show before dinner. In Juneau, costumed runners take to the streets long after it.'
}
const origin=new URLSearchParams(location.search).get('place')
if(Object.hasOwn(contrasts,origin))document.querySelector('.postcard .caption p').textContent=contrasts[origin]
