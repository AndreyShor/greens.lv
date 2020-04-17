module.exports.index = function (req, res) {
  res.render('index', Object.assign(
    req.app.get('template')('index'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};