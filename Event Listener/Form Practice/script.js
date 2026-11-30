let form = document.getElementById("form")
let Name = document.getElementById("Name")
let age = document.getElementById("age")
form.addEventListener("submit",submitted)
let c = document.getElementById("cont")
function submitted(e){
    e.preventDefault();
    let a = Name.value
    let b = age.value
    console.log(a)
    console.log(b)
    c.innerHTML = `<p>name is ${a} </p>
    <p> age is ${b}</p>`
}
Name.addEventListener("input",inputHandler)
function inputHandler(e){
    c.innerHTML=`<p> ${e.target.value} </p>`
}
console.log(form)