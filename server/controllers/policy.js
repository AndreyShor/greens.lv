module.exports.index = function (req, res) {
    res.render('policy', Object.assign(
      req.app.get('template')('policy'),
      req.app.get('template')('layout'),
      req.app.get('front')
    ));
  };