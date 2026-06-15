let humanScore = 0;
let computerScore = 0;
const choices = ['rock', 'paper', 'scissors'];

const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * (choices.length))];
};

const getHumanChoice = () => {
    const choice = prompt(`Please enter a choice between: ${choices.join(', ')}. (Case insensitive)`);
    return choice !== null && choices.includes(choice.toLowerCase()) ? choice.toLowerCase() : null;
};

const playRound = (humanChoice, computerChoice) => {
    switch(`${humanChoice}-${computerChoice}`) {
        case 'rock-paper':
        case 'scissors-rock':
        case 'paper-scissors':
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
            break;
        
        case 'paper-rock':
        case 'rock-scissors':
        case 'scissors-paper':
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
            break;

        default:
            console.log(`Its draw!, both choose ${humanChoice} & ${computerChoice}`);
    }

    return;
};

const playGame = () => {
    let i = 1;

    while (i <= 5) {
        let humanSelection = getHumanChoice();

        while (!humanSelection) {
            console.log(`Invalid input format, only accept ${choices.join(', ')} (Case insensitive)`);
            humanSelection = getHumanChoice();
        }
        
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        i++;
    }
    
    console.log('Final Result:');
    if (humanScore === computerScore) console.log(`Its Draw: your score ${humanScore} & computer score: ${computerScore}`);
    if (humanScore < computerScore) console.log(`You Lose: your score ${humanScore} & computer score: ${computerScore}`);
    if (humanScore > computerScore) console.log(`You Win: your score ${humanScore} & computer score: ${computerScore}`);
};

playGame();