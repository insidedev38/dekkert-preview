const foods=['apple|Овощи и фрукты|Свежая зелень, овощи, фрукты','croissant|Хлеб и сладости|Выпечка, печенье, конфеты','glass-water|Напитки|Соки, вода, лимонады','snowflake|Заморозка|Овощные смеси, ягоды, рыба','beef|Мясо|Мясо, птица, полуфабрикаты','milk|Молочные продукты|Молоко, творог, сыры, яйца','ice-cream-cone|Мороженое|Пломбир, эскимо, сорбеты','coffee|Чай, кофе, какао|Листовой чай, кофе в зёрнах','wheat|Бакалея|Крупы, макароны, мука, масло','package|Консервы|Мясные, рыбные, овощные']

const captions=['На складе','Проверка качества','Комплектация','Отгрузка']
$('.album').innerHTML=['depot','packing','pallet','truck'].map((f,i)=>`<button><img src="img/${f}.webp" alt="${captions[i]}"><span>${captions[i]} ${ic('maximize-2')}</span></button>`).join('')
const stages=[['depot','Заявка','Передайте менеджеру список и объёмы. Согласуем цены и сроки.'],['packing','Сборка','Соберём партию на складе, проверим каждый товар и упакуем.'],['pallet','Логистика','Подберём машину и спланируем маршрут с учётом времени приёмки.'],['truck','Доставка','Привезём товары по вашему адресу и передадим документы.']]
$('.panes').innerHTML=stages.map(([image,title,desc],i)=>
 `<button type="button" aria-expanded="${i===0}" aria-controls="stage-${i}"><img src="img/${image}.webp" alt=""><b>0${i+1}</b><strong>${title}</strong><span id="stage-${i}">${desc}</span></button>`
).join('')
const panes=all('.panes button')
function expandStage(index){
 panes.forEach((button,i)=>button.setAttribute('aria-expanded',i===index))
}
panes.forEach((button,i)=>{
 button.onclick=button.onfocus=()=>expandStage(i)
 button.onpointerenter=e=>{if(e.pointerType==='mouse')expandStage(i)}
})
const photos=['tomato','bread','juice','berry','beef','milk','ice','coffee','grain','jars']
const supplies=[
 ['spray-can','Бытовая химия','Средства для стирки, мытья посуды и уборки','detergent'],
 ['washing-machine','Бытовая техника','Техника для кухни и ухода за домом','kettle'],
 ['drill','Бензоэлектротехника','Бензиновый и электрический инструмент','drill'],
 ['shopping-basket','Хозяйственные товары','Инвентарь для уборки и хранения','household'],
 ['paint-roller','Строительно-отделочные материалы','Материалы для ремонта и отделки','paint'],
 ['pencil-ruler','Канцтовары','Бумага и письменные принадлежности','stationery']
]
const departments=[foods.map((s,i)=>[...s.split('|'),photos[i]]),supplies]
const tabs=all('.departments button')
const rail=$('#rows')
let rows
function renderDepartment(index){
 tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===index))
 rail.setAttribute('aria-label',tabs[index].getAttribute('aria-label'))
 rail.innerHTML=departments[index].map(([icon,title,description,image])=>`
 <article>
  <div class="shot"><img alt="" src="img/${image}.webp"></div>
  <div class="details"><h3>${title}</h3><p>${description}</p></div>
  ${ic(icon)}
 </article>`).join('')
 rows=all('#rows article')
 rail.scrollTo({left:0,behavior:'instant'})
}
renderDepartment(0)
tabs.forEach((tab,i)=>tab.onclick=()=>{
 if(tab.getAttribute('aria-pressed')==='true')return
 endDrag({})
 renderDepartment(i)
 lucide.createIcons()
 progress()
})
let drag = null
rail.addEventListener('pointerdown', e => {
 if(e.pointerType !== 'mouse' || e.button !== 0 || rail.classList.contains('compact')) return
 e.preventDefault()
 rail.setPointerCapture(e.pointerId)
 drag = {id:e.pointerId, x:e.clientX, left:rail.scrollLeft}
 rail.classList.add('dragging')
 rail.scrollTo({left:drag.left,behavior:'instant'})
})
rail.addEventListener('pointermove', e => {
 if(!drag || drag.id !== e.pointerId) return
 rail.scrollLeft = drag.left + drag.x - e.clientX
})
function endDrag(e){
 if(!drag || (e.pointerId != null && drag.id !== e.pointerId)) return
 const {id,left} = drag
 drag = null
 if(rail.hasPointerCapture(id)) rail.releasePointerCapture(id)
 const delta = rail.scrollLeft - left
 const step = rows[1].offsetLeft - rows[0].offsetLeft
 const max = rail.scrollWidth - rail.clientWidth
 const stops = rows.map(row=>row.offsetLeft-rows[0].offsetLeft).filter(x=>x<max).concat(max)
 const candidates = Math.abs(delta)>Math.min(40,step*.15) ? stops.filter(x=>(x-left)*Math.sign(delta)>1) : stops
 const target = candidates.reduce((a,b)=>Math.abs(b-rail.scrollLeft)<Math.abs(a-rail.scrollLeft)?b:a,candidates[0]??left)
 rail.classList.remove('dragging')
 rail.scrollTo({left:target,behavior:reduced?'instant':'smooth'})
}
for(const type of ['pointerup','pointercancel','lostpointercapture']) rail.addEventListener(type,endDrag)
window.addEventListener('blur',endDrag)
function progress(){
 const k=rail.scrollLeft/(rail.scrollWidth-rail.clientWidth||1)
 $('.track').style.setProperty('--pos',Math.min(100,24+k*76)+'%')
 $('#left').disabled=k<.001;$('#right').disabled=k>.999
}
rail.onscroll=progress;onresize=progress;progress()
function move(d){rail.scrollBy({left:d*(rows[1].offsetLeft-rows[0].offsetLeft),behavior:reduced?'instant':'smooth'})}
$('#left').onclick=()=>move(-1);$('#right').onclick=()=>move(1)
$('#layout').onclick=()=>{
 const compact=rail.classList.toggle('compact')
 $('#layout').setAttribute('aria-pressed',compact)
 $('#layout').setAttribute('aria-label',compact?'Показать галерею':'Показать списком')
 $('#layout span').textContent=compact?'Галерея':'Списком'
 rail.scrollLeft=0;progress()
}
let zoom=0
const viewer=$('#viewer')
function show(n){
 zoom=(n+4)%4
 $('#viewer img').src=all('.album img')[zoom].src
 $('#viewer img').alt=captions[zoom]
 if(!viewer.open)viewer.showModal()
}
all('.album button').forEach((el,i)=>el.onclick=()=>show(i))
$('#viewer .next').onclick=()=>show(zoom+1);$('#viewer .prev').onclick=()=>show(zoom-1)
function swipe(el,cb){let x;el.ontouchstart=e=>x=e.touches[0].clientX;el.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>55)cb(Math.sign(dx))}}
swipe(viewer,n=>show(zoom+n))
document.addEventListener('keydown',e=>{
 if(viewer.open&&['ArrowRight','ArrowLeft'].includes(e.key))show(zoom+(e.key==='ArrowRight'?1:-1))
})
if(!reduced){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}))
 all('section:not(#delivery) h2,.album button').forEach(el=>{el.classList.add('reveal');io.observe(el)})

}
lucide.createIcons()

// Separate scroll depth from pointer easing so the image tracks the page.
const hero = $('#home')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let frameId = 0
function updateDepth(){
 frameId = 0
 const distance = Math.min(Math.max(scrollY, 0), hero.offsetHeight)
 hero.style.setProperty('--depth', distance * .13 + 'px')
}
function queueDepth(){
 if (!frameId && !motion.matches) frameId = requestAnimationFrame(updateDepth)
}
function centerImage(){
 hero.style.removeProperty('--pan-x')
 hero.style.removeProperty('--pan-y')
}
hero.addEventListener('pointermove', e => {
 if (motion.matches || e.pointerType !== 'mouse') return
 const rect = hero.getBoundingClientRect()
 const x = (e.clientX - rect.left) / rect.width - .5
 const y = (e.clientY - rect.top) / rect.height - .5
 hero.style.setProperty('--pan-x', x * 2.6 + 'vw')
 hero.style.setProperty('--pan-y', y * 1.15 + 'vw')
})
hero.addEventListener('pointerleave', centerImage)
window.addEventListener('blur', centerImage)
window.addEventListener('scroll', queueDepth, {passive:true})
window.addEventListener('resize', queueDepth)
motion.addEventListener('change', () => { centerImage(); queueDepth() })
queueDepth()
