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
let titleString = "free-Dom";
let keptString = "You held on for too long.";
let freeString = "You let go!";

//We start by the title
let state = "title";

// Stores the background image representing
// the creature's natural environment.
let groundImage;

// Images representing the consequences of the player's final choice.
let butterflyImage;
let deadCaterpillarImage;

// Stores the custom font used for the game's screens.
let gameFonts;

// Stores the individual body segments of the caterpillar.
// Each segment has its own position to allow flexible movement.
let bodySegments = [];

// Measures the tension accumulated while holding the creature.

let tension = 0;

// The little creature that the player is responsible for.

let creature = {
  //Position
  x: 55,
  y: 450,

  // Colour palette inspired by a caterpillar plush toy.
  colors: ["#8BA65E", "#D52D32", "#F4B0A5", "#F9DF85", "#A1B96E"],

  //Dimensions
  size: 40,
  segments: 5,
  spacing: 15,
  maxSpacing: 25,

  // Movement
  canMove: true,
  lerp: 0.1,
  independent: false,
  velocity: 6,
};

// The rope connects the creature to the player's mouse.

let rope = {
  x: 0,
  y: 0,
};

/**
 * Creates the canvas and defines the default text settings.
 */

async function setup() {
  createCanvas(900, 500);

  // The segments are initially placed behind the head.
  for (let i = 0; i < creature.segments; i++) {
    let segments = {
      x: creature.x - i * creature.spacing,
      y: creature.y,
    };

    bodySegments.push(segments);
  }

  // Load the background image.
  groundImage = await loadImage("./assets/images/background_image.jpg");

  // Load the images used for the two possible endings.
  butterflyImage = await loadImage("./assets/images/butterfly.png");

  deadCaterpillarImage = await loadImage(
    "./assets/images/dead_caterpillar.png",
  );

  // Load the custom handwritten font.
  gameFonts = await loadFont(
    "./assets/fonts/Schoolbell/Schoolbell-Regular.ttf",
  );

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
  background("#FFF8DC");
  textFont(gameFonts);

  // The creature's initial position is used
  // to represent the start button.

  /* Start button*/
  push();
  fill("#BDB76B");
  noStroke();
  textSize(32);
  circle(65, 450, 80);

  // Title of the game

  fill("#FFF8DC");
  text("start", 65, 450 - 0);
  pop();

  push();
  fill("#556B2F");
  textSize(80);
  text(titleString, width / 2, height / 2 - 90);
  pop();

  // Level number

  push();
  fill("#556B2F");
  textSize(40);
  text("Level 4", width / 2, height / 2 + 10);
  pop();

  // Instructions to help the player understand
  // their responsibility toward the creature.

  push();
  fill("#BDB76B");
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
  fill("#37451f");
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
  // Display the natural environment behind the game elements.

  image(groundImage, 0, 0, 900, 500);

  // Keep the rope within the canvas boundaries.

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();

  // Hide the rope when the mouse is released to visually to represent the creature's freedom.

  if (mouseIsPressed === true) {
    drawRope();
  }
  // Display the rope, the caterpillar's body and its face.
  drawCreature();
  drawFace();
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
 * Draws the creature as a colourful caterpillar.
 * Each body segment follows the previous one with a slight delay,
 * creating a flexible and more organic movement.
 * The distance between segments is limited to keep
 * the caterpillar's body visually connected.
 */

function drawCreature() {
  push();

  noStroke();

  // Connect the first body segment to the creature's position.
  // This segment represents the head controlled by the player.

  bodySegments[0].x = creature.x;
  bodySegments[0].y = creature.y;

  // Start from the second segment because the first one
  // already follows the creature's position.

  for (let i = 1; i < bodySegments.length; i++) {
    // Gradually move each segment toward the previous one.
    // The interpolation creates a delay in the body's movement
    // instead of making every segment move simultaneously.

    bodySegments[i].x = lerp(
      bodySegments[i].x,
      bodySegments[i - 1].x - creature.spacing,
      0.2,
    );

    bodySegments[i].y = lerp(bodySegments[i].y, bodySegments[i - 1].y, 0.2);

    // Measure the distance between the current segment
    // and the previous one.

    let distance = dist(
      bodySegments[i].x,
      bodySegments[i].y,
      bodySegments[i - 1].x,
      bodySegments[i - 1].y,
    );

    // Prevent the body segments from separating too much
    // when the creature moves quickly.

    if (distance > creature.maxSpacing) {
      // Calculate how much the current segment needs to move
      // toward the previous one to respect the maximum spacing.

      let correction = (distance - creature.maxSpacing) / distance;
      bodySegments[i].x = lerp(
        bodySegments[i].x,
        bodySegments[i - 1].x,
        correction,
      );

      bodySegments[i].y = lerp(
        bodySegments[i].y,
        bodySegments[i - 1].y,
        correction,
      );
    }
  }

  // Draw the body segments in reverse order so that
  // the head appears in front of the rest of the body.

  for (let i = bodySegments.length - 1; i >= 0; i--) {
    // Assign a different colour to each body segment.

    fill(creature.colors[i]);

    circle(
      bodySegments[i].x, // Horizontal position
      bodySegments[i].y, // Vertical position
      creature.size - i * 4, // Gradually decrease the segment size
    );
  }

  pop();
}

/**
 * Draws the caterpillar's facial features using simple shapes.
 * All features are positioned relative to the creature's head
 * so that the face follows its movements.
 * The friendly expression encourages the player
 * to develop an emotional connection with the creature.
 */

function drawFace() {
  push();

  // Face

  fill("#F9DF85");

  noStroke();

  arc(creature.x, creature.y, creature.size, creature.size, 0, PI, CHORD);

  // Right eye
  fill("#DDB347");
  ellipse(creature.x + 8, creature.y - 6, 8, 11);

  fill("#29251D");
  ellipse(creature.x + 8, creature.y - 6, 5, 8);

  fill(255);
  circle(creature.x + 7, creature.y - 8, 2);
  circle(creature.x + 9, creature.y - 4, 1);

  // Left eye
  fill("#DDB347");
  ellipse(creature.x - 8, creature.y - 6, 8, 11);

  fill("#29251D");
  ellipse(creature.x - 8, creature.y - 6, 5, 8);

  fill(255);
  circle(creature.x - 9, creature.y - 8, 2);
  circle(creature.x - 7, creature.y - 4, 1);

  // Nose
  noStroke();
  fill("#D52D32");
  circle(creature.x, creature.y + 5, 6);

  // Smile
  noFill();
  stroke("#A34B39");
  strokeWeight(1);

  arc(creature.x, creature.y + 10, 12, 8, 0, PI);

  // Antennae
  stroke("#8BA65E");
  strokeWeight(3);

  line(creature.x - 6, creature.y - 13, creature.x - 10, creature.y - 22);

  line(creature.x + 6, creature.y - 13, creature.x + 10, creature.y - 22);

  noStroke();
  fill("#8BA65E");

  ellipse(creature.x - 11, creature.y - 23, 8, 5);
  ellipse(creature.x + 11, creature.y - 23, 8, 5);

  pop();
}

/**
 * Draws the rope connecting the creature to the player.
 * The rope represents the player's guidance and control.
 */

function drawRope() {
  push();
  stroke("#F5E6B8");
  strokeWeight(2);
  line(creature.x, creature.y, rope.x, rope.y);
  pop();
}

/**
 * Displays the consequences of excessive control.
 */

function kept() {
  background("#763535");
  image(deadCaterpillarImage, 250, 240, 400, 280);

  push();
  textSize(65);
  fill("#e16666");
  text(keptString, width / 2, height / 2 - 25);
  pop();

  // Invite the player to reflect on the consequences
  // of excessive control.

  push();
  fill("#311616");
  textSize(20);
  text("Not everyone needs to be controlled.", width / 2, height / 2 + 70);
  pop();
}

/**
 * Displays the ending where the creature gains its freedom.
 */

function free() {
  background("#aadfa5");
  image(butterflyImage, 325, 50, 250, 191, 243, 326, 716, 548);

  push();
  textSize(65);
  fill("#fdfffd");
  text(freeString, width / 2, height / 2 + 30);
  pop();

  // Present letting go as an alternative form of care.

  push();
  fill("#6c9169");
  textSize(20);
  text(
    "Sometimes, letting go is the best way to care.",
    width / 2,
    height / 2 + 110,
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
