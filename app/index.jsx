import React from 'react';
import { render } from 'react-dom';
import VPP from './VPP';
import './assets/sass/vpp.scss';

const vppContainerElement = document.getElementById('vpp');

render(
  <VPP onGameComplete={(soln) => { console.log('You Win!', soln); }} />,
  vppContainerElement
);
