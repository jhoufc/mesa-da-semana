const mongoose = require('mongoose');

const familySchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 100 },
    city: { type: String, trim: true, maxlength: 100 },
    state: { type: String, trim: true, maxlength: 2 },
    adultsCount: { type: Number, default: 1, min: 1, max: 20 },
    children0to3: { type: Number, default: 0, min: 0, max: 20 },
    children4to10: { type: Number, default: 0, min: 0, max: 20 },
    children11to16: { type: Number, default: 0, min: 0, max: 20 },
    shoppingFrequency: {
      type: String,
      enum: ['weekly', 'biweekly', 'monthly'],
      default: 'weekly',
    },
    onboardingComplete: { type: Boolean, default: false },
  },
  { timestamps: true }
);

familySchema.methods.getEquivalentPersons = function () {
  return (
    this.adultsCount * 1.0 +
    this.children0to3 * 0.35 +
    this.children4to10 * 0.55 +
    this.children11to16 * 0.8
  );
};

module.exports = mongoose.model('Family', familySchema);
