const choices = ['rock', 'paper', 'scissors'];
let computerScore = 0;
let humanScore = 0;

const btnContainer = document.querySelector('#btn-container');

const humanScoreEl = document.querySelector('#player-score');
const computerScoreEl = document.querySelector('#computer-score');

const playerHealthBar = document.querySelectorAll('#player-health-bar .delimiter');
const computerHealthBar = document.querySelectorAll('#computer-health-bar .delimiter');
let currentIndexPlayerHealth = playerHealthBar.length - 1;
let currentIndexComputerHealth = 0;

const roundInfo = document.querySelector('#round-info p');
const modal = document.querySelector('#modal');
const modalMsg = document.querySelector('#modal-message');
const restartBtn = document.querySelector('#restart-btn');

const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * (choices.length))];
};

const sanitize = (choice) => {
    return choice !== null && choices.includes(choice.toLowerCase()) ? choice.toLowerCase() : null;
};

const playRound = (humanChoice, computerChoice) => {
    switch(`${humanChoice}-${computerChoice}`) {
        case 'rock-paper':
        case 'scissors-rock':
        case 'paper-scissors':
            computerScore++;
            computerScoreEl.textContent = computerScore;
            playerHealthBar[currentIndexPlayerHealth].style.backgroundColor = 'white';
            currentIndexPlayerHealth--;
            return `You lose! ${computerChoice} beats ${humanChoice}`;
        
        case 'paper-rock':
        case 'rock-scissors':
        case 'scissors-paper':
            humanScore++;
            humanScoreEl.textContent = humanScore;
            computerHealthBar[currentIndexComputerHealth].style.backgroundColor = 'white';
            currentIndexComputerHealth++;
            return `You win! ${humanChoice} beats ${computerChoice}`;

        default:
            return `Its draw!, both choose ${humanChoice} & ${computerChoice}`;
    }
};

const playGame = () => {
    if (humanScore === 5) return 'Players Win';
    if (computerScore === 5) return 'Computers Win';
};

btnContainer.addEventListener('click', (e) => {
    let currentUserChoice = sanitize(e.target.id);
    if (!currentUserChoice) throw new Error('Invalid Input: Press only choices button');
    let currentResult = playRound(currentUserChoice, getComputerChoice());

    roundInfo.textContent = currentResult;
    
    const winner = playGame();
    if (winner) {
        modalMsg.textContent = winner;
        modal.classList.remove('hidden');
        modal.classList.add('show');
    }
});

restartBtn.addEventListener('click', () => {
    location.reload();
});