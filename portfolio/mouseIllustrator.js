let shade = 0;
let brushSize = 10;
let dotsPerStroke = 5;
let spacing = 10;
let shadeStep = 1;

function setup() {
  let myCanvas=createCanvas(600, 600);
  myCanvas.parent("mouseIllustratorCanvas")
  background(255);
  colorMode (HSB, 360, 100, 100)
  noStroke();
}

function draw() {
  if (mouseIsPressed && mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height ) {
    fill(shade, 100, 100);
    for (let i = 0; i < dotsPerStroke; i++) {
      circle(mouseX + i * spacing, mouseY, brushSize + i * 2);
    }
    shade = shade + shadeStep;
  }

  if (shade > 360) {
    shade = 0;
  }
}

function keyPressed( ) {
  if (key === '+' && brushSize < 50) {
    brushSize = brushSize + 2;
  }
  if (key === '-' && brushSize > 2) {
    brushSize = brushSize - 2;
  }
  if (key === 'c' || key === 'C'){
    background (255)
  }

  if (key === 'w' && dotsPerStroke < 10) {
    dotsPerStroke = dotsPerStroke + 1;
  }

  if (key === 's' && dotsPerStroke > 1){
    dotsPerStroke =  dotsPerStroke - 1;
  }
}

function screenReset(){
  background(255)
}