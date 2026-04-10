const Booking = require('../models/Booking');
const payment = require('../services/payment.service');

/**
 * GET /payment/quote?amount=1000
 * Returns { total, platformFee, partnerPayout }
 */
exports.quote = async (req, res, next) => {
  try {
    const amount = Number(req.query.amount || 0);
    res.json(payment.calculate(amount));
  } catch (err) {
    next(err);
  }
};

/**
 * POST /payment/pay
 * body: { bookingId, method }  — mock payment capture
 */
exports.pay = async (req, res, next) => {
  try {
    const { bookingId, method = 'online' } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (String(booking.userId) !== String(req.user.id)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    booking.payment.method = method;
    booking.payment.status = 'paid';
    booking.payment.paidAt = new Date();
    booking.payment.txnRef = `MOCK-${Date.now()}`;
    await booking.save();

    res.json({ booking });
  } catch (err) {
    next(err);
  }
};
