(()=>{
const panorama=document.querySelector('#delivery .journey')
const vehicle=panorama.querySelector('.car')
const preference=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=x=>Math.min(1,Math.max(0,x))
let frame=0,lastTime=0,position=null
function schedule(){
 if(!frame)frame=requestAnimationFrame(render)
}
function render(now){
 frame=0
 const rect=panorama.getBoundingClientRect()
 if(!rect.width||rect.bottom<0||rect.top>innerHeight){position=null;return}
 const progress=preference.matches?.5:clamp((innerHeight-rect.top)/(innerHeight+rect.height))
 const dt=Math.min(.05,(now-lastTime)/1000)
 lastTime=now
 drive(progress,dt,rect.width,rect.width<=760)
}
function drive(goal,dt,width,mobile){
 const set=(key,v)=>panorama.style.setProperty('--'+key,v)
 if(position===null||preference.matches)position=goal
 const previous=position
 position+=(goal-position)*(1-Math.exp(-dt/.092))
 if(Math.abs(goal-position)<.00004)position=goal
 else schedule()
 const step=position-previous
 if(step)schedule()
 const route=position-.5
 const scale=mobile?.86:.5
 const truckX=-route*(mobile?.34:.675)
 const ground=route*(mobile?.42:.185)
 const distance=(truckX-ground)/scale
 const angle=distance*1350/65
 const velocity=Math.min(1,Math.abs(step)*(.86*width)/Math.max(dt,.001)/900)
 vehicle.style.transform='translate3d('+truckX*width+'px,0,0)'
 const px=n=>n.toFixed(3)+'px'
 set('roll',angle+'rad')
 set('road',px(ground*width))
 set('forest',px(ground*width*.36))
 set('peak',px(ground*width*.105))
 set('near',px(ground*width*1.22))
 set('blur',px(velocity*1.45))
 set('dust',velocity*.38)
 set('wake',px((1-velocity)*width*.03))
 const rise=clamp((position-.12)/.31)
 const ease=rise*rise*(3-2*rise)
 set('rise',(1-ease)*105+'%')
 set('veil',1-clamp((position-.29)/.135))
 set('glint',(45-route*215)+'%')
 set('flash',.14+.15*Math.cos(angle*.58))
 // Sample the same uneven surface at the two axles. Wheels stay on the ground.
 const bump=x=>.72*Math.sin(x*1.9)+.32*Math.sin(x*4.2)
 const front=bump(angle), rear=bump(angle+782/65)
 set('bounce',((front+rear)*.16)+'%')
 set('pitch',(rear-front)*.1+'deg')
}

window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
preference.addEventListener('change',schedule)
new IntersectionObserver(schedule).observe(panorama)
schedule()
})()
