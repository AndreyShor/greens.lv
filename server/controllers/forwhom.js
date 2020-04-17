module.exports.index = function (req, res) {
  res.render('for-whom', Object.assign(
    req.app.get('template')('forwhom'),
    req.app.get('template')('layout'),
    req.app.get('front')
  ));
};