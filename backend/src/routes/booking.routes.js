const router = require('express').Router();
const {
  getSlots,
  createBooking,
  getBooking,
  myBookings,
  updateStatus,
  acceptBooking,
} = require('../controllers/booking.controller');
const { authRequired, requireRole } = require('../middleware/auth');

router.get('/slots', getSlots);
router.get('/', authRequired, myBookings);
router.post('/', authRequired, requireRole('user', 'admin'), createBooking);
router.get('/:id', authRequired, getBooking);
router.patch('/:id/status', authRequired, updateStatus);
router.post('/:id/accept', authRequired, requireRole('partner'), acceptBooking);

module.exports = router;
