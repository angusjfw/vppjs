import { Howl } from 'howler';

import * as ends from '../support/endingTypes';
import * as conditions from '../support/conditionTypes';
import { eachSync } from '../support/executionHelpers';
import { crashOgg, cancelOgg, completeOgg } from '../assets';

const crashSound = new Howl({ src: [crashOgg] });
const cancelSound = new Howl({ src: [cancelOgg] });
const completeSound = new Howl({ src: [completeOgg] });

export default class Executor {
  constructor(options) {
    this.executing = false;
    this.shouldCancelExecution = false;
    this.executionDepth = 0;

    this.gameOut = options.gameOut;
    this.setUIExecution = options.setUIExecution;

    this.instructNanobot = (i, c) => this.gameOut.nanobot.executeInstruction(i, c);
    this.isNanobotNearEdge = () => this.gameOut.nanobot.isNearEdge(this.gameOut.gridSize);
    this.isNanobotNearObstacle = () => this.gameOut.nanobot.isNearObstacle(
      this.gameOut.getObstacles(), this.gameOut.gridSize
    );
    this.isNanobotFacingCrash = () => this.gameOut.nanobot.isFacingCrash(
      this.gameOut.getObstacles(), this.gameOut.gridSize
    );
    this.resetSprites = this.gameOut.setUpSprites;
    this.goNextLevel = this.gameOut.goNextLevel;
  }

  executeMain(gameFunctions) {
    if (!this.executing) {
      this.executing = true;
      this.executeFunction('MAIN', gameFunctions, this.handleExecutionEnd);
    }
  }

  executeFunction(functionName, gameFunctions, handleExecutionEnd) {
    this.executionDepth += 1;
    if (this.executionDepth >= 100) {
      handleExecutionEnd(ends.MAX_DEPTH);
    } else {
      eachSync(gameFunctions[functionName], (instruction, i, next) => {
        if (this.shouldCancelExecution) { return next(ends.CANCEL); }
        this.setUIExecution(true, functionName, i);

        if (instruction.substr(0, 4) === conditions.base) {
          return this.evaluateCondition(instruction) ?
            next('', false, true) : next('', true);
        }

        if (gameFunctions[instruction]) {
          return this.executeFunction(instruction, gameFunctions, next);
        }

        return this.instructNanobot(instruction, next);
      }, handleExecutionEnd);
    }
  }

  evaluateCondition(condition) {
    switch (condition.split('_')[1]) {
      case conditions.WALL:
        return this.isNanobotNearEdge();
      case conditions.OBS:
        return this.isNanobotNearObstacle();
      case conditions.FACE:
        return this.isNanobotFacingCrash();
      default:
        return true;
    }
  }

  handleExecutionEnd = (endReason) => {
    switch (endReason) {
      case ends.CRASH:
        crashSound.play(); break;
      case ends.CANCEL:
      case ends.MAX_DEPTH:
        cancelSound.play(); break;
      case ends.COMPLETE:
        this.goNextLevel();
        completeSound.play(); break;
      default:
    }
    this.resetExecution();
  }

  resetExecution() {
    this.executing = false;
    this.shouldCancelExecution = false;
    this.executionDepth = 0;
    this.setUIExecution(false, '', 0);
    this.resetSprites();
  }

  cancelExecution = () => {
    if (this.executing) { this.shouldCancelExecution = true; }
  };
}
