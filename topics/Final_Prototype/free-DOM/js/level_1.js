/**
 * free-DOM — Level 1
 * Mariam-Choukri Mahdi
 *
 * How far can you guide without dictating?
 *
 * The player is responsible for a little creature and must
 * guide it through moving obstacles using the mouse as a rope.
 * This first level introduces the relationship between the
 * player and the creature through guidance and protection.
 *
 * Controls:
 * - Click on the start button to begin.
 * - Move the mouse to guide the creature.
 * - Click on the Game Over screen to restart.
 * - Click on the victory screen to access Level 2.
 *
 */
"use strict";

// The score represents the player's progress through the level.

let score = 0;

// Text displayed on the different screens.
let titleString = "free-DOM";
let endingString = "Game Over";
let winString = "You Win!";

// Stores the background image representing the creature's natural environment
let groundImage;

// Stores the custom font used for the game's screens.
let gameFonts;

// The game starts with the title screen.
let state = "title";

// An array to store the different obstacles.

let obstacles = [];

// Stores the individual body segments of the caterpillar.
// Each segment has its own position to allow flexible movement.

let bodySegments = [];

// Colour palette inspired by a caterpillar plush toy.
// Each colour corresponds to a different body segment.

let creature = {
  // Position
  x: 55,
  y: 450,

  //Colors
  colors: ["#8BA65E", "#D52D32", "#F4B0A5", "#F9DF85", "#A1B96E"],

  // Dimensions of the caterpillar's body.
  // Spacing defines the target distance along the x-axis,
  // While maxSpacing prevents the segments from moving too far apart.

  size: 40,
  segments: 5,
  spacing: 15,
  maxSpacing: 25,

  // Movement

  canMove: true,
};

// The rope connects the creature to the player's mouse.

let rope = {
  x: 0,
  y: 0,
};

/**
 * Creates the canvas, generates the initial obstacles,
 * initializes the caterpillar's body segments,
 * loads the visual assets, and defines the text settings.
 */
async function setup() {
  createCanvas(900, 500);

  // Create five obstacles using a loop instead of defining each obstacle individually.
  for (let i = 0; i < 5; i++) {
    let obstacle = createObstacle();

    // Leave enough space between the initial obstacles
    // for the player to move the creature.

    obstacle.x = 300 + i * 350;
    obstacles.push(obstacle);
  }

  // Initialize each body segment with its own position.
  // The segments are initially placed behind the creature's head.

  for (let i = 0; i < creature.segments; i++) {
    let segments = {
      x: creature.x - i * creature.spacing,
      y: creature.y,
    };

    bodySegments.push(segments);
  }

  // Load the background image to create a natural environment
  // for the caterpillar.

  groundImage = await loadImage("./assets/images/background_image.jpg");

  // Load a handwritten font to reinforce the playful
  // and childlike visual identity of the game.

  gameFonts = await loadFont(
    "./assets/fonts/Schoolbell/Schoolbell-Regular.ttf",
  );

  //Text settings
  textSize(32);
  textAlign(CENTER, CENTER);
}

/**
 * Creates an obstacle with a random position.
 * The obstacles represent the dangers from which
 * the player needs to protect the creature.
 */
function createObstacle() {
  let obstacle = {
    // Colours and outline

    stroke: "#6e6971",
    strokeWeight: 5,
    color: "#565358",

    // Position

    x: random(300, width),
    y: random(0, height - 200),

    // Dimensions

    width: 50,
    height: 200,

    // Velocity

    velocity: -3,
  };

  // Randomly change the orientation of the obstacle
  // to create different challenges for the player.

  if (random() < 0.5) {
    obstacle.width = 200;
    obstacle.height = 50;
    obstacle.y = random(0, height - obstacle.height);
  }
  return obstacle;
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
  } else if (state === "ending") {
    ending();
  } else if (state === "win") {
    win();
  }
}

/**
 * Introduces the game and explains how the player
 * can interact with the creature.
 */

function titlePresentation() {
  background("#FFF8DC");
  textFont(gameFonts);

  // The creature's initial position is used
  // to represent the start button.

  push();
  fill("#BDB76B");
  noStroke();
  textSize(32);
  circle(65, 450, 80);

  // Start button text
  fill("#FFF8DC");
  text("start", 65, 450 - 0);
  pop();

  // Title of the game

  push();
  fill("#556B2F");
  textSize(80);
  text(titleString, width / 2, height / 2 - 90);
  pop();

  // Level number

  push();
  fill("#556B2F");
  textSize(40);
  text("Level 1", width / 2, height / 2 + 10);
  pop();

  // Instructions to help the player understand
  // their responsibility toward the creature.

  push();
  fill("#BDB76B");
  textSize(20);
  text(
    "You are responsible for a little creature.",
    width / 2,
    height / 2 + 90,
  );
  text(
    "Use your mouse as a rope to guide it and protect it from obstacles",
    width / 2,
    height / 2 + 120,
  );
  pop();
}

/**
 * The player guides the creature through moving obstacles.
 * This function updates the movement, checks for collisions,
 * and displays the player's progress.
 */

function gameplay() {
  // Display the natural environment behind the game elements.

  image(groundImage, 0, 0, 900, 500);

  // Connect the rope to the mouse while keeping
  // its position within the canvas.

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();

  // Use a loop to move and draw every obstacle in the array.

  for (let obstacle of obstacles) {
    moveObstacle(obstacle);
    drawObstacle(obstacle);

    // The game ends if the creature touches an obstacle.

    if (checkCollision(obstacle) === true) {
      state = "ending";
    }
  }

  // // Display the rope, the caterpillar's animated body and its facial features.

  drawRope();
  drawCreature();
  drawFace();

  // Display the player's progress.

  drawProgressBar();
  drawScore();
}

/**
 * Moves the creature toward the rope.
 * The creature depends entirely on the player's guidance
 * during this first level.
 */

function moveCreature() {
  // Use lerp() to create a smooth movement instead of
  // making the creature follow the mouse instantly.

  if (creature.canMove === true) {
    creature.x = lerp(creature.x, rope.x, 0.1);
    creature.y = lerp(creature.y, rope.y, 0.1);
  }
}

/**
 * Moves an obstacle from right to left.
 * When it leaves the canvas, it is repositioned on the right
 * to create a continuous flow of obstacles.
 */

function moveObstacle(obstacle) {
  if (creature.canMove === true) {
    obstacle.x += obstacle.velocity;

    // Wait until the entire obstacle has left the canvas
    // before updating the score and repositioning it.

    if (obstacle.x <= -obstacle.width) {
      // Increase the score until it reaches its maximum.
      // The next completed obstacle triggers the victory screen.
      if (score < 15) {
        score += 1;
      } else {
        state = "win";
      }

      // Start looking for the rightmost obstacle
      // from the right edge of the canvas.
      let rightEdge = width;

      // Compare the right edge of every obstacle
      // to avoid overlapping them when they reappear.

      for (let otherObstacle of obstacles) {
        if (otherObstacle.x + otherObstacle.width > rightEdge) {
          rightEdge = otherObstacle.x + otherObstacle.width;
        }
      }

      // Add a random distance between obstacles
      // to make their arrival less predictable.

      obstacle.x = rightEdge + random(150, 250);

      // Change the vertical position to create a new challenge.

      obstacle.y = random(0, height - obstacle.height);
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
 * The rope visually represents the player's guidance
 * and control over the creature.
 */

function drawRope() {
  push();
  stroke("#F5E6B8");
  strokeWeight(2);
  line(creature.x, creature.y, rope.x, rope.y);
  pop();
}

/**
 * Draws obstacles with rounded corners and a grey outline
 * to suggest rocks within the creature's natural environment.
 * Their original dimensions are preserved for collision detection.
 */

function drawObstacle(obstacle) {
  push();
  stroke(obstacle.stroke);
  strokeWeight(obstacle.strokeWeight);
  fill(obstacle.color);
  rect(obstacle.x, obstacle.y, obstacle.width, obstacle.height, 8);
  pop();
}

/**
 * Displays a progress bar to help the player understand
 * how close they are to completing the level.
 */

function drawProgressBar() {
  // Convert the score into a value between 0 and 1.

  let progress = constrain(score / 15, 0, 1);

  // Background of the progress bar

  push();
  fill("#DCE6BC");
  noStroke();
  rect(30, 45, 300, 15);
  pop();

  // The filled part grows as the score increases.

  push();
  fill("#556B2F");
  noStroke();
  rect(30, 45, 300 * progress, 15);
  pop();
}

/**
 * Displays the current score in the upper-right corner
 * of the canvas.
 */

function drawScore() {
  push();
  fill("#008000");
  stroke("#ffffff");
  strokeWeight(2);
  textSize(15);
  textAlign(RIGHT, CENTER);
  text("Score: " + score, 870, 52.5);
  pop();
}

/**
 * Detects a collision by comparing the boundaries
 * around the creature with the edges of an obstacle.
 */

function checkCollision(obstacle) {
  // Use the radius to estimate the creature's boundaries.

  let radius = creature.size / 2;

  // Check whether the horizontal and vertical boundaries
  // of the creature overlap those of the obstacle.

  if (
    creature.x + radius >= obstacle.x &&
    creature.x - radius <= obstacle.x + obstacle.width &&
    creature.y + radius >= obstacle.y &&
    creature.y - radius <= obstacle.y + obstacle.height
  ) {
    return true;
  }
}

/**
 * Displays the Game Over screen when the player
 * fails to protect the creature from an obstacle.
 */

function ending() {
  background("#CD5C5C");
  textFont(gameFonts);
  push();
  textSize(100);
  fill("#800000");
  text(endingString, width / 2, height / 2 - 50);
  pop();

  // Button to restart the game.

  push();
  fill("#800000");
  noStroke();
  circle(450, 380, 100);
  pop();

  // Next level text

  push();
  fill("#CD5C5C");
  textSize(25);
  text("RESTART", 450, 380);
  pop();
}

/**
 * Displays the victory screen and introduces
 * the next level of the game.
 */

function win() {
  background("#8FBC8B");
  textFont(gameFonts);
  push();
  fill("#556B2F");
  textSize(100);
  text(winString, width / 2, height / 2 - 50);
  pop();

  // Button to represent access to Level 2.

  push();
  fill("#FFF8DC");
  noStroke();
  circle(450, 380, 100);
  pop();

  // Next level text

  push();
  fill("#556B2F");
  textSize(32);
  text("level 2", 450, 380);
  pop();
}

/**
 * Resets the game after a collision so the player
 * can start the level again.
 */

function resetGame() {
  // Draw the start button.

  push();
  fill(255);
  noStroke();
  circle(65, 450, 100);
  pop();

  // Restore the creature's initial position.
  creature.x = 65;
  creature.y = 450;

  // Reset the player's progress.

  score = 0;

  // Empty the array to remove the previous obstacles.

  obstacles = [];

  // Generate five new obstacles for the next attempt.

  for (let i = 0; i < 5; i++) {
    let obstacle = createObstacle();
    obstacle.x = 300 + i * 350;
    obstacles.push(obstacle);
  }

  // Return to the title screen.
  state = "title";
}

/**
 * Allows the player to start, restart, or access
 * the next level through mouse interactions.
 */

function mousePressed() {
  if (state === "title") {
    // Check the distance between the mouse
    // and the creature's initial position.
    let d = dist(creature.x, creature.y, mouseX, mouseY);
    // Start the game when the player clicks near the creature.

    if (d < 30) {
      state = "gameplay";
    }
  } else if (state === "ending") {
    // Allow the player to try again after losing.

    resetGame();
  } else if (state === "win") {
    // Open the next level.
    window.open("LEVEL_2.html");
  }
}
