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
