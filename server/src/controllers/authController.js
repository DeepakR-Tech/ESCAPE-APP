const jwt = require('jsonwebtoken');
const axios = require('axios');
const User = require('../models/User');
const Booking = require('../models/Booking');

const sendSms = async (phoneNumber, otp) => {
  const apiKey = process.env.FAST2SMS_API_KEY;

  // Fast2SMS expects a 10-digit number. Sanitize by removing non-digits and taking last 10.
  const cleanNumber = phoneNumber.replace(/\D/g, '').slice(-10);

  if (!apiKey || apiKey === 'YOUR_FAST2SMS_API_KEY') {
    // No key configured — fall back to console log (development mode)
    console.log(`[DEV] OTP for ${cleanNumber}: ${otp}`);
    return;
  }

  try {
    const response = await axios.get('https://www.fast2sms.com/dev/bulkV2', {
      params: {
        authorization: apiKey,
        route: 'q',
        message: `Your Escape Travel verification code is: ${otp}`,
        numbers: cleanNumber,
      },
      headers: { 'cache-control': 'no-cache' },
    });

    if (response.data && response.data.return === false) {
      console.error(`[SMS] Fast2SMS refused to send:`, response.data.message);
      return;
    }

    console.log(`[SMS] OTP sent to ${cleanNumber}. Response:`, response.data.message || 'Success');
  } catch (err) {
    // Log but don't crash — OTP is still saved in DB
    const errMsg = err.response?.data?.message || err.response?.data || err.message;
    console.error(`[SMS] Failed to send OTP to ${cleanNumber}:`, errMsg);
  }
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    sendTokenResponse(user, 201, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide an email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    console.log(`Login attempt: ${email}`);

    if (!user) {
      console.log('User not found');
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    console.log(`Password match: ${isMatch}`);

    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    sendTokenResponse(user, 200, res);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// @desc    Send OTP to phone
// @route   POST /api/auth/send-otp
// @access  Public
exports.sendOtp = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    console.log(`Received OTP request for: ${phoneNumber}`);
    
    if (!phoneNumber) return res.status(400).json({ success: false, error: 'Please provide a phone number' });

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

    console.log(`Searching for user with phone: ${phoneNumber}`);
    let user = await User.findOne({ phoneNumber });
    
    if (!user) {
      console.log(`Creating new user for phone: ${phoneNumber}`);
      // Create new user if not exists (Traveler only)
      // We use a more unique email to avoid collisions
      user = await User.create({
        name: `Traveler ${phoneNumber.slice(-4)}`,
        email: `user_${phoneNumber}@escape-travel.com`,
        phoneNumber,
        role: 'USER',
        isApproved: true
      });
      console.log(`New user created: ${user._id}`);
    }

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    await sendSms(phoneNumber, otp); // Send real SMS (or console.log in dev without API key)

    res.status(200).json({ success: true, message: 'OTP sent successfully' });
  } catch (err) {
    console.error('SEND_OTP_ERROR:', err);
    // Return the full error details to identify the exact validation or database issue
    res.status(400).json({ 
      success: false, 
      error: err.message,
      details: err.errors ? Object.keys(err.errors).map(key => `${key}: ${err.errors[key].message}`) : null
    });
  }
};

// @desc    Verify OTP and login
// @route   POST /api/auth/verify-otp
// @access  Public
exports.verifyOtp = async (req, res) => {
  try {
    const { phoneNumber, otp } = req.body;
    if (!phoneNumber || !otp) return res.status(400).json({ success: false, error: 'Please provide phone and OTP' });

    const user = await User.findOne({ phoneNumber, otp, otpExpires: { $gt: Date.now() } });
    if (!user) return res.status(401).json({ success: false, error: 'Invalid or expired OTP' });

    // Clear OTP after use
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    sendTokenResponse(user, 200, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  const options = {
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    httpOnly: true,
  };

  res
    .status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        isApproved: user.isApproved,
      },
    });
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const bookings = await Booking.find({ user: req.user.id }).populate('trip');
    
    const userData = user.toObject();
    userData.bookings = bookings;

    res.status(200).json({
      success: true,
      data: userData,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
