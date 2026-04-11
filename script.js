function spawnCat() {
  const game = document.getElementById("game");
  const cat = document.createElement("div");
  cat.textContent = "🐱 A cat appeared!";
  game.appendChild(cat);
}
