/* eslint no-console: 0, global-require: 0, import/no-extraneous-dependencies: 0, */
const path = require('path');
const express = require('express');

const htmlBundle = path.join(__dirname, '/build/index.html');
const jsBundle = path.join(__dirname, '/build/transformed.js');
const port = process.env.PORT || 8000;
const app = express();

app.use('/images', express.static(path.join(__dirname, './app/assets/images')));
app.use('/sounds', express.static(path.join(__dirname, './app/assets/sounds')));

if (['prod', 'production', 'staging'].includes(app.get('env'))) {
  app
    .get('/transformed.js', (req, res) => { res.sendFile(jsBundle); })
    .all('*', (req, res) => { res.sendFile(htmlBundle); });
} else {
  const webpack = require('webpack');
  const webpackDevMiddleware = require('webpack-dev-middleware');
  const webpackHotMiddleware = require('webpack-hot-middleware');
  const devConfig = require('./webpack/webpack.dev.js');

  const devCompiler = webpack(devConfig);
  const devMiddleware = webpackDevMiddleware(devCompiler, {
    publicPath: devConfig.output.publicPath,
    contentBase: 'src',
    stats: {
      colors: true,
      hash: false,
      timings: true,
      chunks: false,
      chunkModules: false,
      modules: false,
    },
  });

  app.use(devMiddleware)
    .use(webpackHotMiddleware(devCompiler))
    .get('*', (req, res) => {
      res.write(devMiddleware.fileSystem.readFileSync(htmlBundle));
      res.end();
    });
}

app.listen(port, (err) => {
  if (err) { console.error(err); return; }
  console.log(`Server started with env '${app.get('env')}' on port ${port}.`);
});
