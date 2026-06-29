//function to get computer choice
function getComputerChoice(){
    const randomNumber = Math.floor((Math.random() * 3)+1);
    
    switch (randomNumber){
        case 1 : 
        return "rock";

        case 2 : 
        return "paper";
        
        case 3 : 
        return "scissors";
        
        default :
        return "forefeit";
    }
}

// function to get human choice
function getHumanChoice(){
    let humanInput = prompt ("Enter rock, paper, or scissors:");
    return humanInput;
}


 
 

//keeping track of player score
//function to play multiple rounds
//console.log(result)
//changing player scores


    
function playGame(){
     let humanScore = 0;
     let computerScore = 0;
    

    function playRound(humanChoice, computerChoice){
     humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice){
        return "Tie!"
    } else if (humanChoice === "rock" && computerChoice === "paper"){
        return "You Lose! paper beats rock"
    } else if (humanChoice === "paper" && computerChoice === "rock"){
        return "You Win! paper beats rock"
    } else if (humanChoice === "rock" && computerChoice === "scissors"){
        return "You Win! rock beats scissors"
    } else if (humanChoice === "scissors" && computerChoice === "rock"){
        return "You Lose! rock beats scissors"
    }else if (humanChoice === "paper" && computerChoice === "scissors"){
        return "You Lose! scissors beats paper"
    }else if (humanChoice === "scissors" && computerChoice === "paper"){
        return "You Win! scissors beats paper"
    } else{
        return "enter proper choice"
    }
    }

    for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    const result = playRound(humanSelection, computerSelection);

    console.log(result);

    if (result.includes("You Win!")) {
      humanScore++;
    } else if (result.includes("You Lose!")) {
      computerScore++;
    }

    
  }
  if(humanScore>computerScore){
        console.log(`You Win! Final Score - You: ${humanScore}, Computer: ${computerScore}`)
    }else {
        console.log(`You Lose! Final Score - You: ${humanScore}, Computer: ${computerScore}`)
    }
}

playGame()
