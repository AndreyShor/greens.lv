let express = require('express'),
    path = require('path'),
    logger = require('morgan'),
    bodyParser = require('body-parser'),
    cookieParser = require('cookie-parser'),
    methodOverride = require('method-override'),
    errorHandler = require('errorhandler'),
    favicon = require('serve-favicon');

let routesIndex = require('./server/routes');

function wwwRedirect(req, res, next) {
  if (req.headers.host.slice(0, 4) === 'www.') {
    
    var newHost = req.headers.host.slice(4);
    console.log("Work" + newHost);
    return res.redirect(301, req.protocol + '://' + newHost + req.originalUrl);
  }
  next();
};

app = express();
    
app.set('trust proxy', true);
app.disable('x-powered-by');
app.use(wwwRedirect);

app.set('template', (path) => require('./server/localization/' + app.get('language') + '/' + path));
app.set('orderid', 1);
app.set('views', path.join(__dirname, 'server', 'views'));
app.set('view engine', 'pug');

if (app.get('env') === 'development') {
  app.use(require('node-sass-middleware')({
    src: path.resolve(__dirname, 'public'),
    indentedSyntax: false,
    sourceMap: (app.get('env') === 'development'),
    outputStyle: 'compressed'
  }));
}
app.use(favicon(__dirname + '/public/favicon.ico'));
app.use(logger('dev'));
app.use(methodOverride());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

app.use((req, res, next) => {

  let language = req.cookies.language;

  if (language === undefined) {
    res.cookie('language', 'lv', {
      maxAge: 864e5
    });

    app.set('language', 'lv');
  } else {
    app.set('language', req.cookies.language);
  }

  app.set('front', {
    url: req.url,
    lang: app.get('language')
  });

  next();
});

app.post('/', (req, res) => {

  let data = req.body.language;

  if (data == 'ru' || data == 'en' || data == 'lv') {
    res.send(req.body);
  } else {
    res.send({
      language: 'lv'
    });
  }
});

app.use('/', routesIndex);
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res
  .status(404)
  .render('error', Object.assign(
    app.get('template')('layout'), {
      message: 'Page Not Found',
      code: '404'
    }
  ));
});

if (app.get('env') == 'production') {

}

app.use(errorHandler());

app.use((err, req, res, next) => {
  res
  .status(500)
  .render('error', Object.assign(
    app.get('template')('layout'), {
      message: 'Server Error',
      code: '500'
    }
  ));
});

module.exports = app;