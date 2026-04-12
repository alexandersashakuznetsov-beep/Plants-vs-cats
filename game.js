const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Player (cat)
let cat = {
  x: 50,
  y: 200,
  size: 30
};

// Bullets (paws)
let paws = [];

// Enemies (plants)
let plants = [];

// Score
let score = 0;

// Move cat
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") cat.y -= 15;
  if (e.key === "ArrowDown") cat.y += 15;

  if (e.key === " ") {
    paws.push({
      x: cat.x + 20,
      y: cat.y,
      speed: 6
    });
  }
});

// Spawn plants
setInterval(() => {
  plants.push({
    x: 400,
    y: Math.random() * 350,
    size: 30,
    speed: 2
  });
}, 1500);

// Game loop
function update() {
  // Move paws
  paws.forEach(p => p.x += p.speed);

  // Move plants
  plants.forEach(pl => pl.x -= pl.speed);

  // Collision detection
  paws.forEach((p, pi) => {
    plants.forEach((pl, pli) => {
      if (
        p.x < pl.x + pl.size &&
        p.x + 10 > pl.x &&
        p.y < pl.y + pl.size &&
        p.y + 10 > pl.y
      ) {
        plants.splice(pli, 1);
        paws.splice(pi, 1);
        score += 1;
      }
    });
  });

  draw();
  requestAnimationFrame(update);
}

function draw() {
  ctx.clearRect(0, 0, 400, 400);

  // Cat
  ctx.fillStyle = "orange";
  ctx.fillRect(cat.x, cat.y, cat.size, cat.size);

  // Paws
  ctx.fillStyle = "black";
  paws.forEach(p => {
    ctx.fillRect(p.x, p.y, 10, 10);
  });

  // Plants
  ctx.fillStyle = "green";
  plants.forEach(pl => {
    ctx.fillRect(pl.x, pl.y, pl.size, pl.size);
  });

  // Score
  ctx.fillStyle = "blue";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

update
ctx.fillRect(plant.x, plant.y, 30, 30);
drawPlant(plant.x, plant.y);
function drawCat(x, y) {
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
function drawCat(x, y) {
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
}
