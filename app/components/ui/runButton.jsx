import React from 'react';

function RunButton(props) {
  return (
    <div id="executeButton" className={props.executing ? 'stop' : 'run'}>
      <button
        onClick={() => {
          props.executing ? props.stop() : props.run();
        }}
      >
        {props.executing ? 'STOP' : 'RUN'}
      </button>
    </div>
  );
}

module.exports = RunButton;

