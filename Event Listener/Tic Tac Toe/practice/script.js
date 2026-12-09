let btn = document.getElementsByClassName("btn");
let Line = document.getElementsByClassName("line");
let score1 = document.getElementById("score1");
let score2 = document.getElementById("score2");
let firstTurn = document.getElementById("firstTurn");
let secondTurn = document.getElementById("secondTurn");
score1.style.color = "red"
score2.style.color = "green"

let nextAnimation = document.getAnimations("nextRound");
console.log(nextAnimation);
let count1 = 0
let count2 = 0
// for(let pp = 0 ; pp < Line.length ; pp++ ){
//     Line[pp].style.display = "block"
//     Line[pp].style.backgroundColor = "red"
//     Line[pp].style.boxShadow = "0px 0px 10px red"
// }


let winingArray = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];




firstTurn.style.backgroundColor = "red";
firstTurn.style.color = "white";
firstTurn.style.boxShadow = "0px 0px 10px black";



let prev = true

//  Method -1 

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", function () {

        if (btn[i].innerHTML !== "") {
            return
        }

        if (prev == true) {
            btn[i].style.color = "red"
            btn[i].innerHTML = "X"
            prev = false
            secondTurn.style.backgroundColor = "green";
            secondTurn.style.color = "white";
            secondTurn.style.boxShadow = "0px 0px 10px black";
            firstTurn.style.backgroundColor = "rgb(201, 200, 199)";
            firstTurn.style.color = "black";
            firstTurn.style.boxShadow = "0px 0px 0px black";


        } else {
            btn[i].style.color = "Green"
            btn[i].innerHTML = "O"
            prev = true
            secondTurn.style.backgroundColor = "rgb(201, 200, 199)";
            secondTurn.style.color = "black";
            secondTurn.style.boxShadow = "0px 0px 0px black";
            firstTurn.style.backgroundColor = "red";
            firstTurn.style.color = "white";
            firstTurn.style.boxShadow = "0px 0px 10px black";


        }

        for (let check = 0; check < winingArray.length; check++) {
            let condition = winingArray[check];
            console.log(condition);
            let firstBox = condition[0];
            let secondBox = condition[1];
            let thirdBox = condition[2];
            // console.log(firstBox);
            // console.log(secondBox);
            // console.log(thirdBox);
            if(btn[firstBox].innerHTML=="X" && btn[secondBox].innerHTML=="X" && btn[thirdBox].innerHTML=="X"){
                Line[check].style.backgroundColor = "red"
                Line[check].style.boxShadow = "0px 0px 10px red"
                Line[check].style.display = "block"
                count1++
                score1.innerHTML= count1

            }else if(btn[firstBox].innerHTML=="O" && btn[secondBox].innerHTML=="O" && btn[thirdBox].innerHTML=="O"){
                Line[check].style.backgroundColor = "green"
                Line[check].style.boxShadow = "0px 0px 10px green"
                Line[check].style.display = "block"
                count2++
                score2.innerHTML= count2

            };
        }
    })

}


//  Method -2


// for (let i = 0; i < btn.length; i++) {

//     function clickEvent() {

//         if (prev == true) {

//             btn[i].style.color = "red";
//             btn[i].innerHTML = "X";
//             prev = false;

//         } else {

//             btn[i].style.color = "green";
//             btn[i].innerHTML = "O";
//             prev = true;

//         }

//         btn[i].removeEventListener("click", clickEvent);
//     }

//     btn[i].addEventListener("click", clickEvent);

// }