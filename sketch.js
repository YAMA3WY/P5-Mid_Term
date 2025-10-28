// This program could add a ball once you pressed your mouse. Try it!
let balls = [];
let numBalls = 5;

// need to set a maximum number of balls     
let MAX_BALLS = 25; 

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);

  // create 5 initial balls at random positions
  for (let i = 0; i < numBalls; i++) {
    balls.push(makeBall(random(width), random(height)));
  }
}

function draw() {
  background(80, 95, 140, 6);

  for (let b of balls) {
    // update color based on sine function
    b.r = sinMap(b.angle, 200, 255);
    b.g = sinMap(b.angle + 50, 100, 150);
    b.b = sinMap(b.angle + 100, 50, 100);

  
    noStroke();
    fill(b.r, b.g, b.b);
    circle(b.x, b.y, b.d);

    // update position
    b.x += b.xDir * b.speed;
    b.y += b.yDir * b.speed;

    // bounce off edges
    if (b.x + b.d / 2 >= width || b.x - b.d / 2 <= 0) {
      b.xDir *= -1;
    }
    if (b.y + b.d / 2 >= height || b.y - b.d / 2 <= 0) {
      b.yDir *= -1;
    }

    // increment angle for color motion
    b.angle += b.aSpeed * 0.01;
  }
}

// function to create a new ball object
function makeBall(x, y) {
  return {
    x: x,
    y: y,
    d: random(25,50),
    speed: random(2, 4),
    xDir: random([-1, 1]),
    yDir: random([-1, 1]),
    angle: random(360),
    aSpeed: random(60, 120),
    r: random(200, 255),
    g: random(180, 220),
    b: random(150, 200)
  };
}

// create a new ball at the mouse position 
function mousePressed() {
  // only create if below max limit
  if (balls.length < MAX_BALLS) {
    balls.push(makeBall(mouseX, mouseY));
  }
}

// sine mapping 
function sinMap(angle, start2, stop2) {
  return map(sin(angle), -1, 1, start2, stop2);
}
