const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Family',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    category: {
      type: String,
      required: true,
      enum: [
        'moradia',
        'luz',
        'agua',
        'gas',
        'internet',
        'celular',
        'transporte',
        'escola',
        'saude',
        'divida',
        'assinatura',
        'outros',
      ],
    },
    amount: { type: Number, required: true, min: 0.01, max: 999999.99 },
    frequency: {
      type: String,
      enum: ['weekly', 'biweekly', 'monthly', 'one_time'],
      required: true,
    },
    dueDay: { type: Number, min: 1, max: 31 },
    isEssential: { type: Boolean, default: true },
    canBePaused: { type: Boolean, default: false },
  },
  { timestamps: true }
);

expenseSchema.methods.toWeekly = function () {
  switch (this.frequency) {
    case 'weekly':
      return this.amount;
    case 'biweekly':
      return this.amount / 2;
    case 'monthly':
      return this.amount / 4.33;
    case 'one_time':
      return 0;
    default:
      return 0;
  }
};

module.exports = mongoose.model('Expense', expenseSchema);
