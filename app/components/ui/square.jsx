import React from 'react';

export default function Square(props) {
  return (
    <img
      alt={props.instruction}
      className={props.clickable ? 'square hand' : 'square'}
      src={`images/squares/${props.instruction}.png`}
      onClick={() => props.onClick()}
    />
  );
}

