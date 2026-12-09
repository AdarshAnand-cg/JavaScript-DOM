let div = document.getElementById("div")
let btn = document.getElementById("btn")
let btnHov = 0
btn.addEventListener("mouseup",function1)
function function1(){
    if( btnHov == 0 ){
        div.innerHTML = `Hi! Guys, Here We Are, with all the Information About MouseOver And Mouse In the Topic Of Create Element in Javascript DOM . Before it ,I want You To know About Me.`;
        document.body.style.backgroundColor = "white";
        btn.style.padding = "10px 10px";
        btn.style.border = "1px solid black";
        btn.style.backgroundColor = "Purple";
        btn.style.borderRadius = "8px";
        div.style.color = "black";
        div.style.margin = "20px"
        btn.style.margin = "20px"
        btnHov = 1
    }else{
        div.innerHTML = `People Always Says Something About Me and that's Right I am Kira`;
        document.body.style.backgroundColor = "black";
        btn.style.padding = "10px 10px";
        div.style.color = "white"
        btn.style.border = "1px solid black";
        btn.style.backgroundColor = "Blue";
        btn.style.margin = "20px"
        div.style.margin = "20px"
        btn.style.borderRadius = "8px";
        btnHov = 0

    }
    
}
btnHov = true
btn.addEventListener("mousemove",function2)
function function2(){
    if( btnHov == true ){
        div.innerHTML = `I am Atomic. We Are Shadow Garden. We Lurks in Shadow And Hunt Shadow . Orewa Natsuki Subaru .The King In The North . The Name Is John Snow`;
        document.body.style.backgroundImage = "linear-gradient(to right , Orangered,white,green)";
        btn.style.padding = "10px 10px";
        btn.style.border = "5px groove green";
        btn.style.backgroundColor = "Orangered";
        btn.style.borderRadius = "8px";
        div.style.color = "Blue";
        div.style.margin = "20px"
        btn.style.margin = "20px"
        btnHov = false
    }else{
        div.innerHTML = `Feel The Pain.Accept The Pain<br>Know The Pain. Those Who do not Know The Pain Shall Never Understand True Peace `;
        document.body.style.backgroundColor = "black";
        btn.style.padding = "10px 10px";
        div.style.color = "Blue"
        btn.style.border = "5px double blue";
        btn.style.backgroundColor = "Green";
        btn.style.margin = "20px"
        div.style.margin = "20px"
        btn.style.borderRadius = "8px";
        btnHov = true

    }
    
}

let inp = document.getElementById("inp");
// inp.addEventListener("keydown",function(e) {
//     if(e.key == " " || e.key == "   "){
//         document.body.style.backgroundColor = "aquamarine"
//     }else{
//         document.body.style.backgroundColor = "wheat"
//     }
// })

inp.addEventListener("keydown",function(e) {
    if(e.value == "Space"){
        document.body.style.backgroundColor = "aquamarine"
    }else{
        document.body.style.backgroundColor = "wheat"
    }
})