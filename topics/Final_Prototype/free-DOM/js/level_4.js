/**
 * free-DOM
 * Mariam-Choukri Mahdi
 *
 * How far can you guide without dictate ?
 */

"use strict";

/** Text to display for the title and ending */
let titleString = "free-Dom Demo";
let endingString = "you lose";
let winString = "You Win!";

//We start by the title
let state = "title";

//Tails
let tails = [];

/** Your steed */

let creature = {
  //Head
  x: 65,
  y: 450,
  size: 80,
  canMove: true,
  lerp: 0.1,
  independent: false,
  velocity: 2,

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
  } else if (state === "ending") {
    ending();
  } else if (state === "win") {
    win();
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
    creature.x = lerp(creature.x, rope.x, creature.lerp);
    creature.y = lerp(creature.y, rope.y, creature.lerp);
    creature.x += random(-1, 1);
    creature.y += random(-1, 1);
  } else {
    creature.x += creature.velocity;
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

function ending() {
  background("#800080");
  push();
  fill("#ffff");
  text(endingString, width / 2, height / 2);
  pop();
}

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

  /** Title apppartion  */
  state = "title";
}

function mousePressed() {
  if (state === "title") {
    let d = dist(creature.x, creature.y, mouseX, mouseY);

    if (d < 30) {
      state = "gameplay";
    }
  }
}
