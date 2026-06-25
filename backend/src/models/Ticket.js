const mongoose = require('mongoose');

const replySchema = new mongoose.Schema({
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  fromAdmin: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const ticketSchema = new mongoose.Schema(
  {
    familyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Family',
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: { type: String, trim: true, maxlength: 100 },
    category: {
      type: String,
      enum: ['sugestao', 'problema', 'duvida', 'outro'],
      default: 'sugestao',
    },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['aberto', 'respondido', 'fechado'],
      default: 'aberto',
    },
    replies: [replySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ticket', ticketSchema);
