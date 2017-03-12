const path = require('path');
const webpack = require('webpack');
const webpackMerge = require('webpack-merge');
const DedupePlugin = require('webpack/lib/optimize/DedupePlugin');
const UglifyJsPlugin = require('webpack/lib/optimize/UglifyJsPlugin');
const commonConfig = require('./webpack.common.js');

module.exports = webpackMerge(commonConfig, {
  entry: [
    './app/index.jsx',
  ],

  output: {
    filename: '/transformed.js',
    path: path.join(__dirname, '/../build'),
  },

  debug: false,

  plugins: [
    new webpack.NoErrorsPlugin(),
    new DedupePlugin(),
    new UglifyJsPlugin({
      beautify: false,
      mangle: { screw_ie8: true },
      compress: { screw_ie8: true },
      comments: false,
    }),
    new webpack.DefinePlugin({
      'process.env': {
        NODE_ENV: JSON.stringify('production'),
      },
    }),
  ],
});
