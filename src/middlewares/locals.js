function setLocals(req, res, next) {
  res.locals.session = req.session;
  res.locals.query = req.query;
  next();
}

module.exports = setLocals;
