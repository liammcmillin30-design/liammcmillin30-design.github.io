function sketch1(p) {
  p.setup = function () {
    p.createCanvas(worldSize, worldSize);

let worldSize=400;
let startX=0;
let xStep=15;
let w=10

  p.draw = function() {
    
let mx = p.map(mouseX, 0, width, 0, worldSize);
let my = p.map(mouseY, 0, height, 0, worldSize);

if (key === "r"){
  p.fill("red")
}
if (key === "o"){
  p.fill("orange")
}
if (key === "y"){
  p.fill("yellow")
}
if (key === "g"){
  p.fill("green")
}
if (key === "b"){
  p.fill("blue")
}
if (key === "i"){
  p.fill("indigo")
}
if (key === "v"){
  p.fill("violet")
}
if (key === "w"){
  p.fill("white")
 }
if (key === "/"){
  p.fill("black")
 }
if (key === "c"){
  p.background(worldSize)
 }
if (key === "1"){
  w=10
}
if (key === "2"){
  w=20
}
if (key === "3"){
  w=30
}
if (key === "4"){
  w=40
}
if (key === "5"){
  w=50
}
if (key === "6"){
  w=60
}
if (key === "7"){
  w=70
}
if (key === "8"){
  w=80
}
if (key === "9"){
  w=90
}
if (key === "0"){
  w=worldSize*2
}

for (let i=0; i< worldSize/15; i=i+2) {
  let x=startX+xStep*i
    p.circle(x,worldSize,30)
    p.circle(worldSize,x,30)
    p.circle(0,x,30)
    p.circle(x,0,30)
}
if (p.mouseIsPressed||key === ' '){
  p.circle(mx,my,w);
  }
  }
}
}
new p5 (sketch1);