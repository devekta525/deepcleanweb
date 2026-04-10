/**
 * Payment calculation service (Phase 7).
 * Commission defaults to 20% and can be overridden via env.
 */
function calculate(total) {
  const rate = parseFloat(process.env.PLATFORM_COMMISSION || '0.20');
  const platformFee = Math.round(total * rate);
  const partnerPayout = total - platformFee;
  return { total, platformFee, partnerPayout };
}

module.exports = { calculate };
