(()=>{
 const field=document.querySelector('#play .loot'),gems=[...field.querySelectorAll('.gem')]
 const box=field.querySelector('.box'),chest=field.querySelector('.chest'),star=field.querySelector('.prize'),status=field.querySelector('output')
 let count=0
 for(const gem of gems)gem.onclick=()=>{
  if(gem.disabled)return
  const keyboard=gem.matches(':focus-visible')
  gem.disabled=true
  count++
  if(count===3){
   chest.src='opened.svg'
   star.hidden=false
   box.setAttribute('aria-label','Treasure unlocked. Play again')
   status.textContent='3/3 · Star unlocked!'
  }else{
   status.textContent='Collect gems · '+count+'/3'
   box.setAttribute('aria-label','Treasure chest. '+count+' of 3 gems collected')
  }
  if(keyboard)(gems.find(g=>!g.disabled)||box).focus({preventScroll:true})
 }
 box.onclick=()=>{
  if(count<3){
   status.textContent='Tap the gems · '+count+'/3'
   return
  }
  count=0
  for(const gem of gems)gem.disabled=false
  star.hidden=true
  chest.src='box.svg'
  status.textContent='Collect gems · 0/3'
  box.setAttribute('aria-label','Treasure chest. Collect three gems')
  if(box.matches(':focus-visible'))gems[0].focus({preventScroll:true})
 }
})()
