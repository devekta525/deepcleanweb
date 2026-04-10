require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth.routes');
const serviceRoutes = require('./routes/service.routes');
const bookingRoutes = require('./routes/booking.routes');
const partnerRoutes = require('./routes/partner.routes');
const adminRoutes = require('./routes/admin.routes');
const paymentRoutes = require('./routes/payment.routes');
const notificationRoutes = require('./routes/notification.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_req, res) => res.json({ status: 'Server running' }));

// API routes
app.use('/auth', authRoutes);
app.use('/services', serviceRoutes);
app.use('/booking', bookingRoutes);
app.use('/partner', partnerRoutes);
app.use('/admin', adminRoutes);
app.use('/payment', paymentRoutes);
app.use('/notifications', notificationRoutes);

// 404
app.use((req, res) => res.status(404).json({ error: 'Not found', path: req.originalUrl }));

// Central error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`[server] listening on port ${PORT}`));
});

module.exports = app;
