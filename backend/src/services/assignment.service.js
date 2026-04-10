/**
 * Assignment & availability engine (Phase 6).
 *
 * Core concerns:
 *  - Generate available time slots for a given date/hub/service.
 *  - Prevent double booking for the same partner + slot.
 *  - Notify N candidate partners and let the first one to accept win,
 *    using an atomic findOneAndUpdate so concurrent accepts are safe.
 */
const Booking = require('../models/Booking');
const Partner = require('../models/Partner');
const notificationService = require('./notification.service');

// Default slot catalogue (09:00 → 18:00, 1 hour slots)
const DEFAULT_SLOTS = [
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '13:00-14:00',
  '14:00-15:00',
  '15:00-16:00',
  '16:00-17:00',
  '17:00-18:00',
];

/**
 * Returns the list of slots that still have at least one verified,
 * available partner free on the given date.
 */
async function getAvailableSlots({ date, hubId }) {
  const partners = await Partner.find({
    isVerified: true,
    isAvailable: true,
    ...(hubId && { hubId }),
  }).select('_id availability');

  if (!partners.length) return [];

  // Bookings already placed for this date that are NOT cancelled
  const taken = await Booking.find({
    date,
    status: { $nin: ['CANCELLED'] },
    partnerId: { $ne: null },
  }).select('partnerId timeSlot');

  // Count how many partners are busy per slot
  const busyCount = {};
  for (const b of taken) {
    const key = `${b.partnerId}|${b.timeSlot}`;
    busyCount[key] = (busyCount[key] || 0) + 1;
  }

  const slotsWithCapacity = DEFAULT_SLOTS.map((slot) => {
    let free = 0;
    for (const p of partners) {
      // partner-level opt-out?
      const override = (p.availability || []).find(
        (a) => a.date === date && a.slot === slot
      );
      if (override && override.available === false) continue;

      // already booked in this slot?
      if (busyCount[`${p._id}|${slot}`]) continue;

      free += 1;
    }
    return { slot, available: free > 0, freePartners: free };
  });

  return slotsWithCapacity;
}

/**
 * Finds candidate partners for a booking and notifies them.
 * Booking is marked ASSIGNED (notified) — the first partner to accept wins.
 */
async function assignBooking(bookingId) {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new Error('Booking not found');
  if (booking.status !== 'CREATED') return booking;

  const candidates = await Partner.find({
    isVerified: true,
    isAvailable: true,
    services: booking.serviceId,
    ...(booking.hubId && { hubId: booking.hubId }),
    // skip partners already booked for this slot
    _id: {
      $nin: await Booking.find({
        date: booking.date,
        timeSlot: booking.timeSlot,
        status: { $nin: ['CANCELLED'] },
        partnerId: { $ne: null },
      }).distinct('partnerId'),
    },
  }).limit(5);

  booking.notifiedPartners = candidates.map((c) => c._id);
  booking.status = 'ASSIGNED';
  booking.events.push({
    status: 'ASSIGNED',
    by: 'system',
    note: `Notified ${candidates.length} partner(s)`,
  });
  await booking.save();

  // fan-out notifications (mock)
  await Promise.all(
    candidates.map((p) =>
      notificationService.send({
        recipientId: p._id,
        recipientRole: 'partner',
        type: 'BOOKING_ASSIGNED',
        title: 'New job available',
        message: `New booking on ${booking.date} ${booking.timeSlot}`,
        bookingId: booking._id,
      })
    )
  );

  return booking;
}

/**
 * Atomically claim a booking for a partner. First writer wins.
 * Returns the updated booking or throws if already taken.
 */
async function acceptBooking({ bookingId, partnerId }) {
  // Verify partner was in the notified list and still free for that slot
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new Error('Booking not found');

  if (!booking.notifiedPartners.map(String).includes(String(partnerId))) {
    const err = new Error('You are not authorised to accept this booking');
    err.status = 403;
    throw err;
  }

  // Is this partner already on another booking in the same slot?
  const clash = await Booking.findOne({
    partnerId,
    date: booking.date,
    timeSlot: booking.timeSlot,
    status: { $nin: ['CANCELLED'] },
  });
  if (clash) {
    const err = new Error('You already have a booking in this slot');
    err.status = 409;
    throw err;
  }

  // Atomic claim: only succeeds if booking is still ASSIGNED + unclaimed.
  // This is the race-condition guard — concurrent accepts from two partners
  // will cause exactly one to win (the other sees null).
  const updated = await Booking.findOneAndUpdate(
    { _id: bookingId, status: 'ASSIGNED', partnerId: null },
    {
      $set: { partnerId, status: 'ACCEPTED' },
      $push: {
        events: { status: 'ACCEPTED', by: `partner:${partnerId}` },
      },
    },
    { new: true }
  );

  if (!updated) {
    const err = new Error('Booking already accepted by another partner');
    err.status = 409;
    throw err;
  }

  // Notify user that their booking was accepted
  await notificationService.send({
    recipientId: updated.userId,
    recipientRole: 'user',
    type: 'BOOKING_ACCEPTED',
    title: 'Partner assigned',
    message: `A partner has accepted your booking for ${updated.date} ${updated.timeSlot}`,
    bookingId: updated._id,
  });

  return updated;
}

module.exports = {
  getAvailableSlots,
  assignBooking,
  acceptBooking,
  DEFAULT_SLOTS,
};
