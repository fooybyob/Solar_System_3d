import Planet from "./planet.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;

ctx.translate(canvas.width / 2, canvas.height / 2);

let sun;

function setup() {
  sun = new Planet(100, 0, 0, ctx);
  sun.spawnMoons(5);
}

function draw() {
  ctx.clearRect(
    -canvas.width / 2,
    -canvas.height / 2,
    canvas.width,
    canvas.height
  );
  ctx.fillStyle = "black";
  ctx.fillRect(
    -canvas.width / 2,
    -canvas.height / 2,
    canvas.width,
    canvas.height
  );

  sun.show();
}

function gameLoop() {
  draw();
  requestAnimationFrame(gameLoop);
}

setup();
gameLoop();
