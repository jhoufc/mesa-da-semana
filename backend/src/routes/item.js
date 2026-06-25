const express = require('express');
const FamilyItem = require('../models/FamilyItem');
const { authenticate } = require('../middlewares/auth');
const { familyItemSchema, updatePriceSchema } = require('../schemas/item');
const defaultItems = require('../data/defaultItems');

const router = express.Router();
router.use(authenticate);

router.get('/global', (_req, res) => {
  res.json(defaultItems);
});

router.get('/family', async (req, res) => {
  try {
    const items = await FamilyItem.find({ familyId: req.user.familyId })
      .sort({ category: 1, name: 1 })
      .lean();
    res.json(items);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar itens.' });
  }
});

router.post('/import-defaults', async (req, res) => {
  try {
    const existing = await FamilyItem.countDocuments({ familyId: req.user.familyId });
    if (existing > 0) {
      return res.status(400).json({ error: 'Itens já foram importados.' });
    }
    const items = defaultItems.map((item) => ({
      ...item,
      familyId: req.user.familyId,
      globalItemId: item.name,
      price: null,
      isActive: true,
    }));
    await FamilyItem.insertMany(items);
    const created = await FamilyItem.find({ familyId: req.user.familyId }).lean();
    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: 'Erro ao importar itens.' });
  }
});

router.post('/family', async (req, res) => {
  try {
    const data = familyItemSchema.parse(req.body);
    const item = await FamilyItem.create({ ...data, familyId: req.user.familyId });
    res.status(201).json(item);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao criar item.' });
  }
});

router.patch('/family/:id', async (req, res) => {
  try {
    const data = familyItemSchema.partial().parse(req.body);
    const item = await FamilyItem.findOneAndUpdate(
      { _id: req.params.id, familyId: req.user.familyId },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    if (!item) return res.status(404).json({ error: 'Item não encontrado.' });
    res.json(item);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao atualizar item.' });
  }
});

router.patch('/family/:id/price', async (req, res) => {
  try {
    const data = updatePriceSchema.parse(req.body);
    const item = await FamilyItem.findOneAndUpdate(
      { _id: req.params.id, familyId: req.user.familyId },
      { $set: { price: data.price, preferredStore: data.preferredStore, lastPriceUpdate: new Date() } },
      { new: true, runValidators: true }
    ).lean();
    if (!item) return res.status(404).json({ error: 'Item não encontrado.' });
    res.json(item);
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    res.status(500).json({ error: 'Erro ao atualizar preço.' });
  }
});

router.delete('/family/:id', async (req, res) => {
  try {
    const result = await FamilyItem.findOneAndDelete({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!result) return res.status(404).json({ error: 'Item não encontrado.' });
    res.json({ message: 'Item removido.' });
  } catch {
    res.status(500).json({ error: 'Erro ao remover item.' });
  }
});

module.exports = router;
