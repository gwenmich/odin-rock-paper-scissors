function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  let i = Math.floor(Math.random() *  choices.length);
  let choice = choices[i];
  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;


  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      return 0
    } else if ((humanChoice === "rock" && computerChoice === "paper") || (humanChoice === "paper" && computerChoice === "scissors") || (humanChoice === "scissors" && computerChoice === "rock")) {
      return -1
    } else {
      return 1
    } 
  }

  
  buttons.forEach(button => {
    button.addEventListener("click", (event) => {
    const humanChoice = event.target.textContent.toLowerCase();
    const computerChoice = getComputerChoice();
  
    let result = playRound(humanChoice, computerChoice);
    if (result === 0) {
      resultsDiv.textContent = "It's a tie";
    } else if (result === 1) {
      resultsDiv.textContent = "You win this round.";
      humanScore += 1;
    } else {
      resultsDiv.textContent = "Computer wins this round.";
      computerScore += 1;
    }

    scoreDiv.textContent = `You: ${humanScore} Computer: ${computerScore}`

    if (humanScore === 5 || computerScore === 5) {
      buttons.forEach(b => b.disabled = true);
      resultsDiv.textContent = "Game over!"
      }
    })
  })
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

const resultsDiv = document.createElement("div");
document.body.appendChild(resultsDiv);

const scoreDiv = document.createElement("div");
scoreDiv.textContent = "You: 0 Computer: 0"
document.body.appendChild(scoreDiv);

playGame();