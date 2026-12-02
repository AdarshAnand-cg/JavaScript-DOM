const heading = document.createElement("h1");
const container = document.getElementById("div")
const a = document.getElementById("a")
let body = document.getElementById("body")
let button = document.getElementById("color")
button.addEventListener("click",colour);
function colour(){
    button.style.color = "Red"
    button.style.backgroundColor = "LightBlue"
    button.style.border = "3px groove yellow"
    document.body.style.backgroundColor = "orange"
    a.style.display = "None"
}
heading.textContent = "Creating Element";
document.body.insertBefore(heading,a) //For Using insertBefore() we must have to show it that before which element we have to put it.
container.replaceWith(a)
a.classList.replace("hello","hi")
