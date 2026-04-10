const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Hub = require('../models/Hub');
const Partner = require('../models/Partner');
const assignment = require('../services/assignment.service');
const payment = require('../services/payment.service');
const notifications = require('../services/notification.service');

/**
 * GET /booking/slots?date=YYYY-MM-DD&pincode=xxxxx
 * Returns available slots for a date + hub (resolved from pincode).
 */
exports.getSlots = async (req, res, next) => {
  try {
    const { date, pincode } = req.query;
    if (!date) return res.status(400).json({ error: 'date is required' });

    let hubId;
    if (pincode) {
      const hub = await Hub.findOne({ pincodes: pincode });
      if (!hub) return res.json({ serviceable: false, slots: [] });
      hubId = hub._id;
    }

    const slots = await assignment.getAvailableSlots({ date, hubId });
    res.json({ serviceable: true, slots });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /booking
 * body: { serviceId, date, timeSlot, address, paymentMethod }
 */
exports.createBooking = async (req, res, next) => {
  try {
    const { serviceId, date, timeSlot, address, paymentMethod = 'cash' } = req.body;
    if (!serviceId || !date || !timeSlot || !address) {
      return res.status(400).json({ error: 'serviceId, date, timeSlot, address are required' });
    }

    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ error: 'Service not found' });

    const hub = await Hub.findOne({ pincodes: address.pincode });
    if (!hub) {
      return res.status(400).json({ error: 'Service not available in this pincode' });
    }

    const fees = payment.calculate(service.price);

    let booking = await Booking.create({
      userId: req.user.id,
      serviceId,
      hubId: hub._id,
      date,
      timeSlot,
      address,
      status: 'CREATED',
      payment: {
        method: paymentMethod,
        ...fees,
        status: 'pending',
      },
      events: [{ status: 'CREATED', by: `user:${req.user.id}` }],
    });

    // Notify user
    await notifications.send({
      recipientId: req.user.id,
      recipientRole: 'user',
      type: 'BOOKING_CREATED',
      title: 'Booking placed',
      message: `Your booking for ${service.name} on ${date} ${timeSlot} is confirmed`,
      bookingId: booking._id,
    });

    // Kick off partner assignment (fire-and-await so caller sees ASSIGNED state)
    try {
      booking = await assignment.assignBooking(booking._id);
    } catch (e) {
      console.error('[booking] assignment error', e);
    }

    res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /booking/:id
 */
exports.getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('serviceId')
      .populate('partnerId');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    // Users can only see their own; admins & assigned partners can see it
    if (
      req.user.role === 'user' &&
      String(booking.userId) !== String(req.user.id)
    ) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    res.json({ booking });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /booking  — current user's bookings
 */
exports.myBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('serviceId')
      .populate('partnerId')
      .sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /booking/:id/status
 * Partner transitions: ACCEPTED → ON_THE_WAY → STARTED → COMPLETED
 * User can CANCEL while not STARTED/COMPLETED
 */
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const allowedPartner = ['ON_THE_WAY', 'STARTED', 'COMPLETED'];
    const allowedUser = ['CANCELLED'];

    if (req.user.role === 'partner') {
      // make sure this partner owns the booking
      const partner = await Partner.findOne({ userId: req.user.id });
      if (!partner || String(booking.partnerId) !== String(partner._id)) {
        return res.status(403).json({ error: 'Not your booking' });
      }
      if (!allowedPartner.includes(status)) {
        return res.status(400).json({ error: 'Invalid status for partner' });
      }
    } else if (req.user.role === 'user') {
      if (String(booking.userId) !== String(req.user.id)) {
        return res.status(403).json({ error: 'Not your booking' });
      }
      if (!allowedUser.includes(status)) {
        return res.status(400).json({ error: 'Users can only cancel' });
      }
      if (['STARTED', 'COMPLETED'].includes(booking.status)) {
        return res.status(400).json({ error: 'Booking already started; cannot cancel' });
      }
    } else if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    booking.status = status;
    booking.events.push({ status, by: `${req.user.role}:${req.user.id}` });

    if (status === 'COMPLETED' && booking.payment.method === 'cash') {
      booking.payment.status = 'paid';
      booking.payment.paidAt = new Date();
    }

    await booking.save();

    await notifications.send({
      recipientId: booking.userId,
      recipientRole: 'user',
      type: `BOOKING_${status}`,
      title: 'Booking update',
      message: `Your booking status is now ${status}`,
      bookingId: booking._id,
    });

    res.json({ booking });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /booking/:id/accept — partner claims a booking (race-safe)
 */
exports.acceptBooking = async (req, res, next) => {
  try {
    const partner = await Partner.findOne({ userId: req.user.id });
    if (!partner) return res.status(403).json({ error: 'Not a partner' });

    const booking = await assignment.acceptBooking({
      bookingId: req.params.id,
      partnerId: partner._id,
    });
    res.json({ booking });
  } catch (err) {
    next(err);
  }
};
