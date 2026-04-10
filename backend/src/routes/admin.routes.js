const router = require('express').Router();
const ctrl = require('../controllers/admin.controller');
const { authRequired, requireRole } = require('../middleware/auth');

router.use(authRequired, requireRole('admin'));

router.get('/stats', ctrl.stats);

// Hubs
router.post('/hub', ctrl.createHub);
router.get('/hubs', ctrl.listHubs);
router.patch('/hub/:id', ctrl.updateHub);
router.delete('/hub/:id', ctrl.deleteHub);

// Services
router.post('/service', ctrl.createService);
router.patch('/service/:id', ctrl.updateService);
router.delete('/service/:id', ctrl.deleteService);

// Partners
router.get('/partners', ctrl.listPartners);
router.patch('/verify-partner/:id', ctrl.verifyPartner);

// Bookings
router.get('/bookings', ctrl.listBookings);

module.exports = router;
