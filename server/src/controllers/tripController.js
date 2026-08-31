const Trip = require('../models/Trip');
const Booking = require('../models/Booking');
const User = require('../models/User');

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

const mongoose = require('mongoose');

// @desc    Book a trip
// @route   POST /api/trips/:id/book
// @access  Private/User
exports.bookTrip = async (req, res) => {
  try {
    let tripId = req.params.id;
    let trip;

    // Check if tripId is a valid MongoDB ObjectId
    const isValidObjectId = mongoose.Types.ObjectId.isValid(tripId);
    if (isValidObjectId) {
      trip = await Trip.findById(tripId);
    }

    if (!trip) {
      // If trip doesn't exist, but we have tripDetails, create it on-the-fly (for mock/demo trips)
      if (req.body.tripDetails) {
        // Find a guide to assign to the trip
        const guide = await User.findOne({ role: 'GUIDE' });
        if (!guide) {
          return res.status(400).json({ success: false, error: 'No guide available to host this trip' });
        }
        
        trip = await Trip.create({
          title: req.body.tripDetails.title,
          description: req.body.tripDetails.description || 'No description available.',
          price: req.body.tripDetails.price,
          location: req.body.tripDetails.location || 'Unknown',
          imageUrl: req.body.tripDetails.imageUrl || 'https://images.unsplash.com/photo-1516422741124-97eb73f3a175?auto=format&fit=crop&q=80&w=800',
          guide: guide._id
        });
        tripId = trip._id;
      } else {
        return res.status(404).json({ success: false, error: 'Trip not found' });
      }
    }

    // Check if user already booked
    const existingBooking = await Booking.findOne({ trip: tripId, user: req.user.id });
    if (existingBooking) {
      return res.status(400).json({ success: false, error: 'You have already booked this trip' });
    }

    // Create booking details
    const booking = await Booking.create({
      trip: tripId,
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
