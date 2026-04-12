window.onload = function () {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");

  let plant = { x: 300, y: 200 };
  let peas = [];

  document.getElementById("up").onclick = () => plant.y -= 15;
  document.getElementById("down").onclick = () => plant.y += 15;
  document.getElementById("shoot").onclick = () => {
    peas.push({ x: plant.x, y: plant.y });
  };

  function loop() {
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, 400, 400);

    ctx.fillStyle = "green";
    ctx.fillRect(plant.x, plant.y, 30, 30);

    for (let pea of peas) {
      pea.x -= 5;
      ctx.fillStyle = "lime";
      ctx.fillRect(pea.x, pea.y, 8, 8);
    }

    requestAnimationFrame(loop);
  }

  loop();
};
function drawPlant(x, y) {
  // stem
  ctx.fillStyle = "green";
  ctx.fillRect(x + 10, y + 15, 5, 20);

  // leaves
  ctx.beginPath();
  ctx.fillStyle = "limegreen";
  ctx.arc(x + 5, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 20, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();
}
function drawCat(x, y) {
  ctx.fillStyle = "orange";

  // body
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 10);
  ctx.lineTo(x - 2, y - 18);
  ctx.lineTo(x + 2, y - 10);
  ctx.fill();
}
ctx.fillStyle = "lightgreen";
ctx.beginPath();
ctx.arc(pea.x, pea.y, 5, 0, Math.PI * 2);
ctx.fill();
