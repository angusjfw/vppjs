import React from 'react';

import GameUI from './components/ui/gameUi';
import GameOut from './components/gameOut/gameOut';
import levels from './assets/json/levels.json';

const startLevel = 1;

class VPP extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentLevel: startLevel,
      instructions: ['UP', 'DOWN', 'LEFT', 'RIGHT', 'NOP'],
      gameFunctions: levels[startLevel - 1].gameFunctions,
      selected: 'NOP',
      executing: {
        executing: false,
        functionName: '',
        instructionIndex: 0
      },
      gameOut: new GameOut({
        currentLevel: startLevel,
        setUILevel: this.setLevel.bind(this),
        setUIExecuting: this.setExecuting.bind(this),
        onGameComplete: () => {
          this.props.onGameComplete(levels.map((l) => l.gameFunctions));
        }
      })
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
              execute={() => this.state.gameOut.executor.executeMain(this.state.gameFunctions)}
              cancelExecution={this.state.gameOut.executor.cancelExecution}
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

module.exports = VPP;

