let humanScore = 0;
let computerScore = 0;
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissor = document.querySelector("#scissor");

const buttons = document.querySelectorAll("button");

rock.textContent = "rock";
paper.textContent = "paper";
scissor.textContent = "scissor";

function getComputerChoice(){
    let compChoice = Math.random()

    if (compChoice<1/3){
        return 1;
    }else if(compChoice<2/3){
        return 2;
    } else {
        return 3;
    }
}

function getHumanChoice(){
    let answer = prompt("What is your move?").toLowerCase();
    if (answer === "rock"){
        return 1;
    }else if (answer === "paper"){
        return 2;
    }else {
        return 3;
    }
}

function conv(num){
    if (num===1){
        return num = "rock"
    } else if (num===2){
        return num = "paper"
    } else {
        return num = "scissor"
    }
}

function playGame(){
    
    /*for (let i=0; i<5; i++) {
        playRound();
    } 
    */  
    playRound();
    function playRound(){
        let x = getComputerChoice();
        let diff = x-y;
        if (diff==1) {
            console.log (`You lose! ${conv(y)} beats ${conv(x)}!`);
            computerScore++;
        } else if (diff==-2) {
            console.log (`You Lose! ${conv(x)} beats ${conv(y)}!`);
            computerScore++;
        } else if (diff == -1||diff==2) {
            console.log (`You Win! ${conv(y)} beats ${conv(x)}!`);
            humanScore++;
        } else {
            console.log("It's a tie!");
        }
        score();
        console.log("-".repeat(100));
    }
}
function score(){
    console.log("User score: " + humanScore);
    console.log("Bot score: " + computerScore);
}
function testing (){
    let count1 = 0;
    let count2 = 0;
    let count3 = 0;

    for (let i =0; i<100; i++){
        let choice = getComputerChoice();

        if (choice === 1){
            count1++;
        }else if(choice === 2){
            count2++;
        }else{
            count3++;
        }
    }

    console.log("rock = " + count1);
    console.log("paper = " + count2);
    console.log("scissor = " + count3);

}
/*testing();
console.log("-".repeat(50));*/
let y;
buttons.forEach(button=>{
    button.addEventListener("click", () => {
        y = button.id;
        
        if (y === "rock"){
            y= 1;
        }else if (y === "paper"){
            y= 2;
        }else {
            y= 3;
        }

        playGame();
    });
})
if (humanScore>computerScore){
    console.log("You WIN!" );
} else if (humanScore<computerScore){
    console.log("You LOSE");
} else {
    console.log("It's a TIE!")
}
score();