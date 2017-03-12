import { Sprite } from 'pixi.js';

class GridObject extends Sprite {
  constructor(square, texture, gridSize, coords) {
    super(texture);
    this.square = square;
    this.gridSize = gridSize;
    this.anchor.set(0.5, 0.5);
    this.scale.set(gridSize / 70);
    this.setPosition(coords);
  }

  setPosition(coords) {
    this.position.set(
      (coords.j + 0.5) * this.gridSize,
      (coords.i + 0.5) * this.gridSize
    );
  }
}

module.exports = GridObject;

