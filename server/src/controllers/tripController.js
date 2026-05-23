const Trip = require('../models/Trip');
const Booking = require('../models/Booking');

// @desc    Create new trip
// @route   POST /api/trips
// @access  Private/Guide
exports.createTrip = async (req, res) => {
  try {
    req.body.guide = req.user.id;

    const trip = await Trip.create(req.body);

    res.status(201).json({
      success: true,
      data: trip,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Book a trip
// @route   POST /api/trips/:id/book
// @access  Private/User
exports.bookTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({ success: false, error: 'Trip not found' });
    }

    // Check if user already booked
    const existingBooking = await Booking.findOne({ trip: req.params.id, user: req.user.id });
    if (existingBooking) {
      return res.status(400).json({ success: false, error: 'You have already booked this trip' });
    }

    // Create booking details
    const booking = await Booking.create({
      trip: req.params.id,
      user: req.user.id,
      primaryContact: {
        fullName: req.body.fullName || req.user.name,
        phoneNumber: req.body.phoneNumber,
        email: req.body.email || req.user.email
      },
      address: req.body.address,
      travelers: req.body.travelers,
      travelerCount: req.body.travelers?.length || 1,
      status: 'Confirmed'
    });

    // Also update trip bookings array for quick reference
    trip.bookings.push(req.user.id);
    await trip.save();

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get single trip
// @route   GET /api/trips/:id
// @access  Public
exports.getTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('guide', 'name email');

    if (!trip) {
      return res.status(404).json({ success: false, error: 'Trip not found' });
    }

    res.status(200).json({
      success: true,
      data: trip,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get all trips
// @route   GET /api/trips
// @access  Public
exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().populate('guide', 'name email');

    res.status(200).json({
      success: true,
      count: trips.length,
      data: trips,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
