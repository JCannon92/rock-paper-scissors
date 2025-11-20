function getComputerChoice() {
    randomInt = Math.random();
    if (randomInt <= 1/3) {
        return "rock";
    } else if (randomInt <= 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    //if human is rock 
    if (humanChoice === "rock") {
          if (computerChoice =="rock") {  
            return "It's a draw!";
        } else if (computerChoice == "paper") {
            computerScore ++;
            return "You lose! Paper beats Rock.";
        } else {
            humanScore ++;
            return "You win! Rock beats Scissors.";
        }
    }
    //if human is paper
    if (humanChoice === "paper") {
        if (computerChoice === "paper") {
            return "It's a draw!";
        } else if (computerChoice === "scissors") {
            computerScore ++;
            return "You lose! Scissors beat Paper.";
        } else
            humanScore ++;
            return "You win! Paper beats Rock.";
    }
    //if human is scissors
    if (humanChoice === "scissors") {
        if (computerChoice === "scissors") {
            return "It's a draw!";
        } else if (computerChoice === "rock") {
            computerScore ++;
            return "You lose! Rock beats Scissors.";
        } else {
            humanScore ++;
            return "You win! Scissors beats Paper.";
        }
    }
}

function playGame () {

    //selection buttons
    let selectionButtons = document.querySelectorAll('button');
    let resultTable = document.querySelector('div.results');

    //add event listener to each button that plays a round
    selectionButtons.forEach(button => button.addEventListener(
        'click', 
        (event) => {
            //create new result node with the text content as the result of the round and append to resultsTable div
            let result = document.createElement('p')
            result.textContent = 'Round: ' + round + ' - ' + playRound(event.target.id, getComputerChoice())
            resultTable.appendChild(result);

            let score = document.createElement('p');
            score.textContent = "Score --- You: " + humanScore + " / Computer: " + computerScore;
            resultTable.appendChild(score); 
            round ++;            
        }
    ));

    

    // //report final score
    // console.log("The final score is :");
    // console.log("\tComputer :" + String(computerScore));
    // console.log("\tYou: " + String(humanScore));

    // //report winner
    // if (computerScore === humanScore) {
    //     console.log("It's a draw! No winners here. No losers either.");
    // } else if (computerScore < humanScore) {
    //     console.log("You won! Well done!");
    // } else {
    //     console.log("You lost! Better luck next time.");
    // }
}

let humanScore = 0;
let computerScore = 0;
let round = 0

playGame();


