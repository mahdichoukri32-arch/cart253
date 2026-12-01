/**
 * free-DOM — Level 2
 * Mariam-Choukri Mahdi
 *
 * The creature begins to resist the player's guidance.
 * Its unpredictable movements and larger obstacles
 * make it more difficult to protect.
 */

"use strict";

// The score represents the player's progress through the level.

let score = 0;

// Text displayed on the different screens.

let titleString = "free-Dom Demo";
let endingString = "Game Over";
let winString = "You Win!";

// The game starts with the title screen.
let state = "title";

// An array to store the different obstacles.

let obstacles = [];

// The little creature that the player is responsible for.

let creature = {
  // Posisition
  x: 55,
  y: 450,

  //Dimensions
  size: 40,

  // Movement
  lerp: 0.1,
  canMove: true,
};

// The rope connects the creature to the player's mouse.

let rope = {
  x: 0,
  y: 0,
};

/**
 * Creates the canvas, generates the initial obstacles,
 * and defines the default text settings.
 */
function setup() {
  createCanvas(900, 500);

  // Create five obstacles using a loop instead of
  // defining each obstacle individually.
  for (let i = 0; i < 5; i++) {
    let obstacle = createObstacle();

    // Leave enough space between the initial obstacles
    // for the player to move the creature.
    obstacle.x = 300 + i * 350;
    obstacles.push(obstacle);
  }

  //Text settings
  textSize(32);
  textAlign(CENTER, CENTER);
}

/**
 * Creates obstacles with random dimensions and positions.
 * Larger and faster obstacles make this level more challenging.
 */
function createObstacle() {
  let obstacle = {
    // Colour

    color: "#9932CC",

    // Position

    x: random(300, width),
    y: random(0, height - 200),

    // Dimensions
    // Randomize the dimensions to create more varied
    // and challenging obstacles.

    width: random(100, 200),
    height: random(100, 300),

    // Velocity
    // Increase the obstacle speed compared to Level 1.

    velocity: -4,
  };

  return obstacle;
}

/**
 * Displays the appropriate screen depending on
 * the current state of the game.
 */

function draw() {
  //Check the state and call the appropriate function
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
 * Displays the title, level number, and start button.
 */

function titlePresentation() {
  background("#D8BFD8");

  // The creature's initial position is used
  // to represent the start button.

  push();
  fill(255);
  noStroke();
  textSize(32);
  circle(65, 450, 80);

  // Start button text

  fill("#D8BFD8");
  text("start", 65, 450 - 0);
  pop();

  // Title of the game

  push();
  fill("#ffff");
  text(titleString, width / 2, height / 2);
  pop();

  // Level number

  push();
  fill(255);
  textSize(20);
  text("Level 2", width / 2, height / 2 + 40);
  pop();
}

/**
 * The player continues to protect the creature while
 * dealing with its increasingly unpredictable movements.
 */
function gameplay() {
  background("#DDA0DD");

  // Connect the rope to the mouse while keeping
  // its position within the canvas.

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();

  for (let obstacle of obstacles) {
    moveObstacle(obstacle);
    drawObstacle(obstacle);

    // A collision ends the game because the player
    // has failed to protect the creature.

    if (checkCollision(obstacle) === true) {
      state = "ending";
    }
  }

  // Display the creature and its connection to the player.

  drawRope();
  drawCreature();
  drawProgressBar();
  drawScore();
}

/**
 * Moves the creature toward the rope at a variable rate.
 * Unlike Level 1, the creature begins to resist the player's
 * guidance through unpredictable movements.
 */

function moveCreature() {
  if (creature.canMove === true) {
    // Randomly change the creature's responsiveness.
    // A smaller interpolation value makes the creature
    // respond more slowly to the player's movements.

    if (random(1, 100) < 2) {
      creature.lerp = random(0.002, 0.15);
    }

    // Use the changing interpolation value to make
    // the creature's movement less predictable.

    creature.x = lerp(creature.x, rope.x, creature.lerp);
    creature.y = lerp(creature.y, rope.y, creature.lerp);

    // Small random movements make the creature shake,
    // expressing its resistance to the player's guidance.

    creature.x += random(-1, 1);
    creature.y += random(-1, 1);
  }
}

/**
 * Moves obstacles from right to left and repositions
 * them after they leave the canvas.
 */

function moveObstacle(obstacle) {
  if (creature.canMove === true) {
    obstacle.x += obstacle.velocity;

    // Wait until the entire obstacle has left the canvas.
    if (obstacle.x <= -obstacle.width) {
      // Increase the score until it reaches its maximum.
      // The next completed obstacle triggers the victory screen.
      if (score < 15) {
        score += 1;
      } else {
        state = "win";
      }
      // Find the rightmost obstacle before repositioning
      // the obstacle that has left the canvas.

      let rightEdge = width;

      for (let otherObstacle of obstacles) {
        if (otherObstacle.x + otherObstacle.width > rightEdge) {
          rightEdge = otherObstacle.x + otherObstacle.width;
        }
      }

      // Randomize the distance and vertical position
      // to prevent the obstacles from becoming predictable.

      obstacle.x = rightEdge + random(150, 250);
      obstacle.y = random(0, height - obstacle.height);
    }
  }
}

/**
 * Draws the little creature as a circle.
 */

// The creature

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
 * Draws an obstacle using its colour, position,
 * and dimensions.
 */

function drawObstacle(obstacle) {
  push();
  fill(obstacle.color);
  noStroke();
  rect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
  pop();
}

/**
 * Displays the player's progress toward completing the level.
 */

function drawProgressBar() {
  // Convert the score into a value between 0 and 1.
  let progress = constrain(score / 15, 0, 1);

  push();
  fill("#6A5ACD");
  noStroke();
  rect(30, 45, 300, 15);
  pop();

  // Increase the width of the filled bar as the score increases.

  push();
  fill("#483D8B");
  noStroke();
  rect(30, 45, 300 * progress, 15);
  pop();
}

/**
 * Displays the current score.
 */

function drawScore() {
  push();
  fill(255);
  textSize(15);
  textAlign(RIGHT, CENTER);
  text("Score: " + score, 870, 52.5);
  pop();
}

/**
 * Detects a collision by comparing the boundaries
 * of the creature and the obstacle.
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
 * Displays the Game Over screen after a collision.
 */

function ending() {
  background("#800080");
  push();
  fill("#ffff");
  text(endingString, width / 2, height / 2);
  pop();
}

/**
 * Displays the victory screen and introduces the next level.
 */

function win() {
  background("#ff00ff");
  push();
  fill("#ffff");
  text(winString, width / 2, height / 2);

  push();
  fill(0);
  noStroke();
  circle(450, 350, 100);
  pop();

  push();
  fill("#D8BFD8");
  text("level 3", 450, 350);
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

  //Score

  score = 0;

  //Obstacle

  obstacles = [];

  // Generate five new obstacles for the next attempt.

  for (let i = 0; i < 5; i++) {
    let obstacle = createObstacle();
    obstacle.x = 300 + i * 350;
    obstacles.push(obstacle);
  }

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

    // Start the game when the player clicks near the creature.

    if (d < 30) {
      state = "gameplay";
    }
  } else if (state === "ending") {
    resetGame();
  } else {
    state = "win";
    window.open("LEVEL_3.html");
  }
}
