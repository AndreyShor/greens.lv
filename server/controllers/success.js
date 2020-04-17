module.exports.index = function (req, res) {

  let paysera = require('../../paysera'),
      order = {};

  function getStatus(status) {
    let result = null;
    
    switch (status) {
      case 0:
        result = 'Оплата не произведена';
        break;
      case 1:
        result = 'Оплата успешна';
        break;
      case 2:
        result = 'Платежное поручение принято, но оплата еще не произведена';
        break;
      case 3:
        result = 'Дополнительная информация о платеже'
        break;
    }
    
    return result;
  }
      
  if (paysera.checkCallback(req.query)) {
    order = paysera.decode(req.query.data);
    order.status = getStatus(order.status);
  } else {
    order = {
      p_firstname: "-",
      p_lastname: "-",
      p_email: "-",
      p_city: "-",
      p_street: "-",
      p_zip: "-",
      orderid: "-",
      amount: "-",
      status: getStatus(0)
    };
  }

  res.render('success', Object.assign(
    req.app.get('template')('success'),
    req.app.get('template')('layout'),
    req.app.get('front'),
    order
  ));
};