const { z } = require('zod');

const updateFamilySchema = z.object({
  name: z.string().min(1).max(100).trim().optional(),
  city: z.string().max(100).trim().optional(),
  state: z.string().max(2).trim().optional(),
  adultsCount: z.number().int().min(1).max(20).optional(),
  children0to3: z.number().int().min(0).max(20).optional(),
  children4to10: z.number().int().min(0).max(20).optional(),
  children11to16: z.number().int().min(0).max(20).optional(),
  shoppingFrequency: z.enum(['weekly', 'biweekly', 'monthly']).optional(),
  onboardingComplete: z.boolean().optional(),
});

module.exports = { updateFamilySchema };
