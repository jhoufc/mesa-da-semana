const { z } = require('zod');

const createTicketSchema = z.object({
  category: z.enum(['sugestao', 'problema', 'duvida', 'outro']).default('sugestao'),
  subject: z.string().min(3, 'Assunto precisa ter pelo menos 3 caracteres').max(200).trim(),
  message: z.string().min(10, 'Mensagem precisa ter pelo menos 10 caracteres').max(2000).trim(),
});

const replySchema = z.object({
  message: z.string().min(1).max(2000).trim(),
});

module.exports = { createTicketSchema, replySchema };
