
let playerScore = 0;
let computerScore = 0;

const emojis = {
    rock: "🪨 ✊",
    paper: "📄 ✋",
    scissors: "✂️ ✌️"
};

function playGame(player) {
    const choices = ["rock", "paper", "scissors"];
    const computer = choices[Math.floor(Math.random() * 3)];

    document.getElementById("playerChoice").textContent = emojis[player];
    document.getElementById("computerChoice").textContent = emojis[computer];

    let result = "";

    if (player === computer) {
        result = "IT'S A DRAW!";
    }
    else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        result = "YOU WIN!";
        playerScore++;
    }
    else {
        result = "COMPUTER WINS!";
        computerScore++;
    }

    document.getElementById("result").textContent = result;
    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("computerScore").textContent = computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("playerChoice").textContent = "❔";
    document.getElementById("computerChoice").textContent = "❔";
    document.getElementById("result").textContent = "Choose Your Move!";
}
