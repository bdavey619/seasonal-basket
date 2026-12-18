// Shared chapter navigation handles numbered tabs and expandable notes.
function openOutsideAnchor(){
  const id=location.hash.slice(1)
  if(id==='reef'||id==='senses'){
    show(id==='reef'?0:2)
    document.getElementById(id).scrollIntoView()
  }else if(['0','1','2',''].includes(id))show(Number(id))
}
openOutsideAnchor()
window.addEventListener('hashchange',openOutsideAnchor)
