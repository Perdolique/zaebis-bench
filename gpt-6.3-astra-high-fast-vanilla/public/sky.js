const sky=document.querySelector('#sky'), stars=[]
function landscape(){
 const c=sky.getContext('2d')
 const h=sky.height=Math.round(Math.max(270,Math.min(450,innerHeight/2.5)))
 const w=sky.width=Math.round(h*innerWidth/innerHeight)
 let seed=301
 function r(){seed=seed*16807%2147483647;return seed/2147483647}
 function rect(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
 function gradient(y,end,colors){
  const g=c.createLinearGradient(0,y,0,end)
  for(const [p,col] of colors)g.addColorStop(p,col)
  rect(0,y,w,end-y,g)
 }
 const water=Math.floor(h*.866)
 gradient(0,water,[[0,'#090822'],[.32,'#17104b'],[.6,'#361471'],[.78,'#7126ac'],[.9,'#d345b9'],[.975,'#ff848f'],[1,'#ffb485']])
 stars.length=0
 for(let i=0;i<w*h/340;i++){
  const x=r()*w,y=r()*h*.77
  let color=['#6c63bc','#9c76df','#7069cb','#513c99','#ffb7ff','#b4c7ff'][Math.floor(r()*6)]
  rect(x,y,1,1,color)
  if(i%13===0){
   const size=i%39===0?2:1
   rect(x-size,y,2*size+1,1,color);rect(x,y-size,1,2*size+1,color)
   rect(x,y,1,1,'#fff')
   stars.push([x/w,y/h])
  }
 }
 for(const [a,b,n] of [[.11,.345,19],[.62,.165,14],[.84,.49,23]]){
  for(let i=0;i<n;i++){
   c.globalAlpha=(1-i/n)**2
   rect(w*a+i,h*b-i*.5,2,1,'#b087ff')
  }
  c.globalAlpha=1
  rect(w*a,h*b,2,2,'#fff4ff')
 }
 const mx=Math.floor(w*.805),my=Math.floor(h*.225),rad=Math.ceil(Math.min(w*.041,h*.044))
 const glow=c.createRadialGradient(mx,my,rad*.4,mx,my,rad*3.5)
 glow.addColorStop(0,'#ffafd644');glow.addColorStop(1,'#d574ff00')
 rect(mx-4*rad,my-4*rad,8*rad,8*rad,glow)
 for(let y=-rad;y<=rad;y++)for(let x=-rad;x<=rad;x++){
  const d=Math.hypot(x,y)
  if(d<=rad&&Math.hypot(x-rad*.45,y+rad*.37)>rad*.88)rect(mx+x,my+y,1,1,d>rad-1.6?'#ffbf90':'#fff4bc')
 }
 // Terraced cloud banks
 function cloud(x,y,width,height,base,rim){
  for(let i=0;i<width;i+=3){
   const t=i/width
   let dy=Math.floor(height*(.6+.18*Math.sin(t*20)+.13*Math.cos(t*38)+.09*r())*Math.sin(t*Math.PI)/2)*2
   if(dy>0){rect(x+i,y-dy,3,dy,base);rect(x+i,y-dy,3,1,rim)}
  }
 }
 for(let i=0;i<44;i++){
  const side=r()<.5,depth=r(),width=(.06+r()*.29)*w
  const x=(side?r()*.26:1-r()*.26)*w-width*.5,y=h*(.55+depth*.29)
  cloud(x,y,width,h*(.018+r()*.065),depth<.5?'#6624aa':'#b735b6',depth<.5?'#9939c9':'#ef5dbe')
 }
 for(let i=0;i<70;i++)rect(w*r(),h*(.74+.11*r()),1+r()*w*.095,1,r()<.5?'#fe72b577':'#ffb68766')
 function wave(x){return Math.sin(x*.058)+.48*Math.sin(x*.126)+.28*Math.cos(.26*x)+.12*Math.sin(.71*x)}
 function ridge(points,col,lit,phase){
  let j=0
  for(let x=0;x<w;x++){
   if(x/w>points[j+1][0])j++
   const [x0,y0]=points[j],[x1,y1]=points[j+1]
   const y=h*(y0+(y1-y0)*(x/w-x0)/(x1-x0)) + wave(x+phase)*h*.011
   rect(x,y,1,water-y,col)
   const face=(x<w/2?1:-1)*(y1-y0)>0
   if(face)rect(x,y,1,Math.max(1,(.5+.45*wave(x*1.6))*h*.024),lit)
  }
 }
 ridge([[0,.72],[.18,.79],[.26,.755],[.39,.83],[.46,.805],[.52,.85],[.63,.795],[.68,.81],[.84,.73],[1,.77]],'#8325a6','#ec56b2',50)
 ridge([[0,.72],[.1,.68],[.24,.816],[.31,.785],[.44,.855],[.56,.86],[.68,.815],[.73,.82],[.89,.68],[1,.77]],'#481782','#a337b2',320)
 gradient(water,h,[[0,'#ff89ad'],[.18,'#b63fc1'],[.62,'#5925a5'],[1,'#241259']])
 for(let i=0;i<w*1.2;i++){
  const y=r()*(h-water),x=r()*w
  rect(x,water+y,1+r()*w*.05,1,Math.abs(x/w-.47)<.045+r()*.105?'#ffc18d99':r()<.5?'#45157b88':'#ff76da66')
 }
 function pine(x,y,height,color){
  rect(x-1,y-height,2,height,color)
  for(let k=1;k<height*.9;k++){
   let size=Math.floor((k*.18+1)*(.5+(k%(height*.18))/(height*.28))+r())
   rect(x-size,y-height+k,size*2+1,1,color)
  }
 }
 for(let j=0;j<3;j++){
  const col=['#28115f','#150c42','#090725'][j]
  for(let side=0;side<2;side++){
   const width=w*([.448,.38,.31][j]+side*.023)
   const ground=[]
   for(let i=0;i<width;i++){
    let x=side?w-1-i:i,t=i/width
    const y=h*(.88+j*.062-(.12+.05*j)*(1-t)**1.4)+wave(x+j*60)*3*(1-t)
    ground.push(y)
    const bank=h*(.891+j*.068+(.13-j*.05)*(1-t)**1.4) + Math.floor(wave(x*.2)*1.5)
    rect(x,y,1,bank-y,col)
    if(i>width*.45&&r()<.54)rect(x,bank+r()*h*.013,1+r()*w*.019,1,col)
    if(t<.975&&r()<.48)pine(x,y+1,(.014+r()*.045)*(1.3-t)*h,col)
   }
   for(let k=0;k<8;k++){
    const t=(k+r()*.7)/9,x=Math.floor(t*width)
    pine(side?w-1-x:x,ground[x]+5,h*(.08+j*.062)*(.5+r()*.68)*(1-t)**1.2,col)
   }
  }
 }
}
landscape()
addEventListener('resize',landscape)
