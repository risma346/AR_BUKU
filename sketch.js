let cam;
let modelNovel, modelKomik;
let currentModel = null;

let pos;
let rotY = 0;
let placed = false;

// AUDIO
let tapSFX;

// =======================
// PRELOAD
// =======================
function preload() {
  modelNovel = loadModel('model.obj', true);
  modelKomik = loadModel('model-1.obj', true);

  tapSFX = loadSound('tap.mp3');
}

// =======================
// SETUP
// =======================
function setup() {
  let canvas = createCanvas(360, 640, WEBGL);
  canvas.parent("canvas-container");

  pos = createVector(0, 100, 0);
}

// =======================
// KAMERA
// =======================
function startCamera() {
  if (!cam) {
    cam = createCapture(VIDEO);
    cam.size(360, 640);
    cam.hide();

    document.getElementById("hint").style.display = "none";
  }
}

// =======================
// DRAW
// =======================
function draw() {
  if (cam) {
    push();
    translate(-width / 2, -height / 2);
    image(cam, 0, 0, width, height);
    pop();
  } else {
    background(0);
  }

  // LIGHTING
  ambientLight(80);
  directionalLight(255, 255, 255, 0, -1, -1);
  pointLight(255, 255, 255, 150, -100, 200);

  if (currentModel && placed) {
    push();

    // ANIMASI MELAYANG
    let hover = sin(frameCount * 0.05) * 10;

    translate(pos.x, pos.y - hover, 0);
    rotateY(rotY);
    scale(0.8);

    // VISUAL POLISH
    specularMaterial(220);
    shininess(50);

    model(currentModel);
    pop();
  }
}

// =======================
// TAP TO PLACE + AUDIO
// =======================
function mousePressed() {
  startCamera();

  if (tapSFX && !tapSFX.isPlaying()) {
    tapSFX.play();
  }

  if (currentModel) {
    let x = mouseX - width / 2;
    let y = mouseY - height / 2;
    pos.set(x, y, 0);
    placed = true;
  }
}

function touchStarted() {
  mousePressed();
  return false;
}

// =======================
// UI BUTTON
// =======================
function selectModel(type) {
  if (type === 'novel') currentModel = modelNovel;
  if (type === 'komik') currentModel = modelKomik;
}

function rotateObject() {
  rotY += PI / 4;
}
