const button = document.getElementById("btn1")
const para = document.getElementsByClassName("para")
console.log(para)
console.log(button)
button.addEventListener("click",function(){
    const colorSelection = prompt("Enter Any Color:-")
    if (colorSelection){
        button.innerHTML ="Clicked" 
    document.body.style.backgroundColor=colorSelection
    }else{
        button.innerHTML ="Clicked" 
    }
    
})
