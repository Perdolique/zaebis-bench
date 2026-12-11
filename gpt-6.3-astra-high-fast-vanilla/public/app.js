const $=id=>document.getElementById(id)
const cat=$('cat'), button=$('go'), fx=$('fx'), c=fx.getContext('2d')
const ink='#1c0c36',pink='#ff75aa',white='#fff9ff',shadow='#c1b6f4'
function sprite(canvas,rows,colors,x=0,y=0){
 const ctx=canvas.getContext('2d')
 rows.forEach((s,j)=>[...s].forEach((v,i)=>{if(colors[v]){ctx.fillStyle=colors[v];ctx.fillRect(x+i,y+j,1,1)}}))
}
const heart=['.rr..rr.','rhrrrrrr','rhrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...']
const sparkle=['...y...','...y...','..ywy..','yywwwyy','..ywy..','...y...','...y...']
function kitty(blink=false,party=false){
 const ctx=cat.getContext('2d')
 ctx.clearRect(0,0,64,40)
 function box(x,y,w,h,color=ink){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const colors={k:ink,w:white,s:shadow,p:pink,h:'#ffcada',r:'#ff4188',y:'#ffdc50',d:'#8876be'}
 sprite(cat,heart,colors,51,2)
 sprite(cat,sparkle,colors,3,14)
 sprite(cat,sparkle,colors,55,21)
 // Ears and face, mirrored around the centre
 const sides=(x,y,w,h,col)=>{box(x,y,w,h,col);box(64-x-w,y,w,h,col)}
 for(let i=0;i<2;i++){
  const fill=i?white:ink,e=i*2
  for(let j=0;j<14;j++){
   const x=14+e-Math.floor(j/7)
   sides(x,5+j+e,4+j-e,1,fill)
  }
  box(20+e,12+e,24-2*e,22-2*e,fill)
  box(13+e,17+e,38-2*e,16-e,fill)
  box(11+e,20+e,42-2*e,10-2*e,fill)
  box(12+e,19+e,40-2*e,12-2*e,fill)
 }
 for(let j=0;j<8;j++)sides(17,10+j,1+Math.floor(j*.88),1,j<2?pink:'#ff9db7')
 sides(16,15,1,3,'#ff9db7')
 sides(15,18,2,2,shadow);sides(14,20,1,3,shadow)
 sides(13,25,1,3,shadow);sides(14,28,2,2,shadow)
 box(15,30,34,2,shadow);box(15,32,34,3,'#9689d9')
 if(blink){sides(20,23,5,2);sides(21,22,3,1)}
 else {sides(21,20,4,6);sides(22,19,2,1);sides(23,20,1,2,white)}
 sides(17,26,6,2,pink);sides(18,26,1,1,'#ffd3ef')
 sides(8,24,6,1);sides(9,29,6,1);sides(7,30,2,1)
 sprite(cat,['k..kk..k','kkkkkkkk','.krrrrk.','.krhhhk.','..khhk..','...kk...'],colors,28,23)
 if(party){
  box(16,19,32,2);sides(17,21,13,3);sides(19,24,9,2)
  for(let j=0;j<4;j++){box(22-j,20+j,2,1,white);box(40-j,20+j,2,1,white)}
 }
 const paw=['...kkkkk...','.kkwwwwwkk.','kwwwwwwwwwk','kwwwwwwwwwk','kwwswwwswwk','kwwswwwswwk','.ksssssssk.','..kkkkkkk..']
 sprite(cat,paw,colors,14,31);sprite(cat,paw,colors,39,31)
}
kitty()
const bars=Array.from({length:10},()=> $('bar').appendChild(document.createElement('i')))
bars[0].className='lit'

const colors=['#ff428a','#ff9739','#ffed55','#60ff96','#33eaff','#9c76ff','#ff6dff']
const rand=Math.random,tau=Math.PI*2
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let width,height,unit,score=0,combo=0,last=-5000,previous=0
let bits=[],waves=[],flights=[],sound=true,audio,bounce
function resize(){
 width=fx.width=innerWidth
 height=fx.height=innerHeight
 unit=Math.min(width,height*1.35)
 c.imageSmoothingEnabled=false
}
resize()
addEventListener('resize',resize)
function icon(rows,palette){
 const el=document.createElement('canvas')
 el.width=el.height=rows.length
 sprite(el,rows,palette)
 return el
}
const items=[
 icon([...heart,''],{r:'#ff4288',h:'#fff1ff'}),
 icon(sparkle,{y:'#ffde36',w:white}),
 icon(['....y....','...yyy...','...ywy...','yyywyyyyy','.yyyyyyy.','..yyyyy..','..yyyyy..','.yyy.yyy.','.y.....y.'],{y:'#ffdc35',w:white}),
 icon(['..ccccc..','.cwwwbbc.','cwwbbbbbc','cccccbbbc','.cbbbbbc.','..cbbbc..','...cbc...','....c....',''],{b:'#35aaff',c:'#65ffff',w:white})
]
function chime(){
 if(!sound||!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 const note=[0,4,7,9,12,16,19,21][score%8]
 for(const i of (score%10?[0,1]:[0,1,2,3,4])){
  const o=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.055
  o.type=i?'triangle':'square'
  o.frequency.value=261.63*2**((note+[0,7,12,16,19][i])/12)
  gain.gain.setValueAtTime(.035,t)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.19)
  o.connect(gain).connect(audio.destination);o.start(t);o.stop(t+.2)
 }
}
function update(){
 $('level').textContent=String(1+Math.floor(score/10)).padStart(2,'0')
 bars.forEach((b,i)=>b.className=i<=score%10?'lit':'')
}
function burst(x,y,n,power,large){
 const hue=Math.floor(rand()*7)
 for(let i=0;i<n;i++){
  const a=tau*i/n+rand()*.16,v=unit*(.25+rand()*.66)*power
  const type=rand()
  bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-unit*.18*power,
   size:(.004+rand()*.009)*unit*(large?1.2:1),age:0,life:.72+rand()*1.28,
   angle:a,spin:(rand()-.5)*12,color:colors[(hue+i)%7],
   image:type<.21?items[Math.floor(rand()*items.length)]:null,comet:type>.77})
 }
 waves.push({x,y,age:0,color:colors[hue],power})
}
function press(){
 const now=performance.now(),short=reduce.matches
 combo=now-last<1000?combo+1:1
 last=now;score++
 update();chime()
 const p=short?0:Math.min(1,score/45+combo/25)
 const rect=button.getBoundingClientRect()
 const x=width/2,y=rect.top+rect.height/2
 burst(x,y,short?14:65+Math.floor(p*85),short?.45:1+p*.5,combo%5===0)
 if(!short&&score>=3){
  for(let i=0;i<Math.min(4,Math.floor(score/3));i++){
   const side=(score+i)%2
   burst(width*(side?.65+rand()*.32:.03+rand()*.32),height*(.13+rand()*.72),24+Math.floor(20*p),.27+p*.3,false)
  }
  if(score%3===0||score>14){
   const dir=score%2?1:-1
   flights.push({dir,age:0,duration:1.2+rand(),size:unit*(score%10===0?.37:.08+rand()*.12),
    y:height*(.12+rand()*.8),phase:rand()*tau})
  }
 }
 if(bits.length>2100)bits.splice(0,bits.length-2100)
 if(flights.length>18)flights.shift()
 if(waves.length>22)waves.splice(0,waves.length-22)
 $('hint').parentElement.classList.add('active')
 $('hint').textContent=score%10===0?'Уровень '+(1+score/10)+'!':combo+'× '+(combo<4?'Заебись!':combo<10?'Огонь!':combo<20?'Разнос!':combo<40?'Лютый космос!':'КОТОКАЛИПСИС!')
 kitty(false,score>=10)
 bounce?.cancel()
 if(!short)bounce=$('buddy').animate([{transform:'scale(1.13,.91)'},{transform:'translateY(-21%) rotate('+(score%2?6:-6)+'deg) scale(1.1)'},{transform:'none'}],{duration:280,easing:'ease-out'})
}
button.onclick=press
$('sound').onclick=()=>{
 sound=!sound
 $('sound').setAttribute('aria-pressed',String(sound))
 chime()
}
function restore(){
 $('hint').parentElement.classList.remove('active')
 $('hint').textContent='Жми как можно чаще!'
 kitty()
}
$('reset').onclick=()=>{
 score=combo=0;last=-5000;bits=[];flights=[];waves=[]
 bounce?.cancel()
 update();restore()
}
addEventListener('keydown',e=>{
 if(e.code==='Space'&&!e.target.closest('button')){
  e.preventDefault()
  if(!e.repeat)press()
 }
})
function fly(f){
 const t=f.age/f.duration,s=f.size,dir=f.dir
 const x=dir>0?t*(width+2*s)-s:width+s-t*(width+2*s)
 const at=u=>f.y+Math.sin(u*9+f.phase)*s*.5
 for(let j=25;j>=0;j--){
  c.globalAlpha=(1-j/26)*.94
  for(let i=0;i<7;i++){
   c.fillStyle=colors[i]
   c.fillRect(Math.floor(x-dir*j*s*.055),Math.floor(at(t-j*s*.055/(width+2*s))+(i-3)*s*.05),Math.ceil(s*.059),Math.ceil(s*.052))
  }
 }
 c.globalAlpha=1
 c.drawImage(cat,x-s/2,at(t)-s*.32,s,s*.625)
}
function frame(now){
 const dt=Math.min(.05,(now-previous)/1000)
 previous=now
 c.clearRect(0,0,width,height)
 const elapsed=now-last
 if(combo&&elapsed>1600){combo=0;restore()}
 const power=reduce.matches?0:Math.min(1,combo*.06+score*.012)*Math.max(0,1-elapsed/1600)
 if(!reduce.matches){
  for(const [x,y] of stars){
   c.fillStyle='rgba(255,244,251,'+Math.max(0,Math.sin(now*.003+60*x))**6+')'
   c.fillRect(x*width,y*height,3,3)
  }
 }
 if(power>.16){
  c.save()
  c.translate(width/2,height*.53)
  c.rotate(now*.00032)
  c.globalAlpha=power*.31
  for(let j=0;j<28;j++){
   c.rotate(tau/28);c.fillStyle=colors[j%7]
   c.beginPath();c.moveTo(0,0);c.lineTo(width+height,0);c.lineTo(width+height,(width+height)*.09);c.fill()
  }
  c.restore()
 }
 waves=waves.filter(w=>{
  w.age+=dt
  const t=w.age/.62
  if(t>1)return false
  c.globalAlpha=(1-t)*.9
  c.beginPath()
  c.arc(w.x,w.y,unit*w.power*(.06+.55*t),0,tau)
  c.lineWidth=1+unit*.011*(1-t)
  c.strokeStyle=w.color;c.stroke()
  return true
 })
 c.globalAlpha=1
 flights=flights.filter(f=>{
  f.age+=dt
  if(f.age>f.duration)return false
  fly(f);return true
 })
 const drag=Math.exp(-dt*1.56)
 bits=bits.filter(b=>{
  b.age+=dt
  b.vx*=drag;b.vy=b.vy*drag+dt*unit*.61
  b.x+=b.vx*dt;b.y+=b.vy*dt
  if(b.age>b.life||b.y>height+60)return false
  const s=b.size
  c.globalAlpha=Math.min(1,(b.life-b.age)*2)
  c.fillStyle=b.color
  if(b.image){
   c.drawImage(b.image,Math.round(b.x),Math.round(b.y),s*3.5,s*3.5)
  }else if(b.comet){
   for(let j=0;j<6;j++){
    const d=s*(1-j/6)*.8
    c.fillRect(Math.floor(b.x-b.vx*j*.012),Math.floor(b.y-b.vy*j*.012),d,d)
   }
  }else{
   b.angle+=b.spin*dt
   c.fillRect(Math.round(b.x),Math.round(b.y),s*Math.sin(b.angle),s*.7)
  }
  return true
 })
 c.globalAlpha=1
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
setInterval(()=>{
 if(!combo&&!reduce.matches){kitty(true);setTimeout(()=>{if(!combo)kitty()},130)}
},3400)
