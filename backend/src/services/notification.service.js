const Notification = require('../models/Notification');

/**
 * Mock notification sender.
 * In production this would fan out to SMS/WhatsApp/push providers.
 * Here we just persist + console.log.
 */
async function send({ recipientId, recipientRole, type, title, message, bookingId, channel = 'inapp' }) {
  const n = await Notification.create({
    recipientId,
    recipientRole,
    type,
    title,
    message,
    bookingId,
    channel,
  });
  console.log(`[notify:${channel}] → ${recipientRole}:${recipientId}  ${type}  ${title}`);
  return n;
}

async function listForRecipient(recipientId) {
  return Notification.find({ recipientId }).sort({ createdAt: -1 }).limit(50);
}

async function markRead(id, recipientId) {
  return Notification.findOneAndUpdate({ _id: id, recipientId }, { read: true }, { new: true });
}

module.exports = { send, listForRecipient, markRead };
