const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  country: { type: String, required: true, default: 'India' },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  images: [{ type: String }],
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, default: 4.5, min: 1, max: 5 },
  reviewCount: { type: Number, default: 0 },
  starCategory: { type: Number, enum: [3, 4, 5], default: 5 },
  amenities: [{ type: String }],
  roomTypes: [
    {
      type: { type: String }, // 'Standard', 'Deluxe', 'Suite'
      price: { type: Number },
      maxGuests: { type: Number },
    },
  ],
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Hotel', HotelSchema);
