for(const pal of document.querySelectorAll(':is(#play,#interests) .pal')){
 let timer
 pal.addEventListener('click',()=>{
  clearTimeout(timer)
  pal.classList.remove('happy')
  void pal.offsetWidth
  pal.classList.add('happy')
  timer=setTimeout(()=>pal.classList.remove('happy'),1200)
 })
}
