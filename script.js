const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

//circle
let radius = 70;
let circleX = 100;
let circleY = canvas.height / 2;

//arrow
let arrowLength = 70; //length of arrow
let arrowStartX = 450;
let arrowStartY = circleY;
let arrowEndX = arrowStartX - arrowLength;
let arrowEndY = circleY;

let circleColor = getRandomColor();
let isAnimating = false;
let animationId = null;

let isMoving = false;
let hasHit = false;

//random color
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

//function
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  //draw circle
  ctx.beginPath();
  ctx.arc(circleX, circleY, radius, 0, Math.PI * 2);
  ctx.fillStyle = circleColor;
  ctx.fill();
  ctx.stroke();
  ctx.closePath();

  //draw arrow body
  ctx.beginPath();
  ctx.moveTo(arrowStartX, arrowStartY);
  ctx.lineTo(arrowEndX, arrowEndY);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.closePath();

  // draw arrow head
  drawArrowHead(ctx, arrowEndX, arrowEndY, arrowStartX, arrowStartY);
}

//arrow head
function drawArrowHead(context, fromX, fromY, toX, toY) {
  const headLength = 15;
  const angle = Math.atan2(toY - fromY, toX - fromX);
  context.beginPath();
  context.moveTo(fromX, fromY);
  context.lineTo(
    fromX + headLength * Math.cos(angle + Math.PI / 6),
    fromY + headLength * Math.sin(angle + Math.PI / 6)
  );
  context.moveTo(fromX, fromY);
  context.lineTo(
    fromX + headLength * Math.cos(angle - Math.PI / 6),
    fromY + headLength * Math.sin(angle - Math.PI / 6)
  );
  context.stroke();
}

//moving arrow
function animateArrow() {
  if (!isAnimating) return;
  arrowStartX -= 5;
  arrowEndX -= 5;

  if (arrowEndX <= circleX + radius) {
    circleColor = getRandomColor();
    isAnimating = false;
    hasHit = true;
    cancelAnimationFrame(animationId);
  } else {
    animationId = requestAnimationFrame(animateArrow);
  }
  draw();
}

document.getElementById("hitBtn").addEventListener("click", () => {
  if (!isAnimating && !hasHit) {
    isAnimating = true;
    animateArrow();
  }
});

document.getElementById("resetBtn").addEventListener("click", () => {
  arrowStartX = 450;
  arrowStartY = circleY;
  arrowEndX = arrowStartX - arrowLength;
  arrowEndY = circleY;
  circleColor = getRandomColor();
  isAnimating = false;
  hasHit = false;
  cancelAnimationFrame(animationId);
  draw();
});

draw();
