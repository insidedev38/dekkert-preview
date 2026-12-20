(()=>{
 const form=document.querySelector('#supply')
 const steps=form.querySelectorAll('.supply-steps button')
 const sheets=form.querySelectorAll('.sheet')
 const fields=[...form.querySelectorAll('input')]
 const [person,phone,email,consent]=fields
 const goods=form.querySelector('textarea')
 function showStep(index){
  steps.forEach((b,i)=>{
   if(i===index)b.setAttribute('aria-current','step')
   else b.removeAttribute('aria-current')
   sheets[i].hidden=i!==index
  })
  document.querySelector('#request').classList.toggle('contacts-step',index===1)
  sheets[index].querySelector('h3').focus({preventScroll:true})
  const rect=form.getBoundingClientRect()
  if(rect.top<0||rect.bottom>innerHeight)form.scrollIntoView({block:'start'})
 }
 steps.forEach((b,i)=>b.onclick=()=>showStep(i))
 form.querySelector('#advance').onclick=()=>showStep(1)
 form.querySelector('.back').onclick=()=>showStep(0)
 const example=form.querySelector('#example')
 const sample='Яблоки — 20 кг\nМолоко 3,2% — 50 л\nРис — 10 мешков'
 function updateExample(){
  example.hidden=!!goods.value&&goods.value!==sample
  example.textContent=goods.value?'Убрать пример':'Показать пример'
 }
 example.onclick=()=>{
  goods.value=goods.value?'':sample
  updateExample()
  goods.focus()
 }
 goods.oninput=updateExample
 function error(field,message){
  document.getElementById(field.getAttribute('aria-describedby')).textContent=message
  field.setAttribute('aria-invalid',String(!!message))
 }
 form.addEventListener('input',e=>{
  if(fields.includes(e.target))error(e.target,'')
 })
 form.onsubmit=e=>{
  e.preventDefault()
  error(person,person.value.trim()?'':'Укажите имя')
  error(phone,phone.value.replace(/\D/g,'').length===11?'':'Введите номер полностью')
  error(email,email.validity.valid?'':'Проверьте адрес почты')
  error(consent,consent.checked?'':'Подтвердите согласие на обработку персональных данных')
  const invalid=fields.find(el=>el.getAttribute('aria-invalid')==='true')
  if(invalid){invalid.focus();return}
  previewReceipt()
 }
})()
