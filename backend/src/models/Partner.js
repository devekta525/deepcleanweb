const mongoose = require('mongoose');

const PartnerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
    hubId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hub' },
    email: { type: String },
    city: { type: String, required: true },
    experience: { type: Number, required: true }, // in years
    pincode: { type: String, required: true },
    documents: {
      aadhaar: { type: String, default: '' },
      pan: { type: String, default: '' },
      bankDetails: { type: String, default: '' },
    },
    isVerified: { type: Boolean, default: false },
    // Slot-level availability: array of { date: 'YYYY-MM-DD', slot: '09:00-10:00', available: bool }
    availability: [
      {
        date: String,
        slot: String,
        available: { type: Boolean, default: true },
      },
    ],
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Partner', PartnerSchema);
