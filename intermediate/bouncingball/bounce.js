const canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

const randomRGB = function (x, y, z) {
  return `rgb(${x},${y},${z})`;
};
const randomNum = function (min, max) {
  const num = Math.floor(Math.random() * (max - min + 1) + min);
  return num;
};

ctx.fillStyle = "cyan";
const canvasHeight = canvas.height,
  canvasWidth = canvas.width,
  canvasX = 50,
  canvasY = 50,
  size = 20;
ctx.fillRect(canvasX, canvasY, canvasWidth, canvasHeight);

class Ball {
  constructor(x, y, velx, vely, size, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
    this.velX = velx;
    this.velY = vely;
  }
  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(canvasX + this.x, canvasY + this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  update() {
    if (this.x >= canvasWidth - this.size) {
      this.velX = -Math.abs(this.velX);
    }
    if (this.x <= this.size) {
      this.velX = Math.abs(this.velX);
    }
    if (this.y >= canvasHeight - this.size) {
      this.velY = -Math.abs(this.velY);
    }
    if (this.y < this.size) {
      this.velY = Math.abs(this.velY);
    }

    this.x += this.velX;
    this.y += this.velY;
  }
  collisionDetect() {
    for (const ball of balls) {
      if (this != ball) {
        const dx = Math.abs(this.x - ball.x),
          dy = Math.abs(this.y - ball.y),
          distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < this.size + ball.size) {
          ball.color = randomRGB(
            randomNum(0, 255),
            randomNum(0, 255),
            randomNum(0, 255)
          );
          this.color = ball.color;
        }
      }
    }
  }
}

let balls = [];

while (balls.length < 5) {
  balls.push(
    new Ball(
      randomNum(canvasX, canvasWidth),
      randomNum(canvasY, canvasHeight),
      randomNum(0, 4),
      randomNum(1, 5),
      randomNum(20, 30),
      randomRGB(randomNum(0, 255), randomNum(0, 255), randomNum(0, 255))
    )
  );
}

function loop() {
  ctx.fillStyle = "cyan";
  ctx.fillRect(canvasX, canvasY, canvasWidth, canvasHeight);

  balls.forEach((ball) => {
    ball.draw();
    ball.update();
    ball.collisionDetect();
  });
  requestAnimationFrame(loop);
}

loop();
