/**
 * free-DOM — Level 4
 * Mariam-Choukri Mahdi
 *
 * The obstacles are gone. The player must choose
 * between maintaining control and letting the creature
 * follow its own path.
 */

"use strict";

/** Text to display for the title and ending */
let titleString = "free-Dom Demo";
let keptString = "You held on for too long";
let freeString = "You let go.";

//We start by the title
let state = "title";

// Measures the tension accumulated while holding the creature.

let tension = 0;

// The little creature that the player is responsible for.

let creature = {
  //Position
  x: 55,
  y: 450,

  // Dimensions
  size: 40,
  // Movement
  canMove: true,
  lerp: 0.1,
  independent: false,
  velocity: 4,
};

// The rope connects the creature to the player's mouse.

let rope = {
  x: 0,
  y: 0,
};

/**
 * Creates the canvas and defines the default text settings.
 */

function setup() {
  createCanvas(900, 500);

  //Text settings
  textSize(32);
  textAlign(CENTER, CENTER);
}

/**
 * Displays the appropriate screen depending on
 * the current state of the game.
 */

function draw() {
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

/**
 * Displays the title, level number, and start button.
 */

function titlePresentation() {
  background("#D8BFD8");

  // The creature's initial position is used
  // to represent the start button.

  /* Start button*/
  push();
  fill(255);
  noStroke();
  textSize(32);
  circle(65, 450, 80);

  // Title of the game

  fill("#D8BFD8");
  text("start", 65, 450 - 0);
  pop();

  push();
  fill("#ffff");
  text(titleString, width / 2, height / 2);
  pop();

  // Level number

  push();
  fill(255);
  textSize(20);
  text("Level 4", width / 2, height / 2 + 40);
  pop();

  // Instructions to help the player understand
  // their responsibility toward the creature.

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

  // Emphasize the player's responsibility for the final choice.

  push();
  fill("#4B0082");
  textSize(18);
  stroke();
  strokeWeight(BOLD);
  text("The choice is yours", width / 2, height / 2 + 180);
  pop();
}

/**
 * Updates the creature without obstacles.
 * The rope is only visible while the player holds it.
 */
function gameplay() {
  background("#DDA0DD");

  // Keep the rope within the canvas boundaries.

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();

  // Hide the rope when the mouse is released to visually
  // represent the creature's freedom.

  if (mouseIsPressed === true) {
    drawRope();
  }
  drawCreature();
}

/**
 * Increases the creature's resistance when held
 * and allows independent movement when released.
 */

function moveCreature() {
  // Tension increases while the player maintains control.
  if (mouseIsPressed === true) {
    tension += 1;

    // Maintain the connection between the creature and
    // the player while the mouse button is held.

    creature.x = lerp(creature.x, rope.x, creature.lerp);
    creature.y = lerp(creature.y, rope.y, creature.lerp);

    // Divide the tension into three stages of resistance.
    // The increasingly intense shaking communicates
    // the creature's discomfort with being controlled.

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
    // Reduce the tension when the player stops controlling
    // the creature.

    // Releasing the mouse allows the creature
    // to follow its own path.

    creature.x += creature.velocity;
    tension -= 1;
  }

  // Prevent tension from becoming negative or exceeding
  // the maximum resistance threshold.

  tension = constrain(tension, 0, 300);

  // Excessive control triggers the ending where
  // the player has held on for too long.

  if (tension === 300) {
    state = "kept";
  } else if (mouseIsPressed === false) {
    // Wait until the creature has completely left the canvas
    // before displaying the freedom ending.

    if (creature.x >= width + creature.size / 2) {
      state = "free";
    }
  }
}

/**
 * Draws the little creature as a circle.
 */

function drawCreature() {
  push();
  fill("#fae4ff");
  noStroke();
  circle(creature.x, creature.y, creature.size);
  pop();
}

/**
 * Draws the rope connecting the creature to the player.
 * The rope represents the player's guidance and control.
 */

function drawRope() {
  push();
  stroke("#FF00FF");
  strokeWeight(2);
  line(creature.x, creature.y, rope.x, rope.y);
  pop();
}

/**
 * Displays the consequences of excessive control.
 */

function kept() {
  background("#800080");
  push();
  fill("#ffff");
  text(keptString, width / 2, height / 2);
  pop();

  // Invite the player to reflect on the consequences
  // of excessive control.

  push();
  fill(255);
  textSize(20);
  text("Not everyone needs to be controlled.", width / 2, height / 2 + 40);
  pop();
}

/**
 * Displays the ending where the creature gains its freedom.
 */

function free() {
  background("#ff00ff");
  push();
  fill("#ffff");
  text(freeString, width / 2, height / 2);
  pop();

  // Present letting go as an alternative form of care.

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

/**
 * Restores the initial game settings to restart the level.
 */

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

  // Restore the initial responsiveness of the creature.

  creature.lerp = 0.1;

  // Remove the tension accumulated during the previous attempt.

  tension = 0;

  /** Title apppartion  */
  state = "title";
}

/**
 * Handles mouse interactions depending on the game state.
 */

function mousePressed() {
  if (state === "title") {
    // Measure the distance between the mouse and the creature.

    let d = dist(creature.x, creature.y, mouseX, mouseY);

    if (d < 30) {
      state = "gameplay";
    }
    // Allow another attempt after the excessive control ending.
  } else if (state === "kept" || state === "win") {
    resetGame();
  }
}
