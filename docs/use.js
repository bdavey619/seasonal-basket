// The edition is readable without this script. Only shopping progress persists.
const find = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s))
const buttons = all('[data-panel]')
const panels = all('.panel')
function show(index) {
  buttons.forEach((button,i) => {
    button.setAttribute('aria-pressed', String(i === index))
    panels[i].hidden = i !== index
    panels[i].querySelector('h2').hidden = true
  })
}
if (buttons.length) {
  find('.switch').hidden = false
  buttons.forEach((button,i) => button.onclick = () => {
    show(i)
    history.replaceState(null,'','#'+i)
  })
  const n = Number(location.hash.slice(1))
  show(buttons[n] ? n : 0)
}

const currentWeek = document.body.dataset.week || '1'
const storage = 'seasonal:december:06:market-week-'+currentWeek
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem(storage) || '[]')) } catch {}
const boxes = all('#shop input')
let hiding = false


if (boxes.length) {
  const remaining = () => boxes.filter(el => !el.checked)
  function update() {
    saved = new Set(boxes.filter(el=>el.checked).map(el=>el.dataset.key))

    boxes.forEach(el=>el.parentElement.hidden = hiding && el.checked)
    panels.forEach(panel=>{
      let empty = panel.querySelector('.empty')
      if (!empty) {
        empty = document.createElement('p')
        empty.className='empty'
        empty.textContent='This section is done.'
        panel.append(empty)
      }
      empty.hidden = !(hiding && !panel.querySelector('input:not(:checked)'))
    })
    all('.group').forEach(g=>g.hidden = !g.querySelector('label:not([hidden])'))
    buttons.forEach((button,i)=>{
      const pending = panels[i].querySelectorAll('input:not(:checked)').length
      button.textContent = panels[i].querySelector('h2').textContent+' · '+pending
    })
    find('#status').textContent = remaining().length ? remaining().length+' of '+boxes.length+' left across all sections' : 'Everything checked.'
    try { localStorage.setItem(storage,JSON.stringify([...saved])) } catch {}
  }
  boxes.forEach(el=>{
    el.checked = saved.has(el.dataset.key)
    el.onchange = update
  })
  find('.actions').hidden = false
  find('#left').onclick = ev => {
    hiding = !hiding
    ev.target.textContent = hiding ? 'Show all' : 'Hide checked'
    update()
  }
  find('#reset').onclick = () => {
    if (saved.size && confirm('Clear the checks for this week?')) {
      boxes.forEach(el=>el.checked=false)
      update()
    }
  }
  find('#copy').onclick = async () => {
    const text = remaining().map(el=>[el.dataset.key.slice(5),el.parentElement.querySelector('em').textContent].join(' ').trim()).join('\n')
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      find('#status').textContent = 'Remaining items copied.'
    } catch {
      prompt('Copy the remaining items',text)
    }
  }
  update()
}
const wake = find('.wake')
if (wake && 'wakeLock' in navigator) {
  wake.hidden = false
  let lock
  let wanted = false
  const refresh = async () => {
    try {
      if (wanted && !lock) {
        lock = await navigator.wakeLock.request('screen')
        lock.addEventListener('release',()=>{lock=null})
      } else if (!wanted && lock) await lock.release()
      wake.textContent = wanted ? 'Allow screen to sleep' : 'Keep screen on'
    } catch { wanted=false; wake.textContent='Unavailable · Try again' }
  }
  wake.onclick = () => { wanted = !wanted; refresh() }
  document.addEventListener('visibilitychange',()=>{if (!document.hidden && wanted) refresh()})
}
const freeLesson = find('.free')
if (freeLesson) freeLesson.onclick = event => {
  event.preventDefault()
  buttons[1].click()
  buttons[1].focus({preventScroll:true})
  window.scrollTo(0,0)
}
function openNote(){
 const note=document.getElementById(location.hash.slice(1))
 if(note && note.tagName==='DETAILS'){
   note.open=true
   note.scrollIntoView()
 }
}
openNote()
window.addEventListener('hashchange',openNote)

document.querySelectorAll('details.glass').forEach(note=>note.addEventListener('toggle',()=>{
 if(note.open) document.querySelectorAll('details.glass[open]').forEach(el=>{if(el!==note)el.open=false})
}))
