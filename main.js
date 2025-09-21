const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const turnEl = document.getElementById("turn");
const statusEl = document.getElementById("status");

const gridSize = 8;
const tileSize = canvas.width / gridSize;

let turn = 0;
let gameOver = false;

const states = ["safe", "unstable", "collapsing"];
const colors = {
  safe: "#2ecc71",
  unstable: "#f1c40f",
  collapsing: "#e74c3c"
};

let grid = [];
for (let y = 0; y < gridSize; y++) {
  let row = [];
  for (let x = 0; x < gridSize; x++) {
    row.push({
      state: "safe",
      timer: Math.floor(Math.random() * 5) + 3
    });
  }
  grid.push(row);
}

const player = {
  x: Math.floor(gridSize / 2),
  y: gridSize - 1
};

// Controls
document.addEventListener("keydown", e => {
  if (gameOver) return;

  if (e.key === "ArrowUp" && player.y > 0) player.y--;
  if (e.key === "ArrowDown" && player.y < gridSize - 1) player.y++;
  if (e.key === "ArrowLeft" && player.x > 0) player.x--;
  if (e.key === "ArrowRight" && player.x < gridSize - 1) player.x++;

  turn++;
  updateTiles();
  checkGameOver();
});

// Update tile states
function updateTiles() {
  for (let row of grid) {
    for (let tile of row) {
      tile.timer--;
      if (tile.timer <= 0) {
        if (tile.state === "safe") {
          tile.state = "unstable";
          tile.timer = 3;
        } else if (tile.state === "unstable") {
          tile.state = "collapsing";
          tile.timer = 2;
        }
      }
    }
  }
}

// Check game over
function checkGameOver() {
  const tile = grid[player.y][player.x];
  if (tile.state === "collapsing") {
    gameOver = true;
    statusEl.textContent = "💀 You fell!";
  } else if (player.y === 0) {
    gameOver = true;
    statusEl.textContent = "🏆 You escaped!";
  }
}

// Draw loop
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      ctx.fillStyle = colors[grid[y][x].state];
      ctx.fillRect(x * tileSize, y * tileSize, tileSize - 2, tileSize - 2);
    }
  }

  // Player
  ctx.fillStyle = "#3498db";
  ctx.fillRect(player.x * tileSize + 5, player.y * tileSize + 5, tileSize - 10, tileSize - 10);

  // HUD
  turnEl.textContent = turn;

  requestAnimationFrame(draw);
}

draw();
