const router = require('express').Router();
const { sendOtp, verifyOtp, me } = require('../controllers/auth.controller');
const { authRequired } = require('../middleware/auth');

// Auth routes
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.get('/me', authRequired, me);

module.exports = router;
