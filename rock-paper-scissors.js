let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    loses: 0,
    ties: 0
};


updateScoreElement(); /*
         if (score === null) {
             score = {
                 wins: 0,
                 loses: 0,
                 ties: 0
             };
         }
             */
let isAutoplaying = false;
let intervalId;
function autoplay() {
    if (!isAutoplaying) {
        intervalId = setInterval(function () {
            const playerMove = pickComputerMove();
            playGame(playerMove);
        }, 1000);
        isAutoplaying = true;
    } else {
        clearInterval(intervalId);
        isAutoplaying = false;
    }


}
function playGame(playerMove) {
    const computerMove = pickComputerMove();

    let result = '';

    if (playerMove === 'rock') {
        if (computerMove === 'rock') {
            result = 'You Tie.';

        } else if (computerMove === 'paper') {
            result = 'You Lose.';

        } else if (computerMove === 'scissors') {
            result = 'You Win.';

        }

    } else if (playerMove === 'paper') {
        if (computerMove === 'rock') {
            result = 'You Win.';

        } else if (computerMove === 'paper') {
            result = 'You Tie.';

        } else if (computerMove === 'scissors') {
            result = 'You Lose.';

        }


    } else if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
            result = 'You Lose.';

        } else if (computerMove === 'paper') {
            result = 'You Win.';

        } else if (computerMove === 'scissors') {
            result = 'You Tie.';

        }

    }
    if (result === 'You Win.') {
        score.wins++;

    }
    else if (result === 'You Lose.') {
        score.loses++;
    }
    else if (result === 'You Tie.') {
        score.ties++;
    }

    localStorage.setItem('score', JSON.stringify(score));

    updateScoreElement();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-moves').innerHTML = ` You <img src="images/${playerMove}.png" alt="${playerMove}" class="move-icon">
        <img src="images/${computerMove}.png" alt="${computerMove}" class="move-icon"> Computer
    `;
}
function updateScoreElement() {
    document.querySelector('.js-score').innerHTML = `Wins:${score.wins}, Loses:${score.loses}, Ties:${score.ties}`;

}

function pickComputerMove() {
    let computerMove = '';
    const Randomnumber = Math.random();

    if (Randomnumber >= 0 && Randomnumber < 1 / 3) {
        computerMove = 'rock';
    }
    else if (Randomnumber >= 1 / 3 && Randomnumber < 2 / 3) {
        computerMove = 'paper';

    }
    else if (Randomnumber >= 2 / 3 && Randomnumber < 1) {
        computerMove = 'scissors';
    }

    return computerMove;


}