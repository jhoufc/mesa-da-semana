function requireAdmin(req, res, next) {
  if (req.user?.role !== 'system_admin') {
    return res.status(403).json({ error: 'Acesso restrito.' });
  }
  next();
}

module.exports = { requireAdmin };
