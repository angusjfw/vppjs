const path = require('path');
const webpack = require('webpack');
const DedupePlugin = require('webpack/lib/optimize/DedupePlugin');
const UglifyJsPlugin = require('webpack/lib/optimize/UglifyJsPlugin');

module.exports = {
  entry: [
    './index.js',
  ],

  output: {
    filename: 'index.js',
    path: path.join(__dirname, '/../lib'),
    libraryTarget: 'umd',
    library: 'VPPJS'
  },

  debug: false,

  module: {
    loaders: [
      {
        test: /\.jsx?$/,
        include: [
          path.resolve(__dirname, '../app'),
          path.resolve(__dirname, '../index.js')
        ],
        loader: 'babel-loader',
        query: { plugins: ['transform-decorators-legacy'] },
      },
      { test: /\.json$/, loader: 'json-loader', },
      { test: /\.css$/, loaders: ['style', 'css'], },
      { test: /\.scss$/, loaders: ['style', 'css', 'sass?sourceMap'] },
      { test: /\.(jpe?g|png|gif)$/i, loader: 'url-loader?limit=8192', },
      { test: /\.svg$/, loader: 'url-loader?limit=65000&mimetype=image/svg+xml&name=public/fonts/[name].[ext]' },
      { test: /\.woff$/, loader: 'url-loader?limit=65000&mimetype=application/font-woff&name=public/fonts/[name].[ext]' },
      { test: /\.woff2$/, loader: 'url-loader?limit=65000&mimetype=application/font-woff2&name=public/fonts/[name].[ext]' },
      { test: /\.[ot]tf$/, loader: 'url-loader?limit=65000&mimetype=application/octet-stream&name=public/fonts/[name].[ext]' },
      { test: /\.eot$/, loader: 'url-loader?limit=65000&mimetype=application/vnd.ms-fontobject&name=public/fonts/[name].[ext]' },
    ],
  },

  resolve: {
    extensions: ['', '.js', '.jsx', '.json'],
  },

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
};
