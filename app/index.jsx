import React from 'react';
import { render } from 'react-dom';
import VPP from './VPP';
import './assets/sass/vpp.scss';
import problems from './assets/json/problems_alt.json';

const vppContainerElement = document.getElementById('vpp');

render(
  <VPP
    levels={problems}
    onGameComplete={(soln) => { console.log('You Win!', soln); }}
  />,
  vppContainerElement
);
