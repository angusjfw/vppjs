import React from 'react';
import Square from './square';

export default function Instructions(props) {
  return (
    <div>
      <div id="instructionsLabel">
        <p>Instructions</p>
      </div>
      <div id="instructionsArea">
        {props.options.map((instruction, i) => {
          return (
            <Square
              key={i}
              clickable
              instruction={instruction}
              onClick={() => props.select(instruction)}
            />
          );
        })}
      </div>
    </div>
  );
}

