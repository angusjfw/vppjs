import async from 'async';
import { Howl } from 'howler';

const crashSound = new Howl({ src: ['/sounds/crash.ogg'] });
const overflowSound = new Howl({ src: ['/sounds/overflow.ogg'] });

export default class Executor {
  constructor(options) {
    this.executing = false;
    this.shouldCancelExecution = false;
    this.executionDepth = 0;
    for (const arg in options) { this[arg] = options[arg]; }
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
      handleExecutionEnd('Maximum execution depth exceeded');
    } else {
      async.eachOfSeries(gameFunctions[functionName], (instruction, i, cb) => {
        this.setUIExecuting(true, functionName, i);
        if (gameFunctions[instruction]) {
          this.executeFunction(instruction, gameFunctions, cb);
        } else {
          this.instructNanoBot(instruction, cb);
        }
      }, handleExecutionEnd);
    }
  }

  handleExecutionEnd = (endReason) => {
    console.log(endReason);
    if (endReason === 'NanoBot crashed') {
      crashSound.play();
    } else if (endReason === 'Execution cancelled' || endReason === 'Maximum execution depth exceeded') {
      overflowSound.play();
    } else {
      this.goNextLevel();
    }
    this.resetExecution();
  }

  resetExecution() {
    this.executing = false;
    this.shouldCancelExecution = false;
    this.executionDepth = 0;
    this.setUIExecuting(false, '', 0);
    this.setUpSprites();
  }

  cancelExecution = () => {
    if (this.executing) { this.shouldCancelExecution = true; }
  };
}

