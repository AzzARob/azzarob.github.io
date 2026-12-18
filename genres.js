(()=>{
const rankings={
 "Strategy": [
  [
   "Stellaris",
   76206
  ],
  [
   "Crusader Kings II",
   37080
  ],
  [
   "Crusader Kings III",
   24576
  ],
  [
   "Victoria 3",
   20982
  ],
  [
   "Victoria II",
   20964
  ],
  [
   "Hearts of Iron IV",
   18048
  ],
  [
   "Total War: THREE KINGDOMS",
   16116
  ],
  [
   "Imperator: Rome",
   14874
  ],
  [
   "Europa Universalis V",
   13482
  ],
  [
   "Europa Universalis IV",
   11316
  ]
 ],
 "Shooters": [
  [
   "Counter-Strike 2",
   36870
  ],
  [
   "PUBG: BATTLEGROUNDS",
   24084
  ],
  [
   "Hunt: Showdown 1896",
   23100
  ],
  [
   "Tom Clancy's Rainbow Six Siege",
   12918
  ],
  [
   "Marvel Rivals",
   11052
  ],
  [
   "Arma 3",
   10674
  ],
  [
   "Destiny 2",
   8256
  ],
  [
   "HELLDIVERS 2",
   7542
  ],
  [
   "Call of Duty: Black Ops III",
   6726
  ],
  [
   "Battlefield 6",
   5166
  ]
 ],
 "RPGs": [
  [
   "ELDEN RING",
   13332
  ],
  [
   "New World: Aeternum",
   10422
  ],
  [
   "Cyberpunk 2077",
   9420
  ],
  [
   "Assassin's Creed Odyssey",
   8280
  ],
  [
   "Mount & Blade II: Bannerlord",
   7044
  ],
  [
   "DARK SOULS III",
   6822
  ],
  [
   "Baldur's Gate 3",
   6774
  ],
  [
   "The Witcher 3: Wild Hunt — Remastered",
   6354
  ],
  [
   "Mount & Blade: Warband",
   6192
  ],
  [
   "Warhammer 40,000: Rogue Trader",
   5616
  ]
 ],
 "Survival": [
  [
   "RimWorld",
   17328
  ],
  [
   "Valheim",
   9756
  ],
  [
   "Rust",
   7764
  ],
  [
   "No Man's Sky",
   4356
  ],
  [
   "Terraria",
   3006
  ],
  [
   "Dune: Awakening",
   2958
  ],
  [
   "Outward",
   2562
  ],
  [
   "Abiotic Factor",
   2184
  ],
  [
   "Palworld",
   2004
  ],
  [
   "Going Medieval",
   1350
  ]
 ],
 "Horror": [
  [
   "Dead by Daylight",
   9408
  ],
  [
   "S.T.A.L.K.E.R. 2: Heart of Chornobyl",
   6042
  ],
  [
   "R.E.P.O.",
   3762
  ],
  [
   "Dead Island 2",
   2298
  ],
  [
   "Resident Evil 2",
   1614
  ],
  [
   "The Callisto Protocol",
   1368
  ],
  [
   "Resident Evil 4",
   1338
  ],
  [
   "SILENT HILL 2",
   1188
  ],
  [
   "Dead Space",
   1164
  ],
  [
   "Phasmophobia",
   1086
  ]
 ]
}
const board=document.querySelector('#rankingBoard')
const buttons=[...board.querySelectorAll('.genres button')]
const positions=[...board.querySelectorAll('.place,li')]
const status=document.createElement('span')
status.setAttribute('role','status')
status.className='rankingStatus'
board.append(status)
function choose(button){
 const genre=button.textContent
 const games=rankings[genre]
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 positions.forEach((pos,i)=>{
  const [title,minutes]=games[i]
  const time=pos.querySelector(i<3?'span':'time')
  pos.querySelector('strong').textContent=title
  time.textContent=(minutes/60).toLocaleString('en-GB',{maximumFractionDigits:1})+' h'
  if(i>=3){
   time.dateTime='PT'+minutes+'M'
   pos.style.setProperty('--hours',100*minutes/games[3][1]+'%')
  }
 })
 status.textContent=genre+' top ten. Most played, '+games[0][0]+', '+positions[0].querySelector('span').textContent
}
buttons.forEach(button=>button.onclick=()=>choose(button))
})()
