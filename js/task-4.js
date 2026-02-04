const formEl = document.querySelector(".login-form")
formEl.addEventListener("submit", handleForm)

function handleForm(event){
    event.preventDefault();
    
    const elements = event.target.elements;
    const email = elements.email.value.trim()
    const password = elements.password.value.trim()
    
    if(email === "" || password === ""){
        return alert('All form fields must be filled in')
        
    }
    else{
        const result={
            email,password
        }
        console.log(result);
    
        event.target.reset()
    }
}