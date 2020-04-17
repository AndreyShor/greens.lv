module.exports.index = function (req, res) {

  const paysera = require('../../paysera');

  if (paysera.checkCallback(req.query)) {
    res.app.set('orderid', res.app.get('orderid') + 1);
    res.send('OK');
  } else {
    res
      .status(404)
      .render('error', Object.assign(
        req.app.get('template')('layout'), {
          message: 'Page Not Found',
          code: '404'
        }
    ));
  }
};