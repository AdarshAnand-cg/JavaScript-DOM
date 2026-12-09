let cells = document.getElementsByClassName("cell");
let count = 0;
let boards = document.getElementById("board")
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.getElementById("box3");
let box4 = document.getElementById("box4");
let box5 = document.getElementById("box5");
let box6 = document.getElementById("box6");
let box7 = document.getElementById("box7");
let box8 = document.getElementById("box8");
let box9 = document.getElementById("box9")
let status = document.getElementById("status")
let win = document.getElementById("win")

let gameOver = false

let boxes = [box1,box2,box3,box4,box5,box6,box7,box8,box9]
const winLines = [
    [box1,box2,box3],
    [box4,box5,box6],
    [box7,box8,box9],
    [box1,box5,box9],
    [box3,box5,box7],
    [box1,box4,box7],
    [box2,box5,box8],
    [box3,box6,box9]
] 
let player = ""  
function checkWinner(){
    for (let i = 0;i < winLines.length; i++){
        const [a, b, c] = winLines[i];
        if (a.textContent == b.textContent && b.textContent == c.textContent && a.textContent == c.textContent && a.textContent !== ""){
            status.innerHTML = `${player} Win`,
            a.style.color = "green",
            b.style.color = "green",
            c.style.color = "green",
            a.style.textShadow = "2px 2px 1px black",
            b.style.textShadow = "2px 2px 1px black",
            c.style.textShadow = "2px 2px 1px black",
            gameOver = true
            console.log(gameOver)
            // if (status.innerHTML == `Game Over`){
            //   document.body.style.backgroundColor = "khaki",
            //   boards.style.display = "none";
            //   status.innerHTML = `Game Over`
            // }
        
        }   
    }
}    

for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", function () {
    if (gameOver) {
    } else {
      if (this.innerHTML !== "") return;
      count += 1;
      if (count % 2 !== 0) {
        this.innerHTML = "X";
        document.body.style.backgroundImage = "linear-gradient(to left, #09203f 0%, #537895 100%)"
        status.innerHTML = "Player O's Turn";
        player = "Player X";
        checkWinner()
      }else {
        this.innerHTML = "O";
        document.body.style.backgroundImage = "linear-gradient(to right, #09203f 0%, #537895 100%)"
        status.innerHTML = "Player X's Turn";
        player = "Player O";
        checkWinner()
      }
      if (i == cells.length-1){
        status.innerHTML = `Game Over`
      }
    }
  });
}




        
