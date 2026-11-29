/*class Player */

import { Player } from "./Classes/player.js";
import { Platform } from "./Classes/GreenPlatform.js";
import { BrownPlatform } from "./Classes/BrownPlatform.js";
import { MossPLatform } from "./Classes/MossPlatform.js";

let punchImage; // Variable to store Punch's image
let backgroundImage; // Stores the jungle background
let greenBranchImage; // Stores the green branch image
let brownBranchImage; // Stores the brown branch image
let mossBranchImage; // Stores the moss branch image
let startScreenImage; // Stores the start screen image
let instructionsImage; // Stores the instructions image
let gameState = "start";
let punch;
let greenPlatform;
let brownPlatform;
let mossPlatform;
let gameOverImage; // Stores the game over image

// Loads the image before the game starts
function preload() {
  punchImage = loadImage("assets/punch.png");
  backgroundImage = loadImage("assets/background.png");
  greenBranchImage = loadImage("assets/branch-green.png");
  brownBranchImage = loadImage("assets/branch-brown.png");
  mossBranchImage = loadImage("assets/branch-moss.png");
  startScreenImage = loadImage("assets/start-screen.png");
  instructionsImage = loadImage("assets/instructions.png");
  punch = new Player(punchImage, 200, 0, 60, 70);
  greenPlatform = new Platform(greenBranchImage, 120, 400, 160, 60);
  brownPlatform = new BrownPlatform(brownBranchImage, 50, 250, 160, 60, 5);
  mossPlatform = new MossPLatform(mossBranchImage, 220, 150, 160, 60, true);
  gameOverImage = loadImage("assets/game-over.png");
}

// Runs once when the game starts
function setup() {
  createCanvas(400, 600);
}
// Runs continuously to draw the game
function draw() {
  if (gameState === "start") {
    image(startScreenImage, 0, 0, 400, 600);
    return;
  }
  if (gameState === "instructions") {
    image(instructionsImage, 0, 0, 400, 600);
    return;
  }
  if (gameState === "gameOver") {
    image(gameOverImage, 0, 0, 400, 600);
    return;
  }
  image(backgroundImage, 0, 0, 400, 600); // Draws the jungle background

  punch.update();
  if (punch.posY > height) {
    gameState = "gameOver";
  }
  if (mossPlatform.visible) {
    mossPlatform.display();
  }
  greenPlatform.display();
  brownPlatform.display();
  mossPlatform.display();

  //// Displays Punch's image on the screen

  brownPlatform.moves();

  if (keyIsDown(LEFT_ARROW) === true) {
    punch.moveLeft();
  }

  if (keyIsDown(RIGHT_ARROW) === true) {
    punch.moveRight();
  }
  

  punch.display();

  if (punch.isColliding(greenPlatform) === true) {
    punch.jump();
  } else if (punch.isColliding(brownPlatform) === true) {
    punch.jump();
  } else if (punch.isColliding(mossPlatform) === true && mossPlatform.visible) {
    mossPlatform.visible = false;

    punch.jump();
  }
}
function mousePressed() {
  if (gameState === "start") {
    if (mouseX > 108 && mouseX < 292 && mouseY > 470 && mouseY < 518) {
      gameState = "instructions";
    }
  } else if (gameState === "instructions") {
    if (mouseX > 90 && mouseX < 310 && mouseY > 475 && mouseY < 525) {
      gameState = "play";
    }
  } else if (gameState === "gameOver") {
    if (mouseX > 70 && mouseX < 330 && mouseY > 470 && mouseY < 540) {
      resetGame();
      gameState = "play";
    }
  }
}
function resetGame() {
  punch = new Player(punchImage, 200, 0, 60, 70);
  greenPlatform = new Platform(greenBranchImage, 120, 400, 160, 60);
  brownPlatform = new BrownPlatform(brownBranchImage, 50, 250, 160, 60, 5);
  mossPlatform = new MossPLatform(mossBranchImage, 220, 150, 160, 60, true);
}
