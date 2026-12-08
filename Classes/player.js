export class Player {


  constructor(image, posX, posY, width, height) {
    this.image = image;
    this.posX = posX;
    this.posY = posY;
    this.width = width;
    this.height = height;
    this.previousY = posY;
    this.velocityY = 0;
    this.gravity = 0.4;
    this.jumpForce = -19;
  }


  display() {
    image(this.image, this.posX, this.posY, this.width, this.height);
  }


  moveLeft() {
    if (this.posX > 0) {
      this.posX = Math.max(0, this.posX - 10);
    }
  }


  moveRight() {
    if (this.posX < 400 - this.width) {
      this.posX = Math.min(400 - this.width, this.posX + 10);
    }
  }


  isColliding(object) {


    if (
      this.velocityY > 0 &&
      this.previousY + this.height <= object.posY &&
      this.posY + this.height >= object.posY &&
      this.posX + this.width >= object.posX &&
      this.posX <= object.posX + object.width
    ) {
      return true;
    }


    return false;
  }


  update() {
    this.previousY = this.posY;
    this.velocityY += this.gravity;
    this.posY += this.velocityY;
  }


  jump() {
    this.velocityY = this.jumpForce;
  }
}
