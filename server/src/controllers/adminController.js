const User = require('../models/User');
const Trip = require('../models/Trip');

// @desc    Approve a guide
// @route   PUT /api/admin/approve-guide/:id
// @access  Private/Admin
exports.approveGuide = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().populate('assignedGuide', 'name email');

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get all trips for admin
// @route   GET /api/admin/trips
// @access  Private/Admin
exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find().populate('guide', 'name email');
    res.status(200).json({ success: true, data: trips });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Update trip rate (price)
// @route   PUT /api/admin/trips/:id/rate
// @access  Private/Admin
exports.updateTripRate = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { price: req.body.price },
      { new: true, runValidators: true }
    );
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });
    res.status(200).json({ success: true, data: trip });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Add a place to a trip
// @route   POST /api/admin/trips/:id/places
// @access  Private/Admin
exports.addTripPlace = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });

    trip.places.push(req.body);
    await trip.save();

    res.status(200).json({ success: true, data: trip });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Delete a trip
// @route   DELETE /api/admin/trips/:id
// @access  Private/Admin
exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);
    if (!trip) return res.status(404).json({ success: false, error: 'Trip not found' });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Assign a guide to a customer
// @route   PUT /api/admin/users/:id/assign-guide
// @access  Private/Admin
exports.assignGuideToCustomer = async (req, res) => {
  try {
    const { guideId } = req.body;
    
    // Check if guide exists and is actually a guide
    const guide = await User.findById(guideId);
    if (!guide || guide.role !== 'GUIDE') {
      return res.status(400).json({ success: false, error: 'Invalid guide selected' });
    }

    const customer = await User.findByIdAndUpdate(
      req.params.id,
      { assignedGuide: guideId },
      { new: true, runValidators: true }
    ).populate('assignedGuide', 'name email');

    if (!customer) {
      return res.status(404).json({ success: false, error: 'Customer not found' });
    }

    res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
