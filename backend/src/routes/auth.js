const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Family = require('../models/Family');
const { registerSchema, loginSchema } = require('../schemas/auth');
const { authLimiter } = require('../middlewares/rateLimiter');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.use(authLimiter);

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

router.post('/register', async (req, res) => {
  try {
    const data = registerSchema.parse(req.body);

    const existing = await User.findOne({ email: data.email }).lean();
    if (existing) {
      return res.status(400).json({ error: 'Não foi possível criar a conta. Verifique os dados.' });
    }

    const family = await Family.create({ name: `Família de ${data.name}` });

    const user = await User.create({
      name: data.name,
      email: data.email,
      passwordHash: data.password,
      familyId: family._id,
      role: 'family_owner',
    });

    const token = jwt.sign(
      { userId: user._id, familyId: family._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.cookie('token', token, COOKIE_OPTIONS);
    res.status(201).json({ user: user.toSafeJSON() });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    console.error('[ERROR] Falha no registro:', err.message);
    res.status(500).json({ error: 'Erro interno. Tente novamente.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({ email: data.email });
    if (!user || !(await user.comparePassword(data.password))) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
    }

    const token = jwt.sign(
      { userId: user._id, familyId: user.familyId },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.cookie('token', token, COOKIE_OPTIONS);
    res.json({ user: user.toSafeJSON() });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    console.error('[ERROR] Falha no login:', err.message);
    res.status(500).json({ error: 'Erro interno. Tente novamente.' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { path: '/' });
  res.json({ message: 'Logout realizado.' });
});

router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).lean();
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      familyId: user.familyId,
      role: user.role,
    });
  } catch {
    res.status(500).json({ error: 'Erro interno.' });
  }
});

router.post('/promote-admin', authenticate, async (req, res) => {
  const { adminSecret } = req.body;
  if (adminSecret !== process.env.JWT_SECRET) {
    return res.status(403).json({ error: 'Código inválido.' });
  }
  try {
    await User.findByIdAndUpdate(req.user.id, { $set: { role: 'system_admin' } });
    res.json({ message: 'Promovido a administrador.' });
  } catch {
    res.status(500).json({ error: 'Erro interno.' });
  }
});

module.exports = router;
