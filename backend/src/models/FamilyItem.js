const mongoose = require('mongoose');

const familyItemSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Family',
      required: true,
      index: true,
    },
    globalItemId: { type: String, default: null },
    name: { type: String, required: true, trim: true, maxlength: 200 },
    category: {
      type: String,
      required: true,
      enum: [
        'base_alimentar',
        'proteinas',
        'hortifruti',
        'cafe_da_manha',
        'infantil',
        'higiene',
        'limpeza',
        'gas_cozinha',
        'outros',
      ],
    },
    unit: { type: String, trim: true, maxlength: 20 },
    packageQuantity: { type: String, trim: true, maxlength: 20 },
    price: { type: Number, min: 0, max: 99999.99, default: null },
    priority: {
      type: String,
      enum: ['essential', 'important', 'optional'],
      default: 'essential',
    },
    preferredStore: { type: String, trim: true, maxlength: 100 },
    lastPriceUpdate: { type: Date },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FamilyItem', familyItemSchema);
