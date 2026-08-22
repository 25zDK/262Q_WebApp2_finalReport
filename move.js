let x = 0;
let y = 0;
let easing = 0.25;

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.id('p5-canvas');
}

function draw() {
  clear();
  
  x += (mouseX - x) * easing;
  y += (mouseY - y) * easing;
  
  noStroke();
  fill(125,42,56);
  circle(x, y, 8);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

let history = [];
let maxHistory = 20;

let isTrailOn = true; 

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.id('p5-canvas');
}

function draw() {
  clear();
  
  x += (mouseX - x) * easing;
  y += (mouseY - y) * easing;

  if (isTrailOn) {
    history.push({ x: x, y: y });
  
    if (history.length > maxHistory) {
      history.shift();
    }
    
    for (let i = 0; i < history.length; i++) {
      let p = history[i];
      noStroke();
      fill(125, 42, 56, map(i, 0, history.length, 10, 150));
      let size = map(i, 0, history.length, 2, 10);
      circle(p.x, p.y, size);
    }
  } else {
    history = [];
  }
  
  noStroke();
  fill(125, 42, 56);
  circle(x, y, 10);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function toggleTrail() {
  isTrailOn = !isTrailOn;
}