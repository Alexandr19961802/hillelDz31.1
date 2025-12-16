const form=document.querySelector('#form')

form.addEventListener('submit', (e)=>{
    e.preventDefault()
    
    
    const name=document.querySelector('#name')
    const message=document.querySelector('#message')
    const phone=document.querySelector('#phone') 
    const email=document.querySelector('#email')
    
    name.setCustomValidity('')
    message.setCustomValidity('')
    phone.setCustomValidity('')
    email.setCustomValidity('')
    
    let isValid=true
    let minLengthMessage=5
    if(!name.value.trim()){
        name.setCustomValidity('Введите имя')
        isValid=false
    }
    if(message.value.trim().length<minLengthMessage){
        message.setCustomValidity('Введите не меньше 5 слов')
        isValid=false
    }
    if (!phone.value.trim().startsWith('+380')) {
        phone.setCustomValidity('Телефон должен начинаться с +380')
        isValid = false
    }
    if (!email.value.includes('@')|| !email.value.includes('.')){
        email.setCustomValidity('Введите email добавляя @')
        isValid=false
    }
    if(!isValid){
        form.reportValidity()
        return
    }
    console.log({
        name:name.value,
        message:message.value,
        phone:phone.value,
        email:email.value
    }
    )
})