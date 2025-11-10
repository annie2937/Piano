let osc, fft;
let piano = 0;

function setup() {
  createCanvas(640, 380);

  osc = new p5.Oscillator();
  osc.amp(0);
  osc.start();
  fft = new p5.FFT();
}

function draw() {
  background(220);

  stroke(0);
  for (let i = 0; i < 8; i++) {
    let x = i * 80;

    if (
      mouseIsPressed &&
      !isOnBlackKey(mouseX, mouseY) &&  
      mouseX > x && mouseX < x + 80 &&
      mouseY > 0 && mouseY < 300
    ) {
      fill(200);
    } else {
      fill(255); 
    }

    rect(x, 0, 80, 300);
  }

  fill(0);
  textSize(16);
  textAlign(CENTER, CENTER);
  let whiteNames = ["도", "레", "미", "파", "솔", "라", "시", "도"];
  for (let i = 0; i < 8; i++) {
    text(whiteNames[i], i * 80 + 40, 280);
  }

  let bw = 50;
  let bh = 180;

  noStroke();
  blackKey(55, 0, bw, bh);
  blackKey(135, 0, bw, bh);
  blackKey(295, 0, bw, bh);
  blackKey(375, 0, bw, bh);
  blackKey(455, 0, bw, bh);

  if (mouseIsPressed === true) {
    let pressed = false;

    if (mouseY >= 0 && mouseY <= bh) {
      if (mouseX > 55 && mouseX < 105) {
        piano = 277.1826;
        noteName("도#");
        pressed = true;
      } else if (mouseX > 135 && mouseX < 185) {
        piano = 311.1270;
        noteName("레#");
        pressed = true;
      } else if (mouseX > 295 && mouseX < 345) {
        piano = 369.9944;
        noteName("파#");
        pressed = true;
      } else if (mouseX > 375 && mouseX < 425) {
        piano = 415.3047;
        noteName("솔#");
        pressed = true;
      } else if (mouseX > 455 && mouseX < 505) {
        piano = 466.1638;
        noteName("라#");
        pressed = true;
      } else {
        pressed = checkWhiteKeys();
      }
    } else {
      pressed = checkWhiteKeys();
    }

    if (pressed) {
      osc.freq(piano);
      startSound();
    } else {
      osc.amp(0, 0.1);
    }
  }
}

function checkWhiteKeys() {
  if (mouseY < 0 || mouseY > 300) return false;
  if (isOnBlackKey(mouseX, mouseY)) return false;

  if (mouseX > 0 && mouseX < 80) {
    piano = 261.6256;
    noteName("도");
    return true;
  } else if (mouseX > 80 && mouseX < 160) {
    piano = 293.6648;
    noteName("레");
    return true;
  } else if (mouseX > 160 && mouseX < 240) {
    piano = 329.6276;
    noteName("미");
    return true;
  } else if (mouseX > 240 && mouseX < 320) {
    piano = 349.2282;
    noteName("파");
    return true;
  } else if (mouseX > 320 && mouseX < 400) {
    piano = 391.9954;
    noteName("솔");
    return true;
  } else if (mouseX > 400 && mouseX < 480) {
    piano = 440.0000;
    noteName("라");
    return true;
  } else if (mouseX > 480 && mouseX < 560) {
    piano = 493.8833;
    noteName("시");
    return true;
  } else if (mouseX > 560 && mouseX < 640) {
    piano = 523.2511;
    noteName("도");
    return true;
  }

  return false;
}

function blackKey(x, y, w, h) {
  if (
    mouseIsPressed &&
    mouseX > x && mouseX < x + w &&
    mouseY > y && mouseY < y + h
  ) {
    fill(80);
  } else {
    fill(0);
  }
  rect(x, y, w, h);
}

function isOnBlackKey(mx, my) {
  let bw = 50;
  let bh = 180;
  if (my < 0 || my > bh) return false;

  if (mx > 55 && mx < 105) return true;
  if (mx > 135 && mx < 185) return true;
  if (mx > 295 && mx < 345) return true;
  if (mx > 375 && mx < 425) return true;
  if (mx > 455 && mx < 505) return true;
  return false;
}

function noteName(name) {
  fill(0);
  textSize(15);
  textAlign(LEFT, CENTER);
  text("현재 음: " + name, 20, 340);
}

function startSound() {
  osc.amp(0.5, 0.05);
}

function mouseReleased() {
  osc.amp(0, 0.2);
}
