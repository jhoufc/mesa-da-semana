const { z } = require('zod');

const expenseSchema = z.object({
  name: z.string().min(1).max(200).trim(),
  category: z.enum([
    'moradia', 'luz', 'agua', 'gas', 'internet', 'celular',
    'transporte', 'escola', 'saude', 'divida', 'assinatura', 'outros',
  ]),
  amount: z.number().min(0.01).max(999999.99),
  frequency: z.enum(['weekly', 'biweekly', 'monthly', 'one_time']),
  dueDay: z.number().int().min(1).max(31).optional(),
  isEssential: z.boolean().optional(),
  canBePaused: z.boolean().optional(),
});

module.exports = { expenseSchema };
