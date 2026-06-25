const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');

const authRoutes = require('./routes/auth');
const familyRoutes = require('./routes/family');
const incomeRoutes = require('./routes/income');
const expenseRoutes = require('./routes/expense');
const itemRoutes = require('./routes/item');
const planRoutes = require('./routes/plan');
const privacyRoutes = require('./routes/privacy');
const ticketRoutes = require('./routes/ticket');
const adminRoutes = require('./routes/admin');

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
};
app.use('/api', cors(corsOptions));

app.use('/api/auth', authRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/incomes', incomeRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/privacy', privacyRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/admin', adminRoutes);

// Serve frontend em produção
const frontendDist = path.join(__dirname, '../../frontend/public');
app.use(express.static(frontendDist));
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'));
});

module.exports = app;
