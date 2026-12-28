const WINNING_SCORE = 5;

let userScore = 0;
let compScore = 0;
let isGameOver = false;

const choices = document.querySelectorAll(".choice");
const msgPara = document.querySelector("#msg");
const resetBtn = document.querySelector("#reset-btn");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const userDots = document.querySelectorAll("#user-dots .dot");
const compDots = document.querySelectorAll("#comp-dots .dot");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * options.length);
    return options[randIdx];
};

const syncProgressDots = () => {
    userDots.forEach((dot, idx) => {
        dot.classList.toggle("filled-user", idx < userScore);
    });
    compDots.forEach((dot, idx) => {
        dot.classList.toggle("filled-comp", idx < compScore);
    });
};

const setChoicesDisabled = (disabled) => {
    choices.forEach((choice) => {
        choice.disabled = disabled;
        choice.style.pointerEvents = disabled ? "none" : "auto";
        choice.style.opacity = disabled ? "0.6" : "1";
    });
};

const drawGame = () => {
    msgPara.innerText = "Match Draw. Play Again 🔥";
    msgPara.style.backgroundColor = "#facc15";
    msgPara.style.color = "#111";
};

const checkGameOver = () => {
    if (userScore >= WINNING_SCORE) {
        isGameOver = true;
        msgPara.innerText = `Game Over! You Won the Match (${userScore}-${compScore}) 🏆`;
        msgPara.style.backgroundColor = "#4ade80";
        msgPara.style.color = "#111";
        setChoicesDisabled(true);
        if (resetBtn) resetBtn.innerText = "Play Again";
    } else if (compScore >= WINNING_SCORE) {
        isGameOver = true;
        msgPara.innerText = `Game Over! Computer Won (${compScore}-${userScore}) 🤖`;
        msgPara.style.backgroundColor = "#fb7185";
        msgPara.style.color = "#111";
        setChoicesDisabled(true);
        if (resetBtn) resetBtn.innerText = "Play Again";
    }
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msgPara.innerText = `You Win 🎉, Your ${userChoice} beats ${compChoice}`;
        msgPara.style.backgroundColor = "#4ade80";
        msgPara.style.color = "#111";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msgPara.innerText = `Computer Win 😭, ${compChoice} beats your ${userChoice}`;
        msgPara.style.backgroundColor = "#fb7185";
        msgPara.style.color = "#111";
    }

    syncProgressDots();
    checkGameOver();
};

const playGame = (userChoice) => {
    if (isGameOver) return;

    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice !== "paper";
        } else if (userChoice === "paper") {
            userWin = compChoice !== "scissors";
        } else {
            userWin = compChoice !== "rock";
        }

        showWinner(userWin, userChoice, compChoice);
    }
};

const resetGame = () => {
    userScore = 0;
    compScore = 0;
    isGameOver = false;

    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    syncProgressDots();

    msgPara.innerText = "Play your move";
    msgPara.style.backgroundColor = "#facc15";
    msgPara.style.color = "#111";

    if (resetBtn) resetBtn.innerText = "Reset Game";
    setChoicesDisabled(false);
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

if (resetBtn) {
    resetBtn.addEventListener("click", resetGame);
}