import React from 'react';

import GameUI from './components/ui/gameUi';
import GameOut from './components/gameOut/gameOut';
import levels from './assets/json/levels.json';

class VPP extends React.Component {
  constructor(props) {
    const startLevel = 1;
    super(props);
    this.state = {
      currentLevel: startLevel,
      competitionLevels: levels.length,
      gameOut: new GameOut(startLevel - 1, levels.length),
      instructions: ['UP', 'DOWN', 'LEFT', 'RIGHT', 'NOP'],
      gameFunctions: levels[startLevel - 1].gameFunctions,
      selected: 'NOP',
      executing: {
        executing: false,
        functionName: '',
        instructionIndex: 0
      }
    };
  }

  componentDidMount() {
    this.state.gameOut.mountAndInit(document.getElementById('game-output'));
    this.state.gameOut.receiveTendrils(
      this.setLevel.bind(this),
      this.setExecuting.bind(this),
      (cb) => { this.props.onGameComplete(
        levels.slice(0, this.state.competitionLevels).map((level) => level.gameFunctions),
        cb
      ); }
    );
  }

  setLevel(number) {
    const newState = Object.assign({}, this.state);
    newState.currentLevel = number + 1;
    newState.gameFunctions = levels[number].gameFunctions;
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
              competitionLevels={this.state.competitionLevels}
              instructions={this.state.instructions}
              gameFunctions={this.state.gameFunctions}
              selected={this.state.selected}
              executing={this.state.executing}
              selectInstruction={this.selectInstruction}
              setInstruction={this.setInstruction}
              execute={() =>
                this.state.gameOut.executeMain(this.state.gameFunctions)
              }
              cancelExecution={this.state.gameOut.cancelExecution}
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

