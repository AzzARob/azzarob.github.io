// Each example is independent of the portfolio and uses fictional records.
(() => {
  const $ = s => document.querySelector(s)
  const buttons = [...document.querySelectorAll('.toggle button')]
  function compare(render) {
    buttons.forEach((b,index) => b.onclick = () => {
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === b)))
      render(index)
    })
    render(0)
  }
  const caption = text => $('.readout').textContent = text
  switch (document.body.id) {
    case 'microsoft-fabric-pipelines':
      compare(i => {
        $('#day').textContent = i ? 'Monday' : 'Friday'
        $('#total').textContent = i ? '2' : '3'
        $('#requests').children[1].classList.toggle('closed', Boolean(i))
        caption(i ? 'R-02 closed on Monday. Friday’s snapshot still has three open requests.' : 'R-02 is still open. Select Monday to see what changes.')
      })
      break
    case 'businessobjects-to-power-bi':
      compare(i => {
        const orders = Array.from(document.querySelectorAll('tbody tr'),r => r.cells[0].textContent)
        caption(i ? orders.length + ' order lines · The desk and chair each count as a line.' : new Set(orders).size + ' orders · Order 1041 counts once, even with two items.')
      })
      break
    case 'sql-data-validation':
      compare(i => {
        const [source,report] = [...document.querySelectorAll('.records')].map(group=>[...group.children])
        const frequencies = (rows,id) => rows.filter(row=>row.textContent===id).length
        for (const row of [...source,...report]) {
          const id = row.textContent
          row.classList.toggle('flag', Boolean(i) && frequencies(source,id)!==frequencies(report,id))
        }
        caption(i ? '102 appears twice in the report. 103 is missing.' : '4 rows in each report. Compare delivery IDs to check the match.')
      })
      break
    case 'cpp-game-development': {
      const range = $('#bounce'),run = $('#run')
      let frame
      const place = (id,x) => $(id).setAttribute('transform','translate('+x+' 86)')
      function draw(t) {
        const e = range.value / 100
        const after = Math.max(0,t-1)
        place('#ball-a',60 + 112*Math.min(t,1) + 56*(1-e)*after)
        place('#ball-b',220 + 56*(1+e)*after)
      }
      function reset() {
        cancelAnimationFrame(frame)
        const v = range.value / 20
        $('#pct').textContent = range.value+'%'
        caption('After impact · Orange '+(5-v)+' m/s · Purple '+(5+v)+' m/s')
        draw(0)
      }
      run.onclick = () => {
        reset()
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(2.3)
        const start = performance.now()
        const step = now => {
          const t = Math.min(2.3,Math.max(0,(now-start)/1000))
          draw(t)
          if(t<2.3) frame = requestAnimationFrame(step)
        }
        frame=requestAnimationFrame(step)
      }
      range.oninput=reset
      reset()
      break
    }
    case 'opengl-rendering': {
      // Orthographic illustration. Concentric rings join a single summit.
      const range=$('#angle'),mesh=$('#mesh')
      let wire=false
      function render() {
        $('#deg').textContent=range.value+'°'
        const angle = range.value * Math.PI / 180
        const ring=(r,y,offset)=>Array.from({length:8},(_,i)=>{
          const a=i*Math.PI/4
          const x=r*Math.cos(a) + offset,z=r*Math.sin(a)
          return [x*Math.cos(angle)-z*Math.sin(angle), y, x*Math.sin(angle)+z*Math.cos(angle)]
        })
        const lower=ring(148,0,0),upper=ring(52,88,12),peak=ring(0,143,19)[0]
        const tris=[]
        function face(a,b,c,snow) {
          const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i])
          let x=u[1]*v[2]-u[2]*v[1], y=u[2]*v[0]-u[0]*v[2], z=u[0]*v[1]-u[1]*v[0]
          if (y<0) {x=-x;y=-y;z=-z}
          const shade=Math.max(0,(-.68*x+.62*y+.39*z)/Math.hypot(x,y,z))
          const pts=[a,b,c].map(([x,y,z])=>(200+x).toFixed(2)+','+(154-y*.94+z*.225).toFixed(2)).join(' ')
          const light=snow?78+21*shade:32+31*shade
          const fill='hsl('+(snow?202:174)+', '+(snow?32:27)+'%, '+light+'%)'
          tris.push({depth:a[2]+b[2]+c[2], pts, fill})
        }
        for(let i=0;i<8;i++) {
          const j=(i+1)%8
          face(lower[i],lower[j],upper[i],false)
          face(upper[i],lower[j],upper[j],false)
          face(upper[i],upper[j],peak,true)
        }
        mesh.replaceChildren()
        for(const t of tris.sort((a,b)=>a.depth-b.depth)) {
          const polygon=document.createElementNS('http://www.w3.org/2000/svg','polygon')
          polygon.setAttribute('points', t.pts)
          polygon.setAttribute('fill',wire?'none':t.fill)
          polygon.setAttribute('stroke',wire?'#284655':t.fill)
          polygon.setAttribute('stroke-linejoin','round')
          mesh.append(polygon)
        }
      }
      compare(i=>{ wire=Boolean(i);render() })
      range.oninput=render
      break
    }
  }
})()

