const notifications = require('../services/notification.service');
const Partner = require('../models/Partner');

/**
 * GET /notifications — list notifications for the current principal.
 * For partners we look up Partner._id to match recipientId.
 */
exports.list = async (req, res, next) => {
  try {
    let recipientId = req.user.id;
    if (req.user.role === 'partner') {
      const p = await Partner.findOne({ userId: req.user.id });
      if (p) recipientId = p._id;
    }
    const items = await notifications.listForRecipient(recipientId);
    res.json({ notifications: items });
  } catch (err) {
    next(err);
  }
};

exports.markRead = async (req, res, next) => {
  try {
    let recipientId = req.user.id;
    if (req.user.role === 'partner') {
      const p = await Partner.findOne({ userId: req.user.id });
      if (p) recipientId = p._id;
    }
    const n = await notifications.markRead(req.params.id, recipientId);
    res.json({ notification: n });
  } catch (err) {
    next(err);
  }
};
