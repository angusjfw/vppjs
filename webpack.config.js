const prodConfig = require('./webpack/webpack.prod.js');
const devConfig = require('./webpack/webpack.dev.js');

switch (process.env.NODE_ENV) {
  case 'prod':
  case 'production':
    module.exports = prodConfig;
    break;
  case 'dev':
  case 'development':
  default:
    module.exports = devConfig;
}
