const mongoose = require('mongoose');

const planItemSchema = new mongoose.Schema({
  familyItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FamilyItem',
    required: true,
  },
  name: String,
  quantity: { type: Number, default: 1, min: 0.1 },
  estimatedPrice: { type: Number, min: 0 },
  estimatedTotal: { type: Number, min: 0 },
  isChecked: { type: Boolean, default: false },
});

const shoppingPlanSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Family',
      required: true,
      index: true,
    },
    title: { type: String, trim: true, maxlength: 200 },
    budget: { type: Number, min: 0 },
    estimatedTotal: { type: Number, min: 0 },
    periodStart: Date,
    periodEnd: Date,
    status: {
      type: String,
      enum: ['draft', 'active', 'completed', 'archived', 'saved'],
      default: 'draft',
    },
    items: [planItemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ShoppingPlan', shoppingPlanSchema);
