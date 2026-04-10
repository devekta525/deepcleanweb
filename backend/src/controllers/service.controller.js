const Hub = require('../models/Hub');
const Service = require('../models/Service');

/**
 * GET /services?pincode=xxxxx
 * - If no pincode: returns all active services.
 * - If pincode given: checks whether any hub serves it. If not, returns
 *   { serviceable: false }. Otherwise returns { serviceable: true, services, hub }.
 */
exports.listServices = async (req, res, next) => {
  try {
    const { pincode } = req.query;

    if (!pincode) {
      const services = await Service.find({ isActive: true });
      return res.json({ serviceable: true, services });
    }

    const hub = await Hub.findOne({ pincodes: pincode });
    if (!hub) {
      return res.json({
        serviceable: false,
        message: 'Service not available in your area',
      });
    }

    const services = await Service.find({ isActive: true });
    res.json({ serviceable: true, hub, services });
  } catch (err) {
    next(err);
  }
};

exports.getService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json({ service });
  } catch (err) {
    next(err);
  }
};
