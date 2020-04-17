module.exports.index = function (req, res) {
  res.render('about', Object.assign(
    req.app.get('template')('about'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};