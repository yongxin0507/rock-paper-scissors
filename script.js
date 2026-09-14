let humanScore = 0;
let computerScore = 0;
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissor = document.querySelector("#scissor");
const buttons = document.querySelectorAll("button");

const results = document.querySelector("#results")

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
    
    playRound();
    if (computerScore ==5 || humanScore==5){
        announcement();
        return;
    }

    function playRound(){
        let x = getComputerChoice();
        let diff = x-y;
        if (diff==1) {
            results.textContent = (`You lose! ${conv(y)} beats ${conv(x)}!\n`);
            computerScore++;
        } else if (diff==-2) {
            results.textContent = (`You Lose! ${conv(x)} beats ${conv(y)}!\n`);
            computerScore++;
        } else if (diff == -1||diff==2) {
            results.textContent = (`You Win! ${conv(y)} beats ${conv(x)}!\n`);
            humanScore++;
        } else {
            results.textContent = ("It's a tie!\n");
        }
        score();
    }
}
function score(){
    results.textContent += ("User score: " + humanScore + "\n");
    results.textContent += ("Bot score: " + computerScore + "\n");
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

    console.log ("rock = " + count1);
    console.log ("paper = " + count2);
    console.log ("scissor = " + count3);

}
/*testing();
console.log ("-".repeat(50));*/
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
function announcement(){
    if (humanScore>computerScore){
        results.textContent += ("You WIN!" );
    } else if (humanScore<computerScore){
        results.textContent += ("You LOSE");
    } else {
        results.textContent += ("It's a TIE!")
    }
}
score();