const heading = document.createElement("h1");
const container = document.getElementById("div")
const p = document.querySelector(".p")
heading.textContent = "Creating Element And Appending";
container.appendChild(heading)
container.prepend(p)
