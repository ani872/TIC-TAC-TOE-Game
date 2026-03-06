let boxes = document.querySelectorAll(".boxes");
let turn1 = document.querySelector(".turn1");
let turn2 = document.querySelector(".turn2");
let msg = document.querySelector(".msg");
let span = document.querySelector("#result"); 
let reset = document.querySelector("#reset");
let newGame = document.querySelector("#new-game");  
let turnX = true;
let gameOver = false;


let clickSound = new Audio("audios/click.mp3");
let winnerSound = new Audio("audios/winning_mp3.mp3");
let drawSound = new Audio("audios/draw.mp3");


clickSound.onerror = () => console.log("click.mp3 পাওয়া যায়নি");
winnerSound.onerror = () => console.log("winning.mp3 পাওয়া যায়নি");
drawSound.onerror = () => console.log("draw.mp3 পাওয়া যায়নি");

function safePlay(audio) {
    try { audio.currentTime = 0; audio.play().catch(() => {}); } catch(e) {}
}

let WinnerConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "" || gameOver) return;

    safePlay(clickSound);

    if (turnX) {
      box.innerText = "X";
      box.style.color = "rgb(174, 51, 96)";
      turn2.classList.add("b-s");
      turn1.classList.remove("b-s");
      turnX = false;
    } else {
      box.innerText = "O";
      box.style.color = "rgb(17, 52, 182)";
      turn1.classList.add("b-s");
      turn2.classList.remove("b-s");
      turnX = true;
    }

    checkWinner();
  });
});

function checkWinner() {
   
    for (let condition of WinnerConditions) {
        let a = boxes[condition[0]].innerText;
        let b = boxes[condition[1]].innerText;
        let c = boxes[condition[2]].innerText;
        if (a !== "" && a === b && b === c) {
            showResult(a);
            return;
        }
    }

    let allFilled = [...boxes].every(box => box.innerText !== "");
    if (allFilled) {
        showDraw();
    }
}

function showResult(result) {
    gameOver = true;
    boxes.forEach((box) => {
        box.disabled = true;
        box.classList.remove("hover");
    });
    msg.classList.remove("hide");
    span.innerText = result + " Wins!";
    span.style.color = result === "X" ? "rgb(174, 51, 96)" : "rgb(17, 52, 182)";
    safePlay(winnerSound);
}


function showDraw() {
    gameOver = true;
    boxes.forEach((box) => {
        box.disabled = true;
        box.classList.remove("hover");
    });
    msg.classList.remove("hide");
    span.innerText = "Draw! 🤝";
    span.style.color = "gold";
    safePlay(drawSound);
}

function resetAll() {
    safePlay(clickSound);
    boxes.forEach((box) => {
        box.innerText = "";
        box.style.color = "";
        box.disabled = false;
        box.classList.add("hover");
    });
    turnX = true;
    gameOver = false;
    turn1.classList.add("b-s");
    turn2.classList.remove("b-s");
    msg.classList.add("hide");
    span.innerText = "";
}

reset.addEventListener("click", resetAll);
newGame.addEventListener("click", resetAll);