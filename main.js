var humanScore = 0;
var computerScore = 0;

const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const result = document.getElementById("result");
const finalresult = document.getElementById("finalresult");

const container = document.querySelector("#container");
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissor = document.querySelector(".scissor");

const retry = document.querySelector(".retry");

function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);

    if (random == 0) {
        return "Rock";
    } else if (random == 1) {
        return "Paper";
    } else if (random == 2) {
        return "Scissor";
    }
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice == "Rock" && computerChoice == "Scissor") {
        result.textContent = "u win! rock beats scissor";
        humanScore++;
        playerScoreDisplay.textContent = humanScore;
    } else if (humanChoice == "Paper" && computerChoice == "Rock") {
        result.textContent = "u win! paper beats rock";
        humanScore++;
        playerScoreDisplay.textContent = humanScore;
    } else if (humanChoice == "Scissor" && computerChoice == "Paper") {
        result.textContent = "u win! scissor beats paper";
        humanScore++;
        playerScoreDisplay.textContent = humanScore;
    }

    if (humanChoice == computerChoice) {
        result.textContent = "its a tie!";
    }

    if (humanChoice == "Rock" && computerChoice == "Paper") {
        result.textContent = "u lose! paper beats rock";
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
    } else if (humanChoice == "Paper" && computerChoice == "Scissor") {
        result.textContent = "u lose! scissor beats paper";
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
    } else if (humanChoice == "Scissor" && computerChoice == "Rock") {
        result.textContent = "u lose! rock beats scissor";
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
    }
}

function playGame(playerChoice) {

    let humanSelection = playerChoice;
    playerDisplay.textContent = `PLAYER: ${playerChoice}`;

    let computerSelection = getComputerChoice();
    computerDisplay.textContent = `COMPUTER: ${computerSelection}`;
    
    playRound(humanSelection, computerSelection);

    if (humanScore == 3 || computerScore == 3) {
        on();
        checkWin();
    }
}

function checkWin() {
    if (humanScore > computerScore) {
        finalresult.textContent = "u win the game";
    } else if (humanScore < computerScore) {
        finalresult.textContent = "u lose the game";
    }
    computerScoreDisplay.textContent = computerScore;
    playerScoreDisplay.textContent = humanScore;
}

rock.addEventListener("click", () => {
    playGame("Rock");
})

paper.addEventListener("click", () => {
    playGame("Paper");
})

scissor.addEventListener("click", () => {
    playGame("Scissor");
})

retry.addEventListener("click", () => {
    off();
    humanScore = 0;
    computerScore = 0;
    playerDisplay.textContent = `PLAYER: `;
    computerDisplay.textContent = `COMPUTER: `;
    playerScoreDisplay.textContent = "0";
    computerScoreDisplay.textContent = "0";
})

function on() {
  document.getElementById("overlay").style.display = "block";
}

function off() {
  document.getElementById("overlay").style.display = "none";
}