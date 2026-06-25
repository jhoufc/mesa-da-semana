const express = require('express');
const Expense = require('../models/Expense');
const { authenticate } = require('../middlewares/auth');
const { expenseSchema } = require('../schemas/expense');

const router = express.Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find({ familyId: req.user.familyId })
      .sort({ createdAt: -1 })
      .lean();
    res.json(expenses);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar contas.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const data = expenseSchema.parse(req.body);
    const expense = await Expense.create({ ...data, familyId: req.user.familyId });
    res.status(201).json(expense);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao salvar conta.' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const data = expenseSchema.partial().parse(req.body);
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, familyId: req.user.familyId },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    if (!expense) return res.status(404).json({ error: 'Conta não encontrada.' });
    res.json(expense);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao atualizar conta.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await Expense.findOneAndDelete({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!result) return res.status(404).json({ error: 'Conta não encontrada.' });
    res.json({ message: 'Conta removida.' });
  } catch {
    res.status(500).json({ error: 'Erro ao remover conta.' });
  }
});

module.exports = router;
