import React from 'react';
import _ from 'lodash';

import GameFunction from './gameFunction';
import Instructions from './instructions';
import Selected from './selected';
import RunButton from './runButton';

class GameUI extends React.Component {
  renderGameFunction(name, i) {
    return (
      <GameFunction
        key={i}
        name={name}
        instructions={this.props.gameFunctions[name]}
        executing={this.props.executing}
        select={this.props.selectInstruction}
        set={this.props.setInstruction}
      />
    );
  }

  render() {
    return (
      <div>
        <div id="levelNumber">
          <p>{
            this.props.currentLevel > this.props.competitionLevels ?
            `Bonus Level ${this.props.currentLevel - this.props.competitionLevels}` :
            `Level ${this.props.currentLevel}`
          }</p>
        </div>
        <RunButton
          run={() => this.props.execute()}
          stop={() => this.props.cancelExecution()}
          executing={this.props.executing.executing}
          currentLevel={this.props.currentLevel}
        />
        <p id="mainLabel">Main Function</p>
        <div id="mainFunction">
          {this.renderGameFunction('MAIN', -1)}
        </div>
        <p id="functionsLabel">Functions</p>
        <div id="gameFunctions">
          {Object.keys(_.omit(this.props.gameFunctions, ['MAIN'])).map((functionName, i) => {
            return this.renderGameFunction(functionName, i);
          })}
        </div>
        <Instructions
          options={this.props.instructions}
          select={this.props.selectInstruction}
        />
        <Selected value={this.props.selected} />
      </div>
    );
  }
}

module.exports = GameUI;

