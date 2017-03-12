import * as PIXI from 'pixi.js';
import async from 'async';
import { Howl } from 'howler';

import levels from '../../assets/json/levels.json';
import NanoBot from './nanoBot';
import GridObject from './gridObject';

const completeSound = new Howl({ src: ['/sounds/complete.ogg'] });
const competitionSound = new Howl({ src: ['/sounds/competition.ogg'] });
const crashSound = new Howl({ src: ['/sounds/crash.ogg'] });
const overflowSound = new Howl({ src: ['/sounds/overflow.ogg'] });
const objective1Sound = new Howl({ src: ['/sounds/objective1.ogg'] });
const objective2Sound = new Howl({ src: ['/sounds/objective2.ogg'] });
const objective3Sound = new Howl({ src: ['/sounds/objective3.ogg'] });

class GameOut {
  constructor(startLevel, competitionLevels) {
    this.width = 480;
    this.height = 480;
    this.gridSize = this.width / 10;
    this.executing = false;
    this.executionDepth = 0;
    this.currentLevel = startLevel;
    this.competitionLevels = competitionLevels;
    this.renderer = new PIXI.autoDetectRenderer(this.width, this.height);
  }

  mountAndInit(gameContainer) {
    this.gameContainer = gameContainer;
    this.gameContainer.appendChild(this.renderer.view);
    this.init();
  }

  init() {
    PIXI.loader
      .add('nanoBot', '/images/nanobot.png')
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
      });
  }

  setUpSprites() {
    this.gridBG = new PIXI.Sprite(this.resources.grid.texture);
    this.gridBG.width = this.width;
    this.gridBG.height = this.height;
    this.nanoBot = new NanoBot(this.resources.nanoBot.texture, this.gridSize);
    this.obstacles = [];
    this.objectives = [];
    levels[this.currentLevel].problemLayout.forEach((row, i) => {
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
    this.stage.addChild(this.nanoBot);
    this.obstacles.map((obs) => this.stage.addChild(obs));
    this.objectives.map((obj) => this.stage.addChild(obj));
    this.renderer.render(this.stage);
  }

  receiveTendrils(setUILevel, setUIExecuting, onGameComplete) {
    this.setUILevel = setUILevel;
    this.highlightInstruction = setUIExecuting;
    this.onGameComplete = onGameComplete;
  }

  incrementLevel() {
    const nextLevel = levels[this.currentLevel + 1] ? this.currentLevel + 1 : 0;
    this.currentLevel = nextLevel;
    this.setUILevel(nextLevel);
  }

  resetExecution() {
    this.executing = false;
    this.executionDepth = 0;
    this.highlightInstruction(false, '', 0);
    this.setUpSprites();
    this.renderer.render(this.stage);
    this.shouldCancelExecution = false;
  }

  cancelExecution = () => {
    if (this.executing) {
      this.shouldCancelExecution = true;
    }
  };

  executeMain(gameFunctions) {
    if (!this.executing) {
      this.executing = true;
      this.executeFunction('MAIN', gameFunctions, (earlyEnding) => {
        if (!earlyEnding || earlyEnding !== 'All objectives collected') {
          if (earlyEnding === 'NanoBot crashed') { crashSound.play(); }
          else if (
            earlyEnding === 'Execution cancelled' ||
            earlyEnding === 'Maximum execution depth exceeded'
          ) { overflowSound.play(); }
          this.resetExecution();
        } else {
          this.incrementLevel();
          if (this.currentLevel === this.competitionLevels) {
            competitionSound.play();
            this.onGameComplete(() => {
              this.resetExecution();
            });
          } else {
            completeSound.play();
            this.resetExecution();
          }
        }
      });
    }
  }

  executeFunction(functionName, gameFunctions, mainCallback) {
    this.executionDepth += 1;
    if (this.executionDepth >= 100) {
      mainCallback('Maximum execution depth exceeded');
    } else {
      async.eachOfSeries(gameFunctions[functionName], (instruction, i, cb) => {
        this.highlightInstruction(true, functionName, i);
        if (gameFunctions[instruction]) {
          this.executeFunction(instruction, gameFunctions, cb);
        } else {
          this.executeInstruction(instruction, cb);
        }
      }, mainCallback);
    }
  }

  executeInstruction(instruction, cb) {
    this.nanoBot.setRotation(instruction);
    const targetPosition = this.nanoBot.calculateTargetPosition(instruction);
    this.moveNanoBot(targetPosition, (crashed) => {
      const collected = this.nanoBot.collectObjective(this.objectives);
      this.removeObjective(collected);
      if (this.shouldCancelExecution) { cb('Execution cancelled'); }
      else if (crashed) { cb('NanoBot crashed'); }
      else if (this.objectives.length === 0) { cb('All objectives collected'); }
      else { cb(); }
    });
  }

  removeObjective(index) {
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
  }

  moveNanoBot(targetPosition, cb) {
    if (this.nanoBot.hasCrashed(this.obstacles)) {
      cb(true);
    } else if (
      this.nanoBot.position.x === targetPosition.x &&
      this.nanoBot.position.y === targetPosition.y
    ) {
      cb(false);
    } else {
      this.nanoBot.step(targetPosition);
      this.renderer.render(this.stage);
      requestAnimationFrame(() => this.moveNanoBot(targetPosition, cb));
    }
  }
}

module.exports = GameOut;

