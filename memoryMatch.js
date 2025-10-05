document.addEventListener("DOMContentLoaded", () => {
  const gameBoard = document.getElementById("game-board");
  const movesDisplay = document.getElementById("moves");
  const timerDisplay = document.getElementById("timer");
  const resetButton = document.getElementById("reset-btn");

  let cards = [];
  let flippedCards = [];
  let moves = 0;
  let matchedPairs = 0;
  let timer = 0;
  let timerInterval;

  // Card symbols
  const symbols = ["🍎", "🍌", "🍒", "🍓", "🍊", "🍐", "🥝", "🍇"];

  // Initialize game
  function initGame() {
    clearInterval(timerInterval);
    moves = 0;
    matchedPairs = 0;
    timer = 0;
    flippedCards = [];
    movesDisplay.textContent = moves;
    timerDisplay.textContent = timer;

    // Create pairs of cards
    let gameCards = [];
    symbols.forEach((symbol) => {
      gameCards.push(symbol);
      gameCards.push(symbol);
    });

    // Shuffle cards
    cards = shuffleArray(gameCards);

    // Create card elements
    gameBoard.innerHTML = "";
    cards.forEach((symbol, index) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.dataset.index = index;
      card.textContent = symbol;
      card.addEventListener("click", flipCard);
      gameBoard.appendChild(card);
    });

    // Start timer
    timerInterval = setInterval(() => {
      timer++;
      timerDisplay.textContent = timer;
    }, 1000);
  }

  // Shuffle array
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Flip card
  function flipCard() {
    const card = this;

    // Don't allow flipping if already flipped or matched
    if (
      card.classList.contains("flipped") ||
      card.classList.contains("matched")
    ) {
      return;
    }

    // Don't allow flipping more than 2 cards
    if (flippedCards.length >= 2) {
      return;
    }

    // Flip the card
    card.classList.add("flipped");
    flippedCards.push(card);

    // Check for match if 2 cards are flipped
    if (flippedCards.length === 2) {
      moves++;
      movesDisplay.textContent = moves;

      const [card1, card2] = flippedCards;

      if (card1.textContent === card2.textContent) {
        // Match found
        card1.classList.add("matched");
        card2.classList.add("matched");
        flippedCards = [];
        matchedPairs++;

        // Check for win
        if (matchedPairs === symbols.length) {
          setTimeout(() => {
            clearInterval(timerInterval);
            alert(
              `Congratulations! You won in ${moves} moves and ${timer} seconds!`
            );
          }, 500);
        }
      } else {
        // No match
        setTimeout(() => {
          card1.classList.remove("flipped");
          card2.classList.remove("flipped");
          flippedCards = [];
        }, 1000);
      }
    }
  }

  // Reset game
  resetButton.addEventListener("click", initGame);

  // Start the game
  initGame();
});
