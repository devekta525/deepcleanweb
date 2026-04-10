const Partner = require('../models/Partner');
const User = require('../models/User');
const Booking = require('../models/Booking');

/**
 * POST /partner/register
 * body: { name, services, hubId, documents }
 * Upgrades the current user to a partner (role=partner) and creates a Partner doc.
 */
exports.register = async (req, res, next) => {
  try {
    const { name, mobile, email, city, experience, hubId, pincode, documents = {} } = req.body;
    const existing = await Partner.findOne({ userId: req.user.id });
    if (existing) return res.status(400).json({ error: 'Already registered as partner' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const partner = await Partner.create({
      userId: user._id,
      name: name || user.name,
      mobile: mobile || user.mobile,
      email,
      city,
      experience,
      pincode,
      hubId,
      documents,
      isVerified: false,
    });

    user.role = 'partner';
    await user.save();

    res.status(201).json({ partner });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /partner/me
 */
exports.me = async (req, res, next) => {
  try {
    const partner = await Partner.findOne({ userId: req.user.id })
      .populate('services')
      .populate('hubId');
    if (!partner) return res.status(404).json({ error: 'Partner profile not found' });
    res.json({ partner });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /partner/availability
 * body: { isAvailable?, slots?: [{ date, slot, available }] }
 */
exports.updateAvailability = async (req, res, next) => {
  try {
    const { isAvailable, slots } = req.body;
    const partner = await Partner.findOne({ userId: req.user.id });
    if (!partner) return res.status(404).json({ error: 'Partner profile not found' });

    if (typeof isAvailable === 'boolean') partner.isAvailable = isAvailable;

    if (Array.isArray(slots)) {
      for (const s of slots) {
        const existing = partner.availability.find(
          (a) => a.date === s.date && a.slot === s.slot
        );
        if (existing) existing.available = s.available;
        else partner.availability.push(s);
      }
    }

    await partner.save();
    res.json({ partner });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /partner/jobs — bookings notified to this partner or already accepted
 */
exports.listJobs = async (req, res, next) => {
  try {
    const partner = await Partner.findOne({ userId: req.user.id });
    if (!partner) return res.status(404).json({ error: 'Partner profile not found' });

    const jobs = await Booking.find({
      $or: [{ notifiedPartners: partner._id }, { partnerId: partner._id }],
      status: { $nin: ['CANCELLED'] },
    })
      .populate('serviceId')
      .sort({ createdAt: -1 });

    res.json({ jobs });
  } catch (err) {
    next(err);
  }
};
