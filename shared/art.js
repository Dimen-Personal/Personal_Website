// Project a layered processor model onto a 2D canvas, in local model units.
document.querySelectorAll('canvas').forEach(el=>{
 const c=el.getContext('2d'),kind=el.dataset.art
 if(!c)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,scale,offset=0,turn=0,tilt=0,visible=true,last=-100
 const tone=getComputedStyle(el).getPropertyValue('--tone').trim()
 function draw(t){
  c.clearRect(0,0,w,h)
  c.save();c.translate(w/2,h/2);c.scale(scale,scale)
  if(kind==='quantum'){
   for(let y=-22;y<=22;y++)for(let x=-24;x<=24;x++){
    const z=Math.cos(x*.17+t+y*.09)*24+Math.sin(y*.2+t)*14
    c.fillStyle='hsla('+(238+y+z)+',100%,'+(66+z*.55)+'%,'+(1-Math.pow(x/25,6))+')'
    c.beginPath();c.arc(x*4,y*2.35+z,1+z/90,0,7);c.fill()
   }
  }else if(kind==='clarity'){
   const n=Math.min(3,w/h)
   c.scale(n,1)
   for(let i=0;i<64;i++){
    c.strokeStyle='hsla('+(204+i)+',90%,56%,.55)';c.lineWidth=.55
    c.beginPath();c.ellipse(0,0,88-i*.46,14+i*.49,Math.sin(t+i*.055)*.65,0,7);c.stroke()
   }
  }else if(kind==='terminal'){
   c.font='6px monospace';c.fillStyle=tone
   for(let y=-11;y<=11;y++)for(let x=-12;x<=12;x++){
    const q=Math.hypot(x,y)
    c.globalAlpha=Math.max(0,(1-q/14)*(.65+.35*Math.cos(t*3+y)))
    c.fillText('01+*#@'[Math.floor(q*2+t)%6],x*7,y*7)
   }
  }else{
   const a=offset+turn+t*.16+.7,b=.68+tilt+.09*Math.sin(t),ca=Math.cos(a),sa=Math.sin(a)
   const project=([x,y,z])=>[(x*ca-y*sa),(x*sa+y*ca)*Math.sin(b)-z*Math.cos(b)]
   function poly(points,fill,stroke=tone){
    c.beginPath();points.map(project).forEach(([x,y])=>c.lineTo(x,y));c.closePath()
    if(fill){c.fillStyle=fill;c.fill()}
    c.strokeStyle=stroke;c.lineWidth=.4;c.stroke()
   }
   function box(x,y,z,s,d,fill){
    const base=[[x-s,y-s,z],[x+s,y-s,z],[x+s,y+s,z],[x-s,y+s,z]]
    const top=base.map(([x,y])=>[x,y,z+d])
    base.forEach((p,i)=>{
     const j=(i+1)%4
     if(project(p)[1]+project(base[j])[1]>2*project([x,y,z])[1])poly([p,base[j],top[j],top[i]],'#111323')
    })
    poly(top,fill)
   }
   const glow=c.createRadialGradient(0,0,1,0,0,100)
   glow.addColorStop(0,tone+'66');glow.addColorStop(1,tone+'00')
   c.fillStyle=glow;c.fillRect(-100,-100,200,200)
   for(let i=0;i<140;i++){c.fillStyle=tone+'99';c.fillRect(92*Math.cos(i*91+t*.1),85*Math.sin(i*43+t*.2),.6,.6)}
   if(kind==='fusion'){
    // Separate compute layers along the model's z axis.
    for(let layer=-2;layer<=2;layer++){
     const z=layer*(19+3*Math.sin(t))
     box(0,0,z,42,2,'#271613dc')
     for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
      const x=i*11,y=j*11
      poly([[x-4,y-4,z+2],[x+4,y-4,z+2],[x+4,y+4,z+2],[x-4,y+4,z+2]],tone+((i+j+layer+Math.floor(t*3))%4?'33':'cc'))
     }
    }
    c.restore()
    return
   }
   for(let i=-12;i<=12;i++)for(const s of [-1,1]){
    poly([[i*4,52*s,-12],[i*4,67*s,-12],[i*5,80*s,-12]],null,tone+'80')
    poly([[52*s,i*4,-12],[67*s,i*4,-12],[80*s,i*5,-12]],null,tone+'80')
   }
   box(0,0,-16,53,8,'#111827')
   box(0,0,-8,45,4,tone+'33')
   box(0,0,-4,34,10,'#161627')
   for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
    poly([[i*9-4,j*9-4,6],[i*9+4,j*9-4,6],[i*9+4,j*9+4,6],[i*9-4,j*9+4,6]],tone+((i+j+Math.floor(t*3))%5===0?'cc':'44'))
   }
   box(0,0,7,15,4,'#0b101b')
   c.save();c.translate(0,-11*Math.cos(b));c.scale(1,Math.sin(b));c.rotate(a)
   c.fillStyle=tone;c.font='bold 10px monospace';c.textAlign='center';c.fillText('Z/C',0,3);c.restore()
  }
  c.restore()
 }
 new ResizeObserver(()=>{
  w=el.clientWidth;h=el.clientHeight
  const ratio=Math.min(devicePixelRatio,2)
  el.width=w*ratio;el.height=h*ratio;c.setTransform(ratio,0,0,ratio,0,0)
  scale=Math.min(w,h)/200;draw(0)
 }).observe(el)
 new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(el)
 function frame(ms){
  if(visible&&!reduced.matches&&ms-last>40){draw(ms/1600);last=ms}
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 if(!home&&document.querySelector('.rotate')){
  el.parentElement.addEventListener('pointermove',e=>{
   if(reduced.matches)return
   const rect=el.getBoundingClientRect()
   turn=(e.clientX-rect.left)/w-.5;tilt=Math.max(-.3,Math.min(.3,((e.clientY-rect.top)/h-.5)*.6))
  })
  document.querySelector('.rotate').onclick=()=>{offset+=.55;draw(reduced.matches?0:last/1600)}
 }
})
