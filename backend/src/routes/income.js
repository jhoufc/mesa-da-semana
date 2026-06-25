const express = require('express');
const Income = require('../models/Income');
const { authenticate } = require('../middlewares/auth');
const { incomeSchema } = require('../schemas/income');

const router = express.Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const incomes = await Income.find({ familyId: req.user.familyId })
      .sort({ createdAt: -1 })
      .lean();
    res.json(incomes);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar rendas.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const data = incomeSchema.parse(req.body);
    const income = await Income.create({ ...data, familyId: req.user.familyId });
    res.status(201).json(income);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao salvar renda.' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const data = incomeSchema.partial().parse(req.body);
    const income = await Income.findOneAndUpdate(
      { _id: req.params.id, familyId: req.user.familyId },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    if (!income) return res.status(404).json({ error: 'Renda não encontrada.' });
    res.json(income);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao atualizar renda.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await Income.findOneAndDelete({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!result) return res.status(404).json({ error: 'Renda não encontrada.' });
    res.json({ message: 'Renda removida.' });
  } catch {
    res.status(500).json({ error: 'Erro ao remover renda.' });
  }
});

module.exports = router;
