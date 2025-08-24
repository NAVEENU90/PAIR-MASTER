// Pick only 6 cards (for 12 total)
const cardImages = {
  "AS": "https://deckofcardsapi.com/static/img/AS.png",
  "KH": "https://deckofcardsapi.com/static/img/KH.png",
  "QD": "https://deckofcardsapi.com/static/img/QD.png",
  "JC": "https://deckofcardsapi.com/static/img/JC.png",
  "7D": "https://deckofcardsapi.com/static/img/7D.png",
  "9C": "https://deckofcardsapi.com/static/img/9C.png"
};

let gameCards, board, firstCard, lockBoard, moves, matchedPairs, time, timerInterval, gameStarted;

function initGame() {
  board = document.getElementById("game-board");
  board.innerHTML = "";
  firstCard = null;
  lockBoard = false;
  moves = 0;
  matchedPairs = 0;
  time = 0;
  gameStarted = false;
  clearInterval(timerInterval);
  updateScoreboard();

  // duplicate + shuffle cards
  gameCards = Object.keys(cardImages);
  gameCards = [...gameCards, ...gameCards];
  gameCards = gameCards.sort(() => Math.random() - 0.5);

  // render cards
  gameCards.forEach(code => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.dataset.code = code;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <img src="${cardImages[code]}" alt="${code}"/>
        </div>
        <div class="card-back"></div>
      </div>
    `;

    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function startTimer() {
  if (!gameStarted) {
    gameStarted = true;
    timerInterval = setInterval(() => {
      time++;
      updateScoreboard();
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(timerInterval);
}

function updateScoreboard() {
  document.getElementById("scoreboard").innerText = `Moves: ${moves} | Time: ${time}s`;
}

function flipCard() {
  startTimer();
  if (lockBoard) return;
  if (this.classList.contains("flipped")) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  moves++;
  updateScoreboard();

  let secondCard = this;

  if (firstCard.dataset.code === secondCard.dataset.code) {
    matchedPairs++;
    firstCard = null;

    if (matchedPairs === 6) {
      stopTimer();
      setTimeout(() => alert(`🎉 You won in ${moves} moves and ${time} seconds!`), 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard = null;
      lockBoard = false;
    }, 1000);
  }
}

function restartGame() {
  initGame();
}

// start first time
initGame();
