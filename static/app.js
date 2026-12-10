// 1. Grab HTML elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// 2. Game state variables
let board = Array(9).fill(null); // 9 empty spots
let currentPlayer = "X";
let gameActive = true;

// All 8 ways to get three in a row
const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

// 3. Listen for clicks on every cell
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    const isSpotEmpty = board[index] === null;

    if (gameActive && isSpotEmpty) {
      makeMove(index, currentPlayer);
    }
  });
});

// 4. Handle placing a mark and checking the result
function makeMove(index, player) {
  // Update our JavaScript board and the screen
  board[index] = player;
  cells[index].textContent = player;

  // Check if this move won the game
  const winningLine = getWinningLine(player);

  if (winningLine) {
    statusText.textContent = `Player ${player} Wins!`;
    winningLine.forEach(winIndex => cells[winIndex].classList.add("win"));
    gameActive = false;
    return;
  }

  // Check if all spots are full (Draw)
  const isBoardFull = !board.includes(null);

  if (isBoardFull) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  // Otherwise, switch turns
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// 5. Helper function to find a winning three-in-a-row
function getWinningLine(player) {
  return WIN_LINES.find(line => {
    return line.every(index => board[index] === player);
  }) || null;
}

// 6. Restart button logic
restartButton.addEventListener("click", () => {
  board.fill(null);
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
});