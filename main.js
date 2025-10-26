var humanScore = 0;
var computerScore = 0;

function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);

    if (random == 0) {
        alert("NPC: Rock");
        return "rock";
    } else if (random == 1) {
        alert("NPC: Paper");
        return "paper";
    } else if (random == 2) {
        alert("NPC: Scissor");
        return "scissor";
    }
}

function getHumanChoice() {
    
let button = true;

    while(button) {
        let move = prompt("Rock, Paper or Scissor? : ");

        if (move.toLowerCase() == "rock") {
            alert("Player: Rock");
            return "rock";
        } else if (move.toLowerCase() == "paper") {
            alert("Player: Paper");
            return "paper";
        } else if (move.toLowerCase() == "scissor") {
            alert("Player: Scissor");
            return "scissor";
        } else {
            alert("That ain't a move brotha!");
            console.log("That ain't a move brotha!");
            button = true;
        }
    }   
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice == "rock" && computerChoice == "scissor") {
        alert("u win! rock beats scissor");
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        alert("u win! paper beats rock");
        humanScore++;
    } else if (humanChoice == "scissor" && computerChoice == "paper") {
        alert("u win! scissor beats paper");
        humanScore++;
    }

    if (humanChoice == computerChoice) {
        alert("its a tie!");
    }

    if (humanChoice == "rock" && computerChoice == "paper") {
        alert("u lose! paper beats rock");
        computerScore++;
    } else if (humanChoice == "paper" && computerChoice == "scissor") {
        alert("u lose! scissor beats paper");
        computerScore++;
    } else if (humanChoice == "scissor" && computerChoice == "rock") {
        alert("u lose! rock beats scissor");
        computerScore++;
    }
}

function playGame() {
    let rounds = 5;

    for (let i = 0; i < rounds; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        alert("u win the game");
    } else if (humanScore < computerScore) {
        alert("u lose the game");
    } else alert ("nobody wins!");
}

playGame();


