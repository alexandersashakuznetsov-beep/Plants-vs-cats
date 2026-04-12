const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let plant = { x: 340, y: 200 };
let peas = [];
let cats = [];
let score = 0;

// controls
document.getElementById("up").onclick = () => plant.y -= 20;
document.getElementById("down").onclick = () => plant.y += 20;
document.getElementById("shoot").onclick = shoot;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") plant.y -= 20;
  if (e.key === "ArrowDown") plant.y += 20;
  if (e.key === " ") shoot();
});

function shoot() {
  peas.push({ x: plant.x, y: plant.y });
}

// cats spawn
setInterval(() => {
  cats.push({ x: 0, y: Math.random() * 360 });
}, 1500);

// draw plant (NO cubes)
function drawPlant(x, y) {
  ctx.fillStyle = "green";
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fill();
}

function loop() {
  ctx.fillStyle = "lightblue";
  ctx.fillRect(0, 0, 400, 400);

  // plant
  drawPlant(plant.x, plant.y);

  // peas
  for (let p of peas) {
    p.x -= 5;
    ctx.fillStyle = "lime";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // cats
  for (let c of cats) {
    c.x += 2;
    ctx.fillStyle = "orange";
    ctx.beginPath();
    ctx.arc(c.x, c.y, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(loop);
}

loop();
