import React from 'react';
import _ from 'lodash';

import GameFunction from './gameFunction';
import Instructions from './instructions';
import Selected from './selected';
import RunButton from './runButton';

export default class GameUI extends React.Component {
  renderGameFunction(name, i) {
    return (
      <GameFunction
        key={i}
        name={name}
        instructions={this.props.level.functions[name]}
        instructionSet={this.props.level.instructionSet}
        execution={this.props.execution}
        select={this.props.selectInstruction}
        set={this.props.setInstruction}
      />
    );
  }

  render() {
    return (
      <div>
        <div id="levelNumber">
          <p>{`Level ${this.props.currentLevel}`}</p>
        </div>
        <RunButton
          run={() => this.props.execute()}
          stop={() => this.props.cancelExecution()}
          executing={this.props.execution.executing}
          levelNumber={this.props.levelNumber}
        />
        <p id="mainLabel">Main Function</p>
        <div id="mainFunction">
          {this.renderGameFunction('MAIN', 0)}
        </div>
        <p id="functionsLabel">Functions</p>
        <div id="gameFunctions">
          {Object.keys(_.omit(this.props.level.functions, ['MAIN'])).map((functionName, i) => {
            return this.renderGameFunction(functionName, i + 1);
          })}
        </div>
        <Instructions
          options={this.props.level.instructionSet}
          select={this.props.selectInstruction}
        />
        <Selected value={this.props.selected} />
      </div>
    );
  }
}
