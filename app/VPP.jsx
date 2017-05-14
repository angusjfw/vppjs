import React from 'react';

import GameUI from './components/ui/gameUi';
import GameOut from './components/gameOut/gameOut';
import Executor from './components/executor';
import problems from './assets/json/problems.json';
import { uiPng, roomPng } from './assets';

const startLevel = 1;
const levels = Object.assign({}, problems);

export default class VPP extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      gameOut: null,
      executor: null,
      levelNumber: startLevel,
      level: levels[startLevel],
      selected: levels[startLevel].instructionSet[0],
      execution: { executing: false, functionName: '', instructionIndex: 0 },
    };
  }

  componentDidMount() {
    const gameOutContainerElement = document.getElementById('game-output');
    this.setUpGameOutAndExecutor(gameOutContainerElement);
  }

  setUpGameOutAndExecutor(gameOutContainerElement) {
    const newState = Object.assign({}, this.state);
    const gameOutOptions = {
      startLevel,
      levels,
      container: gameOutContainerElement,
      setUILevel: (n) => this.setLevel(n),
      onGameComplete: () => {
        this.props.onGameComplete(levels.map((l) => l.gameFunctions));
      }
    };

    new GameOut(gameOutOptions, (gameOut) => {
      const executor = new Executor({
        setUIExecution: (e, f, i) => this.setExecution(e, f, i),
        instructNanobot: (i, c) => gameOut.nanobot.executeInstruction(i, c),
        resetSprites: gameOut.setUpSprites,
        goNextLevel: gameOut.goNextLevel
      });

      newState.gameOut = gameOut;
      newState.executor = executor;
      this.setState(newState);
    });
  }

  setLevel(number) {
    const newState = Object.assign({}, this.state);
    newState.levelNumber = number;
    newState.level = levels[number];
    newState.selected = levels[number].instructionSet[0];
    this.setState(newState);
  }

  setExecution(executing, functionName, instructionIndex) {
    const newState = Object.assign({}, this.state);
    newState.execution = { executing, functionName, instructionIndex };
    this.setState(newState);
  }

  setInstruction = (funcName, position) => {
    const newState = Object.assign({}, this.state);
    newState.level.functions[funcName][position] = this.state.selected;
    this.setState(newState);
  };

  selectInstruction = (value) => {
    const newState = Object.assign({}, this.state);
    newState.selected = value;
    this.setState(newState);
  };

  render() {
    return (
      <div id="vppjs-game">
        <div id="game-ui-container" style={{ backgroundImage: `url(${uiPng})` }}>
          <div id="game-ui">
            <GameUI
              levelNumber={this.state.levelNumber}
              level={this.state.level}
              selected={this.state.selected}
              execution={this.state.execution}
              selectInstruction={this.selectInstruction}
              setInstruction={this.setInstruction}
              execute={() => {
                this.state.executor.executeMain(this.state.level.functions);
              }}
              cancelExecution={() => this.state.executor.cancelExecution}
            />
          </div>
        </div>
        <div id="game-output-container" style={{ backgroundImage: `url(${roomPng})` }}>
          <div id="game-output" />
        </div>
      </div>
    );
  }
}
