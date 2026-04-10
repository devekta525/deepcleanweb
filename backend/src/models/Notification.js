const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    recipientId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    recipientRole: { type: String, enum: ['user', 'partner', 'admin'], required: true },
    type: { type: String, required: true }, // BOOKING_CREATED, PARTNER_ASSIGNED, etc
    title: { type: String, required: true },
    message: { type: String, required: true },
    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
    channel: { type: String, enum: ['sms', 'whatsapp', 'inapp'], default: 'inapp' },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', NotificationSchema);
