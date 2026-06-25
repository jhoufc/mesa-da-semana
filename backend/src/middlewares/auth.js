const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function authenticate(req, res, next) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: 'Acesso negado. Faça login.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).lean();
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado.' });
    }
    req.user = {
      id: user._id,
      familyId: user.familyId,
      role: user.role,
    };
    next();
  } catch {
    return res.status(401).json({ error: 'Sessão inválida. Faça login novamente.' });
  }
}

module.exports = { authenticate };
