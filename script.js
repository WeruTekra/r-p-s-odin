console.log("Hello World!")

// // Declare players score variables

let humanScore = 0
let computerScore = 0

console.log(humanScore);
console.log(computerScore);

// Logic to get the computer choice
function getComputerChoice() {
    const randomNumber = Math.random();

    if (randomNumber < 0.33) {
        return "rock";
    }
    else if (randomNumber < 0.66) {
        return "paper";
    }
    else {
        return "scissors";
    }
}
console.log(getComputerChoice());


// Logic to get the human choice with a prompt
function getHumanChoice() {
    const choice = prompt("Enter rock, paper, or Scissors:");
    return choice
}
console.log(getHumanChoice());



// The game will be played round by round. The logic to play a single round

function playRound(humanChoice, computerChoice) {
    // Make human choice case-insensitive

    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats $ {computerChoice}`);
        humanScore++;
    }
    else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}



const humanSelection = getHumanChoice();
const computerSelection = getHumanChoice();

playRound(humanSelection, computerSelection);

console.log("Human Score:", humanScore);
console.log("Computer Score:", computerScore);


// 5rounds of game










