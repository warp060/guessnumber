let UserScore = 0;
let CompScore = 0;

const roc = document.querySelectorAll(".choice2");
const msg = document.querySelector("#msg");

const getComputedStyle= () =>{
    const optiion=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3)
    return optiion[randIdx]; //To avoid index out of bound eror  using mo

}

const drawGame = () => {
    console.log("game was  Draw");
    msg.innertext="Game was  Draw";
}

const showWinner = (userWin) => {
    if(userWin){
        console.log("Congratulations You Win the Game");
        msg.innertext="Congratulations You Win the Game";
    } else {
        console.log(" lose Computer Win the Game");
        msg.innertext="You lose Computer Win the Game";
    }
}

const playgame = (userChoice) => {
    console.log("user choice", userChoice);
    const compChoice=getComputedStyle();
    console.log("comp choice", compChoice);

    if(userChoice === compChoice){
        drawGame();
    } else  {
        let userWin = true;
        if(userChoice === "rock"){
           userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }else{

            userWin = compChoice === "rock" ? false : true; 
        }
        showWinner(userWin);

    } 
}

roc.forEach((roc) => {
    
    roc.addEventListener('click', () =>{
        const userchoice = roc.getAttribute("id");
        // console.log("Choice Was clicked ", userchoice );
        playgame(userchoice);

       
});
});