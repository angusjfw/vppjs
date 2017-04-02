import React from 'react';

import levels from './assets/json/levels.json';
import GameUI from './components/ui/gameUi';
import GameOut from './components/gameOut/gameOut';
import Executor from './components/executor';

const currentLevel = 1;
const instructions = ['UP', 'DOWN', 'LEFT', 'RIGHT', 'NOP'];
const selected = 'NOP';

export default class VPP extends React.Component {
  constructor(props) {
    super(props);

    const gameOut = new GameOut({
      currentLevel,
      setUILevel: this.setLevel.bind(this),
      onGameComplete: () => {
        this.props.onGameComplete(levels.map((l) => l.gameFunctions));
      }
    });

    const executor = new Executor({
      setUIExecuting: this.setExecuting.bind(this),
      instructNanoBot: gameOut.instructNanoBot,
      setUpSprites: gameOut.setUpSprites,
      goNextLevel: gameOut.goNextLevel
    });

    this.state = {
      currentLevel, instructions, selected, gameOut, executor,
      gameFunctions: levels[currentLevel - 1].gameFunctions,
      executing: { executing: false, functionName: '', instructionIndex: 0 },
    };
  }

  componentDidMount() {
    this.state.gameOut.mountAndInit(document.getElementById('game-output'));
  }

  setLevel(number) {
    const newState = Object.assign({}, this.state);
    newState.currentLevel = number;
    newState.gameFunctions = levels[number - 1].gameFunctions;
    this.setState(newState);
  }

  setExecuting(executing, functionName, instructionIndex) {
    const newState = Object.assign({}, this.state);
    newState.executing = { executing, functionName, instructionIndex };
    this.setState(newState);
  }

  setInstruction = (funcName, position) => {
    const newState = Object.assign({}, this.state);
    newState.gameFunctions[funcName][position] = this.state.selected;
    this.setState(newState);
  };

  selectInstruction = (value) => {
    const newState = Object.assign({}, this.state);
    newState.selected = value;
    this.setState(newState);
  };

  render() {
    return (
      <div id="game">
        <div id="game-ui-container">
          <div id="game-ui">
            <GameUI
              currentLevel={this.state.currentLevel}
              instructions={this.state.instructions}
              gameFunctions={this.state.gameFunctions}
              selected={this.state.selected}
              executing={this.state.executing}
              selectInstruction={this.selectInstruction}
              setInstruction={this.setInstruction}
              execute={() => this.state.executor.executeMain(this.state.gameFunctions)}
              cancelExecution={this.state.executor.cancelExecution}
            />
          </div>
        </div>
        <div id="game-output-container">
          <div id="game-output" />
        </div>
      </div>
    );
  }
}

