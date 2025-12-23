import expess from 'express';

const configureViewsEngine = (app) => {
  app.use(expess.static('./src/public'));
    app.set('view engine', 'ejs');
    app.set('views', './src/views');
}

export default configureViewsEngine;