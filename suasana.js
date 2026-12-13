const options=document.querySelectorAll('[data-option]')
options.forEach(button=>button.onclick=()=>{
 document.body.dataset.time=button.dataset.option
 options.forEach(item=>item.setAttribute('aria-pressed',item===button))
})
const poster=document.querySelector('.poster')
const pathArt=document.querySelector('.paths')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let visible=false
function update(){
 const paused=!visible||reduced.matches||document.hidden
 poster.classList.toggle('motion-paused',paused)
 if(paused)pathArt.pauseAnimations()
 else pathArt.unpauseAnimations()
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(poster)
reduced.addEventListener('change',update)
document.addEventListener('visibilitychange',update)
update()
