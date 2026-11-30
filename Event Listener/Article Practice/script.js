let a = document.getElementById("form")
a.addEventListener("submit",submitted)
let b = document.getElementById("textarea")
let c = document.getElementById("heading")
let d = document.getElementById("submit")
let f = document.getElementById("cont")
let g = document.getElementById("h2")
let h = document.getElementById("head")
function submitted(e){
    e.preventDefault()
    a.style.display = "None"
    b.style.display = "None"
    c.style.display = "None"
    d.style.display = "None"
    f.innerHTML = b.value
    g.innerHTML = `<h1>Submitted</h1>The Article is as follows:-`}
    
f.addEventListener("input",inputHandler)
function inputHandler(e){
    e.preventDefault();
    f.innerHTML = `<p> ${e.target.value} </p>`
    h.innerHTML = `Submitted!`
}
console.log(form)

