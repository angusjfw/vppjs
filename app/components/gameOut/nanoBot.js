import { Sprite } from 'pixi.js';

class NanoBot extends Sprite {
  constructor(texture, gridSize) {
    super(texture);
    this.speed = 1;
    this.gridSize = gridSize;
    this.anchor.set(0.5, 0.5);
    this.scale.set(gridSize / 60);
    this.setToStartPosition();
  }

  setToStartPosition() {
    this.position.set(
      this.gridSize / 2,
      this.gridSize * 9.5
    );
    this.rotation = Math.PI;
  }

  setRotation(instruction) {
    const toRadians = (deg) => (deg * Math.PI) / 180;
    switch (instruction) {
      case 'UP': this.rotation = toRadians(180); break;
      case 'DOWN': this.rotation = toRadians(0); break;
      case 'LEFT': this.rotation = toRadians(90); break;
      case 'RIGHT': this.rotation = toRadians(270); break;
      default: break;
    }
  }

  calculateTargetPosition(instruction) {
    const targetPosition = { x: this.position.x, y: this.position.y };
    switch (instruction) {
      case 'UP': targetPosition.y -= this.gridSize; break;
      case 'DOWN': targetPosition.y += this.gridSize; break;
      case 'LEFT': targetPosition.x -= this.gridSize; break;
      case 'RIGHT': targetPosition.x += this.gridSize; break;
      default: break;
    }
    return targetPosition;
  }

  hasCrashed(obstacles) {
    return (this.isTouchingObstacle(obstacles) || this.isTouchingEdge());
  }

  isTouchingObstacle(obstacles) {
    let hit = false;
    obstacles.forEach((obs) => {
      if (this.hitTestRectangle(obs)) { hit = true; }
    });
    return hit;
  }

  isTouchingEdge() {
    return (
      this.position.x <= 0 ||
      this.position.x >= this.gridSize * 10 ||
      this.position.y <= 0 ||
      this.position.y >= this.gridSize * 10
    );
  }

  step(targetPosition) {
    const xDiff = targetPosition.x - this.position.x;
    const yDiff = targetPosition.y - this.position.y;
    const absDiffs = { x: Math.abs(xDiff), y: Math.abs(yDiff) };
    const directions = { x: Math.sign(xDiff), y: Math.sign(yDiff) };

    ['x', 'y'].forEach((dim) => {
      if (this.position[dim] !== targetPosition[dim]) {
        if (this.speed < absDiffs[dim]) {
          this.position[dim] += this.speed * directions[dim];
        } else {
          this.position[dim] = targetPosition[dim];
        }
      }
    });
  }

  collectObjective(objectives) {
    let found = -1;
    objectives.forEach((obj, i) => {
      if (this.hitTestRectangle(obj)) { found = i; }
    });
    return found;
  }

  hitTestRectangle(sprite) {
    const overlap = this.gridSize / 3;
    let hit = false;

    this.centerX = this.x + (((this.anchor.x * -2) + 1) * (this.width / 2));
    this.centerY = this.y + (((this.anchor.y * -2) + 1) * (this.height / 2));
    sprite.centerX = sprite.x + (((sprite.anchor.x * -2) + 1) * (sprite.width / 2));
    sprite.centerY = sprite.y + (((sprite.anchor.y * -2) + 1) * (sprite.height / 2));
    this.halfWidth = this.width / 2;
    this.halfHeight = this.height / 2;
    sprite.halfWidth = sprite.width / 2;
    sprite.halfHeight = sprite.height / 2;

    const vx = this.centerX - sprite.centerX;
    const vy = this.centerY - sprite.centerY;
    const combinedHalfWidths = this.halfWidth + sprite.halfWidth;
    const combinedHalfHeights = this.halfHeight + sprite.halfHeight;

    if (
      Math.abs(vx) + overlap < combinedHalfWidths &&
      Math.abs(vy) + overlap < combinedHalfHeights
    ) { hit = true; }

    return hit;
  }
}

module.exports = NanoBot;

