import React from 'react';
import Square from './square';

export default class GameFunction extends React.Component {
  isExecuting(name, index, inst) {
    return (
      this.props.instructionSet.includes(inst) &&
      this.props.execution.executing &&
      this.props.execution.functionName === name &&
      this.props.execution.instructionIndex === index
    );
  }

  renderFunctionName() {
    return (
      <Square
        clickable={!this.props.name === 'MAIN'}
        instruction={this.props.name}
        onClick={this.props.name === 'MAIN' ?
          () => {} : () => this.props.select(this.props.name)
        }
      />
    );
  }

  renderFunctionBody() {
    return this.props.instructions.map((inst, i) => {
      return (
        <Square
          key={i}
          clickable={!this.props.execution.executing}
          instruction={this.isExecuting(this.props.name, i, inst) ?
            `${inst}_ACTIVE` : inst
          }
          onClick={this.props.execution.executing ?
            () => {} : () => this.props.set(this.props.name, i)
          }
        />
      );
    });
  }

  render() {
    return (
      <div>
        {this.renderFunctionName()}
        {this.renderFunctionBody()}
      </div>
    );
  }
}
