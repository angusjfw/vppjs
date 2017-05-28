import { Sprite } from 'pixi.js';

import * as insts from '../../support/instructionTypes';
import * as ends from '../../support/endingTypes';
import { hitTestRectangle } from '../../support/collisionHelpers';

export default class Nanobot extends Sprite {
  constructor(options) {
    super(options.texture);
    this.speed = 1;
    this.gridSize = options.gridSize;
    this.anchor.set(0.5, 0.5);
    this.scale.set(this.gridSize / 60);

    this.moveSprite = options.moveSprite;
    this.setToStartPosition();
  }

  setToStartPosition() {
    this.position.set(
      this.gridSize / 2,
      this.gridSize * 9.5
    );
    this.rotation = Math.PI;
  }

  executeInstruction = (instruction, cb) => {
    this.setRotation(instruction);
    const targetPosition = this.calculateTargetPosition(instruction);
    this.moveSprite(targetPosition, (args) => {
      if (this.hasCrashed(args.obstacles)) {
        return cb(ends.CRASH);
      }

      const collected = this.collectObjective(args.objectives);
      const objectives = args.removeObjective(collected);

      return cb(objectives.length === 0 ? ends.COMPLETE : '');
    });
  };

  setRotation(instruction) {
    const toRadians = (deg) => (deg * Math.PI) / 180;
    switch (instruction) {
      case insts.UP: this.rotation = toRadians(180); break;
      case insts.DOWN: this.rotation = toRadians(0); break;
      case insts.LEFT: this.rotation = toRadians(90); break;
      case insts.RIGHT: this.rotation = toRadians(270); break;
      case insts.UP_RIGHT: this.rotation = toRadians(225); break;
      case insts.UP_LEFT: this.rotation = toRadians(135); break;
      case insts.DOWN_RIGHT: this.rotation = toRadians(315); break;
      case insts.DOWN_LEFT: this.rotation = toRadians(45); break;
      case insts.TURN_ANTICLOCK:
        this.rotation = (this.rotation + toRadians(270)) % toRadians(360);
        break;
      case insts.TURN_CLOCK:
        this.rotation = (this.rotation + toRadians(90)) % toRadians(360);
        break;
      default: break;
    }
  }

  calculateTargetPosition(instruction) {
    const toDegrees = (rad) => (rad * 180) / Math.PI;
    let targetPosition = { x: this.position.x, y: this.position.y };
    switch (instruction) {
      case insts.UP: targetPosition.y -= this.gridSize; break;
      case insts.DOWN: targetPosition.y += this.gridSize; break;
      case insts.LEFT: targetPosition.x -= this.gridSize; break;
      case insts.RIGHT: targetPosition.x += this.gridSize; break;
      case insts.UP_RIGHT:
        targetPosition.y -= this.gridSize;
        targetPosition.x += this.gridSize;
        break;
      case insts.UP_LEFT:
        targetPosition.y -= this.gridSize;
        targetPosition.x -= this.gridSize;
        break;
      case insts.DOWN_RIGHT:
        targetPosition.y += this.gridSize;
        targetPosition.x += this.gridSize;
        break;
      case insts.DOWN_LEFT:
        targetPosition.y += this.gridSize;
        targetPosition.x -= this.gridSize;
        break;
      case insts.FORWARD:
        targetPosition = this.calculateTargetPosition(
          [insts.DOWN, insts.DOWN_LEFT, insts.LEFT, insts.UP_LEFT,
            insts.UP, insts.UP_RIGHT, insts.RIGHT, insts.DOWN_RIGHT
          ][toDegrees(this.rotation) / 45]
        );
        break;
      default: break;
    }
    return targetPosition;
  }

  hasCrashed(obstacles, sprite = this) {
    return (
      this.isNearObstacle(obstacles, this.gridSize / 3, sprite) ||
      this.isNearEdge(0, sprite)
    );
  }

  isNearObstacle(obstacles, offset = 0, sprite = this) {
    let hit = false;
    obstacles.forEach((obs) => {
      if (hitTestRectangle(sprite, obs, offset)) { hit = true; }
    });
    return hit;
  }

  isNearEdge(offset = 0, sprite = this) {
    return (
      sprite.position.x <= 0 + offset ||
      sprite.position.x >= (this.gridSize * 10) - offset ||
      sprite.position.y <= 0 + offset ||
      sprite.position.y >= (this.gridSize * 10) - offset
    );
  }

  isFacingCrash(obstacles) {
    const forwardSprite = { ...this, position: this.calculateTargetPosition(insts.FORWARD) };
    return this.hasCrashed(obstacles, forwardSprite);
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
      if (hitTestRectangle(this, obj, this.gridSize / 3)) { found = i; }
    });
    return found;
  }
}
