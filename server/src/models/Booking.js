const mongoose = require('mongoose');

const travelerSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please add a traveler name'],
  },
  proofIdType: {
    type: String,
    enum: ['Aadhar', 'Passport', 'Driving License', 'Voter ID'],
    required: [true, 'Please select a proof ID type'],
  },
  proofIdNumber: {
    type: String,
    required: [true, 'Please add a proof ID number'],
  },
  age: {
    type: Number,
  }
});

const bookingSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.ObjectId,
    ref: 'Trip',
    required: true,
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  primaryContact: {
    fullName: String,
    phoneNumber: {
      type: String,
      required: [true, 'Please add a contact number'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
    },
  },
  address: {
    type: String,
  },
  travelers: [travelerSchema],
  travelerCount: {
    type: Number,
    default: 1
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Confirmed',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Booking', bookingSchema);
