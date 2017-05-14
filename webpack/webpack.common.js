const path = require('path');
const HTMLWebpackPlugin = require('html-webpack-plugin');

const HTMLWebpackPluginConfig = new HTMLWebpackPlugin({
  template: path.join(__dirname, '/../app/index.html'),
  filename: 'index.html',
  inject: 'body',
});

module.exports = {
  module: {
    loaders: [
      {
        test: /\.jsx?$/,
        include: [path.resolve(__dirname, '../app')],
        loader: 'babel-loader',
        query: { plugins: ['transform-decorators-legacy'] },
      },
      { test: /\.json$/, loader: 'json-loader', },
      { test: /\.css$/, loaders: ['style', 'css'], },
      { test: /\.scss$/, loaders: ['style', 'css', 'sass?sourceMap'] },
      { test: /\.(jpe?g|png|gif|ogg)$/i, loader: 'url-loader?limit=8192', },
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
    HTMLWebpackPluginConfig,
  ],
};
