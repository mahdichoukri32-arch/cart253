/**
 * free-DOM
 * Mariam-Choukri Mahdi
 *
 * How far can you guide without dictate ?
 */

"use strict";

/** Text to display for the title and ending */
let titleString = "free-Dom Demo";
let keptString = "You held on for too long";
let freeString = "You let go.";

//We start by the title
let state = "title";

//Tension

let tension = 0;

/** Your steed */

let creature = {
  //Head
  x: 65,
  y: 450,
  size: 80,
  canMove: true,
  lerp: 0.1,
  independent: false,
  velocity: 4,

  //Tails
  x: 60,
  y: 450,
  size: 60,
  canMove: true,

  x: 55,
  y: 450,
  size: 40,
  canMove: true,
};

/** Your harness */

let rope = {
  x: 0,
  y: 0,
};

/**
 * Create a Canvas
 */
function setup() {
  createCanvas(900, 500);

  //Text settings
  textSize(32);
  textAlign(CENTER, CENTER);
}

function draw() {
  //Check the state and call the appropriate function
  if (state === "title") {
    titlePresentation();
  } else if (state === "gameplay") {
    gameplay();
  } else if (state === "kept") {
    kept();
  } else if (state === "free") {
    free();
  }
}

function titlePresentation() {
  background("#D8BFD8");

  /* The position of our creature -> turn to start button*/
  push();
  fill(255);
  noStroke();
  textSize(32);
  circle(65, 450, 80);

  /* The text*/

  fill("#D8BFD8");
  text("start", 65, 450 - 0);
  pop();

  push();
  fill("#ffff");
  text(titleString, width / 2, height / 2);
  pop();

  push();
  fill(255);
  textSize(20);
  text("Level 4", width / 2, height / 2 + 40);
  pop();

  push();
  fill("#ae3ab6");
  textSize(16);
  text("Your creature is no longer the same.", width / 2, height / 2 + 90);
  text(
    "Hold down your mourse button to kept control, or release it to let the creature follow its own path.",
    width / 2,
    height / 2 + 120,
  );
  pop();

  push();
  fill("#4B0082");
  textSize(18);
  stroke();
  strokeWeight(BOLD);
  text("The choice is yours", width / 2, height / 2 + 180);
  pop();
}

/**
 * We will start drawing a circle (our creature) who is guide by us with our mouse (string). The creature will face obstacles.
 */
function gameplay() {
  background("#DDA0DD");

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();
  if (mouseIsPressed === true) {
    drawRope();
  }
  drawCreature();
}

// The creature move along the rope

function moveCreature() {
  if (mouseIsPressed === true) {
    tension += 1;
    creature.x = lerp(creature.x, rope.x, creature.lerp);
    creature.y = lerp(creature.y, rope.y, creature.lerp);
    if (tension < 100) {
      creature.x += random(-1, 1);
      creature.y += random(-1, 1);
    } else if (tension < 200) {
      creature.x += random(-3, 3);
      creature.y += random(-3, 3);
    } else {
      creature.x += random(-6, 6);
      creature.y += random(-6, 6);
    }
  } else {
    creature.x += creature.velocity;
    tension -= 1;
  }
  tension = constrain(tension, 0, 300);
  if (tension === 300) {
    state = "kept";
  } else if (mouseIsPressed === false) {
    if (creature.x >= width + creature.size / 2) {
      state = "free";
    }
  }
}

/** Our creature get guide by you */

// The creature

function drawCreature() {
  push();
  fill("#fae4ff");
  noStroke();
  circle(creature.x, creature.y, creature.size);
  pop();
}

//The rope that guide the creature

function drawRope() {
  push();
  stroke("#FF00FF");
  strokeWeight(2);
  line(creature.x, creature.y, rope.x, rope.y);
  pop();
}

function kept() {
  background("#800080");
  push();
  fill("#ffff");
  text(keptString, width / 2, height / 2);
  pop();

  push();
  fill(255);
  textSize(20);
  text("Not everyone needs to be controlled.", width / 2, height / 2 + 40);
  pop();
}

function free() {
  background("#ff00ff");
  push();
  fill("#ffff");
  text(freeString, width / 2, height / 2);
  pop();

  push();
  fill(255);
  textSize(20);
  text(
    "Sometimes, letting go is the best way to care.",
    width / 2,
    height / 2 + 40,
  );
  pop();
}

function resetGame() {
  push();
  fill(255);
  noStroke();
  circle(65, 450, 100);
  pop();

  /*Creature initial position*/
  creature.x = 65;
  creature.y = 450;
  creature.independent = false;
  creature.lerp = 0.1;
  tension = 0;

  /** Title apppartion  */
  state = "title";
}

function mousePressed() {
  if (state === "title") {
    let d = dist(creature.x, creature.y, mouseX, mouseY);

    if (d < 30) {
      state = "gameplay";
    }
  } else if (state === "kept" || state === "win") {
    resetGame();
  }
}
