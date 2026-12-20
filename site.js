const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],ic=n=>'<i data-lucide="'+n+'"></i>',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const homePath=$('.brand').getAttribute('href').split('#')[0]
$('.identity').innerHTML=$('.brand').outerHTML
$('.links').innerHTML=$('nav').innerHTML
const contactsMarkup=all('.info a').map(a=>a.outerHTML).join('')
$('.numbers').innerHTML='<div class="meta-title">Контакты</div><div class="person">ИП Галина Викторовна Деккерт</div>'+contactsMarkup
$('nav').insertAdjacentHTML('beforeend','<aside><a class="action" href="'+homePath+'#request" >Составить заявку '+ic('arrow-down-right')+'</a><div class="direct">'+contactsMarkup+'</div></aside>')
const mobileLayout=matchMedia('(max-width:1050px)')
const burger=$('#menu')
function setMenu(open){
 document.body.classList.toggle('open',open)
 burger.setAttribute('aria-expanded',String(open))
 burger.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')
 $('main').inert=open
 $('footer').inert=open
}
burger.onclick=()=>setMenu(!document.body.classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)})
mobileLayout.addEventListener('change',()=>{setMenu(false);page()})
all('.order').forEach(b=>b.onclick=()=>$('#order').showModal())
document.body.insertAdjacentHTML('beforeend',`
<dialog id="received" aria-labelledby="receivedTitle" aria-describedby="receivedText demoNote">
 <div class="received-art" aria-hidden="true">
  <div class="mini-van"><img src="img/lorry.webp" alt=""><b>Деккерт</b></div>
  <div class="checkmark"><svg width="48" height="48" viewBox="0 0 48 48"><path d="M10 24L20 34L38 14" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></div>
 </div>
 <button type="button" class="close" aria-label="Закрыть">${ic('x')}</button>
 <div class="received-body">
  <h2 id="receivedTitle">Заявка принята<span>.</span></h2>
  <p id="receivedText">Спасибо! Менеджер свяжется с вами по указанному телефону, чтобы уточнить детали поставки.</p>
  <button type="button" class="action" autofocus>Хорошо ${ic('arrow-right')}</button>
  <small id="demoNote">Демонстрация формы. Данные не отправлены.</small>
 </div>
</dialog>`)
const received=$('#received')
received.querySelector('.action').onclick=()=>received.close()
function previewReceipt(){
 if($('#order').open)$('#order').close()
 received.showModal()
}
const shortForm=$('#order form')
shortForm.querySelector('input').pattern='.*\\S.*'
function maskPhone(event){
  const phone=event.currentTarget
  const text=phone.value
  let digits=text.replace(/\D/g,'')
  if(/^[78]/.test(digits)&&digits.length!==10||text.startsWith('+7'))digits=digits.slice(1)
  digits=digits.slice(0,10)
  const caret=phone.selectionStart
  const right=text.slice(caret).replace(/\D/g,'').length
  phone.value=digits?'+7 ('+digits.slice(0,3)+(digits.length>3?') '+digits.slice(3,6):'')+(digits.length>6?'-'+digits.slice(6,8):'')+(digits.length>8?'-'+digits.slice(8):''):text&&!event.inputType?.startsWith('delete')?'+7':''
  if(right){
   let pos=phone.value.length,n=right
   while(pos>0&&n){if(/\d/.test(phone.value[--pos]))n--}
   phone.setSelectionRange(pos,pos)
  }
 }
all('form input[type="tel"]').forEach(phone=>phone.addEventListener('input',maskPhone))
shortForm.onsubmit=e=>{e.preventDefault();previewReceipt()}
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}})
document.onkeydown=e=>{
 if(e.key==='Escape'&&document.body.classList.contains('open')){setMenu(false);burger.focus()}
}
function page(){
 const section=all('#home,#about,#products,#request,footer').filter(s=>s.getBoundingClientRect().top<innerHeight*.46).pop()
 all('nav>a').forEach(a=>a.classList.toggle('on',a.hash==='#'+section?.id))
}
onscroll=page;page()

;(()=>{
 const key='dekkert.cookieNotice.v1'
 function accepted(){
  try{return localStorage.getItem(key)==='yes'}catch{return false}
 }
 if(accepted())return
 document.body.insertAdjacentHTML('beforeend',`
 <aside id="cookieNotice" aria-label="Уведомление о файлах cookie">
  <img src="img/cookie.svg" alt="">
  <p><span class="wideCookie">Файлы cookie и настройки браузера. </span><span class="shortCookie">Файлы cookie. </span><button type="button" class="cookieMore" aria-haspopup="dialog" aria-controls="cookieDetails">Подробнее</button></p>
  <button type="button" class="cookieAccept">Окей</button>
 </aside>
 <dialog id="cookieDetails" aria-labelledby="cookieHeading">
  <h2 id="cookieHeading">Файлы cookie</h2>
  <p>Файлы cookie помогают сайту запоминать настройки. В этой версии нет рекламных и аналитических счётчиков.</p>
  <p>Если вы подтвердите уведомление, мы сохраним только отметку об этом в локальном хранилище браузера. После очистки данных сайта или в другом браузере уведомление появится снова.</p>
  <p><a href="privacy.html#s5" target="_blank" rel="noopener">Политика конфиденциальности</a></p>
  <button type="button" class="cookieAccept" autofocus>Понятно</button>
 </dialog>`)
 const bar=$('#cookieNotice'),details=$('#cookieDetails')
 const size=new ResizeObserver(()=>document.body.style.setProperty('--cookie-space',bar.offsetHeight+44+'px'))
 size.observe(bar)
 document.body.classList.add('notice-visible')
 $('.cookieMore').onclick=()=>details.showModal()
 details.querySelector('button').onclick=()=>details.close()
 details.onclick=e=>{if(e.target===details)details.close()}
 function dismiss(){
  size.disconnect()
  bar.hidden=true
  if(details.open)details.close()
  document.body.classList.remove('notice-visible')
 }
 bar.querySelector('.cookieAccept').onclick=()=>{
  try{localStorage.setItem(key,'yes')}catch{}
  dismiss()
 }
 window.addEventListener('storage',e=>{if(e.key===key&&accepted())dismiss()})
 window.addEventListener('pageshow',()=>{if(accepted())dismiss()})
})()

;(()=>{
 const logo=document.querySelector('.imprint svg')
 if(!logo || !window.IntersectionObserver)return
 document.fonts.ready.then(()=>{
  const word=logo.querySelector('text')
  const count=word.getNumberOfChars()
  if(!count)return
  const cuts=[-10]
  for(let i=1;i<count;i++){
   cuts.push((word.getEndPositionOfChar(i-1).x+word.getStartPositionOfChar(i).x)/2)
  }
  cuts.push(logo.viewBox.baseVal.width+10)
  const defs=document.createElementNS(logo.namespaceURI,'defs')
  defs.innerHTML='<clipPath id="inkMask">'+cuts.slice(0,-1).map((x,i)=>
   `<rect x="${x}" y="-5" width="${cuts[i+1]-x+.3}" height="180" style="--delay:${i*.105}s"/>`
  ).join('')+'</clipPath>'
  const outline=word.cloneNode(true)
  outline.classList.add('letter-outline')
  logo.prepend(defs,outline)
  word.classList.add('letter-fill')
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=.65)logo.classList.add('filled')
   else if(!entry.isIntersecting)logo.classList.remove('filled')
  },{threshold:[0,.65]})
  observer.observe(logo)
 })
})()
