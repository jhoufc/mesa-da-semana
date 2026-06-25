const express = require('express');
const Ticket = require('../models/Ticket');
const { authenticate } = require('../middlewares/auth');
const { createTicketSchema, replySchema } = require('../schemas/ticket');

const router = express.Router();
router.use(authenticate);

router.post('/', async (req, res) => {
  try {
    const data = createTicketSchema.parse(req.body);
    const ticket = await Ticket.create({
      ...data,
      familyId: req.user.familyId,
      userId: req.user.id,
      userName: req.body.userName || 'Usuário',
    });
    res.status(201).json(ticket);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    res.status(500).json({ error: 'Erro ao enviar mensagem.' });
  }
});

router.get('/mine', async (req, res) => {
  try {
    const tickets = await Ticket.find({ familyId: req.user.familyId })
      .sort({ updatedAt: -1 })
      .limit(20)
      .lean();
    res.json(tickets);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar mensagens.' });
  }
});

router.post('/:id/reply', async (req, res) => {
  try {
    const data = replySchema.parse(req.body);
    const ticket = await Ticket.findOne({
      _id: req.params.id,
      familyId: req.user.familyId,
    });
    if (!ticket) return res.status(404).json({ error: 'Mensagem não encontrada.' });
    ticket.replies.push({ message: data.message, fromAdmin: false });
    if (ticket.status === 'respondido') ticket.status = 'aberto';
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    res.status(500).json({ error: 'Erro ao responder.' });
  }
});

module.exports = router;
