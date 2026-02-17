// Dom Elements 

const grid = document.getElementById('grid');
const holes = document.querySelectorAll('.hole');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');

// Game State

let score = 0;
let timeLeft = 30;
let gameRunning = false;
let moleTimer = null;
let countdownTimer = null;
let lastHoleIndex = -1;

function showMole() {
    // pick a random hole, but not the same as last time 
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * holes.length);
    } while (randomIndex === lastHoleIndex);
    lastHoleIndex = randomIndex;

    const hole = holes [randomIndex];
    hole.classList.add('active');
    // Mole disappears after a random tie ( 600ms to 1200ms)
    const displayTime = Math.random() * 600 + 600;
    setTimeout(() => {
        hole.classList.remove('active');
    }, displayTime);
}

function startGame() {
    // Reset state
    score = 0;
    timeLeft = 30;
    lastHoleIndex = -1;
    scoreDisplay.textContent = '0';
    timerDisplay.textContent = '30';
    startBtn.disable = true;
    gameRunning = true;

    // Show a new mole every 800ms 
    moleTimer = setInterval(showMole, 800);

    // Countdown timer - runs every 1 second 
    countdownTimer = setInterval(() => {
        timeLeft--;
        
        timerDisplay.textContent = timeLeft;
       
        if (timeLeft <= 0){
            endGame();
        }
    }, 1000);
    
}

function endGame() {
    gameRunning = false;
    clearInterval(moleTimer);
    clearInterval(countdownTimer);

    // Hide any remaining mole
    holes.forEach(hole => hole.classList.remove('active'));

    startBtn.disable = false;
    startBtn.textContent = "Play Again";
}

// - - - Event Listeners - - -
grid.addEventListener('click', (event) => {
    if(!gameRunning) return;

// Find the hole that was clicked( could be the mole or the hole div)
    const hole = event.target.closest('.hole');
    if(!hole) return;
// Only score if the mole is showing
    if(hole.classList.contains('active')){
        score++;
        scoreDisplay.textContent = score;
        hole.classList.remove('active');
    }
});

startBtn.addEventListener('click', startGame);
