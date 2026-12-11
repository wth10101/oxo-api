const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;
let isWaitingForAI = false;

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// Human click handler
cells.forEach((cell, index) => {
  cell.addEventListener("click", async () => {
    const isSpotEmpty = board[index] === null;

    if (gameActive && isSpotEmpty && !isWaitingForAI) {
      makeMove(index, currentPlayer);

      // If the game is still going and it's now O's turn, ask the Python API
      if (gameActive && currentPlayer === "O") {
        await triggerAIMove();
      }
    }
  });
});

async function triggerAIMove() {
  isWaitingForAI = true;
  statusText.textContent = "AI is thinking...";

  try {
    const response = await fetch("/api/move", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        board: board,
        player: currentPlayer
      })
    });

    const data = await response.json();

    if (data.move !== null && gameActive) {
      makeMove(data.move, currentPlayer);
    }
  } catch (error) {
    statusText.textContent = "Error reaching AI server.";
    console.error(error);
  } finally {
    isWaitingForAI = false;
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  const winningLine = getWinningLine(player);

  if (winningLine) {
    statusText.textContent = `Player ${player} Wins!`;
    winningLine.forEach(winIndex => cells[winIndex].classList.add("win"));
    gameActive = false;
    return;
  }

  if (!board.includes(null)) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function getWinningLine(player) {
  return WIN_LINES.find(line =>
    line.every(index => board[index] === player)
  ) || null;
}

restartButton.addEventListener("click", () => {
  board.fill(null);
  currentPlayer = "X";
  gameActive = true;
  isWaitingForAI = false;
  statusText.textContent = "Player X's Turn";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
});