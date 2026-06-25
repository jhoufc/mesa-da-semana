const { z } = require('zod');

const familyItemSchema = z.object({
  name: z.string().min(1).max(200).trim(),
  category: z.enum([
    'base_alimentar', 'proteinas', 'hortifruti', 'cafe_da_manha',
    'infantil', 'higiene', 'limpeza', 'gas_cozinha', 'outros',
  ]),
  unit: z.string().max(20).trim().optional(),
  packageQuantity: z.string().max(20).trim().optional(),
  price: z.number().min(0).max(99999.99).nullable().optional(),
  priority: z.enum(['essential', 'important', 'optional']).optional(),
  preferredStore: z.string().max(100).trim().optional(),
  isActive: z.boolean().optional(),
});

const updatePriceSchema = z.object({
  price: z.number().min(0.01).max(99999.99),
  preferredStore: z.string().max(100).trim().optional(),
});

module.exports = { familyItemSchema, updatePriceSchema };
