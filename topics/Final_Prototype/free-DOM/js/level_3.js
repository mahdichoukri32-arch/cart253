/**
 * free-DOM — Level 3
 * Mariam-Choukri Mahdi
 *
 * How far can you guide without dictating?
 *
 * The creature gradually becomes more independent.
 * As the player progresses, obstacles disappear,
 * questioning the necessity of the player's protection.
 */

"use strict";

//Score

let score = 0;

let winTimer = 0;

/** Text to display for the title and ending */
let titleString = "free-Dom Demo";
let endingString = "Game Over";
let winString = "You Win!";

//We start by the title
let state = "title";

//Obstacles multiplication

let obstacles = [];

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

  // Determines whether the creature follows the rope
  // or moves independently.

  independent: false,

  // Horizontal speed during independent movement.

  velocity: 2,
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
 * Creates obstacles that can be deactivated
 * as the player progresses through the level.
 */

function createObstacle() {
  let obstacle = {
    // Colour

    color: "#9932CC",

    // Position

    x: random(300, width),
    y: random(0, height - 200),

    // Dimensions
    // Reduce the obstacle dimensions compared to Level 2
    // to balance the creature's increasing independence.

    width: random(80, 150),
    height: random(80, 180),
    // Velocity

    velocity: -3,

    // Allows obstacles to disappear without removing
    // them from the array.

    active: true,
  };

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
 * Displays the title, level number, and start button.
 */

function titlePresentation() {
  background("#D8BFD8");

  /* Start button*/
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
  text("Level 3", width / 2, height / 2 + 40);
  pop();
}

/**
 * Updates the creature and the remaining obstacles
 * as the need for protection gradually decreases.
 */

function gameplay() {
  background("#DDA0DD");

  // Keep the rope within the canvas boundaries.

  rope.x = constrain(mouseX, creature.size / 2, width - creature.size / 2);
  rope.y = constrain(mouseY, creature.size / 2, height - creature.size / 2);

  moveCreature();

  for (let obstacle of obstacles) {
    // Only update obstacles that are still active.
    if (obstacle.active === true) {
      moveObstacle(obstacle);
      drawObstacle(obstacle);

      // A collision ends the game because the player
      // has failed to protect the creature.

      if (checkCollision(obstacle) === true) {
        state = "ending";
      }
    }
  }

  // Display the creature and its connection to the player.

  drawRope();
  drawCreature();

  // Provide visual feedback on the player's progress.

  drawProgressBar();
  drawScore();

  // Complete the level once the maximum score is reached,
  // provided that no collision has ended the game.

  if (score === 15 && state === "gameplay") {
    winTimer += 1;

    if (winTimer >= 120) {
      state = "win";
    }
  }
}

/**
 * Alternates between guided and independent movement,
 * reducing the player's control over the creature.
 */

function moveCreature() {
  if (creature.canMove === true) {
    // Randomly switch between guided and independent movement.
    if (random(1, 100) < 2) {
      if (creature.independent === false) {
        creature.independent = true;
      } else if (creature.independent === true) {
        // The player temporarily regains control when
        // the creature returns to guided movement.
        creature.independent = false;
      }
    }
    if (creature.independent === false) {
      if (random(1, 100) < 2) {
        // Limit the variation in responsiveness to maintain
        // a balance between resistance and playability.

        creature.lerp = random(0.05, 0.15);
      }

      creature.x = lerp(creature.x, rope.x, creature.lerp);
      creature.y = lerp(creature.y, rope.y, creature.lerp);

      // Preserve the shaking introduced in Level 2.

      creature.x += random(-1, 1);
      creature.y += random(-1, 1);
    } else if (creature.independent === true) {
      // Move the creature forward without following the mouse.
      // The player can no longer fully control its direction.

      creature.x += creature.velocity;
    }
  }
  // Keep the creature within the canvas, even when
  // it moves independently.

  creature.x = constrain(
    creature.x,
    creature.size / 2,
    width - creature.size / 2,
  );
  creature.y = constrain(
    creature.y,
    creature.size / 2,
    height - creature.size / 2,
  );
}

/**
 * Moves the obstacles and gradually removes them
 * as the player's score increases.
 */

function moveObstacle(obstacle) {
  if (creature.canMove === true) {
    obstacle.x += obstacle.velocity;

    // Remove an obstacle every three points to gradually
    // reduce the need for protection.

    // Update the score only when an obstacle has
    // completely left the canvas.
    if (obstacle.x <= -obstacle.width) {
      if (score < 15) {
        score += 1;
      }
      if (
        score === 3 ||
        score === 6 ||
        score === 9 ||
        score === 12 ||
        score === 15
      ) {
        // Deactivate the obstacle instead of repositioning it.
        // The environment gradually becomes less dangerous.

        obstacle.active = false;
      } else {
        let rightEdge = width;

        // Only consider active obstacles when searching
        // for the rightmost edge.

        for (let otherObstacle of obstacles) {
          if (
            otherObstacle.active === true &&
            otherObstacle.x + otherObstacle.width > rightEdge
          ) {
            rightEdge = otherObstacle.x + otherObstacle.width;
          }
        }

        // Reposition the remaining obstacles with random spacing.

        obstacle.x = rightEdge + random(150, 250);
        obstacle.y = random(0, height - obstacle.height);
      }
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
  // Provide visual feedback on the player's progress.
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
  pop();

  push();
  fill(0);
  noStroke();
  circle(450, 350, 100);
  pop();

  push();
  fill("#D8BFD8");
  text("level 4", 450, 350);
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

  // Restore guided movement and the initial responsiveness.

  creature.independent = false;
  creature.lerp = 0.1;

  //Score

  score = 0;

  winTimer = 0;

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
 * Allows the player to start, restart, or access
 * the final level after winning.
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
  } else if (state === "win") {
    window.open("LEVEL_4.html");
  }
}
