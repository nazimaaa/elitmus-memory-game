const greekLetters = ['Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ'];
let cards = [...greekLetters, ...greekLetters];
cards.sort(() => 0.5 - Math.random());

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 100;

const gameBoard = document.getElementById('gameBoard');
const scoreDisplay = document.getElementById('score');

cards.forEach(letter => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.letter = letter;
    card.textContent = '';
    gameBoard.appendChild(card);

    card.addEventListener('click', () => flipCard(card));
});

function flipCard(card) {
    if (lockBoard || card.classList.contains('matched') || card === firstCard) return;

    card.textContent = card.dataset.letter;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lockBoard = true;

    if (firstCard.dataset.letter === secondCard.dataset.letter) {
        firstCard.classList.add('matched');
        secondCard.classList.add('matched');
        resetTurn();
        checkWin();
    } else {
        score -= 4;
        scoreDisplay.textContent = score;

        setTimeout(() => {
            firstCard.textContent = '';
            secondCard.textContent = '';
            resetTurn();
        }, 800);

        if (score <= 0) {
            alert('Game Over');
        }
    }
}

function resetTurn() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

function checkWin() {
    const matchedCards = document.querySelectorAll('.matched');
    if (matchedCards.length === cards.length) {
        alert('You won!');
    }
}
