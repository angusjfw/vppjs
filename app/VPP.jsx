/* eslint global-require: 0, no-new: 0, */

import React from 'react';

import GameUI from './components/ui/gameUi';
import GameOut from './components/gameOut/gameOut';
import Executor from './components/executor';
import { uiPng, roomPng } from './assets';

const startLevel = 1;

export default class VPP extends React.Component {
  constructor(props) {
    super(props);

    this.startLevel = props.startLevel || startLevel;
    this.levels = Object.assign({},
      props.levels ? props.levels : require('./assets/json/free.json')
    );
    this.onGameComplete = props.onGameComplete || (() => null);

    this.state = {
      gameOut: null,
      executor: null,
      levelNumber: this.startLevel,
      levels: Object.assign({}, this.levels),
      selected: this.levels[this.startLevel].instructionSet[0],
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
      startLevel: this.startLevel,
      levels: this.levels,
      container: gameOutContainerElement,
      setUILevel: (n) => this.setLevel(n),
      onGameComplete: () => {
        this.onGameComplete(Object.values(this.state.levels).map((l) => l.functions));
      }
    };

    new GameOut(gameOutOptions, (gameOut) => {
      const executor = new Executor({
        setUIExecution: (e, f, i) => this.setExecution(e, f, i),
        instructNanobot: (i, c) => gameOut.nanobot.executeInstruction(i, c),
        isNanobotNearEdge: () => gameOut.nanobot.isNearEdge(gameOut.gridSize),
        isNanobotNearObstacle: () => gameOut.nanobot.isNearObstacle(
          gameOut.getObstacles(), gameOut.gridSize
        ),
        isNanobotFacingCrash: () => gameOut.nanobot.isFacingCrash(
          gameOut.getObstacles(), gameOut.gridSize
        ),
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
    newState.selected = this.state.levels[number].instructionSet[0];
    this.setState(newState);
  }

  setExecution(executing, functionName, instructionIndex) {
    const newState = Object.assign({}, this.state);
    newState.execution = { executing, functionName, instructionIndex };
    this.setState(newState);
  }

  setInstruction = (funcName, position) => {
    const newState = Object.assign({}, this.state);
    newState.levels[this.state.levelNumber].functions[funcName][position] = this.state.selected;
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
              level={this.state.levels[this.state.levelNumber]}
              selected={this.state.selected}
              execution={this.state.execution}
              selectInstruction={this.selectInstruction}
              setInstruction={this.setInstruction}
              execute={() => {
                this.state.executor.executeMain(
                  this.state.levels[this.state.levelNumber].functions);
              }}
              cancelExecution={() => this.state.executor.cancelExecution()}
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
