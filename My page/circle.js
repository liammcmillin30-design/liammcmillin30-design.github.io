function setup() {
  createCanvas(500, 500, WEBGL);
}
let angle=0;
let size=1.5;
let speed=.027
let blackAngle=0
let blackSpeed=.005
function draw() {
  push();
  background(400);
  orbitControl()
  angle=angle+speed
  blackAngle=blackAngle+blackSpeed
  if (key === "f"){
  for (let a=1; a<1.006; a=a+.003)
    angle=angle+speed*a
  }
   if (key === "s"){
  for (let b=1; b<1.999; b=b+.003)
    angle=angle+speed/b
  }
  if (key === "r"){
    for (let c=1; c<1.99; c=c+.003)
      angle=angle+speed/c
  }
fill("black")
  rotateX(angle)
  rotateY(angle)
fill("red")
  torus(280/size)
  rotateY(angle)
fill("orange")
  torus(240/size)
  rotateX(angle)
fill("yellow")
  torus(200/size)
  rotateY(angle)
fill("green")
torus(160/size)
  rotateX(angle)
fill("blue")
  torus(120/size)
  rotateY(angle)
fill("indigo")
  torus(80/size)
  rotateX(angle)
fill("violet")
  torus(40/size)
fill("black")
  sphere(20/size)
  pop();
  push();
  rotateX(blackAngle)
  rotateY(blackAngle)
fill("white")
  sphere(10/size)
fill("black")
  torus(600)
  pop();
}

