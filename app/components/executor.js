import { Howl } from 'howler';

import * as ends from '../support/endingTypes';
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
    this.setUIExecution = options.setUIExecution;
    this.instructNanobot = options.instructNanobot;
    this.resetSprites = options.resetSprites;
    this.goNextLevel = options.goNextLevel;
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

        if (gameFunctions[instruction]) {
          return this.executeFunction(instruction, gameFunctions, next);
        }

        return this.instructNanobot(instruction, next);
      }, handleExecutionEnd);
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
      default: break;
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
