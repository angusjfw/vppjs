import async from 'async';
import { Howl } from 'howler';

const crashSound = new Howl({ src: ['/sounds/crash.ogg'] });
const cancelSound = new Howl({ src: ['/sounds/cancel.ogg'] });
const completeSound = new Howl({ src: ['/sounds/complete.ogg'] });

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
      handleExecutionEnd('MAX_DEPTH');
    } else {
      async.eachOfSeries(gameFunctions[functionName], (instruction, i, cb) => {
        if (this.shouldCancelExecution) { return cb('CANCEL'); }
        this.setUIExecution(true, functionName, i);
        if (gameFunctions[instruction]) {
          this.executeFunction(instruction, gameFunctions, cb);
        } else {
          this.instructNanobot(instruction, cb);
        }
      }, handleExecutionEnd);
    }
  }

  handleExecutionEnd = (endReason) => {
    switch (endReason) {
      case 'CRASH':
        crashSound.play(); break;
      case 'CANCEL': case 'MAX_DEPTH':
        cancelSound.play(); break;
      case 'COMPLETE':
        completeSound.play(); this.goNextLevel(); break;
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
