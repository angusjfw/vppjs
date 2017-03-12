import React from 'react';
import Square from './square';

class GameFunction extends React.Component {
  isExecuting(name, index, inst) {
    return (
      this.props.executing.executing &&
      ['UP', 'DOWN', 'LEFT', 'RIGHT'].includes(inst) &&
      this.props.executing.functionName === name &&
      this.props.executing.instructionIndex === index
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
          clickable={!this.props.executing.executing}
          instruction={this.isExecuting(this.props.name, i, inst) ?
            `${inst}_ACTIVE` : inst
          }
          onClick={this.props.executing.executing ?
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

module.exports = GameFunction;

