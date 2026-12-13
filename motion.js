const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
let outline='',star=[]
for(let i=0;i<480;i++){
 const a=i*Math.PI/240,r=111-17*Math.cos(a*10)
 outline+=(i?'L':'M')+r*Math.cos(a)+' '+r*Math.sin(a)
 if(i%12===0){let l=i%24?35:50;star.push((50+l*Math.cos(a))+'% '+(50+l*Math.sin(a))+'%')}
}
q('#flower').setAttribute('d',outline+'Z')
all('.burst').forEach(e=>e.style.clipPath='polygon('+star.join(',')+')')
const works=all('#stage article'), picker=q('.picker')
let current=0
const number=n=>String(n).padStart(2,'0')
const choices=works.map((work,i)=>{
 const btn=document.createElement('button')
 btn.className=work.className
 btn.textContent=work.querySelector('h3').textContent
 btn.onclick=()=>showWork(i)
 picker.append(btn)
 return btn
})
function showWork(index){
 current=(index+works.length)%works.length
 works.forEach((work,i)=>{
   work.hidden=i!==current
   choices[i].setAttribute('aria-pressed',i===current)
 })
 q('#count').textContent=number(current+1)+' / '+number(works.length)
}
showWork(0)
all('.controls button').forEach((btn,i)=>btn.onclick=()=>showWork(current+(i?1:-1)))
picker.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
   e.preventDefault()
   showWork(current+(e.key==='ArrowRight'?1:-1))
   choices[current].focus()
 }
}
let start
q('#stage').ontouchstart=e=>start=e.touches[0]
q('#stage').ontouchend=e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)showWork(current-Math.sign(dx))
 start=null
}
const toy=q('.toy'), beam=q('.beam'),sub=q('.sub'),pend=all('.pend'), eyes=q('.pupils'), reduced=matchMedia('(prefers-reduced-motion:reduce)'), small=matchMedia('(max-width:760px)')
const wire=q('.wire')
function fit(){wire.setAttribute('d',small.matches?'M380 0V108':'M380 -300V108')}
fit();small.onchange=fit
let x=0,y=0,tap=-10000,frame=0,visible=false,idx=0
const colors=[['#ff5036','#2845ed','#ffda22'],['#fe83ba','#007353','#ff6334'],['#ffdb2a','#ff512f','#b397ff']]
function shuffle(){
 idx=(idx+1)%colors.length
 ;['--hot','--blue','--sun'].forEach((k,i)=>q('.sky').style.setProperty(k,colors[idx][i]))
 tap=performance.now()
}
q('#mix').onclick=shuffle
toy.onclick=e=>{if(!e.target.closest('button'))tap=performance.now()}
toy.onpointermove=e=>{const b=toy.getBoundingClientRect();x=(e.clientX-b.left)/b.width-.5;y=(e.clientY-b.top)/b.height-.5}
toy.onpointerleave=()=>{x=y=0}
let lean=0
function animate(now){
 let t=now/1000,d=(now-tap)/1000,swing=12*Math.sin(5*d)*Math.exp(-1.45*d)
 lean+=(x*10-lean)*.075
 let a=Math.sin(t*1.15)*2.3+lean+swing
 beam.style.transform='rotate('+a+'deg)'
 sub.style.transform='rotate('+(-a*.73+Math.cos(t*1.63)*3.5-swing*.55)+'deg)'
 pend.forEach((el,i)=>el.style.transform='rotate('+((i<3?-a:a*.5)+Math.sin(t*1.5+i)*2.6+Math.sin(d*7+i)*8*Math.exp(-d))+'deg)')
 eyes.setAttribute('transform','translate('+x*10+' '+y*12+')')
 frame=requestAnimationFrame(animate)
}
function play(){
 all('.visual svg').forEach(svg=>{
   if(reduced.matches || document.hidden || !visibleWorks || svg.closest('article').hidden)svg.pauseAnimations()
   else svg.unpauseAnimations()
 })
 cancelAnimationFrame(frame);if(visible&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(animate)}
let visibleWorks=false
new IntersectionObserver(([e])=>{visibleWorks=e.isIntersecting;play()}).observe(q('#stage'))
new MutationObserver(play).observe(q('#stage'),{subtree:true,attributes:true,attributeFilter:['hidden']})
reduced.onchange=play
document.addEventListener('visibilitychange',play)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;play()}).observe(toy)
