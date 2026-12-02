let container = document.getElementById("container")
let Name = document.getElementById("Name")
let input = document.getElementById("input")
let description = document.getElementById("description")
let textarea = document.getElementById("textarea")
let submit = document.getElementById("Submit")
submit.addEventListener("click",submitted)
function submitted(e){
    e.preventDefault()
    input.style.display = "None",
    textarea.style.display = "None"
    container.style.display = "flex"
    submit.style.display = "None"
    description.innerHTML = textarea.value
    Name.innerHTML = input.value
}