const Hub = require('../models/Hub');
const Service = require('../models/Service');
const Partner = require('../models/Partner');
const Booking = require('../models/Booking');
const User = require('../models/User');

exports.stats = async (_req, res, next) => {
  try {
    const [users, partners, bookings, revenueAgg] = await Promise.all([
      User.countDocuments(),
      Partner.countDocuments(),
      Booking.countDocuments(),
      Booking.aggregate([
        { $match: { 'payment.status': 'paid' } },
        {
          $group: {
            _id: null,
            total: { $sum: '$payment.total' },
            platformFee: { $sum: '$payment.platformFee' },
          },
        },
      ]),
    ]);
    res.json({
      users,
      partners,
      bookings,
      revenue: revenueAgg[0] || { total: 0, platformFee: 0 },
    });
  } catch (err) {
    next(err);
  }
};

// Hub management
exports.createHub = async (req, res, next) => {
  try {
    const hub = await Hub.create(req.body);
    res.status(201).json({ hub });
  } catch (err) {
    next(err);
  }
};

exports.listHubs = async (_req, res, next) => {
  try {
    const hubs = await Hub.find().sort({ createdAt: -1 });
    res.json({ hubs });
  } catch (err) {
    next(err);
  }
};

exports.updateHub = async (req, res, next) => {
  try {
    const hub = await Hub.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hub) return res.status(404).json({ error: 'Hub not found' });
    res.json({ hub });
  } catch (err) {
    next(err);
  }
};

exports.deleteHub = async (req, res, next) => {
  try {
    await Hub.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

// Service management
exports.createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ service });
  } catch (err) {
    next(err);
  }
};

exports.updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json({ service });
  } catch (err) {
    next(err);
  }
};

exports.deleteService = async (req, res, next) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

// Partner management
exports.listPartners = async (_req, res, next) => {
  try {
    const partners = await Partner.find().populate('hubId').populate('services');
    res.json({ partners });
  } catch (err) {
    next(err);
  }
};

exports.verifyPartner = async (req, res, next) => {
  try {
    const { isVerified = true } = req.body;
    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      { isVerified },
      { new: true }
    );
    if (!partner) return res.status(404).json({ error: 'Partner not found' });
    res.json({ partner });
  } catch (err) {
    next(err);
  }
};

// Booking management
exports.listBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const bookings = await Booking.find(filter)
      .populate('serviceId')
      .populate('userId')
      .populate('partnerId')
      .sort({ createdAt: -1 })
      .limit(200);
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
};
