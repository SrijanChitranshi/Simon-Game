let gameSeq = [];
let userSeq = [];

let btnColors = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let btns = document.querySelectorAll(".btn");

document.addEventListener("keypress", function () {
  if (!started) {
    started = true;
    levelUp();
  }
});

function gameFlash(btn) {
  btn.classList.add("flash");

  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userflash");

  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 1000);
}

function levelUp() {
  userSeq = [];
  level++;

  h2.innerText = `Level ${level}`;

  let randomIndex = Math.floor(Math.random() * 4);
  let randomColor = btnColors[randomIndex];

  gameSeq.push(randomColor);

  let randomBtn = document.querySelector(`.${randomColor}`);
  gameFlash(randomBtn);
}

function checkAns(index) {
  if (userSeq[index] === gameSeq[index]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `Game Over! Your Score was <b>${level}</b><br>Press Any Key to Restart`;

    document.body.style.backgroundColor = "red";

    setTimeout(function () {
      document.body.style.backgroundColor = "white";
    }, 150);

    reset();
  }
}

function btnPress() {
  let btn = this;

  userFlash(btn);

  let userColor = btn.getAttribute("type");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

for (let btn of btns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  level = 0;
  gameSeq = [];
  userSeq = [];
}
