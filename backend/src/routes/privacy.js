const express = require('express');
const User = require('../models/User');
const Family = require('../models/Family');
const Income = require('../models/Income');
const Expense = require('../models/Expense');
const FamilyItem = require('../models/FamilyItem');
const ShoppingPlan = require('../models/ShoppingPlan');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();
router.use(authenticate);

router.get('/export', async (req, res) => {
  try {
    const fId = req.user.familyId;
    const [family, incomes, expenses, items, plans] = await Promise.all([
      Family.findById(fId).lean(),
      Income.find({ familyId: fId }).lean(),
      Expense.find({ familyId: fId }).lean(),
      FamilyItem.find({ familyId: fId }).lean(),
      ShoppingPlan.find({ familyId: fId }).lean(),
    ]);

    res.json({
      exportedAt: new Date().toISOString(),
      family,
      incomes,
      expenses,
      items,
      plans,
    });
  } catch {
    res.status(500).json({ error: 'Erro ao exportar dados.' });
  }
});

router.post('/delete-account', async (req, res) => {
  try {
    const fId = req.user.familyId;
    await Promise.all([
      Income.deleteMany({ familyId: fId }),
      Expense.deleteMany({ familyId: fId }),
      FamilyItem.deleteMany({ familyId: fId }),
      ShoppingPlan.deleteMany({ familyId: fId }),
      User.deleteMany({ familyId: fId }),
      Family.findByIdAndDelete(fId),
    ]);

    res.clearCookie('token', { path: '/' });
    res.json({ message: 'Conta e dados excluídos com sucesso.' });
  } catch {
    res.status(500).json({ error: 'Erro ao excluir conta.' });
  }
});

module.exports = router;
