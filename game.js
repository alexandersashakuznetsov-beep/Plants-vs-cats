const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// 🌱 Player (plant)
let plant = {
  x: 340,
  y: 200
};

// 🍃 bullets
let peas = [];

// 🐱 enemies
let cats = [];

// 🎯 score
let score = 0;

// 📱 mobile + keyboard controls
document.getElementById("up").onclick = () => plant.y -= 20;
document.getElementById("down").onclick = () => plant.y += 20;
document.getElementById("shoot").onclick = shoot;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") plant.y -= 20;
  if (e.key === "ArrowDown") plant.y += 20;
  if (e.key === " ") shoot();
});

function shoot() {
  peas.push({
    x: plant.x,
    y: plant.y
  });
}

// 🐱 spawn cats
setInterval(() => {
  cats.push({
    x: 0,
    y: Math.random() * 360,
    r: 12
  });
}, 1200);

// 🌱 draw plant (NOT cube)
function drawPlant(x, y) {
  ctx.fillStyle = "green";

  // stem
  ctx.fillRect(x + 8, y + 10, 5, 25);

  // leaves
  ctx.beginPath();
  ctx.arc(x + 6, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 18, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();
}

// 🐱 draw cat (circle)
function drawCat(x, y) {
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
}

// 🎮 game loop
function loop() {
  // background
  ctx.fillStyle = "lightblue";
  ctx.fillRect(0, 0, 400, 400);

  // plant
  drawPlant(plant.x, plant.y);

  // peas
  for (let i = peas.length - 1; i >= 0; i--) {
    let p = peas[i];
    p.x -= 6;

    ctx.fillStyle = "lime";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();

    if (p.x < 0) peas.splice(i, 1);
  }

  // cats
  for (let i = cats.length - 1; i >= 0; i--) {
    let c = cats[i];
    c.x += 2;

    drawCat(c.x, c.y);

    if (c.x > 400) cats.splice(i, 1);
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
