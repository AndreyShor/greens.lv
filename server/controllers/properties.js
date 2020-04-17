module.exports.index = function (req, res) {
  res.render('properties', Object.assign(
    req.app.get('template')('properties'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};