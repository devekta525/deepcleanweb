const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Otp = require('../models/Otp');

// Helper: generate a 6-digit OTP
function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role, mobile: user.mobile },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

/**
 * POST /auth/send-otp
 * body: { mobile }
 * Creates an OTP record. In dev mode the code is returned in the response.
 */
exports.sendOtp = async (req, res, next) => {
  try {
    const { mobile } = req.body;
    if (!mobile) return res.status(400).json({ error: 'mobile is required' });

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

    await Otp.create({ mobile, code, expiresAt });

    // Mock SMS — in production we'd call a gateway here.
    console.log(`[auth] OTP for ${mobile} = ${code}`);

    res.json({
      message: 'OTP sent',
      // expose only in dev so you can test without a real SMS gateway
      ...(process.env.NODE_ENV !== 'production' && { devOtp: code }),
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /auth/verify-otp
 * body: { mobile, code, name?, email? }
 * Creates the user on first successful verify, returns JWT.
 */
exports.verifyOtp = async (req, res, next) => {
  try {
    const { mobile, code, name, email } = req.body;
    if (!mobile || !code) {
      return res.status(400).json({ error: 'mobile and code are required' });
    }

    const record = await Otp.findOne({
      mobile,
      code,
      consumed: false,
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    if (!record) return res.status(400).json({ error: 'Invalid or expired OTP' });

    record.consumed = true;
    await record.save();

    let user = await User.findOne({ mobile });
    if (!user) {
      user = await User.create({ mobile, name: name || '', email: email || '' });
    } else if (name && !user.name) {
      user.name = name;
      await user.save();
    }

    const token = signToken(user);
    res.json({
      token,
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /auth/me — returns current user from JWT
 */
exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};
