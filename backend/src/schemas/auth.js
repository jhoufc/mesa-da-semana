const { z } = require('zod');

const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome precisa ter pelo menos 2 caracteres')
    .max(100)
    .trim(),
  email: z.string().email('E-mail inválido').max(255).trim().toLowerCase(),
  password: z
    .string()
    .min(8, 'Senha precisa ter pelo menos 8 caracteres')
    .max(128),
});

const loginSchema = z.object({
  email: z.string().email('E-mail inválido').max(255).trim().toLowerCase(),
  password: z.string().min(1, 'Senha é obrigatória').max(128),
});

module.exports = { registerSchema, loginSchema };
