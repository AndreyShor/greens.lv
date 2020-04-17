module.exports.index = function (req, res) {
  res.render('buy', Object.assign(
    req.app.get('template')('buy'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};

module.exports.pay = function (req, res) {

  const paysera = require('../../paysera'),
        body = req.body;
        price = null;

  if (body.promo.toString() == "1309") {
    price = 10;
  } else {
    price = 15;
  }
        
  let options = paysera.mergeParams({
    amount: body.count * price,
    p_email: body.email,
    p_firstname: body.name,
    p_lastname: body.family,
    p_street: body.street + " " + body.house,
    p_city: body.city,
    p_zip: body.post
  });

  let payUrl = paysera.buildRequestUrl(options);

  res.redirect(payUrl);
};