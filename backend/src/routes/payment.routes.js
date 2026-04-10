const router = require('express').Router();
const { quote, pay } = require('../controllers/payment.controller');
const { authRequired } = require('../middleware/auth');

router.get('/quote', quote);
router.post('/pay', authRequired, pay);

module.exports = router;
