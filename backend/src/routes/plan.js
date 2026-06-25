const express = require('express');
const { z } = require('zod');
const Income = require('../models/Income');
const Expense = require('../models/Expense');
const FamilyItem = require('../models/FamilyItem');
const ShoppingPlan = require('../models/ShoppingPlan');
const Family = require('../models/Family');
const { authenticate } = require('../middlewares/auth');
const { calculateWeeklySummary, generateShoppingList } = require('../services/planningEngine');

const router = express.Router();
router.use(authenticate);

router.get('/summary', async (req, res) => {
  try {
    const [incomes, expenses] = await Promise.all([
      Income.find({ familyId: req.user.familyId }).lean(),
      Expense.find({ familyId: req.user.familyId }).lean(),
    ]);
    res.json(calculateWeeklySummary(incomes, expenses));
  } catch {
    res.status(500).json({ error: 'Erro ao calcular resumo.' });
  }
});

router.post('/generate', async (req, res) => {
  try {
    const [incomes, expenses, items, family] = await Promise.all([
      Income.find({ familyId: req.user.familyId }).lean(),
      Expense.find({ familyId: req.user.familyId }).lean(),
      FamilyItem.find({ familyId: req.user.familyId, isActive: true }).lean(),
      Family.findById(req.user.familyId).lean(),
    ]);

    const summary = calculateWeeklySummary(incomes, expenses);
    const budget = req.body.budget ?? summary.marketBudget;
    const list = generateShoppingList(items, budget, family);

    const plan = await ShoppingPlan.create({
      familyId: req.user.familyId,
      title: 'Compra da semana',
      budget,
      estimatedTotal: list.estimatedTotal,
      status: 'draft',
      items: list.included.map((i) => ({
        familyItemId: i._id,
        name: i.name,
        quantity: i.quantity,
        estimatedPrice: i.price,
        estimatedTotal: i.estimatedTotal,
      })),
    });

    res.status(201).json({
      plan,
      summary,
      excluded: list.excluded,
      missingPrice: list.missingPrice,
      remainingBudget: list.remainingBudget,
      equivalentPersons: list.equivalentPersons,
    });
  } catch {
    res.status(500).json({ error: 'Erro ao gerar planejamento.' });
  }
});

// Listar planos salvos (status=saved) e recentes (draft/active)
router.get('/', async (req, res) => {
  try {
    const plans = await ShoppingPlan.find({ familyId: req.user.familyId })
      .sort({ status: 1, updatedAt: -1 })
      .limit(20)
      .lean();
    res.json(plans);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar planos.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const plan = await ShoppingPlan.findOne({
      _id: req.params.id,
      familyId: req.user.familyId,
    }).lean();
    if (!plan) return res.status(404).json({ error: 'Plano não encontrado.' });
    res.json(plan);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar plano.' });
  }
});

// Salvar plano como favorito (com nome personalizado)
const saveSchema = z.object({
  title: z.string().min(1).max(100).trim(),
});

router.patch('/:id/save', async (req, res) => {
  try {
    const data = saveSchema.parse(req.body);
    const plan = await ShoppingPlan.findOneAndUpdate(
      { _id: req.params.id, familyId: req.user.familyId },
      { $set: { title: data.title, status: 'saved' } },
      { new: true }
    ).lean();
    if (!plan) return res.status(404).json({ error: 'Plano não encontrado.' });
    res.json(plan);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    res.status(500).json({ error: 'Erro ao salvar plano.' });
  }
});

// Clonar plano salvo como novo draft
router.post('/:id/clone', async (req, res) => {
  try {
    const original = await ShoppingPlan.findOne({
      _id: req.params.id,
      familyId: req.user.familyId,
    }).lean();
    if (!original) return res.status(404).json({ error: 'Plano não encontrado.' });

    const clone = await ShoppingPlan.create({
      familyId: req.user.familyId,
      title: `${original.title} (cópia)`,
      budget: original.budget,
      estimatedTotal: original.estimatedTotal,
      status: 'active',
      items: original.items.map((i) => ({
        familyItemId: i.familyItemId,
        name: i.name,
        quantity: i.quantity,
        estimatedPrice: i.estimatedPrice,
        estimatedTotal: i.estimatedTotal,
        isChecked: false,
      })),
    });

    res.status(201).json(clone);
  } catch {
    res.status(500).json({ error: 'Erro ao duplicar plano.' });
  }
});

// Criar lista manual
const manualListSchema = z.object({
  title: z.string().min(1).max(100).trim(),
  items: z.array(z.object({
    name: z.string().min(1).max(200),
    quantity: z.number().min(0.1).default(1),
    estimatedPrice: z.number().min(0).default(0),
  })).min(1).max(100),
  budget: z.number().min(0).optional(),
});

router.post('/manual', async (req, res) => {
  try {
    const data = manualListSchema.parse(req.body);
    const estimatedTotal = data.items.reduce((s, i) => s + i.estimatedPrice * i.quantity, 0);
    const plan = await ShoppingPlan.create({
      familyId: req.user.familyId,
      title: data.title,
      budget: data.budget ?? estimatedTotal,
      estimatedTotal: Math.round(estimatedTotal * 100) / 100,
      status: 'saved',
      items: data.items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        estimatedPrice: i.estimatedPrice,
        estimatedTotal: Math.round(i.estimatedPrice * i.quantity * 100) / 100,
        isChecked: false,
      })),
    });
    res.status(201).json(plan);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    res.status(500).json({ error: 'Erro ao criar lista.' });
  }
});

// Marcar item como comprado
router.patch('/:id/check/:itemIndex', async (req, res) => {
  try {
    const plan = await ShoppingPlan.findOne({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!plan) return res.status(404).json({ error: 'Plano não encontrado.' });
    const idx = parseInt(req.params.itemIndex);
    if (idx < 0 || idx >= plan.items.length) return res.status(400).json({ error: 'Item inválido.' });
    plan.items[idx].isChecked = !plan.items[idx].isChecked;
    await plan.save();
    res.json(plan);
  } catch {
    res.status(500).json({ error: 'Erro ao atualizar item.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await ShoppingPlan.findOneAndDelete({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!result) return res.status(404).json({ error: 'Plano não encontrado.' });
    res.json({ message: 'Plano removido.' });
  } catch {
    res.status(500).json({ error: 'Erro ao remover plano.' });
  }
});

module.exports = router;
