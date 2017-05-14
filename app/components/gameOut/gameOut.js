import * as PIXI from 'pixi.js';
import { Howl } from 'howler';

import Nanobot from './nanobot';
import GridObject from './gridObject';

const objective1Sound = new Howl({ src: ['/sounds/objective1.ogg'] });
const objective2Sound = new Howl({ src: ['/sounds/objective2.ogg'] });
const objective3Sound = new Howl({ src: ['/sounds/objective3.ogg'] });
const competitionSound = new Howl({ src: ['/sounds/competition.ogg'] });

export default class GameOut {
  constructor(options, cb) {
    this.width = 480;
    this.height = 480;
    this.gridSize = this.width / 10;

    this.currentLevel = options.startLevel;
    this.levels = options.levels;
    this.container = options.container;
    this.setUILevel = options.setUILevel;
    this.onGameComplete = options.onGameComplete;

    this.renderer = new PIXI.autoDetectRenderer(this.width, this.height);
    this.loadAndSetUpSprites(() => {
      this.container.appendChild(this.renderer.view);
      cb(this);
    });
  }

  loadAndSetUpSprites(cb) {
    PIXI.loader
      .add('nanobot', '/images/nanobot.png')
      .add('grid', '/images/grid.png')
      .add('obstacle1', '/images/obstacles/obstacle1.png')
      .add('obstacle2', '/images/obstacles/obstacle2.png')
      .add('obstacle3', '/images/obstacles/obstacle3.png')
      .add('obstacle4', '/images/obstacles/obstacle4.png')
      .add('objective1', '/images/objectives/objective1.png')
      .add('objective2', '/images/objectives/objective2.png')
      .add('objective3', '/images/objectives/objective3.png')
      .add('objective4', '/images/objectives/objective4.png')
      .load((loader, resources) => {
        this.resources = resources;
        this.setUpSprites();
        if (cb) { cb(); }
      });
  }

  setUpSprites = () => {
    this.gridBG = new PIXI.Sprite(this.resources.grid.texture);
    this.gridBG.width = this.width;
    this.gridBG.height = this.height;
    this.nanobot = new Nanobot({
      texture: this.resources.nanobot.texture,
      gridSize: this.gridSize,
      moveSprite: this.moveNanobot
    });
    this.obstacles = [];
    this.objectives = [];
    this.levels[this.currentLevel].problemLayout.forEach((row, i) => {
      row.forEach((square, j) => {
        if (square[0] === 'X') {
          this.obstacles.push(new GridObject(
            square, this.resources[`obstacle${square[1]}`].texture,
            this.gridSize, { i, j }
          ));
        } else if (square[0] === 'O') {
          this.objectives.push(new GridObject(
            square, this.resources[`objective${square[1]}`].texture,
            this.gridSize, { i, j }
          ));
        }
      });
    });

    this.stage = new PIXI.Container();
    this.stage.addChild(this.gridBG);
    this.stage.addChild(this.nanobot);
    this.obstacles.map((obs) => this.stage.addChild(obs));
    this.objectives.map((obj) => this.stage.addChild(obj));
    this.renderer.render(this.stage);
  }

  goNextLevel = () => {
    if (this.currentLevel === this.levels.length) {
      competitionSound.play();
      this.onGameComplete();
    }
    const nextLevel = this.levels[this.currentLevel + 1] ?
      this.currentLevel + 1 : 1;
    this.currentLevel = nextLevel;
    this.setUILevel(nextLevel);
  }

  removeObjective = (index) => {
    if (index > -1) {
      const objective = this.objectives.splice(index, 1);
      switch (objective[0].square[1]) {
        case '1': objective1Sound.play(); break;
        case '2': objective2Sound.play(); break;
        case '3': objective3Sound.play(); break;
        default: break;
      }
      this.stage.removeChild(objective[0]);
    }
    return this.objectives;
  }

  moveNanobot = (targetPosition, cb) => {
    this.renderer.render(this.stage);
    if (
      this.nanobot.position.x === targetPosition.x &&
      this.nanobot.position.y === targetPosition.y
    ) {
      setTimeout(() => cb({
        obstacles: this.obstacles,
        objectives: this.objectives,
        removeObjective: this.removeObjective
      }), 500);
    } else {
      this.nanobot.step(targetPosition);
      requestAnimationFrame(() => this.moveNanobot(targetPosition, cb));
    }
  }
}
