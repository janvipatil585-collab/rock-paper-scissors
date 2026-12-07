
let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Update the scores displayed on the webpage
const updateScore = () => {
    userScorePara.innerText = userscore;
    compScorePara.innerText = compscore;
};

// Generate computer choice
const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Handle draw
const drawGame = () => {
    console.log("Game was drawn.");
    msg.innerText = "Game was Draw";
    msg.style.backgroundColor = "orange";
};

// Display winner and update score
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        console.log("You win!");
        msg.innerText = "You win!";
        msg.style.backgroundColor = "green";
        userscore++;
        updateScore();
    } else {
        console.log("You lose.");
        msg.innerText = "You lose!";
        msg.style.backgroundColor = "red";
        compscore++;
        updateScore();
    }

    console.log("User score =", userscore);
    console.log("Computer score =", compscore);
};

// Main game function
const playGame = (userchoice) => {
    console.log("User choice =", userchoice);

    const compChoice = gencompchoice();
    console.log("Computer choice =", compChoice);

    if (userchoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userchoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userchoice, compChoice);
    }
};

// Add click event listeners
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const choiceId = choice.getAttribute("id");

        console.log("Choice was clicked:", choiceId);

        playGame(choiceId);
    });
});
