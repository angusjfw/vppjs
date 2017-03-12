const path = require('path');
const webpack = require('webpack');
const webpackMerge = require('webpack-merge');
const commonConfig = require('./webpack.common.js');

module.exports = webpackMerge(commonConfig, {
  entry: [
    'babel-polyfill',
    'webpack-hot-middleware/client?reload=true',
    './app/index.jsx',
  ],

  output: {
    filename: 'transformed.js',
    publicPath: 'http://localhost:8000/build/',
    path: path.resolve(__dirname, '../build'),
  },

  plugins: [
    new webpack.HotModuleReplacementPlugin(),
  ],
});
