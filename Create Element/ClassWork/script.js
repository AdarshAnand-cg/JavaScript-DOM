let container = document.getElementById("container")
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let variable = 0;
btn1.addEventListener("click",incFunc);
function incFunc(){
    variable++;
    container.textContent = `${variable}`;
}
btn2.addEventListener("click",decFunc);
function decFunc(){
    if(variable <= 0){
        variable = 0
    }
    else{
        variable--;
    }
    container.textContent = `${variable}`;
}
btn3.addEventListener("click",resetFunc);
function resetFunc(){
    variable = 0;
    container.textContent = `${variable}`;
}
