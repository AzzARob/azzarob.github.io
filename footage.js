(()=>{
 const gallery=document.querySelector('#footage'),player=gallery.querySelector('video')
 const buttons=[...gallery.querySelectorAll('.playlist button[data-clip]')]
 for(const button of buttons)button.onclick=()=>{
   if(button.getAttribute('aria-pressed')!=='true'){
     buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
     gallery.querySelector('.deck span').textContent='CLIP '+String(buttons.indexOf(button)+1).padStart(2,'0')+' / '+String(buttons.length).padStart(2,'0')
     const title=button.querySelector('span').firstChild.textContent
     gallery.querySelector('h4').textContent=title
     gallery.querySelector('p').textContent=button.dataset.description
     player.setAttribute('aria-label',title)
     player.poster=button.querySelector('img').src
     player.src='footage/'+button.dataset.clip+'.mp4'
   }
   if(player.getBoundingClientRect().top<80)gallery.scrollIntoView()
   player.play().catch(()=>{})
 }
})()
