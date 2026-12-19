(()=>{
const modal=document.querySelector('dialog'),game=modal||document.querySelector('.panel')
const board=game.querySelector('.board'),message=game.querySelector('output')
let cells,moves
function adjacent(a,b){return Math.abs(a%4-b%4)+Math.abs((a>>2)-(b>>2))===1}
function render(focus){
 const empty=cells.indexOf(0),won=cells.every((v,i)=>v===(i+1)%16)
 message.textContent=won?'Solved in '+moves+' moves!':'Moves: '+moves
 board.replaceChildren()
 cells.forEach((n,i)=>{
 const b=document.createElement('button')
 b.textContent=n||'';b.disabled=won||!adjacent(i,empty)
 if(!n){b.className='blank';b.setAttribute('aria-label','Empty space')}
 b.onclick=()=>{cells[empty]=n;cells[i]=0;moves++;render(empty)}
 board.append(b)
 })
 if(focus!==undefined)(won?document.querySelector('#shuffle'):board.children[focus]).focus()
}
function shuffle(){
 cells=Array.from({length:16},(_,i)=>(i+1)%16);moves=0
 let empty=15,last=-1
 for(let k=0;k<24;k++){
 const opts=cells.map((_,i)=>i).filter(i=>adjacent(empty,i)&&i!==last)
 const next=opts[Math.floor(Math.random()*opts.length)]
 cells[empty]=cells[next];cells[next]=0;last=empty;empty=next
 }
 if(cells.every((v,i)=>v===(i+1)%16))return shuffle()
 render()
}
if(modal){
  document.querySelector('.demo').onclick=()=>{shuffle();modal.showModal()}
  document.querySelector('#close').onclick=()=>modal.close()
}else shuffle()
document.querySelector('#shuffle').onclick=shuffle

})()
