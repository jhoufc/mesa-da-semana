const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Family',
      required: true,
      index: true,
    },
    description: { type: String, required: true, trim: true, maxlength: 200 },
    amount: { type: Number, required: true, min: 0.01, max: 999999.99 },
    frequency: {
      type: String,
      enum: ['weekly', 'biweekly', 'monthly', 'one_time'],
      required: true,
    },
    receivedAt: { type: Date },
  },
  { timestamps: true }
);

incomeSchema.methods.toWeekly = function () {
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

module.exports = mongoose.model('Income', incomeSchema);
