playGame();

function getComputerChoice(){
let getComputerChoice=Math.ceil(Math.random()*3);

if(getComputerChoice==1){
    return "Rock";
}
else if (getComputerChoice==2){
    return "Paper";
}
else{
    return "Scissors";
}

}

function getHumanChoice(){
    let getHumanChoice= prompt("Choose between Rock/Paper/Scissors:");
    return getHumanChoice;
}




function playGame()
{

let humanScore=0;
let computerScore=0;

let humanSelection=getHumanChoice();
let computerSelection=getComputerChoice();

playAround(humanSelection,computerSelection);

humanSelection=getHumanChoice();
computerSelection=getComputerChoice();
playAround(humanSelection,computerSelection);

humanSelection=getHumanChoice();
computerSelection=getComputerChoice();
playAround(humanSelection,computerSelection);

humanSelection=getHumanChoice();
computerSelection=getComputerChoice();
playAround(humanSelection,computerSelection);

humanSelection=getHumanChoice();
computerSelection=getComputerChoice();
playAround(humanSelection,computerSelection);

if(humanScore>computerScore){
    console.log("YOU WON THE GAME CONGRATS 🎉");
}
else if(humanScore<computerScore) {
    console.log("You LOST the game, its okay, try again NEXT time");
}
else{
    console.log("The Game is a DRAW!!");
}

function playAround(humanChoice,computerChoice){
humanChoice=humanChoice.toUpperCase();
computerChoice=computerChoice.toUpperCase();

if(humanChoice===computerChoice){
    console.log("Draw!");
}
else if(humanChoice=="ROCK" && computerChoice=="PAPER"){
console.log("You LOST this round!");
computerScore+=1;
}
else if(humanChoice=="PAPER" && computerChoice=="SCISSORS"){
console.log("You LOST this round!");
computerScore+=1;

}
else if(humanChoice=="SCISSORS" && computerChoice=="ROCK"){
console.log("You LOST this round!");
computerScore+=1;

}
else if(humanChoice=="ROCK" && computerChoice=="SCISSORS"){
console.log("You WON this round!");
humanScore+=1;
}
else if(humanChoice=="PAPER" && computerChoice=="ROCK"){
console.log("You WON this round!");
humanScore+=1;
}
else if(humanChoice=="SCISSORS" && computerChoice=="PAPER"){
console.log("You WON this round!");
humanScore+=1;
}
}

}



