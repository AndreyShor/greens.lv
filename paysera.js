let app = require('./app'),
    Paysera = require('paysera-nodejs');

let paysera = new Paysera({
  projectid: 140801,
  orderid: app.get('orderid'),
  sign_password: '',
  accepturl: 'https://www.greens.lv/buy/success',
  cancelurl: 'https://www.greens.lv/buy/cancel',
  callbackurl: 'https://www.greens.lv/buy/processing',
  test: false,
  currency: 'EUR',
});

module.exports = paysera;