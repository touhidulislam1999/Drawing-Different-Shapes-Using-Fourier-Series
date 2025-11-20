let x = [];                        // stores sampled x-coordinates of the shape
let y = [];                        // stores sampled y-coordinates of the shape
let waveTypeSelect;                // dropdown element for shape selection
let fourierX;                      // DFT result for x-points
let fourierY;                      // DFT result for y-points
let time = 0;                      // animation time variable
let path = [];                     // stores drawn curve path

let currentType = 'Circle';        // default selected shape


function setup(){
  createCanvas(1900, 700);         // main canvas

  // Dropdown for shape type
  waveTypeSelect = createSelect();             // create dropdown
  waveTypeSelect.position(470, 160);           // dropdown position
  waveTypeSelect.option('Circle');             // shape list
  waveTypeSelect.option('Triangle');
  waveTypeSelect.option('Square');
  waveTypeSelect.option('Rectangle');
  waveTypeSelect.option('Star');
  waveTypeSelect.option('Pentagon');
  waveTypeSelect.option('Hexagon');
  waveTypeSelect.option('Heart');
  waveTypeSelect.selected('Circle');           // default selection
  waveTypeSelect.style('font-size', '20px');   // styling


  // when dropdown changes -> update shape
  waveTypeSelect.changed(() => {
    currentType = waveTypeSelect.value();      // store user selection
    setShape(currentType);                     // load new shape points
    time = 0;                                  // reset animation
    path = [];                                 // clear drawn path
  });

  // initial shape
  setShape(currentType);                       // load circle at start
}

// -------------------- SHAPE SWITCHER --------------------
function setShape(type) {
  if (type === 'Circle') {
    drawCircle();                               // generate circle coords
  } else if (type === 'Triangle') {
    drawTriangle();
  } else if (type === 'Square') {
    drawSquare();
  } else if (type === 'Rectangle') {
    drawRectangle();
  } else if (type === 'Star') {
    drawStar();
  } else if (type === 'Pentagon') {
    drawPentagon();
  } else if (type === 'Hexagon') {
    drawHexagon();
  } else if (type === 'Heart') {
    drawHeart();
  }

  // compute fourier transforms (DFT)
  fourierX = dft(x);
  fourierY = dft(y);
}

// -------------------- SHAPE DEFINITIONS --------------------

// Circle
function drawCircle() {
  x = [];
  y = [];

  const N = 300;                    // number of sample points
  const radius = 100;
  for (let i = 0; i < N; i++) {
    let angle = map(i, 0, N, 0, TWO_PI);      // equally spaced angle
    x[i] = radius * cos(angle);               // parametric circle
    y[i] = radius * sin(angle);
  }
}


// Triangle (Equilateral)
function drawTriangle() {
  x = [];
  y = [];
  const N = 300;
  const R = 100;
  const v1 = { x: 0, y: -R };                  // top
  const v2 = { x: -R * sqrt(3) / 2, y: R / 2 };// left
  const v3 = { x: R * sqrt(3) / 2, y: R / 2 }; // right

  for (let i = 0; i < N; i++) {
    let t = i / N;                             // normalized [0,1)
    let px, py;

    // interpolate edges one by one
    if (t < 1 / 3) {
      let tt = t / (1 / 3);
      px = lerp(v1.x, v2.x, tt);
      py = lerp(v1.y, v2.y, tt);
    } else if (t < 2 / 3) {
      let tt = (t - 1 / 3) / (1 / 3);
      px = lerp(v2.x, v3.x, tt);
      py = lerp(v2.y, v3.y, tt);
    } else {
      let tt = (t - 2 / 3) / (1 / 3);
      px = lerp(v3.x, v1.x, tt);
      py = lerp(v3.y, v1.y, tt);
    }

    x[i] = px;
    y[i] = py;
  }
}


// Square
function drawSquare() {
  x = [];
  y = [];
  const N = 400;                    // sample count
  const R = 120;                    // radius for square
  const v1 = { x: -R, y: -R };
  const v2 = { x:  R, y: -R };
  const v3 = { x:  R, y:  R };
  const v4 = { x: -R, y:  R };

  for (let i = 0; i < N; i++) {
    let t = i / N;
    let px, py;

    // four edges
    if (t < 0.25) {
      let tt = t / 0.25;
      px = lerp(v1.x, v2.x, tt);
      py = lerp(v1.y, v2.y, tt);
    } else if (t < 0.5) {
      let tt = (t - 0.25) / 0.25;
      px = lerp(v2.x, v3.x, tt);
      py = lerp(v2.y, v3.y, tt);
    } else if (t < 0.75) {
      let tt = (t - 0.5) / 0.25;
      px = lerp(v3.x, v4.x, tt);
      py = lerp(v3.y, v4.y, tt);
    } else {
      let tt = (t - 0.75) / 0.25;
      px = lerp(v4.x, v1.x, tt);
      py = lerp(v4.y, v1.y, tt);
    }

    x[i] = px;
    y[i] = py;
  }
}


// Rectangle 
function drawRectangle() {
  x = [];
  y = [];
  const N = 400;
  const W = 200;       // half width
  const H = 100;       // half height
  const v1 = { x: -W, y: -H };
  const v2 = { x:  W, y: -H };
  const v3 = { x:  W, y:  H };
  const v4 = { x: -W, y:  H };

  for (let i = 0; i < N; i++) {
    let t = i / N;
    let px, py;

    // same logic as square but with rectangle edges
    if (t < 0.25) {
      let tt = t / 0.25;
      px = lerp(v1.x, v2.x, tt);
      py = lerp(v1.y, v2.y, tt);
    } else if (t < 0.5) {
      let tt = (t - 0.25) / 0.25;
      px = lerp(v2.x, v3.x, tt);
      py = lerp(v2.y, v3.y, tt);
    } else if (t < 0.75) {
      let tt = (t - 0.5) / 0.25;
      px = lerp(v3.x, v4.x, tt);
      py = lerp(v3.y, v4.y, tt);
    } else {
      let tt = (t - 0.75) / 0.25;
      px = lerp(v4.x, v1.x, tt);
      py = lerp(v4.y, v1.y, tt);
    }

    x[i] = px;
    y[i] = py;
  }
}

// Regular Pentagon ⬠
function drawPentagon() {
  x = [];
  y = [];

  const N = 500;                 // number of samples
  const R = 120;                 // pentagon radius

  let verts = [];                // store 5 vertices


  for (let k = 0; k < 5; k++) {
    let ang = -HALF_PI + TWO_PI * k / 5;  
    verts.push({
      x: R * cos(ang),
      y: R * sin(ang)
    });
  }

  // interpolate each of 5 edges
  for (let i = 0; i < N; i++) {
    let t = i / N;
    let seg = 5;                  
    let segLen = 1.0 / seg;       

    let idx = floor(t / segLen);  
    let tt = (t - idx * segLen) / segLen;  

    let vA = verts[idx];
    let vB = verts[(idx + 1) % seg];  

    let px = lerp(vA.x, vB.x, tt);
    let py = lerp(vA.y, vB.y, tt);

    x[i] = px;
    y[i] = py;
  }
}


// Hexagon
function drawHexagon() {
  x = [];
  y = [];
  const N = 600;
  const R = 120;
  let verts = [];
  for (let k = 0; k < 6; k++) {
    let ang = TWO_PI * k / 6;     // 6 equally spaced angles
    verts.push({ x: R * cos(ang), y: R * sin(ang) });
  }

  // interpolate edges
  for (let i = 0; i < N; i++) {
    let t = i / N;
    let seg = 6;
    let segLen = 1.0 / seg;
    let idx = floor(t / segLen);
    let tt = (t - idx * segLen) / segLen;

    let vA = verts[idx];
    let vB = verts[(idx + 1) % seg];

    let px = lerp(vA.x, vB.x, tt);
    let py = lerp(vA.y, vB.y, tt);

    x[i] = px;
    y[i] = py;
  }
}


// Star (5-point)
function drawStar() {
  x = [];
  y = [];
  const N = 800;                     // samples
  const R_OUT = 150;
  const R_IN = 60;

  let verts = [];                     // 10 alternating inner/outer vertices
  for (let k = 0; k < 10; k++) {
    let ang = -HALF_PI + TWO_PI * k / 10.0;
    let r = (k % 2 === 0) ? R_OUT : R_IN;
    verts.push({ x: r * cos(ang), y: r * sin(ang) });
  }

  // interpolate around star
  for (let i = 0; i < N; i++) {
    let t = i / N;
    let seg = verts.length;
    let segLen = 1.0 / seg;

    let idx = floor(t / segLen);
    let tt = (t - idx * segLen) / segLen;

    let vA = verts[idx];
    let vB = verts[(idx + 1) % seg];

    let px = lerp(vA.x, vB.x, tt);
    let py = lerp(vA.y, vB.y, tt);

    x[i] = px;
    y[i] = py;
  }
}

// Heart ❤️
function drawHeart() {
  x = [];
  y = [];

  const N = 800;                     // smooth heart
  const s = 8;                       // scale factor

  for (let i = 0; i < N; i++) {
    let t = map(i, 0, N, 0, TWO_PI); // t from 0 → 2π

    // classic parametric heart curve
    let xx = 16 * pow(sin(t), 3);
    let yy = 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t);

    x[i] = s * xx;
    y[i] = -s * yy;                  // flip to make upright
  }
}

// -------------------- EPI CYCLES + DRAW --------------------

function epiCycles(x0, y0, rotation, fourier) {
  let x = x0;                        // start position
  let y = y0;

  for (let i = 0; i < fourier.length; i++) {
    let prevx = x;                   // previous circle center
    let prevy = y;
    let freq = fourier[i].freq;      // Fourier frequency term
    let radius = fourier[i].amp;     // amplitude → circle radius
    let phase = fourier[i].phase;    // phase angle

    // compute end of rotating vector
    x += radius * cos(freq * time + phase + rotation);
    y += radius * sin(freq * time + phase + rotation);

    stroke(255, 100);                // light grey circles
    noFill();
    ellipse(prevx, prevy, radius * 2);

    stroke(255);                     // connection line
    line(prevx, prevy, x, y);
  }
  return createVector(x, y);        // final vector end
}

function draw() {
  background(0);

  fill(255);                          // text color
  noStroke();
  textSize(20);
  text("Select Shape - ", 330, 180);  // UI label

  // draw only if Fourier data ready
  if (!fourierX || !fourierY) return;

  // epicycles for X & Y separately
  let vx = epiCycles(width / 2 + 200, 200, 0, fourierX);
  let vy = epiCycles(700, height / 2 + 200, HALF_PI, fourierY);

  let v = createVector(vx.x, vy.y);   // combined vector

  path.unshift(v);                    // store curve point

  // guide lines
  stroke(255);
  noFill();
  line(vx.x, vx.y, v.x, v.y);
  line(vy.x, vy.y, v.x, v.y);

  // draw the traced path
  beginShape();
  noFill();
  for (let i = 0; i < path.length; i++) {
    vertex(path[i].x, path[i].y);
  }
  endShape();

  const dt = TWO_PI / fourierY.length;   // time step
  time += dt;

  if (time > TWO_PI) {
    time = 0;             // restart loop
    path = [];            // clear trace
  }
}
