const links=[...document.querySelectorAll('header nav a')]
const icons={
 overview:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
 play:'M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4m-2-2v4m7-1h.1M18 10h.1',
 experience:'M4 7h16q1 0 1 1v11q0 1-1 1H4q-1 0-1-1V8q0-1 1-1ZM9 7V4h6v3M3 11q9 5 18 0M12 13v2',
 skills:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 education:'M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v7',
 interests:'M12 21 3 12C-2 5 7 1 12 7c5-6 14-2 9 5Z'
}
const timeline=document.createElement('nav')
timeline.className='timeline'
timeline.setAttribute('aria-label','Section timeline')
timeline.inert=true
document.querySelector('header').after(timeline)
const sections=links.map(link=>document.querySelector(link.hash))
const stops=links.map(link=>{
 const stop=document.createElement('a')
 stop.href=link.hash
 stop.setAttribute('aria-label',link.textContent)
 stop.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[link.hash.slice(1)]+'"/></svg><span></span>'
 stop.lastChild.textContent=link.textContent
 // Compact layouts use the corresponding header label instead of a floating tooltip.
 const preview=()=>link.classList.toggle('preview',stop.matches(':hover,:focus-visible'))
 for(const event of ['pointerenter','pointerleave','focus','blur'])stop.addEventListener(event,preview)
 timeline.append(stop)
 return stop
})
const motion=document.querySelector('#motion'),preferences=matchMedia('(prefers-reduced-motion: reduce)')
function setMotion(paused){
 document.body.classList.toggle('moving',!paused)
 motion.title=paused?'Play animations':'Pause animations'
 motion.setAttribute('aria-label',motion.title)
 motion.querySelector('path').setAttribute('d',paused?'M5 3L17 10 5 17Z':'M5 4h3.5v12H5zm6.5 0H15v12h-3.5z')
}
setMotion(preferences.matches)
preferences.addEventListener('change',()=>setMotion(preferences.matches))
motion.onclick=()=>setMotion(document.body.classList.contains('moving'))
const study=document.querySelector('#interests')
const land=document.querySelector('#play'),end=document.querySelector('#experience')
function current(){
 const positions=sections.map(section=>section.getBoundingClientRect().top)
 const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-5
 const index=atEnd?links.length-1:Math.max(0,positions.findLastIndex(top=>top<165))
 const visible=scrollY>=110 || timeline.matches(':focus-within')
 if(timeline.inert===visible){
  timeline.inert=!visible
  timeline.classList.toggle('shown',visible)
  if(!visible)links.forEach(link=>link.classList.remove('preview'))
 }
 const fraction=index===links.length-1?0:Math.max(0,Math.min(1,(165-positions[index])/(positions[index+1]-positions[index])))
 timeline.style.setProperty('--progress',100*(index+fraction)/(links.length-1)+'%')
 timeline.dataset.section=sections[index].id
 links.forEach((link,i)=>{
  stops[i].classList.toggle('passed',i<index)
  for(const item of [link,stops[i]]){
   item.classList.toggle('active',i===index)
   if(i===index)item.setAttribute('aria-current','location')
   else item.removeAttribute('aria-current')
  }
 })
 const t=Math.max(0,Math.min(1,(200-land.getBoundingClientRect().top)/260,(end.getBoundingClientRect().top-60)/240))
 document.querySelector('header').style.backgroundColor=study.getBoundingClientRect().top<165?'#ede4f1':'color-mix(in srgb,#fbefd2 '+(100*t)+'%,#e3efeb)'
}
timeline.addEventListener('focusout',()=>requestAnimationFrame(current))
new ResizeObserver(current).observe(document.querySelector('main'))
addEventListener('scroll',current,{passive:true});addEventListener('resize',current);addEventListener('load',current);current()
