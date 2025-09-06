function createObstacle() {
const obstacle = document.createElement("div");
obstacle.classList.add("obstacle");
obstacle.style.top = Math.floor(Math.random() * 360) + "px";
obstacle.style.left = "600px";
gameArea.appendChild(obstacle);
moveObstacle(obstacle);
}


function moveObstacle(obstacle) {
let pos = 600;
const interval = setInterval(() => {
if (gameOver) {
clearInterval(interval);
obstacle.remove();
return;
}
pos -= 5;
obstacle.style.left = pos + "px";


// Collision detection
const turtleRect = turtle.getBoundingClientRect();
const obsRect = obstacle.getBoundingClientRect();


if (
turtleRect.left < obsRect.right &&
turtleRect.right > obsRect.left &&
turtleRect.top < obsRect.bottom &&
turtleRect.bottom > obsRect.top
) {
gameOver = true;
alert("Game Over! Final Score: " + score);
location.reload();
}


if (pos < -40) {
clearInterval(interval);
obstacle.remove();
score++;
scoreBoard.textContent = "Score: " + score;
}
}, 50);
}


// Spawn obstacles every 2 seconds
setInterval(() => {
if (!gameOver) createObstacle();
}, 2000);