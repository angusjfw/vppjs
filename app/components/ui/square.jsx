/* eslint object-property-newline: 0, */

import React from 'react';

import {
  A, B, C, D, DOWN, DOWN_ACTIVE, E, F, FORWARD, FORWARD_ACTIVE, G, LEFT, LEFT_ACTIVE, MAIN, NOP, RIGHT,
  RIGHT_ACTIVE, TURN_ANTICLOCK, TURN_ANTICLOCK_ACTIVE, TURN_CLOCK, TURN_CLOCK_ACTIVE, UP, UP_ACTIVE,
} from '../../assets';

const images = {
  A, B, C, D, DOWN, DOWN_ACTIVE, E, F, FORWARD, FORWARD_ACTIVE, G, LEFT, LEFT_ACTIVE, MAIN, NOP, RIGHT,
  RIGHT_ACTIVE, TURN_ANTICLOCK, TURN_ANTICLOCK_ACTIVE, TURN_CLOCK, TURN_CLOCK_ACTIVE, UP, UP_ACTIVE,
};


export default function Square(props) {
  let className = 'square';
  if (props.clickable) { className += ' hand'; }
  if (props.instruction.substr(0, 4) === 'COND') { className += ' cond'; }
  return (
    <img
      alt={props.instruction}
      className={className}
      src={images[props.instruction]}
      onClick={() => props.onClick()}
    />
  );
}
