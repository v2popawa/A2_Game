let words = [];
let arranged = [];
let timer = 20;
let intrusiveSystem;

function startStoreLevel() {
  let correctSentence = levels[currentLevel].sentence.split(" ");

  // Add confusing words
  let distractors = [
    "maybe",
    "oops",
    "forgot",
    "quickly",
    "sorry",
    "uh",
    "actually",
    "wait",
  ];

  // Mix correct words + distractors
  let mixed = correctSentence.concat(shuffle(distractors).slice(0, 4));

  words = [];

  // Create floating word objects
  for (let w of shuffle(mixed)) {
    words.push({
      text: w,
      x: random(100, width - 100),
      y: random(150, height - 150),
      vx: random(-2, 2),
      vy: random(-2, 2),
    });
  }

  arranged = [];
  timer = 20;

  intrusiveSystem = new IntrusiveSystem(levels[currentLevel].intrusiveRate);
}

function drawStore() {
  background("#fff3e6");

  // TIMER
  fill(0);
  textSize(20);
  textAlign(LEFT);
  text("Time: " + timer, 20, 30);

  if (frameCount % 60 === 0 && timer > 0) {
    timer--;
  }

  if (timer <= 0) {
    gameState = "fail";
    return;
  }

  // UPDATE & DRAW FLOATING WORDS
  for (let w of words) {
    // Move
    w.x += w.vx;
    w.y += w.vy;

    // Bounce off walls
    if (w.x < 50 || w.x > width - 50) w.vx *= -1;
    if (w.y < 100 || w.y > height - 100) w.vy *= -1;

    // Draw word box
    fill("#d0f4ff");
    rect(w.x - 40, w.y - 20, 80, 40, 8);

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(14);
    text(w.text, w.x, w.y);
  }

  // DRAW ARRANGED SENTENCE AREA
  fill("#baffc9");
  rect(50, height - 100, width - 100, 60, 10);

  fill(0);
  textAlign(LEFT, CENTER);
  textSize(16);

  let sentenceString = arranged.join(" ");
  text(sentenceString, 60, height - 70);

  // CHECK WIN CONDITION
  if (arranged.join(" ") === levels[currentLevel].sentence) {
    gameState = "world";
  }

  intrusiveSystem.update();
  intrusiveSystem.display();
}

function mousePressed() {
  if (gameState === "store") {
    for (let i = words.length - 1; i >= 0; i--) {
      let w = words[i];

      if (
        mouseX > w.x - 40 &&
        mouseX < w.x + 40 &&
        mouseY > w.y - 20 &&
        mouseY < w.y + 20
      ) {
        arranged.push(w.text);
        words.splice(i, 1);
        break;
      }
    }

    if (intrusiveSystem) {
      intrusiveSystem.handleClick(mouseX, mouseY);
    }
  }

  // WORLD CLICK
  if (gameState === "world") {
    for (let i = 0; i < buildings.length; i++) {
      let b = buildings[i];

      if (
        mouseX > b.x - 10 &&
        mouseX < b.x + b.w + 10 &&
        mouseY > b.y - 40 &&
        mouseY < b.y + b.h
      ) {
        currentLevel = i;
        startStoreLevel();
        gameState = "store";
        return;
      }
    }
  }
}
