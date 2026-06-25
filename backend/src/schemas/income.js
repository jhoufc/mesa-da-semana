const { z } = require('zod');

const incomeSchema = z.object({
  description: z.string().min(1).max(200).trim(),
  amount: z.number().min(0.01).max(999999.99),
  frequency: z.enum(['weekly', 'biweekly', 'monthly', 'one_time']),
  receivedAt: z.string().datetime().optional(),
});

module.exports = { incomeSchema };
