const router = require('express').Router();
const {
  register,
  me,
  updateAvailability,
  listJobs,
} = require('../controllers/partner.controller');
const { authRequired, requireRole } = require('../middleware/auth');

router.post('/register', authRequired, register);
router.get('/me', authRequired, requireRole('partner'), me);
router.patch('/availability', authRequired, requireRole('partner'), updateAvailability);
router.get('/jobs', authRequired, requireRole('partner'), listJobs);

module.exports = router;
