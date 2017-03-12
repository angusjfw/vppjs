import React from 'react';
import Square from './square';

function Selected(props) {
  return (
    <div>
      <div id="selectedLabel">
        <p>Selected</p>
      </div>
      <div id="selectedArea">
        <Square
          clickable={false}
          instruction={props.value}
          onClick={() => {}}
        />
      </div>
    </div>
  );
}

module.exports = Selected;

