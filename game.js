const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let plant = { x: 350, y: 200 };
let peas = [];

// touch buttons
document.getElementById("up").addEventListener("click", () => {
  plant.y -= 20;
});

document.getElementById("down").addEventListener("click", () => {
  plant.y += 20;
});

document.getElementById("shoot").addEventListener("click", () => {
  peas.push({
    x: plant.x,
    y: plant.y + 10
  });
});

function drawPlant(x, y) {
  ctx.fillStyle = "green";
  ctx.fillRect(x, y, 30, 30);
}

function loop() {
  ctx.clearRect(0, 0, 400, 400);

  drawPlant(plant.x, plant.y);

  for (let pea of peas) {
    pea.x -= 5;
    ctx.fillStyle = "lightgreen";
    ctx.beginPath();
    ctx.arc(pea.x, pea.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(loop);
}

loop();
