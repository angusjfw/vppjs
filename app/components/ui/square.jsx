/* eslint object-property-newline: 0, */

import React from 'react';

import {
  A, B, C, D, DOWN, DOWN_ACTIVE, E, F, G, LEFT, LEFT_ACTIVE, MAIN, NOP, RIGHT,
  RIGHT_ACTIVE, UP, UP_ACTIVE,
} from '../../assets';

const images = {
  A, B, C, D, DOWN, DOWN_ACTIVE, E, F, G, LEFT, LEFT_ACTIVE, MAIN, NOP, RIGHT,
  RIGHT_ACTIVE, UP, UP_ACTIVE,
};


export default function Square(props) {
  return (
    <img
      alt={props.instruction}
      className={props.clickable ? 'square hand' : 'square'}
      src={images[props.instruction]}
      onClick={() => props.onClick()}
    />
  );
}

