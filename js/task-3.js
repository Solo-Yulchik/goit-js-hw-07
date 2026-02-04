const inputEl = document.querySelector("#name-input")
const nameEl=document.querySelector("#name-output")

inputEl.addEventListener("input", handleInput)
function handleInput(event) {
    const clientName=event.target.value.trim();
    if(clientName === ""){
nameEl.textContent = "Anonymous"
    } else{nameEl.textContent =clientName;}
}