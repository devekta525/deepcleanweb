const mongoose = require('mongoose');

const BOOKING_STATUSES = [
  'CREATED',
  'ASSIGNED',
  'ACCEPTED',
  'ON_THE_WAY',
  'STARTED',
  'COMPLETED',
  'CANCELLED',
];

const AddressSchema = new mongoose.Schema(
  {
    line1: { type: String, required: true },
    line2: { type: String, default: '' },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    landmark: { type: String, default: '' },
  },
  { _id: false }
);

const PaymentSchema = new mongoose.Schema(
  {
    method: { type: String, enum: ['cash', 'online'], default: 'cash' },
    total: { type: Number, default: 0 },
    platformFee: { type: Number, default: 0 },
    partnerPayout: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    paidAt: { type: Date },
    txnRef: { type: String, default: '' },
  },
  { _id: false }
);

const BookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    hubId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hub' },
    partnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Partner', default: null, index: true },

    date: { type: String, required: true }, // 'YYYY-MM-DD'
    timeSlot: { type: String, required: true }, // '09:00-10:00'
    address: { type: AddressSchema, required: true },

    status: { type: String, enum: BOOKING_STATUSES, default: 'CREATED', index: true },
    notifiedPartners: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Partner' }],

    payment: { type: PaymentSchema, default: () => ({}) },

    // audit trail for tracking
    events: [
      {
        status: String,
        at: { type: Date, default: Date.now },
        by: String, // user/partner/admin/system
        note: String,
      },
    ],
  },
  { timestamps: true }
);

BookingSchema.statics.STATUSES = BOOKING_STATUSES;

module.exports = mongoose.model('Booking', BookingSchema);
