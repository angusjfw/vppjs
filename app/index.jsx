import React from 'react';
import { render } from 'react-dom';
import VPP from './VPP';
import './assets/sass/vpp.scss';

render(
  <VPP onGameComplete={() => {}} />,
  document.getElementById('vpp')
);
