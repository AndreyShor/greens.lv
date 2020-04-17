module.exports.index = function (req, res) {
  res.render('composition', Object.assign(
    req.app.get('template')('composition'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};