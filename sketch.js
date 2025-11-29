// Clicking the mouse reseeds the Perlin noise field,
// generating a completely new flow pattern for the particles.



let particles = [];
const num = 1000;
const noiseScale = 0.01;

function setup() {
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100, 100);

  for (let i = 0; i < num; i++) {
    particles.push({
      pos: createVector(random(width), random(height)),
      vel: p5.Vector.random2D().mult(0.5)
    });
  }

  strokeWeight(1);
}

function draw() {
  background(0, 10);
  blendMode(SCREEN);

  for (let p of particles) {

    // --- fractal noise for richer turbulence ---
    let n = fbm(p.pos.x * noiseScale, p.pos.y * noiseScale);
    let angle = TAU * n;

    // Color depends on angle
    stroke(map(angle, 0, TAU, 0, 360), 80, 100, 40);

    // Draw particle
    point(p.pos.x, p.pos.y);

    // motion
    let dir = createVector(cos(angle), sin(angle));
    p.vel.lerp(dir, 0.1);  // blend direction slowly
    p.pos.add(p.vel);

    wrap(p.pos);
  }
}

// --- Fractal noise for more interesting flow ---
function fbm(x, y) {
  let total = 0;
  let freq = 1;
  let amp = 1;

  for (let i = 0; i < 4; i++) {
    total += noise(x * freq, y * freq) * amp;
    freq *= 2;
    amp *= 0.5;
  }
  return total;
}

// --- Wrap around screen ---
function wrap(v) {
  if (v.x < 0) v.x = width;
  if (v.x > width) v.x = 0;
  if (v.y < 0) v.y = height;
  if (v.y > height) v.y = 0;
}

// --- Mouse reseeds the noise ---
function mouseReleased() {
  noiseSeed(millis());
}
