const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
  },
  guide: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1516422741124-97eb73f3a175?auto=format&fit=crop&q=80&w=800',
  },
  places: [
    {
      name: { type: String, required: true },
      description: { type: String }
    }
  ],
  bookings: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Trip', tripSchema);
