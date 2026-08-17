const buttons = document.querySelectorAll(".choice-button");

const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");

const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");

const resultText = document.getElementById("result-text");
const resetButton = document.getElementById("reset-button");

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const WINNING_SCORE = 5;

const choices = ["tas", "kagit", "makas"];

const emojis = {
    tas: "🪨",
    kagit: "📄",
    makas: "✂️"
};

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        // Oyun bittiyse seçim yapılamaz
        if (gameOver) {
            return;
        }

        const playerChoice = button.dataset.choice;

        // Bilgisayar rastgele seçim yapıyor
        const randomIndex = Math.floor(Math.random() * choices.length);
        const computerChoice = choices[randomIndex];

        playerChoiceElement.textContent = emojis[playerChoice];
        computerChoiceElement.textContent = emojis[computerChoice];

        checkWinner(playerChoice, computerChoice);

        checkGameOver();
    });
});

function checkWinner(player, computer) {

    if (player === computer) {
        resultText.textContent = "BERABERE! 🤝";
        return;
    }

    const playerWins =
        (player === "tas" && computer === "makas") ||
        (player === "kagit" && computer === "tas") ||
        (player === "makas" && computer === "kagit");

    if (playerWins) {

        playerScore++;

        playerScoreElement.textContent = playerScore;
        resultText.textContent = "TURU KAZANDIN! 🔥";

    } else {

        computerScore++;

        computerScoreElement.textContent = computerScore;
        resultText.textContent = "BİLGİSAYAR TURU KAZANDI!";
    }
}

function checkGameOver() {

    if (playerScore === WINNING_SCORE) {

        gameOver = true;

        resultText.textContent = "🏆 MAÇI KAZANDIN!";

        disableButtons();

    } else if (computerScore === WINNING_SCORE) {

        gameOver = true;

        resultText.textContent = "💻 BİLGİSAYAR MAÇI KAZANDI!";

        disableButtons();
    }startConfetti();
}

function disableButtons() {

    buttons.forEach((button) => {
        button.disabled = true;
    });
}

function enableButtons() {

    buttons.forEach((button) => {
        button.disabled = false;
    });
}

resetButton.addEventListener("click", () => {

    playerScore = 0;
    computerScore = 0;
    gameOver = false;

    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";

    playerChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    resultText.textContent = "İlk 5 puana ulaşan kazanır!";

    enableButtons();
});function startConfetti() {

    const container = document.getElementById("confetti-container");

    const colors = [
        "#6670ff",
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#ffffff",
        "#00b4d8"
    ];

    for (let i = 0; i < 120; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 1 + "s";

        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}