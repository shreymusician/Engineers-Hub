document.addEventListener('DOMContentLoaded', () => {
  const GRID_SIZE = 4;
  const TILE_COUNT = GRID_SIZE * GRID_SIZE;
  const TILE_SIZE = 100; // in pixels

  const puzzleContainer = document.getElementById('puzzle-container');
  const shuffleBtn = document.getElementById('shuffle-btn');
  const messageEl = document.getElementById('message');
  const moveCountEl = document.getElementById('move-count');
  
  let tiles = [];
  let emptyTileIndex = TILE_COUNT - 1;
  let moveCount = 0;

  // Function to create the puzzle board
  function createBoard() {
    puzzleContainer.innerHTML = '';
    tiles = [];
    moveCount = 0;
    updateMoveCount();

    for (let i = 0; i < TILE_COUNT; i++) {
      const tile = document.createElement('div');
      tile.classList.add('tile');
      
      // Store original position for win checking
      tile.dataset.index = i;

      // The last tile is the empty one
      if (i === emptyTileIndex) {
        tile.classList.add('empty');
      } else {
        const x = (i % GRID_SIZE) * TILE_SIZE;
        const y = Math.floor(i / GRID_SIZE) * TILE_SIZE;
        tile.style.backgroundPosition = `-${x}px -${y}px`;
      }
      
      tiles.push(tile);
      puzzleContainer.appendChild(tile);
    }
  }

  // Check if a tile can be moved
  function isMovable(index) {
    const emptyRow = Math.floor(emptyTileIndex / GRID_SIZE);
    const emptyCol = emptyTileIndex % GRID_SIZE;
    const tileRow = Math.floor(index / GRID_SIZE);
    const tileCol = index % GRID_SIZE;

    const isAdjacent = Math.abs(emptyRow - tileRow) + Math.abs(emptyCol - tileCol) === 1;
    return isAdjacent;
  }

  // Swap two tiles in the DOM
  function swapTiles(tile1Index, tile2Index) {
    // We swap the actual DOM elements to move them in the grid
    const tempNode = tiles[tile1Index].cloneNode(true);
    tiles[tile2Index].parentNode.replaceChild(tempNode, tiles[tile2Index]);
    tiles[tile1Index].parentNode.replaceChild(tiles[tile2Index], tiles[tile1Index]);

    // Update the array to reflect the new DOM order
    [tiles[tile1Index], tiles[tile2Index]] = [tiles[tile2Index], tiles[tile1Index]];
  }

  // Handle tile click event
  puzzleContainer.addEventListener('click', (e) => {
    const clickedTile = e.target.closest('.tile');
    if (!clickedTile || clickedTile.classList.contains('empty')) {
      return;
    }

    const clickedIndex = tiles.indexOf(clickedTile);
    
    if (isMovable(clickedIndex)) {
      swapTiles(clickedIndex, emptyTileIndex);
      emptyTileIndex = clickedIndex; // Update the position of the empty tile
      moveCount++;
      updateMoveCount();
      checkWin();
    }
  });
  
  // Shuffle the board by making random valid moves
  function shuffleBoard() {
    messageEl.textContent = '';
    moveCount = 0;
    updateMoveCount();
    
    // Simulate a number of random moves to ensure it's solvable
    let shuffleMoves = 100;
    for (let i = 0; i < shuffleMoves; i++) {
      const movableTiles = tiles.map((tile, index) => isMovable(index) ? index : -1).filter(index => index !== -1);
      const randomMoveIndex = movableTiles[Math.floor(Math.random() * movableTiles.length)];
      swapTiles(randomMoveIndex, emptyTileIndex);
      emptyTileIndex = randomMoveIndex;
    }
  }

  // Check if the puzzle is solved
  function checkWin() {
    for (let i = 0; i < TILE_COUNT; i++) {
      if (parseInt(tiles[i].dataset.index) !== i) {
        return; // Not solved yet
      }
    }
    messageEl.textContent = '🎉 You Win!';
  }
  
  function updateMoveCount() {
    moveCountEl.textContent = moveCount;
  }
  
  // Event listener for the shuffle button
  shuffleBtn.addEventListener('click', () => {
    createBoard();
    shuffleBoard();
  });

  // Initial setup
  createBoard();
  shuffleBoard();
});