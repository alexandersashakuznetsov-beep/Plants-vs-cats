const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// 🌱 player (plant)
let plant = { x: 330, y: 200 };

// 🍃 bullets
let peas = [];

// 🐱 enemies
let cats = [];

// 🎯 score + game state
let score = 0;
let gameOver = false;

// 📱 controls
document.getElementById("up").onclick = () => plant.y -= 20;
document.getElementById("down").onclick = () => plant.y += 20;
document.getElementById("shoot").onclick = shoot;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") plant.y -= 20;
  if (e.key === "ArrowDown") plant.y += 20;
  if (e.key === " ") shoot();
});

function shoot() {
  if (gameOver) return;

  peas.push({
    x: plant.x,
    y: plant.y + 5
  });
}

// 🐱 spawn cats
setInterval(() => {
  if (!gameOver) {
    cats.push({
      x: 0,
      y: Math.random() * 340,
      r: 12
    });
  }
}, 1200);

// 🌱 plant (cartoon)
function drawPlant(x, y) {
  // pot
  ctx.fillStyle = "#8B5A2B";
  ctx.fillRect(x + 8, y + 20, 24, 12);

  // stem
  ctx.fillStyle = "green";
  ctx.fillRect(x + 18, y + 5, 6, 20);

  // leaves
  ctx.fillStyle = "limegreen";
  ctx.beginPath();
  ctx.arc(x + 10, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 25, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 18, y, 6, 0, Math.PI * 2);
  ctx.fill();
}

// 🐱 cat (cartoon)
function drawCat(x, y) {
  ctx.fillStyle = "orange";

  // head
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8);
  ctx.lineTo(x - 3, y - 18);
  ctx.lineTo(x + 2, y - 8);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + 8, y - 8);
  ctx.lineTo(x + 3, y - 18);
  ctx.lineTo(x - 2, y - 8);
  ctx.fill();

  // eyes
  ctx.fillStyle = "black";
  ctx.fillRect(x - 5, y - 2, 2, 2);
  ctx.fillRect(x + 3, y - 2, 2, 2);
}

// 🍃 pea (glow)
function drawPea(x, y) {
  ctx.fillStyle = "rgba(0,255,0,0.3)";
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "lime";
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

// 🎮 main loop
function loop() {
  // background
  ctx.fillStyle = "#87CEEB";
  ctx.fillRect(0, 0, 400, 400);

  ctx.fillStyle = "#4CAF50";
  ctx.fillRect(0, 350, 400, 50);

  if (gameOver) {
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("GAME OVER 💀", 80, 200);
    ctx.font = "16px Arial";
    ctx.fillText("Refresh to restart", 110, 240);
    return;
  }

  // plant
  drawPlant(plant.x, plant.y);

  // peas
  for (let i = peas.length - 1; i >= 0; i--) {
    let p = peas[i];
    p.x -= 6;

    drawPea(p.x, p.y);

    if (p.x < 0) peas.splice(i, 1);
  }

  // cats
  for (let i = cats.length - 1; i >= 0; i--) {
    let c = cats[i];
    c.x += 1.97;

    drawCat(c.x, c.y);

    // 💀 lose condition
    if (c.x > plant.x - 10) {
      gameOver = true;
    }
  }

  // collisions
  for (let i = peas.length - 1; i >= 0; i--) {
    for (let j = cats.length - 1; j >= 0; j--) {
      let dx = peas[i].x - cats[j].x;
      let dy = peas[i].y - cats[j].y;
      let dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 15) {
        peas.splice(i, 1);
        cats.splice(j, 1);
        score++;
        break;
      }
    }
  }

  // score
  ctx.fillStyle = "black";
  ctx.font = "18px Arial";
  ctx.fillText("Score: " + score, 10, 20);

  requestAnimationFrame(loop);
}

loop();
