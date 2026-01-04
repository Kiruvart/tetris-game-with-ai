// Generated with GitHub Copilot
// Tetris Game Logic

const canvas = document.getElementById("tetris");
const ctx = canvas.getContext("2d");
const BLOCK_SIZE = 20;
const ROWS = 20;
const COLS = 12;

// Game state
let score = 0;
let lines = 0;
let level = 1;
let gameRunning = false;
let gamePaused = false;
let currentPiece = null;
let gameBoard = [];
let dropInterval;
let dropSpeed = 1000;

// Tetris pieces (tetrominoes)
const PIECES = {
  I: [[1, 1, 1, 1]],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
  ],
};

// Colors for each piece
const COLORS = {
  I: "#00f0f0",
  O: "#f0f000",
  T: "#a000f0",
  S: "#00f000",
  Z: "#f00000",
  J: "#0000f0",
  L: "#f0a000",
};

// Initialize game board
function initBoard() {
  gameBoard = Array(ROWS)
    .fill(null)
    .map(() => Array(COLS).fill(0));
}

// Draw a single block
function drawBlock(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
  ctx.strokeStyle = "#000";
  ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
}

// Draw the game board
function drawBoard() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (gameBoard[row][col]) {
        drawBlock(col, row, gameBoard[row][col]);
      }
    }
  }
}

// Create a random piece
function createPiece() {
  const pieces = Object.keys(PIECES);
  const randomPiece = pieces[Math.floor(Math.random() * pieces.length)];
  return {
    shape: PIECES[randomPiece],
    color: COLORS[randomPiece],
    x: Math.floor(COLS / 2) - 1,
    y: 0,
  };
}

// Draw current piece
function drawPiece(piece) {
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        drawBlock(piece.x + x, piece.y + y, piece.color);
      }
    });
  });
}

// Check collision
function checkCollision(piece, offsetX = 0, offsetY = 0) {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const newX = piece.x + x + offsetX;
        const newY = piece.y + y + offsetY;

        if (newX < 0 || newX >= COLS || newY >= ROWS) {
          return true;
        }

        if (newY >= 0 && gameBoard[newY][newX]) {
          return true;
        }
      }
    }
  }
  return false;
}

// Merge piece to board
function mergePiece(piece) {
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) {
        const boardY = piece.y + y;
        const boardX = piece.x + x;
        if (boardY >= 0) {
          gameBoard[boardY][boardX] = piece.color;
        }
      }
    });
  });
}

// Clear completed lines
function clearLines() {
  let linesCleared = 0;

  for (let row = ROWS - 1; row >= 0; row--) {
    if (gameBoard[row].every((cell) => cell !== 0)) {
      gameBoard.splice(row, 1);
      gameBoard.unshift(Array(COLS).fill(0));
      linesCleared++;
      row++; // Check the same row again
    }
  }

  if (linesCleared > 0) {
    lines += linesCleared;
    score += linesCleared * 100 * level;
    const oldLevel = level;
    level = Math.floor(lines / 10) + 1;

    // Seviye değiştiyse hızı artır
    if (level > oldLevel) {
      dropSpeed = Math.max(100, 1000 - (level - 1) * 100);
      restartInterval();
    }

    updateDisplay();
  }
}

// Rotate piece
function rotatePiece(piece) {
  const rotated = piece.shape[0].map((_, i) =>
    piece.shape.map((row) => row[i]).reverse()
  );

  const rotatedPiece = { ...piece, shape: rotated };

  if (!checkCollision(rotatedPiece)) {
    piece.shape = rotated;
  }
}

// Move piece down
function dropPiece() {
  if (!gameRunning || gamePaused) return;

  if (!checkCollision(currentPiece, 0, 1)) {
    currentPiece.y++;
  } else {
    mergePiece(currentPiece);
    clearLines();
    currentPiece = createPiece();

    if (checkCollision(currentPiece)) {
      gameOver();
    }
  }

  draw();
}

// Main draw function
function draw() {
  drawBoard();
  if (currentPiece) {
    drawPiece(currentPiece);
  }
}

// Update score display
function updateDisplay() {
  document.getElementById("score").textContent = score;
  document.getElementById("lines").textContent = lines;
  document.getElementById("level").textContent = level;
}

// Restart interval with new speed
function restartInterval() {
  if (dropInterval) {
    clearInterval(dropInterval);
  }
  dropInterval = setInterval(dropPiece, dropSpeed);
}

// Start game
function startGame() {
  initBoard();
  score = 0;
  lines = 0;
  level = 1;
  dropSpeed = 1000;
  gameRunning = true;
  gamePaused = false;
  currentPiece = createPiece();
  updateDisplay();

  // Start automatic dropping
  restartInterval();

  draw();
}

// Game over
function gameOver() {
  gameRunning = false;
  clearInterval(dropInterval);
  document.getElementById("finalScore").textContent = score;
  document.getElementById("gameOverModal").classList.remove("hidden");
}

// Keyboard controls
document.addEventListener("keydown", (e) => {
  if (!gameRunning) {
    if (e.code === "Space") {
      startGame();
    }
    return;
  }

  if (gamePaused) {
    if (e.code === "Space") {
      gamePaused = false;
      restartInterval(); // Oyun devam ettiğinde interval'ı tekrar başlat
    }
    return;
  }

  switch (e.code) {
    case "ArrowLeft":
      if (!checkCollision(currentPiece, -1, 0)) {
        currentPiece.x--;
      }
      break;
    case "ArrowRight":
      if (!checkCollision(currentPiece, 1, 0)) {
        currentPiece.x++;
      }
      break;
    case "ArrowDown":
      dropPiece();
      break;
    case "ArrowUp":
      rotatePiece(currentPiece);
      break;
    case "Space":
      gamePaused = true;
      clearInterval(dropInterval); // Pause yaparken interval'ı durdur
      break;
  }

  draw();
});

// Load high scores
async function loadHighScores() {
  try {
    const response = await fetch("/api/scores");
    const scores = await response.json();

    const highScoresDiv = document.getElementById("highScores");

    if (scores.length === 0) {
      highScoresDiv.innerHTML =
        '<p class="text-gray-500 text-sm">Henüz skor yok</p>';
      return;
    }

    highScoresDiv.innerHTML = scores
      .map(
        (s, index) => `
            <div class="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition">
                <div class="flex items-center gap-2">
                    <span class="font-bold text-indigo-600">${index + 1}.</span>
                    <span class="font-semibold">${s.player_name}</span>
                </div>
                <span class="font-bold text-purple-600">${s.score}</span>
            </div>
        `
      )
      .join("");
  } catch (error) {
    console.error("Error loading scores:", error);
  }
}

// Save score
async function saveScore() {
  const playerName =
    document.getElementById("playerName").value.trim() || "Anonim";

  try {
    await fetch("/api/scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        player_name: playerName,
        score: score,
        lines: lines,
        level: level,
      }),
    });

    document.getElementById("gameOverModal").classList.add("hidden");
    loadHighScores();
  } catch (error) {
    console.error("Error saving score:", error);
  }
}

// Event listeners
document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("saveScoreBtn").addEventListener("click", saveScore);
document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("gameOverModal").classList.add("hidden");
});

// Load high scores on page load
loadHighScores();

// Initial board draw
initBoard();
draw();
