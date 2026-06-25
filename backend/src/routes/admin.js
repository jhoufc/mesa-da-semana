const express = require('express');
const Ticket = require('../models/Ticket');
const { authenticate } = require('../middlewares/auth');
const { requireAdmin } = require('../middlewares/admin');
const { replySchema } = require('../schemas/ticket');

const router = express.Router();
router.use(authenticate);
router.use(requireAdmin);

router.get('/tickets', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const tickets = await Ticket.find(filter)
      .sort({ updatedAt: -1 })
      .limit(50)
      .lean();
    res.json(tickets);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar tickets.' });
  }
});

router.get('/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).lean();
    if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado.' });
    res.json(ticket);
  } catch {
    res.status(500).json({ error: 'Erro ao buscar ticket.' });
  }
});

router.post('/tickets/:id/reply', async (req, res) => {
  try {
    const data = replySchema.parse(req.body);
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado.' });
    ticket.replies.push({ message: data.message, fromAdmin: true });
    ticket.status = 'respondido';
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    res.status(500).json({ error: 'Erro ao responder.' });
  }
});

router.patch('/tickets/:id/close', async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { $set: { status: 'fechado' } },
      { new: true }
    ).lean();
    if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado.' });
    res.json(ticket);
  } catch {
    res.status(500).json({ error: 'Erro ao fechar ticket.' });
  }
});

module.exports = router;
