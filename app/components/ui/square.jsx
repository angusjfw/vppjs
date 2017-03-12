import React from 'react';

function Square(props) {
  return (
    <img
      alt={props.instruction}
      className={props.clickable ? 'square hand' : 'square'}
      src={`images/squares/${props.instruction}.png`}
      onClick={() => props.onClick()}
    />
  );
}

module.exports = Square;

