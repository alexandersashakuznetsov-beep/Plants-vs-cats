function loop(function loop() {
  // sky background
  ctx.fillStyle = "lightblue";
  ctx.fillRect(0, 0, 400, 400);

  // draw plant
  drawPlant(plant.x, plant.y);

  // peas
  for (let pea of peas) {
    pea.x -= 5;
    ctx.fillStyle = "lime";
    ctx.beginPath();
    ctx.arc(pea.x, pea.y, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // cats
  for (let cat of cats) {
    cat.x += 2;
    ctx.fillStyle = "orange";
    ctx.beginPath();
    ctx.arc(cat.x, cat.y, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  // score
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 25);

  requestAnimationFrame(loop);
}) {
  ctx.clearRect(0, 0, 400, 400);

  // draw plant
  drawPlant(plant.x, plant.y);

  // peas
  for (let pea of peas) {
    pea.x -= 5;

    ctx.fillStyle = "lightgreen";
    ctx.beginPath();
    ctx.arc(pea.x, pea.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // cats
  for (let cat of cats) {
    cat.x += 2;

    ctx.fillStyle = "orange";
    ctx.beginPath();
    ctx.arc(cat.x, cat.y, cat.size / 2, 0, Math.PI * 2);
    ctx.fill();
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

  // score text
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 25);

  requestAnimationFrame(loop);
}
function drawPlant(x, y) {
  // stem
  ctx.fillStyle = "green";
  ctx.fillRect(x + 10, y + 10, 6, 20);

  // leaves
  ctx.fillStyle = "limegreen";
  ctx.beginPath();
  ctx.arc(x + 8, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 18, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();
}
function drawPlant(x, y) {
  // stem
  ctx.fillStyle = "green";
  ctx.fillRect(x + 10, y + 10, 6, 20);

  // leaves
  ctx.fillStyle = "limegreen";
  ctx.beginPath();
  ctx.arc(x + 8, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 18, y + 10, 8, 0, Math.PI * 2);
  ctx.fill();
}
