let player;
let bgImg;

function setup() {
  createCanvas(800, 600);
  player = new Player();
  textFont("Patrick Hand");
}
function preload() {
  bgImg = loadImage("assets/worldbackground.png"); // your background image
  for (let lvl of levels) {
    levelBackgrounds.push(loadImage(lvl.bgImg));
  }
}

function draw() {
  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "characterSelect") {
    drawCharacterSelect();
  } else if (gameState === "world") {
    drawWorld();
    player.move();
    player.display();
    checkBuildingEntry(player);
    fill(0);
    textSize(16);
    textAlign(LEFT, TOP);
    text(`X: ${Math.floor(player.x)}  Y: ${Math.floor(player.y)}`, 10, 10);

    // Show Press ENTER if near building
    if (player.nearBuilding) {
      fill(0);
      textAlign(CENTER);
      textSize(18);
      text("Press ENTER", width / 2, height - 40);
    }
  } else if (gameState === "store") {
    drawStore();
  }
}

function keyPressed() {
  // Start screen
  if (gameState === "start" && key === " ") {
    gameState = "characterSelect";
  }
  // Character select
  else if (gameState === "characterSelect") {
    if (key === "1") {
      selectedCharacter = "boy";
      player.setCharacter("boy");
      gameState = "world";
    }
    if (key === "2") {
      selectedCharacter = "girl";
      player.setCharacter("girl");
      gameState = "world";
    }
    if (key === "3") {
      selectedCharacter = "unisex";
      player.setCharacter("unisex");
      gameState = "world";
    }
  }
  // World: enter building
  else if (gameState === "world" && keyCode === ENTER) {
    if (player.nearBuilding) {
      currentLevel = buildings.indexOf(player.nearBuilding);
      startStoreLevel();
      gameState = "store";
    }
  }
}
