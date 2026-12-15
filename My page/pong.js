let leftScore = 0;
let rightScore = 0;
let ballPositionX = 200;
let ballPosisionY = 200;
let ballSpeedX = 4;
let ballSpeedY = 0;
let ballSize = 10;
let paddleLeftX = 0;
let paddleLeftY = 200;
let paddleRightX = 400;
let paddleRightY = 200;
let paddleSpeed = 3;
let paddleHeight = 65;
let paddleWidth = 10;

function setup() {
  createCanvas(400, 400);

  
  rectMode(CENTER);
  fill(255);
  noStroke();
  noLoop()
}

function draw() {
  background(0);
  rect(paddleLeftX, paddleLeftY, paddleWidth, paddleHeight);
  rect(paddleRightX, paddleRightY, paddleWidth, paddleHeight);
  square(ballPositionX, ballPositionY, ballSize);
  text(leftScore, 75, 50);
  text(rightScore, 320, 50);

  ballPositionX += ballSpeedX;
  ballPositionY += ballSpeedY;

  //i took insperation form other pong projects online for the collision physics. 
  //this first part here helps to show what constatutes a colition with the left paddle
  let leftCollisionLeft = paddleLeftX - paddleWidth / 2 - ballSize / 2;
  let leftCollisionRight = paddleLeftX + paddleWidth / 2 + ballSize / 2;
  let leftCollisionTop = paddleLeftY - paddleHeight / 2 - ballSize / 2;
  let leftCollisionBottom = paddleLeftY + paddleHeight / 2 + ballSize / 2;
  
  if (
    ballPositionX >= leftCollisionLeft &&
    ballPositionX <= leftCollisionRight &&
    ballPositionY >= leftCollisionTop &&
    ballPositionY <= leftCollisionBottom
  ) {
    // this tells the ball what to do when it colides with the left paddle
    ballSpeedX = -ballSpeedX;
    ballSpeedY = (ballPositionY - paddleLeftY) / 20;
  }
    //this first part here helps to show what constatutes a colition with the Right paddle
  let rightCollisionLeft = paddleRightX - paddleWidth / 2 - ballSize / 2;
  let rightCollisionRight = paddleRightX + paddleWidth / 2 + ballSize / 2;
  let rightCollisionTop = paddleRightY - paddleHeight / 2 - ballSize / 2;
  let rightCollisionBottom = paddleRightY + paddleHeight / 2 + ballSize / 2;

  if (
  ballPositionX >= rightCollisionLeft &&
  ballPositionX <= rightCollisionRight &&
  ballPositionY >= rightCollisionTop &&
  ballPositionY <= rightCollisionBottom
  ) {
    // this tells the ball what to do when it colides with the left paddle. namely, reverse the X derection
    // and alter the Y derection based on where it struck the paddle
  ballSpeedX = -ballSpeedX;
  ballSpeedY = (ballPositionY - paddleRightY) / 20;
  }
  
 // this area alows the left paddle to move based on keyboard inputs
  let leftDown = keyIsDown(1);
  let leftUp = keyIsDown(2);
  let leftSpeed = 0;
  if (leftDown === true) {
  leftSpeed += paddleSpeed;
  }
  if (leftUp === true) {
  leftSpeed -= paddleSpeed;
  }
  //i took insperation from "ping pong" on p5.js for the constrain
  paddleLeftY = constrain(
  paddleLeftY + leftSpeed,
  paddleHeight / 2,
  height - paddleHeight / 2
  );
 // this area tells the right paddle when to move based on key board inputs
  let rightDown = keyIsDown(DOWN_ARROW);
  let rightUp = keyIsDown(UP_ARROW);
  let rightSpeed = 0;
  if (rightDown === true) {
  rightSpeed += paddleSpeed;
  }
  if (rightUp === true) {
  rightSpeed -= paddleSpeed;
  }
  paddleRightY = constrain(
  paddleRightY + rightSpeed,
  paddleHeight / 2,
  height - paddleHeight / 2
  );

  if (isLooping() === false) {
    //not sure why is text isn't displaying
    text('Click to start', 200, 200);
  }
  // this area helps to determan when a point has been scored, and makes the score incress
  if (ballPositionX < 0) {
  rightScore += 1;
  resetBall();
  } else if (ballPositionX > width) {
  leftScore += 1;
  resetBall();
  } else if (ballPositionY < 0 || ballPositionY > height) {
  ballSpeedY = -ballSpeedY;
  }
}

function resetBall() {
  ballPositionX = 200;
  ballPositionY = 200;
  ballSpeedX = random([-3, 3]);
  ballSpeedY = random([-3, 3]);
}

function mousePressed() {
  if (isLooping() === false) {
  resetBall();
  loop();
}
}