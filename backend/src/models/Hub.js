const mongoose = require('mongoose');

const HubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    pincodes: { type: [String], default: [], index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hub', HubSchema);
