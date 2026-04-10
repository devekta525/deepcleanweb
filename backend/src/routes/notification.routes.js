const router = require('express').Router();
const { list, markRead } = require('../controllers/notification.controller');
const { authRequired } = require('../middleware/auth');

router.get('/', authRequired, list);
router.patch('/:id/read', authRequired, markRead);

module.exports = router;
