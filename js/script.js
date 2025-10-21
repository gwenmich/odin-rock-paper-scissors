function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  let i = Math.floor(Math.random() *  choices.length);
  let choice = choices[i];
  return choice;
}

function getHumanChoice() {
  let choice = prompt("Choose between rock, paper and scissors: ").toLowerCase();
  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    // return 0
    console.log("It's a tie")
  } else if ((humanChoice === "rock" && computerChoice === "paper") || (humanChoice === "paper" && computerChoice === "scissors") || (humanChoice === "scissors" && computerChoice === "rock")) {
    // return -1
    console.log("You lose")
  } else {
    // return 1
    console.log("You win")
  } 
}

const rock = document.createElement("button")
rock.textContent = "Rock";
document.body.appendChild(rock);

const paper = document.createElement("button")
paper.textContent = "Paper";
document.body.appendChild(paper);

const scissors = document.createElement("button")
scissors.textContent = "Scissors";
document.body.appendChild(scissors);

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", (event) => {
    const choice = event.target.textContent.toLowerCase();
    const computer = getComputerChoice();
    
    playRound(choice, computer);
  })
});

const resultsDiv = document.createElement("div");





  
  // if (humanScore === computerScore) {
  //   console.log("Neither wins the game! Play again")
  // } else if (humanScore > computerScore) {
  //   console.log("You win the game!")
  // } else {
  //   console.log("You lose the game!")
  // }


// playGame();