const express = require('express');
const Family = require('../models/Family');
const { authenticate } = require('../middlewares/auth');
const { updateFamilySchema } = require('../schemas/family');

const router = express.Router();
router.use(authenticate);

router.get('/me', async (req, res) => {
  try {
    const family = await Family.findById(req.user.familyId).lean();
    if (!family) return res.status(404).json({ error: 'Família não encontrada.' });
    res.json(family);
  } catch {
    res.status(500).json({ error: 'Erro interno.' });
  }
});

router.patch('/me', async (req, res) => {
  try {
    const data = updateFamilySchema.parse(req.body);
    const family = await Family.findByIdAndUpdate(
      req.user.familyId,
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    if (!family) return res.status(404).json({ error: 'Família não encontrada.' });
    res.json(family);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro interno.' });
  }
});

module.exports = router;
